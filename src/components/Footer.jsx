import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../config/contact'

export default function Footer({ onDemoClick }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'

  const platformLinks = t('footer.platformLinks', { returnObjects: true })
  const companyLinks = t('footer.companyLinks', { returnObjects: true })

  const footerLinks = [
    {
      title: t('footer.platform'),
      links: platformLinks.map((label) => ({ label, href: '#modules' })),
    },
    {
      title: t('footer.company'),
      links: [
        { label: companyLinks[0], href: '#solution' },
        { label: companyLinks[1], href: '#team' },
        { label: companyLinks[2], href: '#compliance' },
        { label: companyLinks[3], href: '#integrations' },
      ],
    },
    {
      title: t('footer.contact'),
      links: [
        { label: t('footer.registerInterest'), isDemo: true },
        { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, ltr: true },
        { label: CONTACT_PHONE_DISPLAY, href: CONTACT_PHONE_HREF, ltr: true },
        { label: t('footer.location') },
      ],
    },
  ]

  const legalLinks = [
    { label: t('footer.privacy'), to: `/${lang}/privacy-policy` },
    { label: t('footer.terms'), to: `/${lang}/terms` },
    { label: t('footer.dataRights'), to: `/${lang}/data-rights` },
  ]

  const linkClass = 'text-white/70 text-sm hover:text-white transition-colors'

  return (
    <footer className="bg-navy-dark border-t border-arc-blue/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12">
          <div>
            <img
              src={`${import.meta.env.BASE_URL}arcvara_compact_transparent_white.svg`}
              alt="ArcVara"
              width="133"
              height="40"
              className="h-10 w-auto mb-4"
            />
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {t('footer.tagline')}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-vara-teal hover:text-vara-teal-light transition-colors text-sm font-medium"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {t('footer.getInTouch')}
            </a>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <div className="text-white font-semibold text-sm mb-4">{section.title}</div>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    {link.isDemo ? (
                      <button
                        onClick={onDemoClick}
                        className="text-vara-teal text-sm font-medium hover:text-vara-teal-light transition-colors text-start"
                      >
                        {link.label}
                      </button>
                    ) : link.href ? (
                      <a href={link.href} className={`${linkClass} ${link.ltr ? 'ltr-inline break-all' : ''}`}>
                        {link.label}
                      </a>
                    ) : (
                      <span className="text-white/70 text-sm">{link.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-arc-blue/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-xs rtl:text-sm">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-white/65 text-xs rtl:text-sm hover:text-white transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-vara-teal" />
            <span className="text-white/65 text-xs rtl:text-sm">{t('footer.statusLine')}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
