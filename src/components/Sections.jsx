import { useTranslation } from 'react-i18next'
import { useSite } from '../site'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from '../config/contact'
import Icon from './Icon'
import Tx from './Tx'
import Layers from './Layers'
import FindingTrace from './FindingTrace'
import ModuleHub from './ModuleHub'
import { CAPABILITY_ICONS } from './moduleIcons'
import { Heading, More, Shot, Status } from './parts'

const useList = () => {
  const { t } = useTranslation()
  return (key) => t(key, { returnObjects: true })
}

export function Hero() {
  const { t } = useTranslation()
  const list = useList()
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <span className="tag">{t('hero.badge')}</span>
            <h1>{t('hero.headline1')} <span className="grad">{t('hero.headline2')}</span></h1>
            <p className="lead">{t('hero.sub')}</p>
            <div className="row">
              <a className="btn-primary" href="#contact">{t('navbar.registerInterest')}</a>
              <a className="btn-secondary" href="#solution">{t('hero.ctaHow')}</a>
            </div>
          </div>
          <Layers />
        </div>
        <div className="shot hero-shot">
          <div className="shot-bar"><b>{t('hero.screenTitle')}</b><span>{t('hero.screenNote')}</span></div>
          <Shot file="shots/score.webp" width={1800} height={570} alt={t('hero.screenAlt')} className="shot-wide" />
        </div>
        <dl className="stats">
          {list('hero.stats').map((s) => (
            <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>
          ))}
        </dl>
        <p className="soft small note">{t('hero.note')}</p>
      </div>
    </section>
  )
}

const PROBLEM_ICONS = ['building', 'clipboard', 'server', 'cloud', 'pencil', 'table']

export function Problem() {
  const { t } = useTranslation()
  const list = useList()
  return (
    <section id="problem" className="deep joined-bottom">
      <div className="wrap">
        <Heading center title={t('problem.title')} grad={t('problem.grad')} text={t('problem.subtitle')} />
        <ul className="six">
          {list('problem.items').map((p, i) => (
            <li key={p.tool}>
              <Icon name={PROBLEM_ICONS[i]} />
              <h3>{p.tool}</h3>
              <p className="soft small">{p.gap}</p>
            </li>
          ))}
        </ul>
        <svg className="funnel" viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true">
          {[100, 300, 500, 700, 900, 1100].map((x) => (
            <path key={x} vectorEffect="non-scaling-stroke" d={`M${x} 0C${x} 95 600 50 600 150`} />
          ))}
        </svg>
      </div>
    </section>
  )
}

const PILLAR_ICONS = ['link', 'upload', 'bulb', 'lock']

