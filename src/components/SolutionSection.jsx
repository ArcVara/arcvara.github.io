import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import StatusTag from './StatusTag'
import Tx from './Tx'
import { getIcon } from './icons'

const pillarIcons = ['link', 'upload', 'bulb', 'lock']

export default function SolutionSection() {
  const { ref, visible } = useScrollReveal()
  const { t } = useTranslation()
  const pillars = t('solution.pillars', { returnObjects: true })
  const chain = t('solution.chain', { returnObjects: true })
  const last = chain.length - 1

  return (
    <section id="solution" className="py-20 md:py-28 bg-navy relative overflow-hidden">
      <div
        className="absolute top-0 end-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,194,203,0.06) 0%, transparent 70%)' }}
      />

      <div ref={ref} className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 animate-on-scroll ${visible ? 'visible' : ''}`}>
        <SectionHeader
          label={t('solution.sectionLabel')}
          title1={t('solution.title1')}
          titleGrad={t('solution.titleGrad')}
          subtitle={t('solution.subtitle')}
          subtitleWidth="max-w-3xl"
        />

        <div className="relative bg-navy-card border border-arc-blue/20 rounded-2xl p-6 md:p-10 mb-14 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="relative z-10">
            {/* The chain from capabilities to evidence */}
            <ol className="flex flex-col lg:grid lg:grid-cols-6 lg:gap-x-8">
              {chain.map((step, i) => (
                <li key={i} className="relative flex flex-col items-center min-w-0">
                  <div
                    className={`w-full h-full flex flex-col items-center justify-center text-center rounded-xl border px-3 py-4 ${
                      i === last
                        ? 'border-vara-teal/60 bg-vara-teal/10'
                        : 'border-arc-blue/35 bg-arc-blue/10'
                    }`}
                  >
                    <span className={`text-xs font-semibold tabular-nums mb-1 ${i === last ? 'text-vara-teal' : 'text-arc-blue-pale'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-semibold text-white leading-snug">{step}</span>
                  </div>
                  {i < last && (
                    <span className="text-vara-teal my-1.5 lg:my-0 lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:-end-[1.625rem]">
                      {getIcon('arrow', 'w-5 h-5 rotate-90 lg:rotate-0 lg:rtl:rotate-180')}
                    </span>
                  )}
                </li>
              ))}
            </ol>

            <p className="text-center text-white/70 text-sm mt-7 mb-7">{t('solution.diagramCaption')}</p>

            <div
              className="text-center py-6 px-6 md:px-8 rounded-xl border border-vara-teal/40 max-w-xl mx-auto"
              style={{
                background: 'linear-gradient(135deg, rgba(0,194,203,0.08) 0%, rgba(26,127,173,0.06) 100%)',
                boxShadow: '0 0 40px rgba(0,194,203,0.08)',
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}arcvara_compact_transparent_white.svg`}
                alt="ArcVara"
                width="133"
                height="40"
                className="h-10 w-auto mx-auto mb-2.5"
              />
              <div className="text-sm text-white/80 leading-relaxed">{t('solution.platformTagline')}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pillars.map((pillar, i) => (
            <div key={i} className="card-dark flex gap-5">
              <div className="icon-tile">{getIcon(pillarIcons[i], 'w-7 h-7')}</div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-2.5">
                  <h3 className="card-title">{pillar.title}</h3>
                  <StatusTag status={pillar.status} />
                </div>
                <p className="card-text"><Tx>{pillar.description}</Tx></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
