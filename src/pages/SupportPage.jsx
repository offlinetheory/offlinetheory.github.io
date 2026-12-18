import { Link } from '../components/SlashLink.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useMeta } from '../hooks/useMeta.js'
import { TIP_JAR_URL, SHOP_URL } from '../data/monetization.js'
import './MoneyPages.css'

export default function SupportPage() {
  useMeta({
    title: 'Support',
    description: 'How OFFLINE THEORY pays for itself, and the ways to support independent security reporting.',
  })
  return (
    <div className="money">
      <PageHeader kicker="Support" title="Support" />
      <div className="money__body">
        <p>
          OFFLINE THEORY is an independent journal run by one editor. The site shows display ads through Google AdSense and does not use tracking pixels. Reading it is free, and every way of supporting it is optional.
        </p>

        <h2 className="label col-label">Ways to support the work</h2>
        <ul>
          <li>
            <strong>Subscribe.</strong> The weekly dispatch is free. Use the signup at the bottom of any page. A bigger list is the main thing that lets this publication keep going.
          </li>
          <li>
            <strong>Leave a tip.</strong> A one-time tip helps cover hosting and research time.
            {TIP_JAR_URL ? (
              <div className="money__block">
                <a className="btn" href={TIP_JAR_URL} target="_blank" rel="noopener noreferrer">Leave a tip</a>
              </div>
            ) : (
              <div className="money__soon">Tip link coming soon</div>
            )}
          </li>
          <li>
            <strong>Guides and checklists.</strong> Plain-language security guides and checklists, written by the editor.
            {SHOP_URL ? (
              <div className="money__block">
                <a className="btn" href={SHOP_URL} target="_blank" rel="noopener noreferrer">Browse the shop</a>
              </div>
            ) : (
              <div className="money__soon">Shop coming soon</div>
            )}
          </li>
          <li>
            <strong>Use our links when you buy.</strong> Some articles link to products with a tracked link marked as sponsored. If you buy through one, OFFLINE THEORY may earn a commission at no extra cost to you. See the <Link to="/disclosure">affiliate and sponsorship disclosure</Link>.
          </li>
          <li>
            <strong>Hire the editor.</strong> Technical writing and security documentation are available. See <Link to="/work-with-me">Work with me</Link>.
          </li>
        </ul>

        <h2 className="label col-label">What support does not buy</h2>
        <p>
          Tips, purchases and commissions do not change what gets covered or how. Vendors cannot pay for coverage or review copy. The <Link to="/disclosure">disclosure page</Link> sets out the rules.
        </p>
      </div>
    </div>
  )
}
