import { useState, useCallback, useLayoutEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet, useParams, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import ErrorBoundary from './components/ErrorBoundary'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Problem, Product, Frameworks, Status, Team, Contact } from './components/Sections'
import DemoModal from './components/DemoModal'
import Footer from './components/Footer'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions'
import DataRights from './pages/DataRights'

function HomePage({ onContact }) {
  const { t } = useTranslation()
  const asInvestor = () => onContact('investor')
  const asIt = () => onContact('')
  return (
    <>
      <a href="#main" className="skip-link">{t('navbar.skipToContent')}</a>
      <Navbar />
      <main id="main" className="bg-white text-navy">
        <Hero onInvestorClick={asInvestor} />
        <Problem />
        <Product />
        <Frameworks />
        <Status />
        <Team />
        <Contact onInvestorClick={asInvestor} onItClick={asIt} />
      </main>
      <Footer />
    </>
  )
}

function LanguageWrapper() {
  const { lang } = useParams()
  const navigate = useNavigate()
  const { i18n } = useTranslation()

  useLayoutEffect(() => {
    const valid = ['en', 'ar']
    if (!valid.includes(lang)) {
      const saved = localStorage.getItem('arcvara-lang') || 'en'
      navigate(`/${saved}`, { replace: true })
      return
    }
    i18n.changeLanguage(lang)
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    localStorage.setItem('arcvara-lang', lang)

    // Keep the browser tab title and the page description in the chosen language
    const t = i18n.getFixedT(lang)
    document.title = t('meta.title')
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
  }, [lang])

  if (!['en', 'ar'].includes(lang)) return null
  return <Outlet />
}

function RootRedirect() {
  const saved = localStorage.getItem('arcvara-lang') || 'en'
  return <Navigate to={`/${saved}`} replace />
}

export default function App() {
  const [demoOpen, setDemoOpen] = useState(false)
  const [visitor, setVisitor] = useState('')
  const openDemo = useCallback((kind) => {
    setVisitor(kind)
    setDemoOpen(true)
  }, [])
  const closeDemo = useCallback(() => setDemoOpen(false), [])

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <div className="min-h-screen bg-navy text-white">
          <Routes>
            <Route path="/:lang" element={<LanguageWrapper />}>
              <Route index element={<HomePage onContact={openDemo} />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="terms" element={<TermsConditions />} />
              <Route path="data-rights" element={<DataRights />} />
            </Route>
            <Route path="/" element={<RootRedirect />} />
            <Route path="*" element={<RootRedirect />} />
          </Routes>
          <DemoModal open={demoOpen} visitor={visitor} onClose={closeDemo} />
        </div>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
