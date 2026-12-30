import { renderToStaticMarkup } from 'react-dom/server'
import { CONTENT, PATHS, SITE, type Lang } from './content'
import { Page } from './Page'

function Head({ lang }: { lang: Lang }) {
  const t = CONTENT[lang]
  return (
    <>
      <title>{t.title}</title>
      <meta name="description" content={t.description} />
      <link rel="canonical" href={SITE + PATHS[lang]} />
      <link rel="alternate" hrefLang="nl" href={SITE + PATHS.nl} />
      <link rel="alternate" hrefLang="en" href={SITE + PATHS.en} />
      <link rel="alternate" hrefLang="x-default" href={SITE + PATHS.nl} />
      <meta property="og:title" content={t.title} />
      <meta property="og:description" content={t.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={SITE + PATHS[lang]} />
      <meta property="og:image" content={`${SITE}/og-${lang}.png`} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}

/** Vult een HTML-bestand met de kop en inhoud in één taal. De site heeft geen JavaScript in de browser nodig. */
export function render(html: string, lang: Lang): string {
  return html
    .replace('<!--head-->', () => renderToStaticMarkup(<Head lang={lang} />))
    .replace('<!--page-->', () => renderToStaticMarkup(<Page lang={lang} />))
}
