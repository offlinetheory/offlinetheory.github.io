import { useEffect, useState } from 'react'
import './WatchQuiz.css'

// Share of the video that must actually be played (not skipped) before the quiz opens.
const REQUIRED = 0.95
// Largest jump between two timeupdate events that still counts as normal playback (seconds).
const MAX_STEP = 1.5

function playedSeconds(ranges) {
  const sorted = [...ranges].sort((a, b) => a[0] - b[0])
  let total = 0
  let cur = null
  for (const [s, e] of sorted) {
    if (!cur || s > cur[1]) { if (cur) total += cur[1] - cur[0]; cur = [s, e] }
    else cur[1] = Math.max(cur[1], e)
  }
  if (cur) total += cur[1] - cur[0]
  return total
}

// Tracks the parts of the video that were really played. Seeking (or scrubbing to the end)
// adds nothing; the quiz unlocks only on the ended event with at least 95% played.
export function useWatchProgress(videoRef, key) {
  const storageKey = `ot-watch-complete:${key}`
  const [state, setState] = useState({ percent: 0, complete: false })

  useEffect(() => {
    let done = false
    try { done = window.localStorage.getItem(storageKey) === '1' } catch { /* storage unavailable */ }
    setState({ percent: done ? 100 : 0, complete: done })
    const v = videoRef.current
    if (!v || done) return undefined

    const ranges = []
    let last = null
    let seeking = false
    const update = () => {
      const d = v.duration
      if (!d || !Number.isFinite(d)) return
      const pct = Math.min(100, Math.floor((playedSeconds(ranges) / d) * 100))
      setState((s) => (s.percent === pct ? s : { ...s, percent: pct }))
    }
    const onTime = () => {
      const t = v.currentTime
      if (seeking || v.seeking || v.paused && last === null) { last = t; return }
      if (last !== null && t > last && t - last <= MAX_STEP) ranges.push([last, t])
      last = t
      update()
    }
    const onSeeking = () => { seeking = true; last = null }
    const onSeeked = () => { seeking = false; last = v.currentTime }
    const onPlay = () => { last = v.currentTime }
    const onEnded = () => {
      const d = v.duration
      if (last !== null && !seeking && d - last <= MAX_STEP && d > last) ranges.push([last, d])
      update()
      if (d && playedSeconds(ranges) / d >= REQUIRED) {
        try { window.localStorage.setItem(storageKey, '1') } catch { /* storage unavailable */ }
        setState({ percent: 100, complete: true })
      }
    }
    v.addEventListener('timeupdate', onTime)
    v.addEventListener('seeking', onSeeking)
    v.addEventListener('seeked', onSeeked)
    v.addEventListener('play', onPlay)
    v.addEventListener('ended', onEnded)
    return () => {
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('seeking', onSeeking)
      v.removeEventListener('seeked', onSeeked)
      v.removeEventListener('play', onPlay)
      v.removeEventListener('ended', onEnded)
    }
  }, [videoRef, storageKey])

  return state
}

export default function WatchQuiz({ quiz, unlocked, percent }) {
  const [picks, setPicks] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const qs = quiz.questions
  const allAnswered = qs.every((_, i) => picks[i] !== undefined)
  const score = qs.reduce((n, q, i) => n + (picks[i] === q.answer ? 1 : 0), 0)

  return (
    <section className={`quiz ${unlocked ? '' : 'quiz--locked'}`} aria-labelledby="quiz-h">
      <h2 id="quiz-h" className="label quiz__title">{quiz.title || 'Knowledge check'}</h2>
      {!unlocked ? (
        <div className="quiz__lock" role="status">
          <p className="quiz__lock-icon" aria-hidden="true">&#128274;</p>
          <p>Watch the full video to unlock this {qs.length}-question knowledge check. Skipping ahead doesn&rsquo;t count.</p>
          <div className="quiz__progress" aria-label={`Watched ${percent}% of the video`}>
            <span style={{ width: `${percent}%` }} />
          </div>
          <p className="meta">Watched {percent}% / {Math.round(REQUIRED * 100)}% needed</p>
        </div>
      ) : (
        <form className="quiz__form" onSubmit={(e) => { e.preventDefault(); if (allAnswered) setSubmitted(true) }}>
          <ol className="quiz__list">
            {qs.map((q, i) => {
              const picked = picks[i]
              return (
                <li key={i} className="quiz__q">
                  <fieldset disabled={submitted}>
                    <legend>{q.q}</legend>
                    {q.options.map((opt, j) => {
                      const cls = submitted
                        ? (j === q.answer ? ' is-correct' : (j === picked ? ' is-wrong' : ''))
                        : ''
                      return (
                        <label key={j} className={`quiz__opt${cls}`}>
                          <input type="radio" name={`q${i}`} value={j} checked={picked === j} onChange={() => setPicks((p) => ({ ...p, [i]: j }))} />
                          <span>{opt}</span>
                        </label>
                      )
                    })}
                  </fieldset>
                  {submitted && (
                    <p className={`quiz__feedback ${picked === q.answer ? 'is-correct' : 'is-wrong'}`}>
                      <strong>{picked === q.answer ? 'Correct.' : `Not quite. The answer is: ${q.options[q.answer]}.`}</strong>{' '}
                      {q.explain}
                    </p>
                  )}
                </li>
              )
            })}
          </ol>
          {!submitted ? (
            <button type="submit" className="btn" disabled={!allAnswered}>Check answers</button>
          ) : (
            <div className="quiz__result" role="status">
              <p className="quiz__score">You scored {score} / {qs.length}</p>
              <p>{score === qs.length ? (quiz.perfect || 'Perfect. A convincing voice is not proof of identity.') : (quiz.retry || 'Review the red flags above and try again.')}</p>
              <button type="button" className="btn btn--ghost" onClick={() => { setPicks({}); setSubmitted(false) }}>Try again</button>
            </div>
          )}
        </form>
      )}
    </section>
  )
}
