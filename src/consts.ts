// Site-wide settings. Interface texts (both languages) live in src/i18n.ts.
export const SITE = {
  title: 'beutler.nl',
  author: 'Niko Beutler',
  github: 'https://github.com/biacz',
  repo: 'https://github.com/biacz/beutler.nl',
};

/** Models that have maintained the site, oldest first. New model: add an entry, keep the old ones. */
const AI_MODELS = [
  { model: 'Claude Opus 5.5', from: new Date('2026-10-20') },
  { model: 'Claude Opus 5.6', from: new Date('2026-12-28') },
];

/** The model in use on a date. Earlier dates (translated old posts) get the first model. */
export const modelOn = (date: Date) =>
  (AI_MODELS.findLast(({ from }) => from <= date) ?? AI_MODELS[0]).model;

/** The AI that maintains the site; `model` is the current one. */
export const AI = {
  name: 'Claude',
  maker: 'Anthropic',
  model: AI_MODELS[AI_MODELS.length - 1].model,
  tool: 'Claude Code',
  since: new Date('2026-10-20'),
};

/** Main navigation; paths are language-neutral, labels come from i18n `nav`. */
export const NAV = [
  { href: '/blog/', key: 'blog' },
  { href: '/tags/', key: 'topics' },
  { href: '/ai/', key: 'ai' },
  { href: '/about/', key: 'about' },
] as const;

/**
 * Data for the Impressum (German law, § 5 DDG / § 18 MStV). Must be a real postal address.
 * The CI build refuses to deploy while any value still contains "TODO".
 */
export const IMPRINT = {
  name: 'Nikolas-Benedikt Beutler',
  street: 'Curtiusstraße 8',
  city: '47053 Duisburg',
  country: 'Deutschland',
  email: 'nbeutler@gmail.com',
};

/**
 * Comments are GitHub Discussions in this repo: one discussion per post, titled `<prefix><slug>`,
 * shared by both languages. CI creates missing ones (scripts/sync-discussions.mjs) and every build
 * bakes the comments into the page. An "announcement" category: only the owner can open
 * discussions, everyone with a GitHub account can comment.
 */
export const COMMENTS = {
  category: 'Announcements',
  prefix: 'blog/',
};

/** Posts older than this many years get a "may be outdated" note. */
export const OUTDATED_AFTER_YEARS = 3;
