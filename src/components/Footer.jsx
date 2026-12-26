import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../config/contact'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const home = `/${i18n.language}`
  const columns = [
    [t('footer.platform'), [
      [t('navbar.modules'), `${home}/modules`],
      [t('navbar.compliance'), `${home}/compliance`],
      [t('navbar.coverage'), `${home}/coverage`],
    ]],
    [t('footer.company'), [
      [t('footer.home'), home],
      [t('navbar.team'), `${home}#team`],
      [t('navbar.registerInterest'), `${home}#contact`],
    ]],
  ]
  const legal = [
    [t('footer.privacy'), `${home}/privacy-policy`],
    [t('footer.terms'), `${home}/terms`],
    [t('footer.dataRights'), `${home}/data-rights`],
  ]

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-columns">
          <div>
            <img src={`${import.meta.env.BASE_URL}arcvara_compact_transparent_white.svg`} alt="ArcVara" width="133" height="40" />
            <p className="soft small">{t('footer.tagline')}</p>
          </div>
          {columns.map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>{links.map(([label, to]) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
            </div>
          ))}
          <div>
            <h2>{t('footer.contact')}</h2>
            <ul>
              <li><a className="ltr-inline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a className="ltr-inline" href={CONTACT_PHONE_HREF}>{CONTACT_PHONE_DISPLAY}</a></li>
              <li>{t('footer.location')}</li>
            </ul>
          </div>
        </div>
        <div className="footer-line">
          <span>{t('footer.copyright', { year: new Date().getFullYear() })}</span>
          {legal.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
          <span>{t('footer.statusLine')}</span>
        </div>
      </div>
    </footer>
  )
}
