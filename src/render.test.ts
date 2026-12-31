import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CONTENT, type Lang } from './content'
import { render } from './render'

describe.each<[Lang, string, string]>([
  ['nl', 'index.html', '/en/'],
  ['en', 'en/index.html', '/'],
])('pagina in %s', (lang, file, otherPath) => {
  const html = render(readFileSync(file, 'utf8'), lang)

  it('staat volledig in de HTML, in de goede taal', () => {
    expect(html).toContain(`<html lang="${lang}">`)
    expect(html).toContain(`<title>${CONTENT[lang].title}</title>`)
    expect(html).toContain(CONTENT[lang].heading)
    expect(html).not.toMatch(/<!--(head|page)-->/)
    expect(html).not.toContain('<script')
  })

  it('verwijst naar de andere taal, de projecten en het mailadres', () => {
    for (const href of [otherPath, 'https://ayllu.nl', 'https://www.jawbouw.nl', 'https://www.vandenende.it', 'mailto:maarten@webfabrik.nl']) {
      expect(html).toContain(`href="${href}"`)
    }
  })

  it('noemt de bedrijfsgegevens', () => {
    expect(html).toContain('Van den Ende IT')
    expect(html).toContain('69218161')
    expect(html).toContain('NL002057064B14')
  })
})
