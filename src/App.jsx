import { useState, useCallback, useLayoutEffect, useMemo, useRef } from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation, useNavigate, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { SiteContext, prefersStill } from './site'
import ErrorBoundary from './components/ErrorBoundary'
import Layout from './components/Layout'
import Rail from './components/Rail'
import { Hero, Problem, Solution, Findings, Modules, Frameworks, Coverage, Choices, Team, Contact } from './components/Sections'
import DemoModal from './components/DemoModal'
import ModulesPage from './pages/ModulesPage'
import CompliancePage from './pages/CompliancePage'
import CoveragePage from './pages/CoveragePage'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions'
import DataRights from './pages/DataRights'

const DETAIL_PAGES = ['modules', 'compliance', 'coverage']

function HomePage() {
  return (
    <>
      <Rail />
      <Hero />
      <Problem />
      <Solution />
      <Findings />
      <Modules />
      <Frameworks />
      <Coverage />
      <Choices />
      <Team />
      <Contact />
    </>
  )
}

function LanguageWrapper() {
  const { lang } = useParams()
  const navigate = useNavigate()
  const { pathname, hash, key } = useLocation()
  const { i18n } = useTranslation()
  const page = pathname.split('/')[2] || ''
  const shownPage = useRef(null)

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
  }, [lang])

  // Keep the browser tab title and the page description in step with the page and the language
  useLayoutEffect(() => {
    if (!['en', 'ar'].includes(lang)) return
    const t = i18n.getFixedT(lang)
    const detail = DETAIL_PAGES.includes(page)
    document.title = detail ? `${t(`${page}.page.title`)} | ArcVara` : t('meta.title')
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', detail ? t(`${page}.page.lead`) : t('meta.description'))
  }, [lang, page])

  // A link to a section goes to that section; another page opens at its top; a change of language stays in place.
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else if (shownPage.current !== null && shownPage.current !== page) window.scrollTo({ top: 0, behavior: 'instant' })
    shownPage.current = page
  }, [page, hash, key])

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
  const [moving, setMoving] = useState(() => !prefersStill())
  const openDemo = useCallback((kind) => {
    setVisitor(kind)
    setDemoOpen(true)
  }, [])
  const closeDemo = useCallback(() => setDemoOpen(false), [])
  const site = useMemo(() => ({ openDemo, moving, setMoving }), [openDemo, moving])

  return (
    <ErrorBoundary>
      <SiteContext value={site}>
        <BrowserRouter>
          <div className="min-h-screen bg-navy text-white">
            <Routes>
              <Route path="/:lang" element={<LanguageWrapper />}>
                <Route element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="modules" element={<ModulesPage />} />
                  <Route path="compliance" element={<CompliancePage />} />
                  <Route path="coverage" element={<CoveragePage />} />
                </Route>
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
      </SiteContext>
    </ErrorBoundary>
  )
}
