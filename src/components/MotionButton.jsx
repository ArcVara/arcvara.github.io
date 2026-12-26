import { useTranslation } from 'react-i18next'
import { useSite } from '../site'

// Stops or starts everything that moves on the site.
export default function MotionButton() {
  const { t } = useTranslation()
  const { moving, setMoving } = useSite()
  return (
    <button type="button" className="motion-button" onClick={() => setMoving(!moving)}>
      {moving ? t('hero.pause') : t('hero.play')}
    </button>
  )
}
