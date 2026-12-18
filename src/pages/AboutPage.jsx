import { useMeta, siteOrigin } from '../hooks/useMeta.js'
import { aboutJsonLd } from '../data/seo.js'
import PdfFlipbook from '../components/PdfFlipbook.jsx'
import './AboutPage.css'

export default function AboutPage() {
  // Same title and description the build writes into about/index.html.
  const description =
    'The mission, principles and editor of Offline Theory, an independent cybersecurity journal.'
  useMeta({
    exactTitle: 'About Offline Theory',
    description,
    image: 'https://jamiahmcquiller.github.io/images/Portfolio.jpeg',
    imageAlt: 'Jamiah McQuiller, founder and editor of Offline Theory',
    jsonLd: aboutJsonLd({ url: `${siteOrigin()}/about/`, description }),
  })
  return (
    <div className="about">
      <h1 className="sr-only">About Offline Theory</h1>
      <p className="sr-only">
        Offline Theory is an independent digital security journal founded and edited by
        Jamiah McQuiller, a cybersecurity professional, technologist, and storyteller in
        Flint, Michigan, exploring the intersection of security, technology, and internet
        culture. The masthead below presents the mission, principles, and editor of the
        publication.
      </p>
      <PdfFlipbook />
    </div>
  )
}
