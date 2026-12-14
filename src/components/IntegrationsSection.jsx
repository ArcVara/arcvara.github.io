import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import StatusTag from './StatusTag'
import { getIcon } from './icons'

// Two separate questions are answered here:
// 1. what the model covers (every location, in the proof of concept on the modelled bank), and
// 2. how data gets in (file imports first; connectors that read automatically are planned).

function PanelHeader({ label, status, note }) {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h3 className="text-xl md:text-2xl font-bold text-white">{label}</h3>
        {status ? <StatusTag status={status} /> : null}
      </div>
      {note ? <p className="text-white/70 text-sm md:text-base mt-2 max-w-3xl leading-relaxed md:leading-6">{note}</p> : null}
    </div>
  )
}

function CoverageCard({ icon, name, detail, children }) {
  return (
    <div className="rounded-xl border border-vara-teal/30 bg-navy-dark/60 p-5 h-full">
      <div className="flex items-center gap-3 mb-3">
        <span className="shrink-0 w-10 h-10 rounded-lg bg-vara-teal/10 border border-vara-teal/25 flex items-center justify-center text-vara-teal">
          {getIcon(icon, 'w-5 h-5')}
        </span>
        <h4 className="card-title text-base leading-6">{name}</h4>
      </div>
      {detail ? <p className="card-text">{detail}</p> : null}
      {children}
    </div>
  )
}

function IntakeGroup({ group, when }) {
  return (
    <div className="rounded-xl border border-arc-blue/20 bg-navy-dark/40 p-5 h-full">
      <h4 className="text-sm font-semibold text-arc-blue-pale mb-1 rtl:text-base">{group.category}</h4>
      {group.note ? <p className="text-white/65 text-sm leading-relaxed mb-1">{group.note}</p> : null}
      <ul className="divide-y divide-arc-blue/10">
        {group.items.map((item) => (
          <li key={item.name} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 py-2.5">
            <div className="min-w-[8rem] flex-1">
              <div className="text-sm text-white/90 leading-snug rtl:leading-relaxed">
                <bdi>{item.name}</bdi>
              </div>
              {item.detail ? <div className="text-sm text-white/60 leading-snug mt-0.5 rtl:leading-relaxed">{item.detail}</div> : null}
            </div>
            <StatusTag status={item.status} prefix={item.when ? when[item.when] : undefined} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function IntegrationsSection() {
  const { ref, visible } = useScrollReveal()
  const { t } = useTranslation()
  const coverage = t('integrations.coverage', { returnObjects: true })
  const intake = t('integrations.intake', { returnObjects: true })
  const later = t('integrations.later', { returnObjects: true })
  const when = t('integrations.when', { returnObjects: true })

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

        {/* 1. What the model covers */}
        <div
          className="rounded-2xl border border-vara-teal/45 bg-navy-card p-6 md:p-8 mb-5"
          style={{ boxShadow: '0 0 50px rgba(0,194,203,0.06)' }}
        >
          <PanelHeader label={coverage.label} status={coverage.status} note={coverage.note} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-3">
              <CoverageCard icon="server" name={coverage.onprem.name} detail={coverage.onprem.detail} />
            </div>
            <div className="lg:col-span-6">
              <CoverageCard icon="cloud" name={coverage.cloud.name}>
                <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {coverage.cloud.providers.map((p) => (
                    <li key={p.name} className="rounded-lg border border-arc-blue/25 bg-navy-card px-3 py-2.5 text-center">
                      <div className="text-base font-bold text-white">{p.name}</div>
                      <div className="text-xs text-white/65 mt-0.5 leading-snug rtl:text-[13px]">{p.detail}</div>
                    </li>
                  ))}
                </ul>
              </CoverageCard>
            </div>
            <div className="lg:col-span-3">
              <CoverageCard icon="grid" name={coverage.saas.name} detail={coverage.saas.detail} />
            </div>
          </div>

          <p className="text-white/70 text-sm mt-4 leading-relaxed">{coverage.more}</p>

          <div className="mt-5 rounded-xl border border-arc-blue/25 bg-arc-blue/10 px-5 py-4">
            <h4 className="text-sm font-bold text-arc-blue-pale mb-1.5 rtl:text-base">{coverage.boundaryTitle}</h4>
            <p className="card-text text-white/80!">{coverage.boundary}</p>
          </div>
        </div>

        {/* 2. How data gets in */}
        <div className="rounded-2xl border border-arc-blue/25 bg-navy-card/70 p-6 md:p-8 mb-5">
          <PanelHeader label={intake.label} note={intake.note} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {intake.groups.map((group) => (
              <IntakeGroup key={group.category} group={group} when={when} />
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-vara-teal/30 bg-vara-teal/10 px-5 py-4">
            <h4 className="text-sm font-bold text-vara-teal mb-1.5 rtl:text-base">{intake.readOnlyTitle}</h4>
            <p className="card-text text-white/80!">{intake.readOnly}</p>
          </div>
        </div>

        {/* More sources after V1: planned, R&D pipeline */}
        <div className="rounded-2xl border border-dashed border-arc-blue/30 bg-navy-card/40 p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5">
            <h3 className="text-lg md:text-xl font-bold text-white">{later.label}</h3>
            <StatusTag status={later.status} />
            <p className="text-white/70 text-sm w-full md:w-auto">{later.note}</p>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
            {later.categories.map((cat) => (
              <div key={cat.category}>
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
