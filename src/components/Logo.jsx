import { Link } from './SlashLink.jsx'
import logoUrl from '../assets/images/logo.svg'
import './Logo.css'

/** The supplied OFFLINE THEORY wordmark (split OFFLINE, intact THEORY, cord and unplugged plug), vectorised. */
export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" aria-label="Offline Theory, home" onClick={onClick}>
      <img src={logoUrl} alt="OFFLINE THEORY" width="2097" height="229" />
    </Link>
  )
}
