import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router'

const SECTION_LINKS = [
  ['platform', 'solution'],
  ['modules', 'modules'],
  ['compliance', 'compliance'],
  ['coverage', 'coverage'],
  ['team', 'team'],
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const lang = i18n.language
  const nextLang = lang === 'en' ? 'ar' : 'en'
  const close = () => setMenuOpen(false)

  const switchLang = () => {
    close()
    navigate(location.pathname.replace(`/${lang}`, `/${nextLang}`))
  }

  const links = (
    <>
      {SECTION_LINKS.map(([key, id]) => (
        <Link key={key} to={`/${lang}#${id}`} onClick={close}>{t(`navbar.${key}`)}</Link>
      ))}
      <button type="button" onClick={switchLang} lang={nextLang}>{t('navbar.switchLang')}</button>
      <a className="btn-primary" href="#contact" onClick={close}>{t('navbar.registerInterest')}</a>
    </>
  )

  return (
    <header className="navbar">
      <nav className="wrap" aria-label={t('navbar.navLabel')}>
        <Link to={`/${lang}`} className="navbar-logo" aria-label={t('navbar.homeLabel')} onClick={close}>
          <img src={`${import.meta.env.BASE_URL}arcvara_compact_transparent_white.svg`} alt="ArcVara" width="133" height="40" />
        </Link>
        <div className="navbar-links">{links}</div>
        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t('navbar.menuLabel')}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </nav>
      {menuOpen && <div id="mobile-menu" className="wrap navbar-menu">{links}</div>}
    </header>
  )
}
