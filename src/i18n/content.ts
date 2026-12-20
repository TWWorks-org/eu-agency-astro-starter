export type Locale = 'en' | 'de';

export interface ProjectItem {
  client: string;
  sector: string;
  year: string;
  summary: string;
  metric: string;
}

export interface SiteCopy {
  lang: Locale;
  studioName: string;
  tagline: string;
  nav: {
    work: string;
    services: string;
    contact: string;
    privacy: string;
    switchLabel: string;
    switchPath: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    facts: [string, string, string];
  };
  services: {
    heading: string;
    intro: string;
    items: Array<{ title: string; body: string }>;
  };
  work: {
    heading: string;
    intro: string;
    allLink: string;
    projects: ProjectItem[];
  };
  privacyStrip: {
    heading: string;
    body: string;
    bullets: string[];
  };
  contact: {
    heading: string;
    intro: string;
    nameLabel: string;
    emailLabel: string;
    companyLabel: string;
    messageLabel: string;
    submitLabel: string;
    sendingLabel: string;
    successMessage: string;
    demoNote: string;
    privacyNoticePrefix: string;
    privacyLinkText: string;
    responsePromise: string;
  };
  footer: {
    note: string;
    privacy: string;
    builtWith: string;
  };
}

export const COPY: Record<Locale, SiteCopy> = {
  en: {
    lang: 'en',
    studioName: 'Nordwerk',
    tagline: 'Fast, privacy-first websites for European B2B teams.',
    nav: {
      work: 'Work',
      services: 'Services',
      contact: 'Contact',
      privacy: 'Privacy',
      switchLabel: 'DE',
      switchPath: 'de/',
    },
    hero: {
      eyebrow: 'European Web Studio · Static by Default',
      title: 'Websites that load in 40ms and need zero cookie banners.',
      subtitle:
        'We design and ship static Astro frontends for European B2B companies. No WordPress maintenance, no US tracking scripts, and GDPR-ready EU contact forms.',
      primaryCta: 'Start a project',
      secondaryCta: 'Selected work',
      facts: ['0 cookies set', '100% EU infrastructure', 'Lighthouse 100/100'],
    },
    services: {
      heading: 'What we build',
      intro: 'Three focused engagements with fixed scope and zero framework bloat.',
      items: [
        {
          title: 'Static B2B marketing sites',
          body: 'Astro + Tailwind 4 sites deployed to European edge infrastructure. Sub-second page loads, clean semantic HTML, and zero plugin patching.',
        },
        {
          title: 'WordPress to Astro migrations',
          body: 'Move off slow PHP themes and fragile contact plugins while preserving URL structure, redirects, and search rankings.',
        },
        {
          title: 'GDPR-clean lead capture',
          body: 'Contact and quote forms wired to EU-hosted FormHaven endpoints in Germany with delivery-failure alerts and zero third-party CAPTCHA cookies.',
        },
      ],
    },
    work: {
      heading: 'Selected work',
      intro: 'Recent launches for European engineering, logistics, and fintech teams.',
      allLink: 'View all case studies',
      projects: [
        {
          client: 'Kestrel Freight',
          sector: 'Rotterdam · Logistics',
          year: '2026',
          summary: 'Replaced a 4.2 MB WordPress site with a bilingual static Astro build and EU quote forms.',
          metric: '94% smaller payload',
        },
        {
          client: 'Bergmann Messtechnik',
          sector: 'Munich · Industrial',
          year: '2026',
          summary: 'Migrated 180 product datasheets and DSGVO-compliant distributor inquiry forms.',
          metric: '0 third-party cookies',
        },
        {
          client: 'Aalto Ledger',
          sector: 'Helsinki · B2B SaaS',
          year: '2026',
          summary: 'Design system, documentation hub, and localized EN/DE landing pages.',
          metric: '100 Lighthouse score',
        },
      ],
    },
    privacyStrip: {
      heading: 'Built for European compliance without dark patterns',
      body: 'This starter ships with zero external font CDNs, zero consent popups, and a working EU contact form endpoint.',
      bullets: [
        'System typography: zero Google Fonts requests',
        'Static HTML output: works on GitHub Pages, Bunny, Cloudflare, or Hetzner',
        '1-command FormHaven CLI setup: npx formhaven init --write',
      ],
    },
    contact: {
      heading: 'Tell us about your project',
      intro: 'Send a short brief. Messages are routed through an EU form backend in Germany and answered within one business day.',
      nameLabel: 'Name',
      emailLabel: 'Work email',
      companyLabel: 'Company (optional)',
      messageLabel: 'Project brief',
      submitLabel: 'Send message',
      sendingLabel: 'Sending...',
      successMessage: 'Message received. We will reply within one business day.',
      demoNote: 'Demo mode: run `npx formhaven init` and set PUBLIC_FORMHAVEN_ENDPOINT in .env to connect your live EU endpoint.',
      privacyNoticePrefix: 'Submitted data is processed solely to answer your inquiry. See our ',
      privacyLinkText: 'Privacy Policy',
      responsePromise: 'Average reply time: under 24 hours (CET).',
    },
    footer: {
      note: 'Zero cookies. Zero external trackers. Hosted in the EU.',
      privacy: 'Privacy & GDPR',
      builtWith: 'Forms powered by FormHaven (EU)',
    },
  },
  de: {
    lang: 'de',
    studioName: 'Nordwerk',
    tagline: 'Schnelle, datensparsame Websites fuer europaeische B2B-Teams.',
    nav: {
      work: 'Projekte',
      services: 'Leistungen',
      contact: 'Kontakt',
      privacy: 'Datenschutz',
      switchLabel: 'EN',
      switchPath: '',
    },
    hero: {
      eyebrow: 'Europaeisches Webstudio · Statisch ab Werk',
      title: 'Websites, die in 40 ms laden und kein Cookie-Banner brauchen.',
      subtitle:
        'Wir gestalten und entwickeln statische Astro-Frontends fuer europaeische B2B-Unternehmen. Ohne WordPress-Wartung, ohne US-Tracker und mit DSGVO-konformem EU-Kontaktformular.',
      primaryCta: 'Projekt anfragen',
      secondaryCta: 'Ausgewaehlte Projekte',
      facts: ['0 Cookies gesetzt', '100% EU-Infrastruktur', 'Lighthouse 100/100'],
    },
    services: {
      heading: 'Unsere Leistungen',
      intro: 'Drei klare Leistungspakete mit festem Umfang und ohne Framework-Ballast.',
      items: [
        {
          title: 'Statische B2B-Websites',
          body: 'Astro + Tailwind 4 auf europaeischer Infrastruktur. Sofortige Ladezeiten, sauberes HTML und keine Sicherheits-Updates fuer Plugins.',
        },
        {
          title: 'Migration von WordPress zu Astro',
          body: 'Umstieg von langsamen PHP-Themes und Kontakt-Plugins bei voller Erhaltung aller URLs, Weiterleitungen und Rankings.',
        },
        {
          title: 'DSGVO-saubere Kontaktformulare',
          body: 'Anfrageformulare ueber EU-gehostete FormHaven-Endpunkte in Deutschland mit Zustellwarnungen und ohne CAPTCHA-Cookies.',
        },
      ],
    },
    work: {
      heading: 'Ausgewaehlte Projekte',
      intro: 'Aktuelle Launches fuer europaeische Industrie-, Logistik- und SaaS-Unternehmen.',
      allLink: 'Alle Projekte ansehen',
      projects: [
        {
          client: 'Kestrel Freight',
          sector: 'Rotterdam · Logistik',
          year: '2026',
          summary: 'Abloesung einer 4,2-MB-WordPress-Seite durch ein zweisprachiges Astro-Frontend mit EU-Formular.',
          metric: '94% weniger Datenmenge',
        },
        {
          client: 'Bergmann Messtechnik',
          sector: 'Muenchen · Industrie',
          year: '2026',
          summary: 'Migration von 180 Produktdatenblaettern und DSGVO-konformen Haendler-Anfrageformularen.',
          metric: '0 Drittanbieter-Cookies',
        },
        {
          client: 'Aalto Ledger',
          sector: 'Helsinki · B2B SaaS',
          year: '2026',
          summary: 'Design-System, Dokumentationsportal und zweisprachige EN/DE-Landingpages.',
          metric: '100 Lighthouse-Score',
        },
      ],
    },
    privacyStrip: {
      heading: 'Fuer europaeischen Datenschutz gebaut, ohne Cookie-Banner',
      body: 'Dieses Starter-Template verzichtet auf externe Font-CDNs, Tracking-Skripte und US-Formularanbieter.',
      bullets: [
        'System-Typografie: keine externen Google-Fonts-Anfragen',
        'Statisches HTML: laeuft auf GitHub Pages, Bunny, Cloudflare oder Hetzner',
        '1-Befehl-Setup mit FormHaven CLI: npx formhaven init --write',
      ],
    },
    contact: {
      heading: 'Projekt unverbindlich anfragen',
      intro: 'Senden Sie eine kurze Beschreibung. Anfragen werden ueber ein EU-Formular-Backend in Deutschland verarbeitet und binnen eines Werktags beantwortet.',
      nameLabel: 'Name',
      emailLabel: 'Geschaeftliche E-Mail',
      companyLabel: 'Unternehmen (optional)',
      messageLabel: 'Projektbeschreibung',
      submitLabel: 'Nachricht senden',
      sendingLabel: 'Wird gesendet...',
      successMessage: 'Nachricht erhalten. Wir antworten innerhalb eines Werktags.',
      demoNote: 'Demo-Modus: Fuehren Sie `npx formhaven init` aus und setzen Sie PUBLIC_FORMHAVEN_ENDPOINT in .env.',
      privacyNoticePrefix: 'Ihre Angaben werden ausschliesslich zur Bearbeitung Ihrer Anfrage verarbeitet. Details im ',
      privacyLinkText: 'Datenschutz',
      responsePromise: 'Antwortzeit im Schnitt: unter 24 Stunden (MEZ).',
    },
    footer: {
      note: 'Keine Cookies. Keine Tracker. Hosting in der EU.',
      privacy: 'Datenschutz & DSGVO',
      builtWith: 'Formulare via FormHaven (EU)',
    },
  },
};

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
