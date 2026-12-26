// Registry of every page: path, SEO text, H1 and lastmod.
// Single source of truth for page metadata, navigation and sitemap lastmod.

export interface AlternateLink {
  lang: string;
  path: string;
}

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  h1: string;
  /** Short label for nav, footer and breadcrumbs. */
  label: string;
  /** ISO date (YYYY-MM-DD) of the last meaningful content change. */
  lastmod: string;
  /** ISO date first published; used for Article JSON-LD. */
  published: string;
  noindex?: boolean;
  lang?: string;
  locale?: string;
  alternates?: AlternateLink[];
}

const LAUNCH = '2026-10-06';
const DEPLOY_DATE = '2026-11-03';

function page(meta: Omit<PageMeta, 'lastmod' | 'published'> & Partial<PageMeta>): PageMeta {
  return { lastmod: LAUNCH, published: LAUNCH, lang: 'en-US', locale: 'en_US', ...meta };
}

export const CHORE_CHART_ALTERNATES: AlternateLink[] = [
  { lang: 'en', path: '/chore-chart-maker/' },
  { lang: 'pt-BR', path: '/pt/' },
  { lang: 'fr', path: '/fr/' },
];

export const PAGES = {
  home: page({
    path: '/',
    label: 'Home',
    title: 'Free Printable Chore Charts for Kids & Families',
    h1: 'Free Printable Chore Charts, Reward & Routine Charts for Kids and Families',
    description:
      'Make free printable chore charts, reward charts and morning & bedtime routine charts for kids. No sign-up — print on Letter or A4 in minutes.',
    lastmod: '2026-11-26',
  }),
  choreChartMaker: page({
    path: '/chore-chart-maker/',
    label: 'Chore Chart Maker',
    title: 'Free Chore Chart Maker – Printable Chore Charts for Kids',
    h1: 'Free Printable Chore Chart Maker',
    description:
      'Use this free chore chart maker to build a printable chore chart for kids in minutes: picture chores by age, weekly, routine or reward layouts. No sign-up.',
    alternates: CHORE_CHART_ALTERNATES,
    lastmod: '2026-11-04',
  }),
  ptChoreChartMaker: page({
    path: '/pt/',
    label: 'Tabela de Tarefas',
    lang: 'pt-BR',
    locale: 'pt_BR',
    alternates: CHORE_CHART_ALTERNATES,
    title: 'Tabela de Tarefas Grátis para Imprimir | Crianças',
    h1: 'Tabela de tarefas infantil para imprimir',
    description:
      'Crie uma tabela de tarefas infantil grátis para imprimir: rotinas semanais com figuras para crianças de todas as idades. Sem cadastro e direto no navegador.',
  }),
  frChoreChartMaker: page({
    path: '/fr/',
    label: 'Tableau de Tâches',
    lang: 'fr-FR',
    locale: 'fr_FR',
    alternates: CHORE_CHART_ALTERNATES,
    title: 'Tableau de Tâches Gratuit à Imprimer pour Enfants',
    h1: 'Tableau de tâches enfant gratuit à imprimer',
    description:
      'Créez un tableau de tâches gratuit à imprimer pour enfants: routines hebdomadaires avec images par âge. Simple, sans inscription et directement en ligne.',
  }),
  rewardChartMaker: page({
    path: '/reward-chart-maker/',
    label: 'Reward Chart',
    title: 'Reward Chart Maker – Free Printable Reward Charts',
    h1: 'Reward Chart Maker',
    description:
      'Make a free printable reward chart for kids with sticker boxes — set a 5–30 sticker goal, pick a prize and print on Letter or A4. No sign-up.',
    lastmod: '2026-12-03',
  }),
  rewardChartGuide: page({
    path: '/how-to-use-a-reward-chart/',
    label: 'Reward Chart Guide',
    title: 'How to Use a Reward Chart: Sticker Charts That Actually Work',
    h1: 'How to use a reward chart: sticker charts that actually work',
    description:
      'Make a free printable reward chart that works — pick one habit, set a 5–30 sticker goal, choose a prize and print on Letter or A4. No sign-up.',
    published: '2026-12-03',
    lastmod: '2026-12-03',
  }),
  choresByAge: page({
    path: '/chores-for-kids-by-age/',
    label: 'Chores by Age',
    title: 'Age-Appropriate Chores for Kids: List by Age (2–14)',
    h1: 'Age-appropriate chores for kids, by age',
    description:
      'Find age-appropriate chores for kids 2 to 14 — what each age can do, how long it takes, and how to start. Turn any age list into a printable chart.',
    lastmod: '2026-12-07',
  }),
  roommateChoreChart: page({
    path: '/roommate-chore-chart/',
    label: 'Roommate Chore Chart',
    title: 'Roommate Chore Chart Maker – Free Printable Schedule',
    h1: 'Roommate chore chart maker',
    description:
      'Make a free printable roommate chore chart — rotate cleaning weekly, split chores fairly between 2–8 housemates, print on Letter or A4. No sign-up.',
    lastmod: '2026-12-05',
  }),
  morningRoutineChart: page({
    path: '/morning-routine-chart/',
    label: 'Morning Routine Chart',
    title: 'Morning Routine Chart – Free Printable for Kids',
    h1: 'Morning routine chart for kids',
    description:
      'Make a free printable morning routine chart for kids with picture steps — wake up to backpack in 30–45 minutes. Print on Letter or A4, no sign-up.',
    lastmod: '2026-11-26',
  }),
  morningRoutineChartGuide: page({
    path: '/free-printable-morning-routine-chart-for-kids/',
    label: 'Morning Routine Guide',
    title: 'Morning Routine Chart for Kids: Free Printable with Pictures',
    h1: 'Morning routine chart for kids: free printable with pictures',
    description:
      'Build a free printable morning routine chart for kids with picture steps — wake up to backpack in 30–45 minutes. Print on Letter or A4, no sign-up.',
    published: '2026-11-29',
    lastmod: '2026-11-29',
  }),
  bedtimeRoutineChart: page({
    path: '/bedtime-routine-chart/',
    label: 'Bedtime Routine Chart',
    title: 'Bedtime Routine Chart – Free Printable Evening Checklist',
    h1: 'Bedtime routine chart for kids',
    description:
      'Make a free printable bedtime routine chart with picture steps for kids: brushing teeth, pajamas, books, and lights out. Print or save in minutes.',
    published: DEPLOY_DATE,
    lastmod: '2026-11-04',
  }),
  familyChoreChart: page({
    path: '/family-chore-chart/',
    label: 'Family Chore Chart',
    title: 'Family Chore Chart – Free Printable for the Whole House',
    h1: 'Family chore chart',
    description:
      'Plan housework for the whole family with a free printable family chore chart. Assign chores to each person, set a weekly schedule and print on Letter or A4.',
  }),
  freeChoreChartTemplate: page({
    path: '/free-chore-chart-template/',
    label: 'Free Chore Chart Templates',
    title: 'Free Chore Chart Template Maker – Print, No Sign-Up',
    h1: 'Free chore chart templates to edit and print',
    description:
      'Free chore chart maker templates you can edit online and print on Letter or A4. Get a PDF or PNG with no sign-up, no trial and nothing uploaded to a server.',
    lastmod: '2026-11-04',
  }),
  elegantChoreChart: page({
    path: '/elegant-chore-chart/',
    label: 'Elegant Chore Chart',
    title: 'Elegant Chore Chart Maker – Minimal Printable Designs',
    h1: 'Elegant chore chart maker',
    description:
      'An elegant chore chart maker for minimal charts that look good on the fridge or in a frame. Calm themes, clean lines and cardstock tips. Free, with no sign-up.',
  }),
  about: page({
    path: '/about/',
    label: 'About',
    title: 'About Chore Chart Maker',
    h1: 'About Chore Chart Maker',
    description:
      'Chore Chart Maker builds free, privacy-first printable tools for parents, teachers and households. Learn who makes the site and how we keep your data private.',
    lastmod: '2026-11-04',
  }),
  contact: page({
    path: '/contact/',
    label: 'Contact',
    title: 'Contact Chore Chart Maker',
    h1: 'Contact us',
    description:
      'Get in touch with the Chore Chart Maker team about our free printable chore chart tools: feedback, bug reports or ideas for new printable charts for kids.',
    lastmod: '2026-11-04',
  }),
  privacyPolicy: page({
    path: '/privacy-policy/',
    label: 'Privacy Policy',
    title: 'Privacy Policy | Chore Chart Maker',
    h1: 'Privacy policy',
    description:
      'How Chore Chart Maker protects your privacy: chart data stays in your browser, there are no accounts, and no third-party tracking cookies or scripts are used.',
    lastmod: '2026-11-04',
  }),
  terms: page({
    path: '/terms/',
    label: 'Terms of Use',
    title: 'Terms of Use | Chore Chart Maker',
    h1: 'Terms of use',
    description:
      "The terms of use for Chore Chart Maker's free printable tools, including acceptable use, printing and sharing your charts, and the limits of our responsibility.",
  }),
  notFound: page({
    path: '/404/',
    label: 'Page not found',
    title: 'Page Not Found | Chore Chart Maker',
    h1: 'Page not found',
    description:
      "Sorry, we couldn't find that page. Head back to Chore Chart Maker to make free printable chore charts, reward charts and routine charts for kids and families.",
    noindex: true,
  }),
  serverError: page({
    path: '/500/',
    label: 'Something went wrong',
    title: 'Something Went Wrong | Chore Chart Maker',
    h1: 'Something went wrong',
    description:
      'Something went wrong on our end. Your saved chart is safe in your browser. Please try again in a moment, or go back to the Chore Chart Maker home page.',
    noindex: true,
  }),
} as const satisfies Record<string, PageMeta>;

