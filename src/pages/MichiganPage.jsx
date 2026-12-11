import { getArticle } from '../data/articles.js'
import { MICHIGAN_ANGLES, MICHIGAN_PAGE, MICHIGAN_STORIES } from '../data/michigan.js'
import PageHeader from '../components/PageHeader.jsx'
import ArticleRow from '../components/ArticleRow.jsx'
import Newsletter from '../components/Newsletter.jsx'
import { Link } from '../components/SlashLink.jsx'
import { useMeta, siteOrigin } from '../hooks/useMeta.js'
import { michiganJsonLd, pageTitle } from '../data/seo.js'
import './SectionPage.css'

const pick = (slugs) => slugs.map(getArticle).filter((a) => a && !a.hideFromSection)

/** Michigan coverage hub. Same layout and styles as the section pages. */
export default function MichiganPage() {
  const stories = pick(MICHIGAN_STORIES)
  const angles = pick(MICHIGAN_ANGLES)
  const p = MICHIGAN_PAGE
  const pageUrl = `${siteOrigin()}/${p.route}/`
  useMeta({
    title: p.seoTitle,
    description: p.seoDescription,
    jsonLd: michiganJsonLd({
      name: pageTitle(p.seoTitle),
      description: p.seoDescription,
      url: pageUrl,
      items: [...stories, ...angles].map((a) => ({ url: `${siteOrigin()}/article/${a.slug}/`, name: a.title })),
    }),
  })

  return (
    <div className="section-page section-page--michigan">
      <PageHeader kicker={`${p.kicker} / ${stories.length + angles.length} stories`} title={p.title} description={p.description} />

      <div className="section-page__layout">
        <div className="section-page__list">
          <h2 className="label col-label">Michigan stories</h2>
          {stories.map((a, i) => <ArticleRow key={a.slug} article={a} index={i + 1} headingLevel={3} />)}
          <h2 className="label col-label">With a section for Michigan readers</h2>
          {angles.map((a, i) => <ArticleRow key={a.slug} article={a} index={stories.length + i + 1} headingLevel={3} />)}
        </div>

        <aside className="section-page__aside" aria-label="Michigan extras">
          <section>
            <h2 className="label col-label">Editor&rsquo;s note</h2>
            <p className="aside-quote">
              OFFLINE THEORY is edited in Flint. When a breach or outage reaches Michigan, we say what it means here.
            </p>
            <p className="aside-note">
              For exploited vulnerabilities to patch now, see <Link to="/watch">The Watch</Link>.
            </p>
          </section>
        </aside>
      </div>

      <div className="section-page__newsletter"><Newsletter compact /></div>
    </div>
  )
}
