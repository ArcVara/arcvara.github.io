import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import StatusTag from './StatusTag'
import Tx from './Tx'
import { getIcon } from './icons'

// Module order and numbers follow the product taxonomy. Security & Compliance (06) is shown first as the front door.
const moduleIcons = ['building', 'layout', 'cloud', 'network', 'code', 'shield', 'key', 'database']
const capabilityIcons = ['chart', 'bell', 'bulb']
const FRONT_DOOR = 5

const num = (i) => String(i + 1).padStart(2, '0')

export default function ModulesSection() {
  const { ref, visible } = useScrollReveal()
  const { t } = useTranslation()
  const items = t('modules.items', { returnObjects: true })
  const capabilities = t('modules.capabilities', { returnObjects: true })
  const front = items[FRONT_DOOR]
  const others = items.map((mod, i) => ({ ...mod, index: i })).filter((mod) => mod.index !== FRONT_DOOR)

  return (
    <section id="modules" className="py-20 md:py-28 bg-navy-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div ref={ref} className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 animate-on-scroll ${visible ? 'visible' : ''}`}>
        <SectionHeader
          label={t('modules.sectionLabel')}
          title1={t('modules.title1')}
          titleGrad={t('modules.titleGrad')}
          subtitle={t('modules.subtitle')}
          subtitleWidth="max-w-3xl"
        />

        {/* Front door: Security & Compliance */}
        <div
          className="relative rounded-2xl border border-vara-teal/45 bg-navy-card p-6 md:p-8 mb-5 overflow-hidden"
          style={{ boxShadow: '0 0 50px rgba(0,194,203,0.07)' }}
        >
          <div
            className="absolute -top-24 -end-24 w-72 h-72 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(0,194,203,0.14) 0%, transparent 70%)' }}
          />
          <div className="relative grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-vara-teal text-navy text-xs font-bold uppercase tracking-wider px-3 py-1 rtl:text-sm">
                  {t('modules.frontDoorLabel')}
                </span>
                <span className="text-sm font-semibold tabular-nums text-vara-teal">{num(FRONT_DOOR)}</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="icon-tile">{getIcon(moduleIcons[FRONT_DOOR], 'w-7 h-7')}</div>
                <div className="min-w-0">
                  <h3 className="text-xl md:text-2xl font-bold text-white leading-snug md:leading-8 mb-1">{front.name}</h3>
                  <div className="text-sm text-vara-teal">{front.users}</div>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed mt-5 rtl:leading-loose"><Tx>{front.description}</Tx></p>
            </div>

            <div className="lg:col-span-5 lg:border-s lg:border-arc-blue/20 lg:ps-8">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/65 mb-4 rtl:text-sm">
                {t('modules.fedByLabel')}
              </div>
              <ul className="flex flex-wrap gap-2">
                {others.map((mod) => (
                  <li
                    key={mod.index}
                    className="inline-flex items-center gap-2 rounded-lg border border-arc-blue/30 bg-arc-blue/10 px-3 py-1.5 text-sm text-white/85"
                  >
                    <span className="text-arc-blue-pale">{getIcon(moduleIcons[mod.index], 'w-4 h-4')}</span>
                    {mod.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* The other seven modules */}
        <div className="flex flex-wrap justify-center gap-4">
          {others.map((mod) => (
            <div
              key={mod.index}
              className="card-dark relative w-full md:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
            >
              <div className="absolute top-5 end-5 text-xs font-semibold tabular-nums text-white/60">{num(mod.index)}</div>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-arc-blue/15 border border-arc-blue/30 text-arc-blue-pale">
                {getIcon(moduleIcons[mod.index])}
              </div>
              <h3 className="card-title text-[0.95rem] mb-1.5">{mod.name}</h3>
              <div className="text-xs text-vara-teal mb-3 leading-relaxed">{mod.users}</div>
              <p className="card-text"><Tx>{mod.description}</Tx></p>
            </div>
          ))}
        </div>

        {/* Platform capabilities */}
        <div className="mt-14">
          <div className="text-center mb-7">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{t('modules.capabilitiesLabel')}</h3>
            <p className="text-white/70 text-sm md:text-base">{t('modules.capabilitiesSubtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {capabilities.map((cap, i) => (
              <div key={i} className="card-dark">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-vara-teal/10 border border-vara-teal/25 text-vara-teal">
                    {getIcon(capabilityIcons[i])}
                  </div>
                  <StatusTag status={cap.status} />
                </div>
                <h4 className="card-title mb-2">{cap.name}</h4>
                <p className="card-text"><Tx>{cap.description}</Tx></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
