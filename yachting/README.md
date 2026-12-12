# Yachting V0.1 — Benjamin Champly

An independent, static mini-site for two distinct audiences: yachting companies and professional skippers. It lives entirely in this directory and does not change the existing Champly.fr site, Astro configuration or Netlify settings.

## Preview locally

Open `index.html` in a browser, or serve this directory with `python3 -m http.server 8000` and visit `http://localhost:8000/`. The field questionnaire is at `research.html`. No build step or external assets are needed.

## Content and behavior

- English by default; French and Spanish can be selected on either page. The language is carried in the `?lang=fr` or `?lang=es` URL when moving between pages.
- The company path covers project management, business development, operational coordination and digital transformation. The skipper path presents ten exploratory support services and three formats without prices.
- The skipper concierge is explicitly a pilot concept. Crew sourcing or introductions need legal and contractual review before commercial use.
- The France–Tahiti passage is described as planned: departure on 27 December 2026, seven new boats announced, and an estimated two to three months. These are subject to change and do not imply completed maritime experience.
- Contact uses the email already configured in the existing site: `ben.champly@gmail.com`.

## Field questionnaire and privacy

`research.html` is separate from the commercial presentation and marked `noindex`. It asks about a recent concrete difficulty, crew search time, last-minute replacements, tools, logistics and payer, plus willingness to pay for a defined service. The export button downloads a JSON file using the browser's Blob API. There is no form submission, analytics, remote request, browser storage or automatic email. Answers disappear when the page is closed or refreshed unless exported. Interviewers should avoid identifying or confidential information without explicit agreement and store downloaded files securely.

## Repository integration limit

The current Astro build publishes `dist`, and these five files are outside `public` and `src/pages`. They can be reviewed locally or published as the root of a separate static site. Adding them alone does not make the mini-site part of the existing Champly.fr production Astro output. No deployment configuration is changed here.
