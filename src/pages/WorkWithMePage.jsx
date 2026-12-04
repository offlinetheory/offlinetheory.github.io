import PageHeader from '../components/PageHeader.jsx'
import { useMeta } from '../hooks/useMeta.js'
import { HIRE_EMAIL, SPONSOR_KIT } from '../data/monetization.js'
import './MoneyPages.css'

export default function WorkWithMePage() {
  useMeta({
    title: 'Work with me',
    description: 'Technical writing and security documentation from the editor of OFFLINE THEORY.',
  })
  const subject = encodeURIComponent('Work with OFFLINE THEORY')
  return (
    <div className="money">
      <PageHeader kicker="Work with me" title="Work with me" />
      <div className="money__body">
        <p>
          Jamiah McQuiller is the editor of OFFLINE THEORY, CompTIA Security+ certified, and finishing an M.S. in Cybersecurity at the University of Michigan-Flint. I take a small number of outside writing projects.
        </p>

        <h2 className="label col-label">What I can write</h2>
        <ul>
          <li><strong>Security explainers and how-tos.</strong> Plain-language articles for a customer or staff audience.</li>
          <li><strong>Vulnerability and patch-management documentation.</strong> Procedures, checklists and one-page guides for small teams.</li>
          <li><strong>Awareness and training material.</strong> Short guides on phishing, social engineering and ransomware recovery.</li>
          <li><strong>Breach and incident write-ups.</strong> Sourced summaries for a newsletter or blog.</li>
        </ul>

        <h2 className="label col-label">How it works</h2>
        <p>
          Send a short note on what you need, who it is for, and your deadline. I reply with a scope and a fixed price before any work starts. Everything I write is checked against primary sources, and I do not write vendor copy that I would not publish under my own name.
        </p>
        <p>
          <a className="btn" href={`mailto:${HIRE_EMAIL}?subject=${subject}`}>Email a project brief</a>
        </p>
        {SPONSOR_KIT && (
          <p>
            Interested in sponsoring the newsletter? <a href={SPONSOR_KIT} target="_blank" rel="noopener noreferrer">Read the media kit</a>.
          </p>
        )}
      </div>
    </div>
  )
}
