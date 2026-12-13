import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import StatusTag from './StatusTag'

function GroupHeader({ group }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
      <h3 className="text-lg md:text-xl font-bold text-white">{group.label}</h3>
      {group.status === 'planned' ? <StatusTag status={group.status} /> : null}
      <p className="text-white/70 text-sm w-full md:w-auto">{group.note}</p>
    </div>
  )
}

function CategoryCard({ cat, accent }) {
  return (
    <div className={`rounded-xl border p-5 h-full ${accent ? 'border-vara-teal/30 bg-navy-dark/60' : 'border-arc-blue/20 bg-navy-dark/40'}`}>
      <div className={`text-sm font-semibold mb-3 ${accent ? 'text-vara-teal' : 'text-arc-blue-pale'}`}>
        {cat.category}
      </div>
      <ul className="space-y-2">
        {cat.items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-white/80 leading-snug rtl:leading-relaxed">
            <span className={`mt-2 w-1 h-1 rounded-full flex-shrink-0 ${accent ? 'bg-vara-teal' : 'bg-arc-blue-pale/70'}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function IntegrationsSection() {
  const { ref, visible } = useScrollReveal()
  const { t } = useTranslation()
  const [first, v1, later] = t('integrations.groups', { returnObjects: true })

  return (
    <section id="integrations" className="py-20 md:py-28 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div ref={ref} className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 animate-on-scroll ${visible ? 'visible' : ''}`}>
        <SectionHeader
          label={t('integrations.sectionLabel')}
          title1={t('integrations.title1')}
          titleGrad={t('integrations.titleGrad')}
          subtitle={t('integrations.subtitle')}
          subtitleWidth="max-w-3xl"
        />

        {/* First release: read-only imports */}
        <div
          className="rounded-2xl border border-vara-teal/45 bg-navy-card p-6 md:p-8 mb-5"
          style={{ boxShadow: '0 0 50px rgba(0,194,203,0.06)' }}
        >
          <GroupHeader group={first} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {first.categories.map((cat, i) => <CategoryCard key={i} cat={cat} accent />)}
          </div>
        </div>

        {/* V1: planned */}
        <div className="rounded-2xl border border-arc-blue/25 bg-navy-card/70 p-6 md:p-8 mb-5">
          <GroupHeader group={v1} />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {v1.categories.map((cat, i) => <CategoryCard key={i} cat={cat} />)}
          </div>
        </div>

        {/* After V1: planned, R&D pipeline */}
        <div className="rounded-2xl border border-dashed border-arc-blue/30 bg-navy-card/40 p-6 md:p-8">
          <GroupHeader group={later} />
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
            {later.categories.map((cat, i) => (
              <div key={i}>
                <dt className="text-sm font-semibold text-arc-blue-pale mb-1.5">{cat.category}</dt>
                <dd className="text-sm text-white/70 leading-relaxed">{cat.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <p className="mt-8 text-center text-white/65 text-sm max-w-3xl mx-auto leading-relaxed">
          {t('integrations.footer')}
        </p>
      </div>
    </section>
  )
}