export function Solution() {
  const { t } = useTranslation()
  const list = useList()
  return (
    <section id="solution" className="deep joined-top">
      <div className="wrap">
        <div className="core"><img src={`${import.meta.env.BASE_URL}arcvara_icon.svg`} alt="" width="74" height="74" /></div>
        <Heading center title={t('solution.title')} grad={t('solution.grad')} text={t('solution.subtitle')} />
        <div className="cols-4">
          {list('solution.pillars').map((p, i) => (
            <div key={p.title}>
              <Icon name={PILLAR_ICONS[i]} />
              <h3>{p.title}</h3>
              <p className="soft small"><Tx>{p.text}</Tx></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Findings() {
  const { t } = useTranslation()
  return (
    <section id="product">
      <div className="wrap">
        <Heading title={t('trace.title')} grad={t('trace.grad')} text={t('trace.subtitle')} />
        <FindingTrace />
        <div className="two-shots">
          <figure className="shot">
            <Shot file="shots/reach.webp" width={1360} height={455} alt={t('trace.reachAlt')} />
            <figcaption>{t('trace.reachText')}</figcaption>
          </figure>
          <figure className="shot">
            <Shot file="shots/finding.webp" width={710} height={455} alt={t('trace.findingAlt')} />
            <figcaption>{t('trace.findingText')}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

export function Modules() {
  const { t } = useTranslation()
  const list = useList()
  return (
    <section id="modules" className="deep">
      <div className="wrap">
        <Heading center title={t('modules.title')} grad={t('modules.grad')} text={t('modules.subtitle')} />
        <ModuleHub />
        <div className="capabilities">
          {list('modules.capabilities').map((c, i) => (
            <div key={c.name}>
              <Icon name={CAPABILITY_ICONS[i]} />
              <div>
                <h3>{c.name} {c.status === 'planned' && <Status value="planned" />}</h3>
                <p className="soft small">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
        <More to="modules">{t('modules.more')}</More>
      </div>
    </section>
  )
}

export function Frameworks() {
  const { t } = useTranslation()
  const list = useList()
  return (
    <section id="compliance">
      <div className="wrap">
        <Heading title={t('compliance.title')} grad={t('compliance.grad')} text={t('compliance.subtitle')} />
        <div className="frameworks">
          {list('compliance.today').map((f) => (
            <div key={f.code}>
              <b>{f.count}</b>
              <h3><bdi dir="ltr">{f.code}</bdi></h3>
              <p>{f.note}</p>
            </div>
          ))}
        </div>
        <div className="releases">
          {list('compliance.planned').map((group) => (
            <div key={group.label}>
              <h3>{group.label} <Status value="planned" /></h3>
              <ul className="chips">{group.items.map((f) => <li key={f.code}><Tx>{f.code}</Tx></li>)}</ul>
            </div>
          ))}
        </div>
        <More to="compliance">{t('compliance.more')}</More>
      </div>
    </section>
  )
}

export function CoverageBlocks({ detailed }) {
  const { t } = useTranslation()
  const list = useList()
  return (
    <div className="coverage">
      <div>
        <Icon name="server" />
        <h3>{t('coverage.onprem.name')}</h3>
        <p className="soft small">{t('coverage.onprem.detail')}</p>
        <ul className="platforms">
          {list('coverage.onprem.platforms').map((name) => <li key={name}><b>{name}</b></li>)}
        </ul>
      </div>
      <div>
        <Icon name="cloud" />
        <h3>{t('coverage.cloud.name')}</h3>
        <ul>
          {list('coverage.cloud.providers').map((p) => (
            <li key={p.name}><b>{p.name}</b>{detailed && <small>{p.detail}</small>}</li>
          ))}
        </ul>
      </div>
      <div>
        <Icon name="grid" />
        <h3>{t('coverage.saas.name')}</h3>
        <p className="soft small">{t('coverage.saas.detail')}</p>
      </div>
    </div>
  )
}

export function Coverage() {
  const { t } = useTranslation()
  return (
    <section id="coverage" className="deep">
      <div className="wrap">
        <Heading title={t('coverage.title')} grad={t('coverage.grad')} text={t('coverage.subtitle')} />
        <CoverageBlocks />
        <More to="coverage">{t('coverage.more')}</More>
      </div>
    </section>
  )
}

const CHOICE_ICONS = ['grid', 'bulb', 'upload', 'puzzle', 'shield', 'home']

export function Choices() {
  const { t } = useTranslation()
  const list = useList()
  return (
    <section id="choices">
      <div className="wrap">
        <Heading title={t('choices.title')} grad={t('choices.grad')} text={t('choices.subtitle')} />
        <div className="cols-3">
          {list('choices.items').map((c, i) => (
            <div key={c.title}>
              <Icon name={CHOICE_ICONS[i]} />
              <h3>{c.title}</h3>
              <p className="soft small"><Tx>{c.text}</Tx></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const TEAM_ICONS = ['building', 'cloud', 'bulb']

export function Team() {
  const { t } = useTranslation()
  const list = useList()
  return (
    <section id="team" className="deep">
      <div className="wrap">
        <Heading title={t('team.title')} grad={t('team.grad')} text={t('team.subtitle')} />
        <div className="team">
          {list('team.expertise').map((e, i) => (
            <div key={e.area}>
              <Icon name={TEAM_ICONS[i]} />
              <h3>{e.area}</h3>
              <p className="soft small">{e.description}</p>
            </div>
          ))}
        </div>
        <h3 className="team-credentials">{t('team.certificatesLabel')}</h3>
        <ul className="chips chips-round">{list('team.certificates').map((c) => <li key={c}>{c}</li>)}</ul>
        <h3 className="team-credentials">{t('team.skillsLabel')}</h3>
        <ul className="chips chips-round">{list('team.skills').map((c) => <li key={c}>{c}</li>)}</ul>
        <p className="soft note">{t('team.tagline')}</p>
      </div>
    </section>
  )
}

export function Contact() {
  const { t } = useTranslation()
  const { openDemo } = useSite()
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <Heading center title={t('contact.title')} grad={t('contact.grad')} />
        <div className="contact-grid">
          <div>
            <h3>{t('contact.investorTitle')}</h3>
            <p className="soft">{t('contact.investorBody')}</p>
            <button type="button" className="btn-primary" onClick={() => openDemo('investor')}>{t('contact.investorButton')}</button>
          </div>
          <div>
            <h3>{t('contact.itTitle')}</h3>
            <p className="soft">{t('contact.itBody')}</p>
            <button type="button" className="btn-secondary" onClick={() => openDemo('')}>{t('contact.itButton')}</button>
          </div>
        </div>
        <p className="contact-direct">
          <span className="soft">{t('contact.direct')}</span>
          <a className="ltr-inline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a className="ltr-inline" href={CONTACT_PHONE_HREF}>{CONTACT_PHONE_DISPLAY}</a>
        </p>
      </div>
    </section>
  )
}
