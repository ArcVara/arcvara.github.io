import { useTranslation } from 'react-i18next'
import { useScrollReveal } from '../hooks/useScrollReveal'
import SectionHeader from './SectionHeader'
import StatusTag from './StatusTag'
import Tx from './Tx'

const groupStyles = {
  first: 'border-vara-teal/45 bg-navy-card',
  planned: 'border-arc-blue/20 bg-navy-card/60',
}

export default function ComplianceSection() {
  const { ref, visible } = useScrollReveal()
  const { t } = useTranslation()
  const groups = t('compliance.frameworkGroups', { returnObjects: true })
  const automations = t('compliance.automations', { returnObjects: true })

  return (
    <section id="compliance" className="py-20 md:py-28 bg-navy-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div
        className="absolute top-0 end-1/3 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,194,203,0.05) 0%, transparent 70%)' }}
      />

      <div ref={ref} className={`relative z-10 max-w-7xl mx-auto px-6 lg:px-8 animate-on-scroll ${visible ? 'visible' : ''}`}>
        <SectionHeader
          label={t('compliance.sectionLabel')}
          title1={t('compliance.title1')}
          titleGrad={t('compliance.titleGrad')}
          subtitle={t('compliance.subtitle')}
          subtitleWidth="max-w-3xl"
        />

        {/* Frameworks by release */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-14">
          {groups.map((group, gi) => (
            <div key={gi} className={`rounded-2xl border p-6 ${groupStyles[group.status] || groupStyles.planned}`}>
              <div className="flex items-center justify-between gap-3 mb-5">
                <h3 className="text-lg font-bold text-white">{group.label}</h3>
                {group.status === 'planned' ? <StatusTag status={group.status} /> : null}
              </div>
              <ul className="space-y-3.5">
                {group.items.map((fw) => (
                  <li key={fw.code} className="flex items-start gap-3">
                    <span
                      className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${group.status === 'first' ? 'bg-vara-teal' : 'bg-arc-blue-pale/70'}`}
                    />
                    <div className="min-w-0">
                      <div className={`font-semibold text-sm leading-snug ${group.status === 'first' ? 'text-white' : 'text-white/90'}`}>
                        <bdi>{fw.code}</bdi>
                      </div>
                      {fw.note ? <div className="text-white/65 text-sm leading-snug mt-0.5 rtl:leading-relaxed">{fw.note}</div> : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Illustrative clause mappings */}
        <h3 className="text-xl md:text-2xl font-bold text-white text-center mb-7">{t('compliance.examplesLabel')}</h3>
        <div className="space-y-4">
          {automations.map((item, i) => (
            <div key={i} className="rounded-xl border border-arc-blue/20 bg-navy-card/70 overflow-hidden">
              <div className="px-5 md:px-6 py-3.5 border-b border-arc-blue/15 flex flex-wrap gap-x-3 gap-y-2 items-center bg-navy-card">
                <span className="ltr-inline rounded-md bg-vara-teal/10 border border-vara-teal/35 text-vara-teal text-xs font-semibold px-2.5 py-1 tabular-nums">
                  {item.framework} · {item.clause}
                </span>
                <span className="text-white/90 text-sm font-medium leading-relaxed"><Tx>{item.control}</Tx></span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x md:rtl:divide-x-reverse divide-arc-blue/15">
                <div className="px-5 md:px-6 py-4">
                  <div className="text-sm text-white/70 mb-2 flex items-center gap-2 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-white/40 inline-block" />
                    {t('compliance.manualLabel')}
                  </div>
                  <p className="card-text"><Tx>{item.manual}</Tx></p>
                </div>
                <div className="px-5 md:px-6 py-4">
                  <div className="text-sm text-vara-teal mb-2 flex items-center gap-2 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-vara-teal inline-block" />
                    {t('compliance.automatedLabel')}
                  </div>
                  <p className="card-text !text-white/85"><Tx>{item.automated}</Tx></p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-white/65 text-sm text-center mt-6 max-w-3xl mx-auto leading-relaxed"><Tx>{t('compliance.note')}</Tx></p>

        {/* Data residency: the correct sources */}
        <div className="mt-10 rounded-xl border border-arc-blue/25 bg-arc-blue/10 px-5 md:px-7 py-5 max-w-4xl mx-auto">
          <h3 className="text-sm font-bold text-arc-blue-pale uppercase tracking-wider mb-2 rtl:text-base">
            {t('compliance.residencyTitle')}
          </h3>
          <p className="card-text !text-white/80"><Tx>{t('compliance.residency')}</Tx></p>
        </div>
      </div>
    </section>
  )
}
