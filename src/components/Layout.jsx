import { useTranslation } from 'react-i18next'
import { Link, Outlet } from 'react-router'
import { useSite } from '../site'
import Navbar from './Navbar'
import Network from './Network'
import Footer from './Footer'
import MotionButton from './MotionButton'

export default function Layout() {
  const { t } = useTranslation()
  const { moving } = useSite()
  return (
    <div className={moving ? 'site' : 'site is-still'}>
      <a href="#main" className="skip-link">{t('navbar.skipToContent')}</a>
      <Network />
      <Navbar />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
    </div>
  )
}

// Opening of a detail page.
export function PageHead({ title, lead }) {
  const { t, i18n } = useTranslation()
  return (
    <section className="page-head">
      <div className="wrap">
        <div className="page-bar">
          <Link className="more" to={`/${i18n.language}`}>
            <span className="arrow" aria-hidden="true">←</span> {t('page.back')}
          </Link>
          <MotionButton />
        </div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  )
}
