import plug300 from '../assets/images/object-plug-300.png'
import wordmark960 from '../assets/images/object-wordmark-960.png'
import wordmark1440 from '../assets/images/object-wordmark-1440.png'
import wordmark2097 from '../assets/images/object-wordmark-2097.png'
import './ObjectHero.css'

const wordmarkSrcSet = `${wordmark960} 960w, ${wordmark1440} 1440w, ${wordmark2097} 2097w`

/**
 * The Object: the approved ceramic-glaze homepage hero.
 * The existing site header and tabs remain above it, unchanged.
 */
export default function ObjectHero() {
  return (
    <section className="object-hero" aria-labelledby="object-hero-title">
      <h1 id="object-hero-title" className="sr-only">Offline Theory</h1>

      <div className="object-hero__head">
        <p className="object-hero__sig">Disconnect from the noise.</p>
        <div className="object-hero__journal-id">
          <p className="object-hero__kicker">An independent cybersecurity journal</p>
          <a className="object-hero__cta" href="#home-journal">
            Read the journal <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <span className="object-hero__side object-hero__side--left" aria-hidden="true">Ceramic glaze</span>
      <span className="object-hero__side object-hero__side--right" aria-hidden="true">Offline Theory</span>
      <div className="object-hero__shadow" aria-hidden="true" />

      <div className="object-hero__plug-wrap" aria-hidden="true">
        <img
          src={plug300}
          width="300"
          height="1190"
          alt=""
          fetchpriority="high"
          loading="eager"
          decoding="async"
        />
        <span className="object-hero__drip object-hero__drip--left" />
        <span className="object-hero__drip object-hero__drip--right" />
      </div>

      <div className="object-hero__wordmark-wrap">
        <img
          src={wordmark1440}
          srcSet={wordmarkSrcSet}
          sizes="(max-width: 700px) 96vw, 95vw"
          width="2097"
          height="276"
          alt="OFFLINE THEORY"
          fetchpriority="high"
          loading="eager"
          decoding="async"
        />
        <span className="object-hero__sheen" aria-hidden="true">
          <img
            src={wordmark1440}
            srcSet={wordmarkSrcSet}
            sizes="(max-width: 700px) 96vw, 95vw"
            width="2097"
            height="276"
            alt=""
            decoding="async"
          />
        </span>
      </div>

      <span className="object-hero__ripple object-hero__ripple--left" aria-hidden="true" />
      <span className="object-hero__ripple object-hero__ripple--right" aria-hidden="true" />
      <p className="object-hero__tag">
        <span className="object-hero__kicker">Security beyond the surface</span>
      </p>
    </section>
  )
}
