import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Icon from './Icon'
import Tx from './Tx'
import { MODULE_ICONS } from './moduleIcons'

const CENTRE = 5
const AROUND = [
  { module: 0, x: 12, y: 14 }, { module: 1, x: 37, y: 8 }, { module: 2, x: 63, y: 8 }, { module: 3, x: 88, y: 14 },
  { module: 4, x: 12, y: 86 }, { module: 6, x: 50, y: 93 }, { module: 7, x: 88, y: 86 },
]

// Security and compliance in the centre, fed by the other seven modules.
export default function ModuleHub() {
  const { t } = useTranslation()
  const modules = t('modules.items', { returnObjects: true })
  const [shown, setShown] = useState(CENTRE)
  const card = useRef(null)
  const item = modules[shown]

  const show = (module) => {
    setShown(module)
    card.current.scrollIntoView({ block: 'nearest' })
  }

  return (
    <div className="hub">
      <svg className="hub-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {AROUND.map(({ module, x, y }) => (
          <line key={module} x1="50" y1="50" x2={x} y2={y} vectorEffect="non-scaling-stroke" className={module === shown ? 'is-on' : ''} />
        ))}
      </svg>
      <div ref={card} className="hub-card" aria-live="polite">
        <Icon name={MODULE_ICONS[shown]} />
        <h3>{item.name}</h3>
        <small>{item.users}</small>
        <p className="soft small"><Tx>{item.text}</Tx></p>
      </div>
      {AROUND.map(({ module, x, y }) => (
        <button
          key={module}
          type="button"
          aria-pressed={module === shown}
          style={{ left: `${x}%`, top: `${y}%` }}
          onClick={() => show(module === shown ? CENTRE : module)}
        >
          <Icon name={MODULE_ICONS[module]} />
          <span>{modules[module].name}</span>
        </button>
      ))}
    </div>
  )
}
