import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import Tx from './Tx'
import { getIcon } from './icons'

const diffIcons = ['grid', 'bulb', 'upload', 'puzzle', 'shield', 'home']

export default function DifferentiatorsSection() {
  const { ref, visible } = useScrollReveal()
  const { t } = useTranslation()
  const items = t('differentiators.items', { returnObjects: true })

  return (
    <section id="differentiators" className="py-20 md:py-28 bg-navy relative overflow-hidden">
      <div
        className="absolute bottom-0 start-0 w-80 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(26,127,173,0.08) 0%, transparent 70%)' }}
      />

      <div ref={ref} className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 animate-on-scroll ${visible ? 'visible' : ''}`}>
        <SectionHeader
          label={t('differentiators.sectionLabel')}
          title1={t('differentiators.title1')}
          titleGrad={t('differentiators.titleGrad')}
          subtitle={t('differentiators.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <div key={i} className="card-dark">
              <div className="icon-tile mb-5">{getIcon(diffIcons[i], 'w-7 h-7')}</div>
              <h3 className="card-title mb-2.5">{item.title}</h3>
              <p className="card-text"><Tx>{item.description}</Tx></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
