# Changelog

Notable changes to the HorizonAI Tech website, newest first.

## 2026-12-15: Farm-inspired theme

The navy base stays. Leaf green and wheat gold now carry the agriculture feel.

### Changed
- Accent colours: leaf green for buttons, links and highlights, wheat gold for the sun and harvest touches. Sunrise orange is now used only for drone detection markers. Cobalt blue is gone.
- Page backgrounds are a faint mint instead of blue-white; dark mode follows with a deep navy-teal.
- Dark sections fade from navy into deep field green, and the ground at the bottom is now crop rows running to the horizon instead of a blue grid.
- Home hero: the canola field and sky are shown clearly (before, a heavy dark overlay hid them), the "AI" in the name is green, and the hero ends in a soft rolling field edge.
- Section labels have a leaf instead of a dash, and list bullets are leaves instead of ticks.
- The service illustrations were redrawn in the new colours: crop plants in rows for Computer Vision, a field map on the phone for Software Development, growing bars for Analytics, and a sprout in the AI chat bubble.
- The rising-sun icons, step line, progress bar and header underline use the green-to-gold gradient.

## 2026-12-14: Services and redesign

Based on a review of the live TerraSky AI site (home, AI services, services, products, about and contact pages) and of this project.

### Added
- **Services page** (`/services`): six services with what the client gets and typical uses, a side index, agriculture analytics, a five-step process, three ways to engage, and industry examples.
- **Services section on the home page**: a grid of six cards linking to the matching part of the Services page. It replaces the old "What we build" list.
- Original SVG illustrations for each service.
- Services link in the header, a menu button on small screens, and a footer with service, company and contact links.
- Browser tab icon: the hexagon and shutter emblem from the logo, on navy.
- `AGENTS.md`, `CLAUDE.md` and this changelog.

### Changed
- Colour theme from green and gold to midnight navy, cobalt, sky blue and sunrise orange, in light and dark mode.
- Home hero, page headers, buttons and cards restyled. The home hero's main button now goes to Services.
- `app/globals.css` rewritten to remove duplicate and unused rules.
- Service names: "Data Analytics" is now "Data Engineering and Analytics", and "Automation" is now "Automation and AI Agents".

### Fixed
- The heading on the home page's agriculture banner was almost invisible against its dark background.
- Header links were hard to read after scrolling onto light content.
- The first paragraph on the About page touched its heading.
- Missing favicon (404).
- Stray space in the email link and an incomplete phone link on the contact page.

### To confirm before publishing
These were written for the new pages, partly modelled on TerraSky's services. Check that HorizonAI really offers them:
- Generative AI assistants that answer from a client's documents, with source citations and access controls.
- AI agents with human approval steps.
- The listed deliverables, the three ways to engage (feasibility study, pilot and build, ongoing support) and the infrastructure and energy examples.
