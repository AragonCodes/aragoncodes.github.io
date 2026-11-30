import { content, links, stackLine, type CaseStudy, type Lang, type Metric } from './content'
import { Mermaid } from './Mermaid'

function Metrics({ items }: { items: Metric[] }) {
  return (
    <dl className="metrics">
      {items.map((m) => (
        <div key={m.label}>
          <dt>{m.value}</dt>
          <dd>{m.label}</dd>
        </div>
      ))}
    </dl>
  )
}

function Case({ study, didTitle }: { study: CaseStudy; didTitle: string }) {
  return (
    <article className="case" id={study.id}>
      <h3>{study.title}</h3>
      <p className="context">{study.context}</p>
      <Metrics items={study.metrics} />
      <h4>{didTitle}</h4>
      <ul>
        {study.did.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <Mermaid chart={study.diagram} label={study.diagramLabel} />
      <ul className="tags">
        {study.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </article>
  )
}

export function App({ lang }: { lang: Lang }) {
  const t = content[lang]
  return (
    <>
      <header className="site-header">
        <a className="brand" href={lang === 'de' ? '/de/' : '/'}>
          <img src="/img/logo.png" alt="" width="28" height="28" />
          Kevin Aragon
        </a>
        <nav aria-label="Main">
          <a href="#work">{t.nav.work}</a>
          <a href="#approach">{t.nav.approach}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="lang" aria-label="Language">
          <a href="/" lang="en" aria-current={lang === 'en' ? 'page' : undefined}>
            EN
          </a>
          <a href="/de/" lang="de" aria-current={lang === 'de' ? 'page' : undefined}>
            DE
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <p className="kicker">{t.hero.kicker}</p>
          <h1>{t.hero.title}</h1>
          <p className="lead">{t.hero.lead}</p>
          <ul className="tags">
            {stackLine.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="actions">
            <a className="button primary" href="#work">
              {t.hero.seeWork}
            </a>
            <a className="button" href={links.linkedin}>
              LinkedIn
            </a>
          </p>
          <Metrics items={t.hero.stats} />
        </section>

        <section id="work">
          <h2>{t.work.title}</h2>
          <p className="intro">{t.work.intro}</p>
          {t.work.cases.map((c) => (
            <Case key={c.id} study={c} didTitle={t.work.didTitle} />
          ))}
        </section>

        <section id="approach">
          <h2>{t.approach.title}</h2>
          <ol className="principles">
            {t.approach.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="experience">
          <h2>{t.experience.title}</h2>
          <ol className="timeline">
            {t.experience.jobs.map((job) => (
              <li key={job.company + job.period}>
                <p className="period">{job.period}</p>
                <div>
                  <h3>
                    {job.role}, {job.company}
                  </h3>
                  <p>{job.summary}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="education">{t.experience.education}</p>
        </section>

        <section id="earlier">
          <h2>{t.earlier.title}</h2>
          <div className="earlier">
            {t.earlier.items.map((item) => (
              <figure key={item.name}>
                <img src={item.image} alt={item.alt} loading="lazy" />
                <figcaption>
                  <strong>{item.name}</strong>
                  {item.body}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="about" className="about">
          <img src="/img/kevin.jpg" alt={t.about.photoAlt} width="220" height="220" loading="lazy" />
          <div>
            <h2>{t.about.title}</h2>
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.body}</p>
          <p className="actions">
            <a className="button primary" href={`mailto:${links.email}`}>
              {t.contact.email}
            </a>
            <a className="button" href={links.linkedin}>
              LinkedIn
            </a>
            <a className="button" href={links.github}>
              GitHub
            </a>
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} Kevin Aragon. {t.footer} <a href={links.source}>GitHub</a>
        </p>
      </footer>
    </>
  )
}
