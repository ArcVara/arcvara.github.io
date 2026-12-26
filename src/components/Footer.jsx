import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language || 'en'
  const legalLinks = [
    { label: t('footer.privacy'), to: `/${lang}/privacy-policy` },
    { label: t('footer.terms'), to: `/${lang}/terms` },
    { label: t('footer.dataRights'), to: `/${lang}/data-rights` },
  ]

  return (
    <footer className="bg-navy-dark text-white">
      <div className="wrap py-10 text-sm text-white/75">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <img
            src={`${import.meta.env.BASE_URL}arcvara_compact_transparent_white.svg`}
            alt="ArcVara"
            width="133"
            height="40"
            className="h-10 w-auto"
          />
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-white hover:underline">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <p className="mt-6">{t('footer.tagline')}</p>
        <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
          <span>{t('footer.copyright', { year: new Date().getFullYear() })}</span>
          <span>{t('footer.location')}</span>
          <span>{t('footer.statusLine')}</span>
        </p>
      </div>
    </footer>
  )
}
