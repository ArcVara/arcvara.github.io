import { useTranslation } from 'react-i18next'
import Tx from '../components/Tx'
import { PageHead } from '../components/Layout'
import { Contact } from '../components/Sections'
import { Shot, Status } from '../components/parts'

export default function CompliancePage() {
  const { t } = useTranslation()
  const list = (key) => t(key, { returnObjects: true })
  const releases = [
    { label: t('compliance.page.todayLabel'), items: list('compliance.today') },
    ...list('compliance.planned').map((group) => ({ ...group, planned: true })),
  ]
  return (
    <>
      <PageHead title={t('compliance.page.title')} lead={t('compliance.page.lead')} />
      <section className="deep">
        <div className="wrap">
          <div className="head">
            <h2>{t('compliance.page.frameworksTitle')}</h2>
            <p className="lead"><Tx>{t('compliance.page.scope')}</Tx></p>
          </div>
          <div className="cols-3 release-lists">
            {releases.map((group) => (
              <div key={group.label} className={group.planned ? 'is-planned' : ''}>
                <h3>{group.label} {group.planned && <Status value="planned" />}</h3>
                <ul>
                  {group.items.map((f) => (
                    <li key={f.code}>
                      {f.count && <strong>{f.count}</strong>}
                      <div><b><Tx>{f.code}</Tx></b>{f.note && <p className="soft small">{f.note}</p>}</div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="head">
            <h2>{t('compliance.page.examplesTitle')}</h2>
            <p className="lead"><Tx>{t('compliance.page.examplesLead')}</Tx></p>
          </div>
          <div className="examples">
            {list('compliance.page.examples').map((e) => (
              <article key={e.clause}>
                <header><h3><Tx>{e.control}</Tx></h3><p className="teal small"><Tx>{e.clause}</Tx></p></header>
                <div><h4>{t('compliance.page.manual')}</h4><p className="soft"><Tx>{e.manual}</Tx></p></div>
                <div className="is-ours"><h4>{t('compliance.page.automated')}</h4><p><Tx>{e.automated}</Tx></p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="deep">
        <div className="wrap">
          <div className="head">
            <h2>{t('compliance.page.evidenceTitle')}</h2>
            <p className="lead">{t('compliance.page.evidenceText')}</p>
          </div>
          <div className="shot"><Shot file="shots/controls.webp" width={1800} height={582} alt={t('compliance.page.evidenceAlt')} className="shot-wide" /></div>
          <div className="aside">
            <h2>{t('compliance.page.residencyTitle')}</h2>
            <p className="soft"><Tx>{t('compliance.page.residency')}</Tx></p>
          </div>
        </div>
      </section>
      <Contact />
    </>
  )
}
