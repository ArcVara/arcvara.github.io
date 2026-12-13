import { useTranslation } from 'react-i18next'

// Full class names are written out so the CSS build keeps them.
const styles = {
  poc: 'status-tag status-poc',
  first: 'status-tag status-first',
  planned: 'status-tag status-planned',
}

// Small label that says whether something exists in the proof of concept,
// belongs to the first release, or is planned.
export default function StatusTag({ status, className = '' }) {
  const { t } = useTranslation()
  if (!styles[status]) return null
  return <span className={`${styles[status]} ${className}`}>{t(`status.${status}`)}</span>
}
