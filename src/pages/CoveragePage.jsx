import { useTranslation } from 'react-i18next'
import Tx from '../components/Tx'
import { PageHead } from '../components/Layout'
import { Contact, CoverageBlocks } from '../components/Sections'
import { Status } from '../components/parts'

export default function CoveragePage() {
  const { t } = useTranslation()
  const list = (key) => t(key, { returnObjects: true })
  const when = list('coverage.page.when')
  return (
    <>
      <PageHead title={t('coverage.page.title')} lead={t('coverage.page.lead')} />
      <section className="deep">
        <div className="wrap">
          <div className="head"><h2>{t('coverage.page.coversTitle')}</h2></div>
          <CoverageBlocks detailed />
          <p className="soft note">{t('coverage.page.more')}</p>
          <div className="aside">
            <h3>{t('coverage.page.boundaryTitle')}</h3>
            <p className="soft"><Tx>{t('coverage.page.boundary')}</Tx></p>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="head">
            <h2>{t('coverage.page.intakeTitle')}</h2>
            <p className="lead">{t('coverage.page.intakeLead')}</p>
          </div>
          <div className="intake">
            {list('coverage.page.groups').map((group) => (
              <div key={group.category}>
                <h3>{group.category}</h3>
                {group.note && <p className="soft small">{group.note}</p>}
                <ul>
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <div><b>{item.name}</b>{item.detail && <p className="soft small">{item.detail}</p>}</div>
                      <Status value={item.status} when={when[item.when]} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="deep">
        <div className="wrap">
          <div className="two-texts">
            <div><h2>{t('coverage.page.readOnlyTitle')}</h2><p className="soft">{t('coverage.page.readOnly')}</p></div>
            <div><h2>{t('coverage.page.installTitle')}</h2><p className="soft">{t('coverage.page.install')}</p></div>
          </div>
          <div className="aside">
            <h2>{t('coverage.page.laterTitle')}</h2>
            <p className="soft">{t('coverage.page.laterLead')}</p>
            <dl className="later">
              {list('coverage.page.later').map((c) => (
                <div key={c.category}>
                  <dt>{c.category}</dt>
                  <dd><ul className="chips">{c.items.map((name) => <li key={name}>{name}</li>)}</ul></dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <Contact />
    </>
  )
}
