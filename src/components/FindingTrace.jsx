import { Fragment, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Tx from './Tx'

// A finding of the lab bank, followed from the systems it was seen on to the control and the business it touches.
export default function FindingTrace() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const items = t('trace.items', { returnObjects: true })
  const item = items[active]
  const last = item.path.length - 1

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
    <div className="trace">
      <div role="tablist" aria-label={t('trace.tabsLabel')} onKeyDown={onKeyDown}>
        {items.map((it, i) => (
          <button
            key={it.tab}
            ref={(el) => { tabs.current[i] = el }}
            type="button"
            role="tab"
            id={`trace-tab-${i}`}
            aria-selected={i === active}
            aria-controls="trace-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {it.tab}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="trace-panel" aria-labelledby={`trace-tab-${active}`} className="trace-body">
        <div className="trace-path">
          {item.path.map((name, i) => {
            const broken = i === last ? 'is-broken' : undefined
            return (
              <Fragment key={name}>
                {i > 0 && (
                  <i className={broken}>
                    {broken && item.link ? `${item.link} ` : ''}
                    <span className="arrow" aria-hidden="true">→</span>
                  </i>
                )}
                <b className={broken}>{name}</b>
              </Fragment>
            )
          })}
        </div>
        <p><Tx>{item.what}</Tx></p>
        <dl>
          <div>
            <dt>{t('trace.clause')}</dt>
            <dd><b><bdi dir="ltr">{item.clause}</bdi></b></dd>
            <dd>{item.clauseName}</dd>
          </div>
          <div>
            <dt>{t('trace.business')}</dt>
            <dd>{item.business}</dd>
          </div>
          <div>
            <dt>{t('trace.fix')}</dt>
            <dd><Tx>{item.fix}</Tx></dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
