import { useTranslation } from 'react-i18next'
import Icon from '../components/Icon'
import Tx from '../components/Tx'
import { PageHead } from '../components/Layout'
import { Contact } from '../components/Sections'
import { Status } from '../components/parts'
import { CAPABILITY_ICONS, MODULE_ICONS } from '../components/moduleIcons'

export default function ModulesPage() {
  const { t } = useTranslation()
  const list = (key) => t(key, { returnObjects: true })
  return (
    <>
      <PageHead title={t('modules.page.title')} lead={t('modules.page.lead')} />
      <section className="deep">
        <div className="wrap module-list">
          {list('modules.items').map((m, i) => (
            <article key={m.name}>
              <Icon name={MODULE_ICONS[i]} />
              <div>
                <h2>{m.name}</h2>
                <p className="teal small">{m.users}</p>
              </div>
              <div>
                <p><Tx>{m.text}</Tx></p>
                {m.detail && <p className="soft"><Tx>{m.detail}</Tx></p>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="head">
            <h2>{t('modules.page.enginesTitle')}</h2>
            <p className="lead">{t('modules.page.enginesLead')}</p>
          </div>
          <div className="cols-3">
            {list('modules.page.engines').map((e) => (
              <div key={e.name} className="engine">
                <h3>{e.name}</h3>
                <p className="teal small">{e.count}</p>
                <p className="soft small">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="deep">
        <div className="wrap">
          <div className="head">
            <h2>{t('modules.page.capabilitiesTitle')}</h2>
            <p className="lead">{t('modules.page.capabilitiesLead')}</p>
          </div>
          <div className="capabilities capabilities-plain">
            {list('modules.capabilities').map((c, i) => (
              <div key={c.name}>
                <Icon name={CAPABILITY_ICONS[i]} />
                <div>
                  <h3>{c.name} <Status value={c.status} /></h3>
                  <p className="soft small">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </>
  )
}
