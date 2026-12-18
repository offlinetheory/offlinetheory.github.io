import { Link } from '../components/SlashLink.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useMeta } from '../hooks/useMeta.js'
import './MoneyPages.css'

export default function DisclosurePage() {
  useMeta({
    title: 'Affiliate and sponsorship disclosure',
    description: 'How OFFLINE THEORY earns money, which links are affiliate links, and the editorial rules that apply to them.',
  })
  return (
    <div className="money">
      <PageHeader kicker="Disclosure" title="Disclosure" />
      <div className="money__body">
        <p>
          This page explains how OFFLINE THEORY earns money and what that does and does not influence. It is a plain account, not legal advice.
        </p>

        <h2 className="label col-label">Affiliate links</h2>
        <p>
          Some articles, mostly in Tools and Guides, link to products with a tracked affiliate link. If you buy through one of those links, OFFLINE THEORY may earn a commission. It costs you nothing extra. These links are marked as sponsored in the page code, and each article that has them carries a note at the top and again near the product section.
        </p>
        <p>
          Today the commission relationship is with the Proton Partners Program, for Proton products. Where an article mentions other products without a commission, such as Bitwarden or 1Password, it links to them plainly or not at all.
        </p>

        <h2 className="label col-label">Editorial rules</h2>
        <ul>
          <li>Recommendations are made on the merits. A commission never moves a product up a list.</li>
          <li>When a better option pays nothing, the article says so and still recommends it.</li>
          <li>No vendor writes or edits our copy, and no vendor sees an article before it runs.</li>
          <li>We say when we did not test a product ourselves, and we name the sources we used.</li>
        </ul>

        <h2 className="label col-label">Sponsorships</h2>
        <p>
          OFFLINE THEORY does not currently run paid sponsorships. If that changes, sponsored content will be labelled as sponsored at the top, in plain words, and kept separate from reporting.
        </p>

        <h2 className="label col-label">Advertising</h2>
        <p>
          The site shows display ads through Google AdSense. See the <Link to="/privacy">privacy policy</Link> for what the site loads and collects.
        </p>

        <h2 className="label col-label">Tips and product sales</h2>
        <p>
          Money from tips or from guides the editor sells directly goes to running the publication. It does not come with any say over coverage. More on the <Link to="/support">Support page</Link>.
        </p>

        <h2 className="label col-label">Questions</h2>
        <p>
          Write to <a href="mailto:hello@offlinetheory.org">hello@offlinetheory.org</a>.
        </p>
      </div>
    </div>
  )
}
