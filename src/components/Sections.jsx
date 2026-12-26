import { useTranslation } from 'react-i18next'
import Tx from './Tx'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../config/contact'

const SHOTS = [
  { file: 'shots/score.webp', width: 1800, height: 570, wide: true },
  { file: 'shots/finding.webp', width: 710, height: 455 },
  { file: 'shots/reach.webp', width: 1360, height: 455, wide: true, focus: '26% 0' },
  { file: 'shots/controls.webp', width: 1800, height: 582, wide: true },
]

export function Problem() {
  const { t } = useTranslation()
  return (
    <section className="py-20 lg:py-28">
      <div className="wrap grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-14">
        <h2 className="heading">{t('problem.title')}</h2>
        <div className="space-y-5 text-lg leading-relaxed max-w-[42rem]">
          <p>{t('problem.body')}</p>
          <p>{t('problem.body2')}</p>
        </div>
      </div>
    </section>
  )
}

export function Product() {
  const { t } = useTranslation()
  const shots = t('product.shots', { returnObjects: true })
  return (
    <section id="product" className="py-20 lg:py-28 bg-mist">
      <div className="wrap">
        <h2 className="heading max-w-[40rem]">{t('product.title')}</h2>
        <p className="mt-4 text-lg leading-relaxed text-slate-ink max-w-[42rem]">{t('product.sub')}</p>
        <div className="mt-12 grid gap-y-14">
          {shots.map((shot, i) => (
            <figure key={shot.title} className={SHOTS[i].wide ? '' : 'lg:grid lg:grid-cols-[7fr_5fr] lg:gap-10 lg:items-center'}>
              <div className={`shot ${SHOTS[i].wide ? 'shot-wide' : ''}`}>
                <img
                  src={`${import.meta.env.BASE_URL}${SHOTS[i].file}`}
                  alt={shot.alt}
                  width={SHOTS[i].width}
                  height={SHOTS[i].height}
                  style={{ objectPosition: SHOTS[i].focus }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="mt-5 max-w-[42rem]">
                <h3 className="text-xl font-semibold">{shot.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-ink">{shot.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Frameworks() {
  const { t } = useTranslation()
  const rows = t('frameworks.rows', { returnObjects: true })
  return (
    <section className="py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
        <div>
          <h2 className="heading">{t('frameworks.title')}</h2>
          <p className="mt-4 text-lg leading-relaxed">{t('frameworks.body')}</p>
          <p className="mt-4 leading-relaxed text-slate-ink">{t('frameworks.note')}</p>
        </div>
        <table className="w-full text-start self-start">
          <thead>
            <tr className="text-sm text-slate-ink border-b border-navy/30">
              <th scope="col" className="cell font-medium">{t('frameworks.colFramework')}</th>
              <th scope="col" className="cell font-medium">{t('frameworks.colOwner')}</th>
              <th scope="col" className="cell font-medium text-end">{t('frameworks.colControls')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, owner, count]) => (
              <tr key={name} className="border-b border-navy/15">
                <th scope="row" className="cell font-semibold"><bdi dir="ltr">{name}</bdi></th>
                <td className="cell text-slate-ink">{owner}</td>
                <td className="cell text-end text-2xl font-bold tabular-nums">{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function Status() {
  const { t } = useTranslation()
  const principles = t('status.principles', { returnObjects: true })
  return (
    <section id="status" className="py-20 lg:py-28 bg-mist">
      <div className="wrap">
        <h2 className="heading max-w-[40rem]">{t('status.title')}</h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-14">
          {['today', 'next'].map((key) => (
            <div key={key}>
              <h3 className="text-xl font-semibold">{t(`status.${key}Title`)}</h3>
              <ul className={`mt-4 border-t-2 ${key === 'today' ? 'border-arc-blue' : 'border-dashed border-navy/40'}`}>
                {t(`status.${key}`, { returnObjects: true }).map((line) => (
                  <li key={line} className="py-3.5 border-b border-navy/15 leading-relaxed">{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="mt-16 text-xl font-semibold">{t('status.principlesTitle')}</h3>
        <dl className="mt-5 grid gap-8 md:grid-cols-3">
          {principles.map(([title, body]) => (
            <div key={title}>
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-1.5 leading-relaxed text-slate-ink">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Team() {
  const { t } = useTranslation()
  const expertise = t('team.expertise', { returnObjects: true })
  const credentials = t('team.credentials', { returnObjects: true })
  return (
    <section id="team" className="py-20 lg:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
        <div>
          <h2 className="heading">{t('team.title')}</h2>
          <p className="mt-5 text-lg leading-relaxed">{t('team.subtitle')}</p>
          <p className="mt-5 font-semibold">{t('team.tagline')}</p>
        </div>
        <div>
          {expertise.map((item) => (
            <div key={item.area} className="py-5 first:pt-0 border-b border-navy/15">
              <h3 className="text-lg font-semibold">{item.area}</h3>
              <p className="mt-2 leading-relaxed text-slate-ink">{item.description}</p>
            </div>
          ))}
          <h3 className="mt-6 font-semibold">{t('team.credentialsLabel')}</h3>
          <ul className="mt-2 leading-relaxed text-slate-ink sm:columns-2 gap-8">
            {credentials.map((c) => <li key={c} className="break-inside-avoid py-0.5">{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Contact({ onInvestorClick, onItClick }) {
  const { t } = useTranslation()
  return (
    <section id="contact" className="py-20 lg:py-28 bg-navy text-white">
      <div className="wrap">
        <h2 className="heading">{t('contact.title')}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-14">
          <div className="flex flex-col items-start">
            <h3 className="text-xl font-semibold">{t('contact.investorTitle')}</h3>
            <p className="mt-3 mb-6 leading-relaxed text-white/80">{t('contact.investorBody')}</p>
            <button type="button" onClick={onInvestorClick} className="btn-primary mt-auto">{t('contact.investorButton')}</button>
          </div>
          <div className="flex flex-col items-start">
            <h3 className="text-xl font-semibold">{t('contact.itTitle')}</h3>
            <p className="mt-3 mb-6 leading-relaxed text-white/80">{t('contact.itBody')}</p>
            <button type="button" onClick={onItClick} className="btn-secondary mt-auto">{t('contact.itButton')}</button>
          </div>
        </div>
        <p className="mt-14 pt-6 border-t border-white/20 flex flex-wrap gap-x-6 gap-y-2">
          <span className="text-white/80">{t('contact.direct')}</span>
          <a href={`mailto:${CONTACT_EMAIL}`} className="ltr-inline text-vara-teal hover:underline break-all">{CONTACT_EMAIL}</a>
          <a href={CONTACT_PHONE_HREF} className="ltr-inline text-vara-teal hover:underline">{CONTACT_PHONE_DISPLAY}</a>
        </p>
      </div>
    </section>
  )
}
