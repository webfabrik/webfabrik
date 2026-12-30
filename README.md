# webfabrik.nl

De site van WebFabrik, in het Nederlands (`/`) en Engels (`/en/`).

De pagina's worden bij het bouwen als kant-en-klare HTML weggeschreven. Er gaat geen JavaScript naar de
browser en er wordt niets van andere domeinen geladen: geen cookies, geen Google.

| Wat | Waar |
| --- | --- |
| Teksten in beide talen | `src/content.ts` |
| Opbouw van de pagina | `src/Page.tsx` |
| Tekeningen (fabriek, stappen) | `src/drawings.tsx` |
| Vormgeving | `src/style.css` |
| Schermafdrukken van projecten | `public/` |

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint && npm test && npm run build
npm run test:e2e   # Playwright, computer en telefoon
```

Netlify zet `main` live op https://www.webfabrik.nl. De beveiligingskoppen staan in `netlify.toml`.
