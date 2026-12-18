import { Link } from './SlashLink.jsx'
import { NAV } from '../data/nav.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <nav aria-label="Footer">
        <ul>
          {NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
          <li><Link to="/search">Search</Link></li>
          <li><Link to="/support">Support</Link></li>
          <li><Link to="/work-with-me">Work with me</Link></li>
          <li><Link to="/disclosure">Disclosure</Link></li>
          <li><Link to="/privacy">Privacy</Link></li>
          <li><a href="https://www.linkedin.com/company/offlinetheory/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        </ul>
      </nav>
      <p>&copy; 2026 <Link to="/" className="site-footer__home">Offline Theory</Link>. An independent publication.</p>
    </footer>
  )
}
