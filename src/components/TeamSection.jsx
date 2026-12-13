import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import { getIcon } from './icons'

const expertiseIcons = ['building', 'bulb', 'cloud']

export default function TeamSection() {
  const { ref, visible } = useScrollReveal()
  const { t } = useTranslation()
  const expertise = t('team.expertise', { returnObjects: true })
  const credentials = t('team.credentials', { returnObjects: true })

  return (
    <section id="team" className="py-20 md:py-28 bg-navy-dark relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] max-w-full h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(26,127,173,0.07) 0%, transparent 70%)' }}
      />

      <div ref={ref} className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 animate-on-scroll ${visible ? 'visible' : ''}`}>
        <SectionHeader
          label={t('team.sectionLabel')}
          title1={t('team.title1')}
          titleGrad={t('team.titleGrad')}
          subtitle={t('team.subtitle')}
          subtitleWidth="max-w-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {expertise.map((item, i) => (
            <div key={i} className="card-dark">
              <div className="icon-tile mb-5">{getIcon(expertiseIcons[i], 'w-7 h-7')}</div>
              <h3 className="card-title mb-3">{item.area}</h3>
              <p className="card-text">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="border border-arc-blue/20 rounded-2xl px-6 md:px-8 py-7 bg-navy-card/60 backdrop-blur-sm">
          <div className="text-xs text-white/65 font-semibold uppercase tracking-widest text-center mb-5 rtl:text-sm">
            {t('team.credentialsLabel')}
          </div>
          <ul className="flex flex-wrap justify-center gap-2.5">
            {credentials.map((cred, i) => (
              <li
                key={i}
                className="text-xs md:text-sm px-3.5 py-1.5 rounded-full border border-arc-blue/35 text-white/85 bg-arc-blue/10"
              >
                {cred}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-center text-white/65 text-sm">{t('team.tagline')}</p>
      </div>
    </section>
  )
}
