import { useTranslation } from 'react-i18next'

// Full class names are written out so the CSS build keeps them.
const styles = {
  poc: 'status-tag status-poc',
  first: 'status-tag status-first',
  planned: 'status-tag status-planned',
}

// Small label that says whether something exists in the proof of concept,
// belongs to the first release, or is planned.
// An optional prefix names the release, for example "V1 · Planned".
export default function StatusTag({ status, prefix, className = '' }) {
  const { t } = useTranslation()
  if (!styles[status]) return null
  const label = t(`status.${status}`)
  return <span className={`${styles[status]} ${className}`}>{prefix ? `${prefix} · ${label}` : label}</span>
}
