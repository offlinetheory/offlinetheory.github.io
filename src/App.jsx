import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import SectionPage from './pages/SectionPage.jsx'
import ArticlePage from './pages/ArticlePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ServicesPage from './pages/ServicesPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import ThreatMap from './pages/ThreatMap.jsx'
import SupportPage from './pages/SupportPage.jsx'
import DisclosurePage from './pages/DisclosurePage.jsx'
import WorkWithMePage from './pages/WorkWithMePage.jsx'
import WatchPage from './pages/WatchPage.jsx'
import WatchDetailPage from './pages/WatchDetailPage.jsx'
import DailySignalPage from './pages/DailySignalPage.jsx'
import NotFound from './pages/NotFound.jsx'
import LearnPage from './pages/LearnPage.jsx'
import VoltBot from './components/VoltBot/VoltBot.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  const isThreatMap = pathname.replace(/\/+$/, '') === '/threat-map'

  return (
    <div className={isThreatMap ? 'app-shell app-shell--threat-map' : 'app-shell'}>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollToTop />
      <Header />
      <main id="main" className="page" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<SectionPage slug="news" />} />
          <Route path="/news/page/:page" element={<SectionPage slug="news" />} />
          <Route path="/analysis" element={<SectionPage slug="analysis" />} />
          <Route path="/analysis/page/:page" element={<SectionPage slug="analysis" />} />
          <Route path="/tools" element={<SectionPage slug="tools" />} />
          <Route path="/tools/page/:page" element={<SectionPage slug="tools" />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/guides" element={<LearnPage legacy="guides" />} />
          <Route path="/guides/page/:page" element={<LearnPage legacy="guides" />} />
          <Route path="/awareness-training" element={<LearnPage legacy="awareness-training" />} />
          <Route path="/awareness-training/page/:page" element={<LearnPage legacy="awareness-training" />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/disclosure" element={<DisclosurePage />} />
          <Route path="/work-with-me" element={<WorkWithMePage />} />
          <Route path="/threat-map" element={<ThreatMap />} />
          <Route path="/watch" element={<WatchPage />} />
          <Route path="/watch/daily-signal" element={<DailySignalPage />} />
          <Route path="/watch/:cveId" element={<WatchDetailPage />} />
          <Route path="/article/:slug" element={<ArticlePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!['/','/news','/analysis','/tools','/learn','/guides','/awareness-training','/watch','/services'].includes(pathname.replace(/\/+$/,'') || '/') && <div className="page"><Footer /></div>}
      <VoltBot />
    </div>
  )
}
