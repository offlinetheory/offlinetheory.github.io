import { useMeta, siteOrigin } from '../hooks/useMeta.js'
import { aboutJsonLd } from '../data/seo.js'
import PdfFlipbook from '../components/PdfFlipbook.jsx'
import './AboutPage.css'

export default function AboutPage() {
  const description =
    'Jamiah McQuiller is the founder and editor of Offline Theory, an independent digital security journal. A cybersecurity professional in Flint, Michigan, she covers security, technology, and internet culture.'
  useMeta({
    title: 'About Jamiah McQuiller, Founder and Editor',
    description,
    image: 'https://jamiahmcquiller.github.io/images/Portfolio.jpeg',
    imageAlt: 'Jamiah McQuiller, founder and editor of Offline Theory',
    imageWidth: 6141,
    imageHeight: 4096,
    imageType: 'image/jpeg',
    jsonLd: aboutJsonLd({ url: `${siteOrigin()}/about/`, description }),
  })
  return (
    <div className="about">
      <h1 className="sr-only">About Jamiah McQuiller, founder and editor of Offline Theory</h1>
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
