import { CONTENT, EMAIL, PATHS, type Lang } from './content'
import { AylluLogo, BuildDrawing, Factory, FinishedDrawing, Mark, SketchDrawing } from './drawings'

const STEP_DRAWINGS = [SketchDrawing, BuildDrawing, FinishedDrawing]

export function Page({ lang }: { lang: Lang }) {
  const t = CONTENT[lang]
  const other: Lang = lang === 'nl' ? 'en' : 'nl'
  return (
    <>
      <header className="hero">
        <div className="wrap bar">
          <a className="brand" href={PATHS[lang]}><Mark />WebFabrik</a>
          <nav aria-label={t.menu}>
            <a className="nav-link" href="#ayllu">Ayllu</a>
            <a className="nav-link" href="#projecten">{t.navProjects}</a>
            <a className="nav-link" href="#werkwijze">{t.navWork}</a>
            <a className="nav-link" href="#contact">Contact</a>
            <a className="lang" href={PATHS[other]} hrefLang={other} lang={other}>{t.switchTo}</a>
          </nav>
        </div>
        <div className="wrap intro">
          <h1>{t.heading}</h1>
          <p>{t.intro}</p>
          <div className="row">
            <a className="button" href={`mailto:${EMAIL}`}>{t.mail}</a>
            <a className="button light" href="#ayllu">{t.seeAyllu}</a>
          </div>
        </div>
        <Factory label={t.picture} />
      </header>

      <main>
        <section id="ayllu" className="ayllu">
          <div className="wrap ayllu-grid">
            <div className="ayllu-text">
              <AylluLogo />
              <h2>{t.aylluHeading}</h2>
              <p>{t.aylluText}</p>
              <ul>{t.aylluPoints.map((point) => <li key={point}>{point}</li>)}</ul>
              <div className="row">
                <a className="button" href="https://ayllu.nl">{t.aylluButton}</a>
                <span>{t.aylluStatus}</span>
              </div>
            </div>
            <div className="phone">
              <img src="/ayllu-rit.webp" alt={t.aylluAlt} width={720} height={1330} loading="lazy" />
            </div>
          </div>
        </section>

        <section id="projecten">
          <div className="wrap band">
            <h2>{t.projectsHeading}</h2>
            <div className="projects">
              <article>
                <img src="/jawbouw.webp" alt={t.jawAlt} width={1280} height={660} loading="lazy" />
                <h3>JAW Bouw &amp; Timmerwerken</h3>
                <p>{t.jawText}</p>
                <a href="https://www.jawbouw.nl">jawbouw.nl</a>
              </article>
              <article>
                <img src="/vandenende.webp" alt={t.itAlt} width={1280} height={660} loading="lazy" />
                <h3>van den Ende IT</h3>
                <p>{t.itText}</p>
                <a href="https://www.vandenende.it">vandenende.it</a>
              </article>
            </div>
          </div>
        </section>

        <section id="werkwijze" className="work">
          <div className="wrap band">
            <h2>{t.workHeading}</h2>
            <ol className="steps">
              {t.steps.map((step, i) => {
                const Drawing = STEP_DRAWINGS[i]
                return (
                  <li key={step.title}>
                    <Drawing />
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="wrap band">
          <h2>{t.contactHeading}</h2>
          <p>{t.contactText}</p>
          <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <div className="legal"><span>{t.company}</span><span>{t.kvk}</span><span>{t.vat}</span></div>
        </div>
      </footer>
    </>
  )
}
