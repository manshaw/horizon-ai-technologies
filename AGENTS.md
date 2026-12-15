# AGENTS.md

Instructions for AI coding assistants (and new developers) working on this project. Read this first, and add an entry to [CHANGELOG.md](CHANGELOG.md) after any change a visitor would notice.

## What this is

The website of **HorizonAI Tech** (HORIZONAI TECHNOLOGIES (SMC-PRIVATE) LIMITED), the Pakistan branch of **TerraSky AI** (Canada, https://www.terraskyai.com/). Next.js 15 App Router, React 19, plain JavaScript, one global stylesheet. No database, API routes or tests.

## Commands

```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

`npm run dev` and `npm run build` both write to `.next`. Stop the dev server before building, or it will break until restarted.

## Where things live

| Path | Contents |
| --- | --- |
| `app/page.js` | Home: hero, services grid, agriculture band, call to action |
| `app/services/page.js` | Services: six services, agriculture analytics, process, engagement options, industries |
| `app/agriculture`, `app/projects`, `app/about`, `app/contact` | The other pages |
| `app/globals.css` | All styling. Colour variables are at the top |
| `app/layout.js` | Fonts (Bricolage Grotesque, Hanken Grotesk), header, footer, site metadata |
| `app/icon.svg` | Browser tab icon: the emblem cut from `public/images/logo.png`, embedded as an image. Remake it if the logo changes |
| `data/content.js` | Services, process steps, plans, industries, projects, FAQs |
| `components/ServiceArt.js` | SVG illustration for each service |
| `components/ServiceIndex.js` | Side list on the Services page that follows the scroll position |
| `components/` (others) | Header (with mobile menu), Footer, scroll reveal, scroll progress, detection demo, contact form |
| `public/images` | Photos and drone imagery |

## Common tasks

- **Change wording:** edit `data/content.js`. Page headings and intros are in the page files.
- **Add a service:** add an entry to `services` in `data/content.js`, then an illustration under the same `slug` in `components/ServiceArt.js` (the page fails to render without one). The home grid layout in `globals.css` (`.bento`) is sized for six cards, so adjust it too, and update the "Six services" line in `app/page.js`.
- **Change colours:** edit the variables at the top of `globals.css`. The dark surfaces, illustrations (`ServiceArt.js`) and `icon.svg` also contain fixed colour values.

## Design rules

- Theme is "dawn over the fields": midnight navy `#0a1128` (the sky and the tech), leaf green `#46d17b` (crops and the main accent, `#14804a` for text and buttons on light backgrounds), wheat gold `#f4b942` (the sun and harvest), sky blue `#38bdf8` (small highlights). Page backgrounds are a faint mint, not white.
- Orange `#ff8a4c` is kept only for drone detection markers (the viewfinder corners). Do not use it for buttons or links.
- Recurring motifs: the horizon gradient line (sky, green, gold), crop rows running to the horizon on dark sections, leaf-shaped bullets, a rolling field edge under the home hero, and orange viewfinder corners.
- The home hero uses the canola field photo. Keep it bright; the text is lifted by a soft shade, not by darkening the whole image.
- Keep it visibly different from TerraSky AI, which uses olive, muted gold and cream with a serif heading font. Stay with navy plus bright leaf green; do not drift towards olive, brown or cream. Share the service structure, not the look, copy or images.
- Every section must work in light mode, dark mode (`prefers-color-scheme`) and at 390px width. Respect `prefers-reduced-motion`.
- The logo is white, so it only works on dark backgrounds.

## Content rules

- Do not publish figures, client names, certifications or response times that the team has not confirmed. TerraSky's statistics (input savings, detection accuracy, scouting speed) are TerraSky's claims and must not be copied here.
- The industries on the Services page are examples of where the services apply, not a client list.
- Write in plain English, in your own words.

## Known limits

- The contact form opens the visitor's email app. For real submissions, replace `send()` in `components/ContactForm.js` with a call to an API route or email service.
