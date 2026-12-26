import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

const SECTIONS = ['top', 'problem', 'solution', 'product', 'modules', 'compliance', 'coverage', 'choices', 'team', 'contact']

// Wide screens only: the sections of the home page, filled in as the visitor moves down.
export default function Rail() {
  const { t } = useTranslation()
  const names = t('rail.items', { returnObjects: true })
  const [at, setAt] = useState(0)

  useEffect(() => {
    const update = () => {
      const passed = SECTIONS.filter((id) => document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * .45)
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      setAt(atEnd ? SECTIONS.length - 1 : Math.max(0, passed.length - 1))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <nav className="rail" aria-label={t('rail.label')}>
      <i style={{ transform: `scaleY(${at / (SECTIONS.length - 1)})` }} />
      {SECTIONS.map((id, i) => (
        <a key={id} href={`#${id}`} className={i <= at ? 'is-on' : ''} aria-current={i === at ? 'true' : undefined} aria-label={names[i]}>
          <span>{names[i]}</span>
        </a>
      ))}
    </nav>
  )
}
