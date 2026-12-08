// All site copy lives here so an ES locale can be added later without
// touching components. Headlines are split so one word can carry an
// accent color.

export const strings = {
  nav: {
    work: 'Work',
    blog: 'Blog',
    contact: 'Contact',
  },
  hero: {
    eyebrow: 'AI systems studio in Miami and Panamá',
    headline: {
      pre: 'AI systems built with Fortune 100 ',
      accent: 'discipline',
      post: '',
    },
    subline:
      'We put AI agents into production with the controls a Fortune 100 auditor would expect: scoped access, audit trails, spend caps, and human sign-off where it counts.',
    cta: 'Start a conversation',
    meta: ['Practice established 2019', 'Fortune 100 clients', 'English and Spanish'],
  },
  how: {
    eyebrow: 'What we do',
    headline: { pre: 'From duct tape to ', accent: 'discipline', post: '' },
    items: [
      {
        label: 'Advisory',
        title: 'Know what’s worth automating, and what it costs',
        body: 'An agent and AI-spend audit. We map what’s already running inside your tools, what it can touch, and what it will bill you, then leave you with a prioritized roadmap, whether or not you build with us.',
      },
      {
        label: 'Systems',
        title: 'Agents built to be audited',
        body: 'Custom agents wired into the systems you already run, each with its own identity, scoped permissions, and a log of every action. Delivered production-ready. Not a demo, not a template.',
      },
      {
        label: 'Governance',
        title: 'Governance that keeps up',
        body: 'Runtime limits, review queues, and cost meters for the agents you build and the ones your vendors ship. Readiness for the Colorado and California AI rules that take effect January 1, 2027.',
      },
    ],
    terms: [
      {
        k: 'Direct to principal',
        v: 'The person who scopes your system is the person who builds it',
      },
      {
        k: 'Fixed scope, in writing',
        v: 'Deliverables, timeline and cost agreed before work begins',
      },
      {
        k: 'Your data stays yours',
        v: 'NDA by default, never used to train models',
      },
      {
        k: 'Built to hand over',
        v: 'Documentation, a log of every agent action, clean ownership, no lock-in',
      },
    ],
  },
  work: {
    eyebrow: 'Selected work',
    headline: { pre: 'See the ', accent: 'work', post: '' },
    items: [
      {
        mock: 'grc',
        meta: '2019–present',
        title: 'Enterprise practice',
        body: 'Seven years designing and delivering governance, risk, and compliance platforms for Fortune 100 financial services companies — systems that govern regulatory obligations, audit trails, and risk workflows at institutional scale. The client work is under NDA. The standard it demands is the one every Lirium engagement is held to.',
        spec: [
          { k: 'Sector', v: 'Fortune 100 financial services' },
          { k: 'Scope', v: 'Governance, risk & compliance platforms' },
          { k: 'Since', v: '2019, ongoing' },
          { k: 'Status', v: 'Under NDA' },
        ],
        link: null,
      },
      {
        mock: 'agent',
        meta: '2026',
        title: 'Night Shift',
        body: 'The employee that never clocks out. A fully autonomous operator the studio built and runs on its own infrastructure, working an agile cadence around the clock: serious reasoning owns planning and review, and scoped work is delegated to specialized agents where the economics make sense. Capability where it matters, economics where it doesn’t.',
        spec: [
          { k: 'Runs on', v: 'Dedicated in-office hardware' },
          { k: 'Oversight', v: 'Review before anything ships' },
          { k: 'Pattern', v: 'Delegation to specialized agents' },
          { k: 'Cadence', v: 'Agile sprints, 24/7' },
        ],
        link: null,
      },
      {
        mock: 'etiqa',
        meta: '2025',
        title: 'Etiqa Health',
        body: 'A nutrition-intelligence app designed, engineered, and shipped end-to-end by the studio — product spec, AI scoring pipeline, mobile builds, and App Store and Google Play release. Live and in users’ hands today.',
        spec: [
          { k: 'Platform', v: 'iOS + Android' },
          { k: 'Role', v: 'Product spec → store release' },
          { k: 'Engine', v: 'AI nutrition scoring pipeline' },
          { k: 'Status', v: 'Live' },
        ],
        link: { label: 'etiqahealth.com', href: 'https://etiqahealth.com' },
      },
      {
        mock: 'fntz',
        meta: '2024',
        title: 'FNTZ Football',
        body: 'Every team, every league, one hub. Built as an internal tool, FNTZ consolidates live data from fantasy platforms and sports-data feeds — rosters, matchups, injury reports, betting lines — and layers analysis on top: injury-probability modeling, matchup projections, start–sit calls, waiver targets. Advice you can act on before kickoff, from one screen instead of six tabs.',
        spec: [
          { k: 'Type', v: 'Internal tool' },
          { k: 'Sources', v: 'Fantasy platforms + sports-data APIs' },
          { k: 'Models', v: 'Injury probability, matchup projections' },
          { k: 'Pattern', v: 'Many sources, one decision surface' },
        ],
        link: null,
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    headline: { pre: 'Start the ', accent: 'conversation', post: '' },
    email: 'team@lirium.ai',
    blurb: 'One conversation is usually enough to know whether we’re the right fit.',
    location: 'Miami, FL · Ciudad de Panamá',
    entity: 'Challenger Corporation USA, S.A.',
    copyright: `© ${new Date().getFullYear()}`,
    legal: {
      privacy: 'Privacy',
      terms: 'Terms',
    },
  },
} as const
