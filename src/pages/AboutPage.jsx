import { useMeta, siteOrigin } from '../hooks/useMeta.js'
import { aboutJsonLd } from '../data/seo.js'
import PdfFlipbook from '../components/PdfFlipbook.jsx'
import './AboutPage.css'

export default function AboutPage() {
  const description = 'The mission, principles and editor of Offline Theory, an independent cybersecurity journal.'
  useMeta({
    title: 'About',
    description,
    jsonLd: aboutJsonLd({ url: `${siteOrigin()}/about/`, description }),
  })
  return (
    <div className="about">
      <PdfFlipbook />
    </div>
  )
}
