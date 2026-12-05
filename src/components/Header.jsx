import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import SearchDialog from './SearchDialog.jsx'
import { SearchIcon, CloseIcon } from './Icons.jsx'
import { NAV } from '../data/nav.js'
import './Header.css'


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()

  // Theme: a saved manual choice wins; otherwise follow the device setting
  // (CSS prefers-color-scheme). null = System.
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('offline-theory-theme')
      if (saved === 'dark' || saved === 'light') return saved
    } catch (e) {}
    return null
  })
  const [systemDark, setSystemDark] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const effective = theme ?? (systemDark ? 'dark' : 'light')

  useEffect(() => {
    const root = document.documentElement
    if (theme) {
      root.setAttribute('data-theme', theme)
      try { localStorage.setItem('offline-theory-theme', theme) } catch (e) {}
    } else {
      root.removeAttribute('data-theme')
    }
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', effective === 'dark' ? '#141311' : '#F7F5F0')
  }, [theme, effective])

  useEffect(() => { setMenuOpen(false); setSearchOpen(false) }, [location.pathname, location.search])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '/' && !/input|textarea/i.test(document.activeElement?.tagName || '')) {
        e.preventDefault(); setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="site-header page">
      <div className="site-header__bar">
        <Logo />
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} id="site-nav" aria-label="Primary">
          <ul>
            {NAV.map((item) => (
              <li key={item.to}>
                {item.external ? (
                  <a href={item.to}>{item.label}</a>
                ) : (
                  <NavLink to={item.to} className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__actions">
          <button
            type="button"
            className="icon-btn theme-btn"
            onClick={() => setTheme(effective === 'dark' ? 'light' : 'dark')}
            aria-label={effective === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={effective === 'dark'}
          >
            {effective === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button type="button" className="icon-btn search-btn" onClick={() => setSearchOpen(true)} aria-label="Search" aria-haspopup="dialog">
            <SearchIcon />
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <CloseIcon /> : <span className="menu-btn__lines" aria-hidden="true" />}
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
      <hr className="rule" />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  )
}
