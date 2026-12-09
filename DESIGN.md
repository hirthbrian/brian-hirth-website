# Design

The site is a printed A4 CV lying on a desk: one white sheet on a cool grey ground, two columns, small precise type, navy ink. No colour besides navy.

## Tokens (src/styles/site.css)

| Token | Value | Use |
|---|---|---|
| `--desk` | `#e4e4e0` | page ground around the sheet |
| `--paper` | `#ffffff` | the sheet |
| `--ink` | `#1b2a3a` | name, headings, rules, links, the Email button |
| `--ink-hover` | `#2c4560` | button hover |
| `--text` | `#2e3338` | body text |
| `--muted` | `#5f666d` | dates, locations, secondary lines |
| `--rule` | `#d5d8dc` | hairlines between sections and jobs |

**Dark theme** (`:root[data-theme="dark"]`): the same sheet under a desk lamp. Desk `#0e1319`, paper `#18202a`, ink `#e4eaf1`, text `#c3cbd4`, muted `#8e98a3`, rules `#2e3946`. The Email button turns pale with dark text. The theme starts from the system setting and the moon/sun toggle saves the choice. Print always uses the light colours.

## Type

- **Hanken Grotesk** (variable, self-hosted in `public/fonts`): name (700, -0.03em), headings, UI, sidebar.
- **Source Serif 4** (400 + italic, self-hosted): reading text (About, job summaries, bullets), 1.0625rem / 1.6, max 68ch.
- Section heads: 0.75rem, 700, uppercase, 0.14em tracking, over a 1px hairline.
- Dates use tabular numerals.

## Layout

- Sheet: max 62rem, padding `clamp(1.25rem, 5vw, 4rem)`, soft two-layer paper shadow; a 2px navy rule under the name.
- Desktop: sidebar 15rem (photo, role, city, Email button, links, stack, languages, education) + main column (About, experience, projects, internships), 3.5rem gap.
- Phones (< 48rem): the sheet goes edge to edge, the Email button spans the width, then the reading column, then the sidebar lists.
- Print: the sheet becomes the page, the toggle is hidden.

## Components

- **Email button**: the only filled element on the page, navy, 6px radius.
- **Links**: navy, 1px underline at 35% opacity, solid on hover. Icons from Bootstrap Icons (CDN) at muted grey.
- **Logos**: companies, projects, internships and school get a small app-icon tile in full colour (2.5rem beside jobs and projects, 1.5rem in lists), on white with a hairline ring so light logos keep an edge in dark mode. No logo → a lettered tile in muted grey. Sources in `public/logos/SOURCES.md`.
- **Bullets**: a short navy dash, not a dot.
- **Header controls**: a moon/sun theme toggle, then EN / FR links to `/` and `/fr/`; the current language has a hairline border.

## Motion

One moment: the sheet settles 10px into place on load (0.6s, expo ease-out). Off for reduced motion and on phones.

## PDF CV

`/cv/en/` and `/cv/fr/` (`src/components/CvSheet.astro`, `src/styles/cv.css`) render one A4 page in the same system: navy ink, Hanken Grotesk + Source Serif 4, small-caps section heads, logo tiles. The root font size (10.25px) scales the whole sheet; the main column holds About and experience, a 58mm side column holds stack, project, internships, education and languages. Not linked from the site and marked `noindex`.
