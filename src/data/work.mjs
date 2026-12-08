// Every project on the site. Numbers come from the CV and the LinkedIn posts; nothing is estimated.
const li = id => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`;
const gh = r => `https://biswajeet-stack.github.io/${r}/`;
export const unsplash = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const CASES = [
  {
    slug: 'paid-lead-engine',
    title: '500+ paid leads at under ₹600 each',
    short: 'Meta and Google Ads for a deep-tech education launch, with the tracking to prove what each rupee did.',
    org: 'OmSpace Rocket & Exploration', year: '2025–26', cats: 'paid data automation',
    img: 'assets/img/li/7406980680095744000-0.jpg',
    tags: ['Meta Ads', 'Google Ads', 'Zoho CRM', 'Power BI'],
    kpis: [['500+', 'leads'], ['<₹600', 'cost per lead'], ['₹30K+', 'revenue traced']],
  },
  {
    slug: 'omspace-organic-growth',
    title: '660K+ organic reach with zero ad spend',
    short: 'Three content sprints across Instagram, LinkedIn and X for an aerospace startup, built to pull non-followers in.',
    org: 'OmSpace Rocket & Exploration', year: 'May–Jul 2026', cats: 'content seo',
    img: 'assets/img/li/7478658753907658752-0.jpg', cover: 'assets/img/rocket.jpg',
    tags: ['Instagram', 'LinkedIn', 'X', 'Technical SEO'],
    kpis: [['660K+', 'organic reach'], ['72%', 'views from non-followers'], ['+320%', 'link taps']],
  },
  {
    slug: 'automation-system',
    title: 'A payment that onboards the customer by itself',
    short: 'Razorpay to Zoho CRM in real time, round-robin lead routing, tiered WhatsApp and email onboarding. 20+ workflows.',
    org: 'OmSpace Rocket & Exploration', year: '2025–26', cats: 'automation data',
    img: 'assets/img/li/7381000848589451264-0.jpg',
    tags: ['Pabbly Connect', 'Razorpay', 'Zoho CRM', 'AiSensy'],
    kpis: [['20+', 'live workflows'], ['0', 'manual lead entry'], ['Real-time', 'CRM sync']],
  },
  {
    slug: 'local-seo-shri-balaji',
    title: 'A Kanpur manufacturer, found on Google',
    short: 'Google Business Profile and local SEO for Shri Balaji Industries over six months, tracked monthly.',
    org: 'Shri Balaji Industries', year: 'Nov 2024 – Apr 2025', cats: 'seo',
    img: 'assets/img/li/7314855110101123073-0.jpg',
    tags: ['Google Business Profile', 'Local SEO', 'Search Console'],
    kpis: [['1,870+', 'profile views'], ['602', 'searches shown'], ['286+', 'customer actions']],
  },
];

