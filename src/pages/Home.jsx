import { Link } from '../components/SlashLink.jsx'
import { useMeta } from '../hooks/useMeta.js'
import chair from '../assets/images/home-pink-chair.png'
import './Home.css'

export default function Home() {
  useMeta({})
  return (
    <section className="home-poster" aria-label="Offline Theory">
      <h1 className="home-poster__title"><span>Offline</span><span>Theory</span></h1>
      <img className="home-poster__chair" src={chair} alt="Pink furry chair" />
      <p className="home-poster__dispatch">
        <strong>Stay offline, in the know.</strong>
        <span>A weekly dispatch on security, tech, and the internet.</span>
      </p>
      <Link className="home-poster__explore" to="/news">Explore Collection</Link>
    </section>
  )
}
