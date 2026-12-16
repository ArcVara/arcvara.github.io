import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import { getIcon } from './icons'

const problemIcons = ['building', 'clipboard', 'server', 'cloud', 'pencil', 'table']

export default function ProblemSection() {
  const { ref, visible } = useScrollReveal()
  const { t } = useTranslation()
  const problems = t('problem.items', { returnObjects: true })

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map((p, i) => (
            <div key={i} className="card-dark">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-arc-blue/15 border border-arc-blue/30 flex items-center justify-center text-arc-blue-pale">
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
      </div>
    </section>
  )
}
