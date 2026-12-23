# EU Agency Astro Starter (Nordwerk)

A zero-cookie, bilingual (**EN / DE**) Astro 7 + Tailwind 4 starter built for European freelancers, web studios, and B2B agencies. Pre-wired with [FormHaven](https://formhaven.net) for 100% EU contact forms (Hetzner Germany, Bunny.net Slovenia, Scaleway France; no US processors).

## Features

- **Zero cookies & zero external fonts:** Clean system typography (no Google Fonts CDN requests), no consent banner needed.
- **Bilingual EN / DE out of the box:** `/` (English) and `/de/` (German) with matching contact and GDPR/DSGVO privacy pages.
- **Working EU contact form:** Progressive-enhancement `fetch` + plain HTML POST fallback, `_gotcha` honeypot, and optional cookie-free `bot-check.js` proof-of-work.
- **GDPR / DSGVO privacy pages included:** `/privacy/` and `/de/datenschutz/` with a ready-to-update FormHaven processor disclosure.
- **Static & portable:** `output: 'static'` with `BASE_URL`-safe links for GitHub Pages, Cloudflare Pages, Bunny, Netlify, or Hetzner.

## 2-Minute Setup

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FTWWorks-org%2Feu-agency-astro-starter&env=PUBLIC_FORMHAVEN_ENDPOINT&envDescription=FormHaven%20EU%20form%20endpoint%20URL%20(run%20npx%20formhaven%20init%20to%20reserve%20one%20with%20no%20account)&envLink=https%3A%2F%2Fformhaven.net%2Fguides%2Fastro-contact-form&project-name=eu-agency-astro-starter&repository-name=eu-agency-astro-starter)

```bash
npm install
npx formhaven init
```

Copy `.env.example` to `.env` and paste your reserved FormHaven endpoint:

```bash
PUBLIC_FORMHAVEN_ENDPOINT=https://formhaven.net/f/YOUR_FORM_ID
```

Open the 1-click activation link printed by `npx formhaven init`, press **Activate**, and run:

```bash
npm run dev
```

Generate the exact privacy-policy paragraph from your form's live retention settings:

```bash
npx formhaven privacy <id> --key <setup_key> --lang en
npx formhaven privacy <id> --key <setup_key> --lang de
```

## Commands

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start local dev server at `localhost:4321` |
| `npm run build` | Build static site to `./dist/` |
| `npm run preview` | Preview the production build locally |

## License

MIT
