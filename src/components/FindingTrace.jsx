import { Fragment, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Tx from './Tx'

// A finding of the lab, followed from the systems it was seen on to the control and the business it touches.
export default function FindingTrace() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const items = t('trace.items', { returnObjects: true })
  const item = items[active]

  const onKeyDown = (e) => {
    const rtl = document.documentElement.dir === 'rtl'
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + items.length) % items.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div id="example" className="min-w-0">
      <h2 className="text-base font-semibold text-white mb-4">{t('trace.title')}</h2>
      <div role="tablist" aria-label={t('trace.tabsLabel')} onKeyDown={onKeyDown} className="grid sm:grid-cols-3 gap-px bg-white/15 rounded-t-xl overflow-hidden">
        {items.map((it, i) => (
          <button
            key={it.id}
            ref={(el) => { tabs.current[i] = el }}
            type="button"
            role="tab"
            id={`trace-tab-${i}`}
            aria-selected={i === active}
            aria-controls="trace-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`text-start text-sm font-semibold px-4 py-3 transition-colors focus-visible:-outline-offset-4 ${
              i === active ? 'bg-white text-navy' : 'bg-navy-mid text-white/85 hover:text-white hover:bg-arc-blue/40'
            }`}
          >
            {it.tab}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="trace-panel" aria-labelledby={`trace-tab-${active}`} className="bg-white text-navy rounded-b-xl p-5 sm:p-7">
        <div className="flex items-center gap-3 text-sm">
          <bdi dir="ltr" className="font-semibold tabular-nums">{item.id}</bdi>
          <span className="rounded bg-alert text-white font-semibold px-2 py-0.5">{t('trace.critical')}</span>
        </div>

        <ol key={item.id} className="trace-path mt-5">
          {item.path.map((name, i) => {
            const broken = i === item.broken
            return (
              <Fragment key={name}>
                {i > 0 && (
                  <li className={`trace-link ${broken ? 'trace-link-broken' : ''}`} style={{ '--i': i }}>
                    {broken && item.link && <span>{item.link}</span>}
                  </li>
                )}
                <li className={`trace-node ${broken ? 'trace-node-broken' : ''}`}>{name}</li>
              </Fragment>
            )
          })}
        </ol>

        <p className="mt-6 leading-relaxed"><Tx>{item.what}</Tx></p>

        <dl className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-5 border-t border-navy/15 pt-5 text-[0.95rem]">
          <div>
            <dt className="text-sm text-slate-ink">{t('trace.clause')}</dt>
            <dd className="mt-1 font-semibold"><bdi dir="ltr">{item.clause}</bdi></dd>
            <dd>{item.clauseName}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-ink">{t('trace.business')}</dt>
            {item.business.map((b) => <dd key={b} className="mt-1 leading-snug">{b}</dd>)}
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm text-slate-ink">{t('trace.fix')}</dt>
            <dd className="mt-1 leading-relaxed"><Tx>{item.fix}</Tx></dd>
          </div>
        </dl>
      </div>
      <p className="mt-4 text-sm text-white/70 leading-relaxed">{t('trace.source')}</p>
    </div>
  )
}