/** Ages with a published /chores-for-[N]-year-olds/ page. Add ages here as pages go live. */
export const AGE_PAGE_AGES = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] as const;

export function agePagePath(age: number): string {
  return `/chores-for-${age}-year-olds/`;
}

export function agePage(age: number): PageMeta {
  const isNew = age === 2 || age === 13 || age === 14;
  return page({
    path: agePagePath(age),
    label: `Chores for ${age}-Year-Olds`,
    title: `Chores for ${age}-Year-Olds: Age-Appropriate Chore List`,
    h1: `Chores for ${age}-year-olds`,
    description: `Age-appropriate chores for ${age}-year-olds, with daily and weekly ideas, tips for teaching each job, and a free printable chore chart you can customize.`,
    published: isNew ? DEPLOY_DATE : LAUNCH,
    lastmod: age === 11 ? '2026-12-26' : age === 10 ? '2026-12-24' : age === 9 ? '2026-12-22' : age === 8 ? '2026-12-16' : age === 7 ? '2026-12-15' : age === 6 ? '2026-12-09' : age === 5 ? '2026-12-08' : '2026-11-04',
  });
}

export function allPages(): PageMeta[] {
  return [...Object.values(PAGES), ...AGE_PAGE_AGES.map(agePage)];
}

export function indexablePages(): PageMeta[] {
  return allPages().filter((p) => !p.noindex);
}

/** Supporting pages that share the site-wide social image instead of having their own. */
const SHARED_OG_IMAGE_PATHS: ReadonlySet<string> = new Set([
  PAGES.about.path,
  PAGES.contact.path,
  PAGES.privacyPolicy.path,
  PAGES.terms.path,
]);

/** Main pages: indexable pages that get their own 1200×630 social image. */
export function ogImagePages(): PageMeta[] {
  return indexablePages().filter((p) => !SHARED_OG_IMAGE_PATHS.has(p.path));
}

/**
 * Public path of a page's own social image (made by scripts/generate-og-images.mjs),
 * or undefined when the page uses the site default.
 */
export function pageOgImagePath(page: PageMeta): string | undefined {
  if (page.noindex || SHARED_OG_IMAGE_PATHS.has(page.path)) return undefined;
  const slug = page.path === '/' ? 'home' : page.path.replace(/^\/|\/$/g, '');
  return `/og/${slug}.png`;
}
