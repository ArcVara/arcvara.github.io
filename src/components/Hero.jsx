import { useTranslation } from 'react-i18next'
import FindingTrace from './FindingTrace'

export default function Hero({ onInvestorClick }) {
  const { t } = useTranslation()
  return (
    <section id="top" className="bg-navy text-white pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:items-start">
        <div className="lg:pt-6">
          <h1 className="text-[2.5rem] sm:text-5xl xl:text-[3.5rem] font-bold leading-[1.08] tracking-tight">
            <span className="block">{t('hero.line1')}</span>
            <span className="block text-vara-teal">{t('hero.line2')}</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/85 max-w-[34rem]">{t('hero.sub')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={onInvestorClick} className="btn-primary">{t('hero.primary')}</button>
            <a href="#product" className="btn-secondary">{t('hero.secondary')}</a>
          </div>
          <p className="mt-8 text-sm text-white/70 max-w-[30rem]">{t('hero.note')}</p>
        </div>
        <FindingTrace />
      </div>
    </section>
  )
}
