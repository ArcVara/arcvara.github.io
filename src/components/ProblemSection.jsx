import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import { getIcon } from './icons'

const problemIcons = ['building', 'clipboard', 'server', 'cloud', 'pencil', 'table']

export default function ProblemSection() {
  const { ref, visible } = useScrollReveal()
  const { t } = useTranslation()
  const problems = t('problem.items', { returnObjects: true })
  const costs = t('problem.costs', { returnObjects: true })

  return (
    <section id="problem" className="py-20 md:py-28 bg-navy-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div ref={ref} className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 animate-on-scroll ${visible ? 'visible' : ''}`}>
        <SectionHeader
          label={t('problem.sectionLabel')}
          title1={t('problem.title1')}
          titleGrad={t('problem.titleGrad')}
          title2={t('problem.title2')}
          subtitle={t('problem.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {problems.map((p, i) => (
            <div key={i} className="card-dark">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-arc-blue/15 border border-arc-blue/30 flex items-center justify-center text-arc-blue-pale">
                  {getIcon(problemIcons[i])}
                </div>
                <div>
                  <h3 className="card-title text-[0.95rem] mb-1">{p.tool}</h3>
                  <div className="text-vara-teal text-xs mb-2.5">{p.examples}</div>
                  <p className="card-text">{p.gap}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border border-arc-blue/20 rounded-2xl p-7 md:p-9 bg-navy-card/60 backdrop-blur-sm">
          <div className="section-label text-center !mb-8">{t('problem.costLabel')}</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 md:divide-x md:rtl:divide-x-reverse divide-arc-blue/15">
            {costs.map((c, i) => (
              <div key={i} className="text-center md:px-4">
                <div className="text-3xl font-bold text-vara-teal mb-2">{c.metric}</div>
                <p className="text-white/85 text-sm mb-1.5 leading-relaxed">{c.description}</p>
                <p className="text-white/65 text-sm leading-relaxed">{c.sub}</p>
              </div>
            ))}
          </div>
          <p className="text-white/60 text-xs text-center mt-8 max-w-3xl mx-auto leading-relaxed rtl:text-sm">
            {t('problem.costNote')}
          </p>
        </div>
      </div>
    </section>
  )
}
