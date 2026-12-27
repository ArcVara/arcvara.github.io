import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { prefersStill, useSite } from '../site'
import MotionButton from './MotionButton'
import Tx, { drawnText } from './Tx'

const WIDTH = 690
const CRITICAL = 3

// One finding of the lab bank climbs from the business capability to its evidence.
export default function Layers() {
  const { t, i18n } = useTranslation()
  const { moving, setMoving } = useSite()
  const layers = t('hero.layers', { returnObjects: true })
  const values = t('hero.values', { returnObjects: true })
  const [at, setAt] = useState(() => (prefersStill() ? layers.length - 1 : 0))

  useEffect(() => {
    if (!moving) return
    const timer = setInterval(() => {
      if (!document.hidden) setAt((now) => (now + 1) % layers.length)
    }, 2100)
    return () => clearInterval(timer)
  }, [moving, layers.length])

  // The drawing is mirrored for Arabic, so the labels start next to the layers in both languages.
  const x = (value) => (i18n.language === 'ar' ? WIDTH - value : value)
  const shape = (points) => points.map(([px, py]) => `${x(px)},${py}`).join(' ')
  const choose = (i) => { setMoving(false); setAt(i) }

  return (
    <div>
      <svg className="layers" viewBox={`0 0 ${WIDTH} 560`} role="group" aria-label={t('hero.layersLabel')}>
        {layers.map((name, i) => {
          const y = 478 - i * 80
          return (
            <g
              key={name}
              role="button"
              tabIndex={0}
              aria-pressed={i === at}
              className={[i === at && 'is-on', i < at && 'is-done', i === CRITICAL && 'is-critical'].filter(Boolean).join(' ')}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(i)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return
                e.preventDefault()
                choose(i)
              }}
            >
              <g className="layer-plate">
                <polygon className="layer-edge" points={shape([[10, y], [160, y + 62], [310, y], [310, y + 11], [160, y + 73], [10, y + 11]])} />
                <polygon className="layer-top" points={shape([[10, y], [160, y - 62], [310, y], [160, y + 62]])} />
              </g>
              <line x1={x(312)} y1={y} x2={x(344)} y2={y} />
              <text className="layer-name" x={x(354)} y={y - 6}>{name}</text>
              <text className="layer-value" x={x(354)} y={y + 18}>{drawnText(values[i])}</text>
            </g>
          )
        })}
      </svg>
      <p className="layers-now" aria-hidden="true"><b>{layers[at]}</b> <Tx>{values[at]}</Tx></p>
      <div className="layers-caption">
        <span>{t('hero.caption')}</span>
        <MotionButton />
      </div>
    </div>
  )
}
