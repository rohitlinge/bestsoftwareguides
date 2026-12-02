// Central site settings. Edit these before you deploy.
export default {
  name: 'BestSoftwareGuides',
  domain: 'bestsoftwareguides.online',
  url: 'https://bestsoftwareguides.online',
  tagline: 'Software pricing and comparisons, sourced from vendor pages and dated.',
  description:
    'Independent software directory: ranked lists, pricing breakdowns and comparisons. Every price links to the vendor page and shows when it was checked.',
  contactEmail: 'hello@bestsoftwareguides.online',
  // Put a real, named person here as soon as you can. Named authors are a strong trust signal.
  // When you do: set type to 'Person', fill jobTitle and bio, and add profile URLs
  // (LinkedIn, X, GitHub) to sameAs. They go into the Person schema on every article.
  editor: {
    type: 'Organization', // 'Person' once a real editor is named
    name: 'BestSoftwareGuides Editorial Team',
    url: '/about/',
    jobTitle: '',
    bio: '',
    sameAs: [],
  },
  // Organization profiles (X, LinkedIn page, GitHub). Used in Organization schema and shown as
  // icon links in the page footer (YouTube and LinkedIn get icons; others a text link).
  sameAs: ['https://www.youtube.com/@bestsoftwareguides/', 'https://www.linkedin.com/company/bestsoftwareguides/'],
  // Search-console verification codes (the content="" value only). Leave empty if you verify by DNS.
  verification: { bing: 'B44B109BD1960C9727A4D8506739AE85', google: 'a5cNXQkPUuuJLY8hpXAeXhwlj8QIOn-qPo73MJgsF5E' },

  // ---- Drip-publishing ----
  // Day 0 of the content plan. Every item in src/data/schedule.json is published
  // on launchDate + its "day" offset. The daily GitHub Action rebuilds the site,
  // so new pages go live automatically on their day.
  // Override at build time with the LAUNCH_DATE env var (YYYY-MM-DD).
  launchDate: '2026-11-14',

  // Pages whose data is older than this are marked noindex until re-checked.
  maxDataAgeDays: 120,

  // Which template pages Google may index (2026-12). The rest stay live for readers but are
  // noindex,follow and left out of the sitemap, so search engines see a few hundred strong pages
  // instead of ~1,600 near-identical ones. Raise these slowly once the site is indexed and ranking.
  searchIndex: {
    compareTop: 3,      // index /compare/a-vs-b/ only when both tools are in the category's top N by score
    alternativesTop: 3, // index /tools/x/alternatives/ only for the top N by score in the tool's category
    pricingMinPlans: 3, // index /tools/x/pricing/ only when 3+ plans have a published price
  },

  // IndexNow key (also stored in public/<key>.txt)
  indexNowKey: '1ac3c2b52c1f3554a28994e63cc6d604',
};
