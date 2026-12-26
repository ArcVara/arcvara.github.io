import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { CONTACT_EMAIL } from '../config/contact'

const inputClass =
  'w-full bg-navy border border-arc-blue/40 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-hidden focus:border-vara-teal focus:ring-1 focus:ring-vara-teal transition-colors'
const labelClass = 'block text-xs rtl:text-sm text-white/75 mb-1.5'

// Position of the investor entry in the list of roles, the same in both languages.
const INVESTOR = 5

export default function DemoModal({ open, visitor, onClose }) {
  const { t } = useTranslation()
  const [form, setForm] = useState({ name: '', email: '', company: '', role: '' })
  const [submitted, setSubmitted] = useState(false)
  const firstFieldRef = useRef(null)
  const roles = t('demo.roles', { returnObjects: true })
  const investorRole = roles[INVESTOR]

  useEffect(() => {
    if (open) {
      setForm((prev) => ({ ...prev, role: visitor === 'investor' ? investorRole : '' }))
      document.body.style.overflow = 'hidden'
      const focusTimer = setTimeout(() => firstFieldRef.current?.focus(), 150)
      const onKey = (e) => { if (e.key === 'Escape') onClose() }
      window.addEventListener('keydown', onKey)
      return () => {
        clearTimeout(focusTimer)
        window.removeEventListener('keydown', onKey)
        document.body.style.overflow = ''
      }
    }
    document.body.style.overflow = ''
    const resetTimer = setTimeout(() => setSubmitted(false), 300)
    return () => clearTimeout(resetTimer)
  }, [open, visitor, investorRole, onClose])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // The site has no server. Submitting prepares an email in the visitor's own mail app,
  // so nothing is reported as registered unless the visitor sends it.
  const handleSubmit = (e) => {
    e.preventDefault()
    const body = [
      `${t('demo.fullName')}: ${form.name}`,
      `${t('demo.workEmail')}: ${form.email}`,
      `${t('demo.company')}: ${form.company}`,
      `${t('demo.yourRole')}: ${form.role}`,
    ].join('\n')
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t('demo.mailSubject'))}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setSubmitted(true)
  }

  const isValid = form.name && form.email && form.company && form.role

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${
        open ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-title"
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-navy-dark/90 backdrop-blur-xs" onClick={onClose} />

      <div
        className={`relative z-10 w-full max-w-lg max-h-[calc(100vh-2rem)] overflow-y-auto bg-navy-card border border-arc-blue/30 rounded-2xl shadow-2xl transition-all duration-300 ${
          open ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
        }`}
        style={{ boxShadow: '0 25px 80px rgba(0,0,0,0.5), 0 0 40px rgba(0,194,203,0.05)' }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 end-4 text-white/70 hover:text-white transition-colors p-1 rounded-md"
          aria-label={t('demo.close')}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-6 sm:p-8">
          {!submitted ? (
            <>
              <div className="mb-6">
                <img
                  src={`${import.meta.env.BASE_URL}arcvara_compact_transparent_white.svg`}
                  alt="ArcVara"
                  width="120"
                  height="36"
                  className="h-9 w-auto mb-4"
                />
                <h2 id="demo-title" className="text-xl font-bold text-white mb-1.5">{t('demo.title')}</h2>
                <p className="text-white/70 text-sm leading-relaxed">{t('demo.subtitle')}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="demo-name" className={labelClass}>{t('demo.fullName')} *</label>
                    <input
                      ref={firstFieldRef}
                      id="demo-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder={t('demo.namePlaceholder')}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-email" className={labelClass}>{t('demo.workEmail')} *</label>
                    <input
                      id="demo-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      dir="ltr"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder={t('demo.emailPlaceholder')}
                      className={`${inputClass} rtl:text-end`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-company" className={labelClass}>{t('demo.company')} *</label>
                  <input
                    id="demo-company"
                    type="text"
                    name="company"
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    required
                    placeholder={t('demo.companyPlaceholder')}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="demo-role" className={labelClass}>{t('demo.yourRole')} *</label>
                  <select
                    id="demo-role"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    style={{ colorScheme: 'dark' }}
                  >
                    <option value="" disabled>{t('demo.selectRole')}</option>
                    {roles.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={!isValid}
                  className={`btn-primary w-full text-sm py-3 mt-2 ${!isValid ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {t('demo.submit')}
                  <svg className="w-4 h-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
                <p className="text-white/65 text-xs rtl:text-sm text-center leading-relaxed rtl:leading-5">{t('demo.mailNote')}</p>
              </form>

              <p className="text-white/65 text-xs rtl:text-sm text-center mt-4">
                {t('demo.emailNote')}{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="ltr-inline text-vara-teal hover:text-vara-teal-light transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </>
          ) : (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-vara-teal/10 border border-vara-teal/35 flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8 text-vara-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 id="demo-title" className="text-xl font-bold text-white mb-2">{t('demo.successTitle')}</h2>
              <p className="text-white/75 text-sm mb-4 leading-relaxed">
                {t('demo.successMessage', { name: form.name.split(' ')[0] })}
              </p>
              <p className="mb-6">
                <a href={`mailto:${CONTACT_EMAIL}`} className="ltr-inline text-vara-teal hover:text-vara-teal-light transition-colors text-sm">
                  {CONTACT_EMAIL}
                </a>
              </p>
              <button onClick={onClose} className="btn-secondary text-sm px-6 py-2">
                {t('demo.close')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