// Smaller pieces of work: each links to the LinkedIn post or the live page.
export const MORE = [
  { title: 'Meta Ads micro-budget test', what: '₹493 over five days: 48.7K impressions, 209 landing-page views at ₹2.36 each, and a clear read that women converted cheaper.', cats: 'paid', img: 'assets/img/li/7457367377261776897-0.jpg', href: li('7457367377261776897'), year: '2026', kpi: ['₹2.36', 'per page view'] },
  { title: 'Lead analytics dashboard in Power BI', what: 'Raw lead sheets for an education vertical turned into segments by background, state and price point.', cats: 'data', img: 'assets/img/li/7406980680095744000-0.jpg', href: li('7406980680095744000'), year: '2025', kpi: ['State + age', 'segments'] },
  { title: 'Sales dashboard in Excel', what: 'Cleaned, merged and modelled a year of orders into revenue and KPI views. My most-read data post.', cats: 'data', img: 'assets/img/li/7300251049674559488-0.jpg', href: li('7300251049674559488'), year: '2025', kpi: ['4.4K', 'impressions'] },
  { title: 'Anonymous POSH complaint portal', what: 'A no-tracking reporting form for OmSpace that routes straight to a private HR sheet. No names, IDs or IPs stored.', cats: 'web', img: 'assets/img/li/7446866919829303296-0.jpg', href: gh('POSH-complaint-form'), year: '2026', kpi: ['0', 'identifiers kept'] },
  { title: 'Pehchan+, a local SEO studio', what: 'My own brand helping salons, cafés, studios and dentists rank on Google with profiles, reviews and local SEO.', cats: 'seo web', img: 'assets/img/li/7351100044491546625-0.jpg', href: gh('Pehchan-'), year: '2025', kpi: ['Live', 'site'] },
  { title: 'OmSpace monthly newsletter', what: 'Led a four-person team to ship the March 2026 issue, from the Founder’s Desk to Gujarat’s first sounding-rocket launch.', cats: 'content', img: 'assets/img/li/7445857405806223360-0.jpg', href: li('7445857405806223360'), year: '2026', kpi: ['4', 'person team'] },
  { title: 'AI-animated promo for Tutedude', what: 'Script, voice and 2D animation made end to end with AI tools, as a fast alternative to a studio shoot.', cats: 'content', img: 'assets/img/li/7527953348629803008-0.jpg', href: li('7527953348629803008'), year: '2026', kpi: ['946', 'impressions'] },
  { title: 'Interview shoot, two-camera setup', what: 'Cameras, softboxes, boom mics and live audio monitoring for a 20-minute conversation series.', cats: 'content', img: 'assets/img/li/7526240924377509888-0.jpg', href: li('7526240924377509888'), year: '2026', kpi: ['2', 'cameras'] },
  { title: 'Employer-branding reels', what: 'Green-screen lighting, retakes and on-set script edits with Gemini: the 90% nobody sees in a 30-second reel.', cats: 'content', img: 'assets/img/li/7432352411781955584-0.jpg', href: li('7432352411781955584'), year: '2026', kpi: ['1.2K', 'impressions'] },
  { title: 'Live marketing community, Tutedude', what: 'Three evening sessions a week on current tools and trends. 102 learners joined one session live.', cats: 'content', img: 'assets/img/li/7531921905092550656-0.jpg', href: li('7531921905092550656'), year: '2026', kpi: ['102', 'live in one session'] },
  { title: 'n8n cold-email engine', what: 'An outbound workflow at SOLVATIVE that writes personalised subject lines and bodies with AI, per campaign.', cats: 'automation', img: 'assets/img/stock/1563986768609-322da13575f3.jpg', href: '', year: '2025', kpi: ['End-to-end', 'outreach'] },
  { title: 'Healthcare networking event campaign', what: 'Stellar8Labs: a campaign that filled the room, plus a three-platform launch that lifted brand mentions 40%.', cats: 'paid content', img: 'assets/img/stock/1540575467063-178a50c2df87.jpg', href: '', year: '2025', kpi: ['120+', 'registrations'] },
  { title: 'Technical SEO audits', what: 'Found 15+ technical issues for JNC Tech, lifting 10+ key keywords, and fixed 20+ on-page errors for Purity Crystals.', cats: 'seo', img: 'assets/img/stock/1460925895917-afdab827c52f.jpg', href: '', year: '2025', kpi: ['10+', 'keywords up'] },
  { title: 'Zeepty social and SEO', what: 'Interactions up 30% with 15+ qualified leads in a month, and the SEO score from 66 to 72 for +12% organic traffic.', cats: 'seo content', img: 'assets/img/stock/1611162617213-7d7a39e9b1d7.jpg', href: 'https://www.linkedin.com/company/zeepty/posts/?feedView=all', year: '2025', kpi: ['+12%', 'organic traffic'] },
  { title: 'Overseas pipeline, InterBiz', what: 'A 200+ contact prospect list for overseas markets, and 10 leads from one happy-hour event.', cats: 'paid', img: 'assets/img/stock/1556761175-b413da4baf72.jpg', href: '', year: '2026', kpi: ['10', 'event leads'] },
  { title: 'Google Ads campaign explainer', what: 'A carousel on when to use Search, Display, YouTube and Performance Max, written for B2B teams.', cats: 'content paid', img: 'assets/img/li/7449301459654991872-0.jpg', href: li('7449301459654991872'), year: '2026', kpi: ['774', 'impressions'] },
];

// Small tools and pages, all live on GitHub Pages.
export const BUILDS = [
  { title: 'Emergence 6.0 RSVP', what: 'Event RSVP page for OmSpace’s annual event.', href: gh('RSVP_OMSPACE_EMREGENCE_6.0') },
  { title: 'OmSpace trivia game', what: 'A particle-backed space quiz for event booths.', href: gh('OmSpace-Trivia-Game') },
  { title: '22 Laws of Marketing quiz', what: 'Live quiz for my Tutedude community sessions.', href: gh('22-immutable-laws-of-marketing-quiz') },
  { title: 'Marketing teardown signup', what: 'Team signup that balances skill levels across teams.', href: gh('Marleting_Teardown_Project') },
  { title: 'MSP growth guidebook page', what: 'Lead-capture landing page with a self-assessment, for InterBiz.', href: gh('landing_page') },
  { title: 'Email signature generator', what: 'Brand-consistent signatures for the whole OmSpace team.', href: gh('Signature-maker') },
  { title: 'Transparent QR generator', what: 'QR codes with transparent backgrounds for print and decks.', href: gh('qr_code_generator') },
  { title: 'POSH reporting portal', what: 'Anonymous complaint form with zero tracking.', href: gh('POSH-complaint-form') },
];
