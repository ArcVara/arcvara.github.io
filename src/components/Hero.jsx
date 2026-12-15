import { useTranslation } from 'react-i18next'
import GraphBackground from './GraphBackground'

export default function Hero({ onDemoClick }) {
  const { t } = useTranslation()
  const stats = t('hero.stats', { returnObjects: true })

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-navy"
    >
      <div className="absolute inset-0 bg-grid" />
      <GraphBackground />
      <div
        className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #0D1F3C, transparent)' }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 bg-vara-teal/10 border border-vara-teal/35 rounded-full px-3.5 sm:px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-vara-teal" />
              <span className="text-vara-teal text-xs font-semibold uppercase tracking-[0.16em] rtl:text-[13px] sm:rtl:text-sm">
                {t('hero.badge')}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[2.75rem] xl:text-[3.5rem] font-bold leading-[1.12] sm:leading-none tracking-tight mb-7 text-balance">
              <span className="text-white">{t('hero.headline1')}</span>
              <br />
              <span className="text-gradient">{t('hero.headline2')}</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-white/75 max-w-2xl mb-10 leading-relaxed md:leading-7">
              {t('hero.subheadline')}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={onDemoClick} className="btn-primary text-base px-8 py-4">
                {t('hero.ctaRegister')}
                <svg className="w-5 h-5 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <a href="#solution" className="btn-secondary text-base px-8 py-4">
                {t('hero.ctaHow')}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Brand mark, decorative */}
          <div className="hidden lg:flex lg:col-span-4 justify-center" aria-hidden="true">
            <div className="relative w-[340px] h-[340px]">
              <div className="absolute inset-0 rounded-full border border-arc-blue/20" />
              <div className="absolute inset-9 rounded-full border border-arc-blue/25" />
              <div
                className="absolute inset-[4.5rem] rounded-full border border-vara-teal/30"
                style={{ background: 'radial-gradient(circle, rgba(0,194,203,0.10) 0%, rgba(13,31,60,0.6) 70%)' }}
              />
              <img
                src={`${import.meta.env.BASE_URL}arcvara_icon_transparent.svg`}
                alt=""
                className="absolute inset-0 m-auto w-44 h-44"
              />
            </div>
          </div>
        </div>

        {/* Stats row */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-14">
          {stats.map((stat) => {
            const isNumber = /^[0-9]+$/.test(stat.value)
            return (
              <div
                key={stat.label}
                className="flex flex-col-reverse justify-end rounded-xl border border-arc-blue/20 bg-navy-card/70 backdrop-blur-xs px-5 py-4"
              >
                <dt className="text-sm text-white/70 mt-1 leading-snug">{stat.label}</dt>
                <dd className={`font-bold text-vara-teal ${isNumber ? 'text-3xl' : 'text-lg leading-tight py-1 lg:text-xl lg:leading-9 lg:py-0'}`}>{stat.value}</dd>
              </div>
            )
          })}
        </dl>

        <p className="mt-5 text-sm text-white/65 max-w-3xl leading-relaxed">
          {t('hero.statusNote')}
        </p>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #0D1F3C, transparent)' }}
      />
    </section>
  )
}
