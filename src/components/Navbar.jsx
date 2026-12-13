import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Navbar({ onDemoClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: t('navbar.platform'), href: '#solution' },
    { label: t('navbar.modules'), href: '#modules' },
    { label: t('navbar.compliance'), href: '#compliance' },
    { label: t('navbar.team'), href: '#team' },
  ]

  const nextLang = i18n.language === 'en' ? 'ar' : 'en'

  const toggleLang = () => {
    const current = i18n.language
    const newPath = location.pathname.replace(`/${current}`, `/${nextLang}`)
    navigate(newPath)
  }

  const langButtonClass =
    'text-sm font-medium border border-arc-blue-light/50 rounded-full px-3.5 py-1.5 text-white/80 hover:text-white hover:border-vara-teal transition-colors'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-navy/95 backdrop-blur-md border-b border-arc-blue/20 shadow-lg'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-16" aria-label={t('navbar.platform')}>
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 rounded-md" aria-label={t('navbar.homeLabel')}>
          <img
            src={`${import.meta.env.BASE_URL}arcvara_compact_transparent_white.svg`}
            alt="ArcVara"
            width="133"
            height="40"
            className="h-10 w-auto"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 hover:text-vara-teal transition-colors duration-200 font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + Language switcher */}
        <div className="hidden md:flex items-center gap-3">
          <button onClick={toggleLang} className={langButtonClass} lang={nextLang}>
            {t('navbar.switchLang')}
          </button>
          <button onClick={onDemoClick} className="btn-primary text-sm py-2 px-5">
            {t('navbar.registerInterest')}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white/80 hover:text-white p-2 -me-2 rounded-md"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t('navbar.menuLabel')}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="md:hidden bg-navy-mid border-t border-arc-blue/15">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/85 hover:text-vara-teal transition-colors text-base font-medium py-1"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <button
                onClick={() => { setMenuOpen(false); toggleLang() }}
                className={langButtonClass}
                lang={nextLang}
              >
                {t('navbar.switchLang')}
              </button>
              <button
                onClick={() => { setMenuOpen(false); onDemoClick() }}
                className="btn-primary text-sm py-2.5"
              >
                {t('navbar.registerInterest')}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
