import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import Tx from './Tx'

export function Heading({ title, grad, text, center }) {
  return (
    <div className={center ? 'head head-center' : 'head'}>
      <h2>{title} <span className="grad">{grad}</span></h2>
      {text && <p className="lead"><Tx>{text}</Tx></p>}
    </div>
  )
}

// What works today, what works in the lab only and what is planned are always told apart.
export function Status({ value, when }) {
  const { t } = useTranslation()
  return (
    <span className={value === 'today' ? 'tag' : 'tag tag-planned'}>
      {when ? `${t(`status.${value}`)}: ${when}` : t(`status.${value}`)}
    </span>
  )
}

export function More({ to, children }) {
  const { i18n } = useTranslation()
  return (
    <Link className="more" to={`/${i18n.language}/${to}`}>
      {children} <span className="arrow" aria-hidden="true">→</span>
    </Link>
  )
}

export function Shot({ file, width, height, alt, className = '' }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}${file}`}
      width={width}
      height={height}
      alt={alt}
      loading="lazy"
      className={className}
    />
  )
}
