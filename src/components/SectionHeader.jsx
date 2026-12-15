import Tx from './Tx'

// Shared section heading: label, two-part title with the brand gradient, optional third line, subtitle.
export default function SectionHeader({ label, title1, titleGrad, title2, subtitle, subtitleWidth = 'max-w-2xl' }) {
  return (
    <div className="text-center mb-12 md:mb-16">
      <div className="section-label">{label}</div>
      <h2 className="section-title mb-5">
        {title1}{' '}
        <span className="text-gradient">{titleGrad}</span>
        {title2 ? (
          <>
            <br />
            {title2}
          </>
        ) : null}
      </h2>
      {subtitle ? <p className={`section-subtitle ${subtitleWidth} mx-auto`}><Tx>{subtitle}</Tx></p> : null}
    </div>
  )
}
