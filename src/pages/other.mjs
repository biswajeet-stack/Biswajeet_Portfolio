import { SITE, arrow, ext, esc } from '../layout.mjs';
import { postCard, CAT, icon } from '../components.mjs';

export function linkedin(posts) {
  const r = '';
  const total = posts.reduce((a, p) => a + (p.impressions || 0), 0);
  const filters = [['all', 'All posts'], ...Object.entries(CAT)];
  const body = `
<section class="phero" data-enter aria-labelledby="p-h">
  <div class="wrap phero__row">
    <div>
      <h1 id="p-h" data-split>Every post, from the first to <em>this week&rsquo;s.</em></h1>
      <p class="lede" data-e="1">All ${posts.length} of my LinkedIn posts, pulled into one place: campaign breakdowns, playbooks, certifications and career moments. Each card opens the original post.</p>
      <div class="hero__ctas" data-e="1"><a class="btn btn--blue" href="${SITE.linkedin}" target="_blank" rel="noopener" data-magnetic>${icon(r, 'linkedin')}Follow on LinkedIn</a></div>
    </div>
    <div class="phero__stats" data-e="1">
      <div><span class="num" data-count="${posts.length}">${posts.length}</span><span>posts</span></div>
      <div><span class="num" data-count="${Math.round(total / 1000)}" data-suf="K+">${Math.round(total / 1000)}K+</span><span>impressions</span></div>
      <div><span class="num" data-count="3980">3,980</span><span>followers</span></div>
    </div>
  </div>
</section>
<section class="section--tight" style="padding-top:0" aria-label="Posts">
  <div class="wrap">
    <div class="filters" data-filters="#posts" role="group" aria-label="Filter posts">
      ${filters.map(([f, l], i) => `<button class="filter" data-f="${f}" aria-pressed="${i === 0}">${l}</button>`).join('')}
    </div>
    <div class="posts" id="posts">${posts.map((p, i) => postCard(p, r, { lazy: i > 5 })).join('')}</div>
  </div>
</section>`;
  return {
    path: 'linkedin.html', active: 'linkedin.html',
    title: 'LinkedIn posts | Biswajeet Parida',
    desc: `All ${posts.length} LinkedIn posts by Biswajeet Parida: Meta and Google Ads breakdowns, SEO, automation, content production and career milestones.`,
    body,
  };
}

const JOBS = [
  { when: 'Oct 2026 – now', where: 'Raipur', role: 'Sr. Executive, Marketing', org: 'InterBiz Consulting', now: true, pts: [
    'Built a prospect list of <b>200+ contacts</b> for overseas markets and generated <b>10 leads</b> from a happy-hour event.',
    'Prepare and deliver product pitches and presentations to prospective international clients.',
    'Oversee sales operations, and prepare sales reports and projections.'] },
  { when: 'Oct 2026 – now', where: 'Remote', role: 'Marketing Community Session Host &amp; Lead', org: 'Tutedude (freelance)', now: true, pts: [
    'Host <b>3 live marketing sessions a week</b> for an edtech learner community; 102 learners joined one session live.',
    'Plan the session calendar, prepare topic outlines on current tools and trends, and deliver monthly MIS reports.'] },
  { when: 'Sep 2025 – Oct 2026', where: 'Ahmedabad', role: 'Digital Marketing Specialist', org: 'OmSpace Rocket &amp; Exploration', pts: [
    'Led a <b>9-member marketing team</b>; won the <b>Voice of the Mission Award</b> at OMSPACE EMERGENCE 6.0 and Employee of the Month (Feb 2026).',
    'Ran Meta and Google Ads with the agency on a ₹2–3 lakh budget: <b>500+ leads at under ₹600</b> per lead.',
    'Built a Razorpay webhook to Zoho CRM integration that links leads to <b>₹30,000+ in revenue</b> in real time.',
    'Power BI dashboards and state-wise, age-based lead reports that guided sales and improved data sent to the agency.',
    'Designed <b>20+ automated workflows</b> in Pabbly and AiSensy for communication, certificates and ebook delivery.',
    'Set up Zoho CRM and Zoho People; wrote the Master Automation File and SOPs for the new education vertical.'] },
  { when: 'Jun – Sep 2025', where: 'Punjab', role: 'Digital Marketing Intern', org: 'SOLVATIVE', pts: [
    'Built an <b>automated cold-email and lead-generation workflow in n8n</b> with AI-written subject lines and bodies.',
    'Ran the content calendar for LinkedIn, Instagram and Bluesky, and updated the new website in Storyblok CMS.'] },
  { when: 'Mar – Jun 2025', where: 'Punjab', role: 'Digital Marketing Intern', org: 'Zeepty', pts: [
    'Raised LinkedIn and Instagram interactions by <b>30%</b>, generating <b>15+ qualified leads</b> in one month.',
    'Took the site&rsquo;s SEO score from 66 to 72, for <b>+12% organic traffic</b> in four weeks.',
    'Wrote 5 blog posts for Gen Z creators on earning beyond affiliate marketing, lifting engagement 25%.'] },
  { when: 'Jan – Feb 2025', where: 'Punjab', role: 'Digital Marketing Intern', org: 'Stellar8Labs', pts: [
    'Ran a healthcare networking event campaign that drove <b>120+ registrations</b>; helped a 3-platform launch lift brand mentions 40%.',
    'Found <b>15+ technical SEO issues</b> for JNC Tech (10+ keywords up) and fixed 20+ on-page errors for Purity Crystals.',
    'A content calendar that grew LinkedIn engagement 20% and followers 15%.'] },
  { when: 'Sep 2023 – Sep 2024', where: 'Chhattisgarh', role: 'High School Teacher', org: 'VR. Educational Academy', pts: [
    'Class teacher for grade 10 with a <b>100% pass rate</b>, through weekly skill workshops and career guidance.',
    'Ran the &ldquo;Mind Spark&rdquo; sports meet (50+ participants) and the annual function for 500+ attendees.'] },
];

const CERTS = [
  ['PPC Fundamentals', 'Semrush Academy, Sep 2025', '7378063566798639104-0.jpg', '7378063566798639104'],
  ['Keyword Research Essentials', 'Semrush Academy, Sep 2025', '7370791065580351488-0.jpg', '7370791065580351488'],
  ['International SEO', 'Semrush Academy, Sep 2025', '7373018085580218368-0.jpg', '7373018085580218368'],
  ['Claude Mastery for Marketers', 'Airtribe, 2026', '7495441376218718208-0.jpg', '7495441376218718208'],
  ['Google Analytics 4', 'Udemy, 2025', '7385202390704197632-0.jpg', '7385202390704197632'],
  ['Generative AI Mastermind', 'Outskill, Jul 2025', '7357113767870033920-0.jpg', '7357113767870033920'],
  ['Google Digital Marketing &amp; E-commerce', 'Coursera, Oct 2024', '7289297553471258624-0.jpg', '7289297553471258624'],
  ['Google Data Analytics', 'Coursera, Nov 2024', '7289296125805613056-0.jpg', '7289296125805613056'],
  ['Google AI Essentials', 'Coursera, Nov 2024', '7289295270058606593-0.jpg', '7289295270058606593'],
  ['Performance Marketing', 'Tutedude, 2026', '7460652700150673409-0.jpg', '7460652700150673409'],
  ['DaVinci Resolve', 'Tutedude, 2026', '7523274605394927617-0.jpg', '7523274605394927617'],
  ['Figma UI Design for Beginners', 'Jul 2025', '7350206523542814720-0.jpg', '7350206523542814720'],
];

export function experience() {
  const r = '';
  const body = `
<section class="phero" data-enter aria-labelledby="e-h">
  <div class="wrap phero__row">
    <div>
      <h1 id="e-h" data-split>Two years in, a team <em>already led.</em></h1>
      <p class="lede" data-e="1">From teaching a grade-10 class to leading a 9-person marketing team at a rocket company. MBA in progress at Lovely Professional University.</p>
    </div>
    <div class="phero__stats" data-e="1">
      <div><span class="num" data-count="7">7</span><span>roles</span></div>
      <div><span class="num" data-count="${CERTS.length}">${CERTS.length}</span><span>certifications</span></div>
    </div>
  </div>
</section>
<section class="section--tight" style="padding-top:0" aria-label="Work history">
  <div class="wrap timeline">
    <div class="timeline__line" aria-hidden="true"><i></i></div>
    ${JOBS.map(j => `<article class="job" data-reveal>
      <div class="job__when"><b>${j.when}</b>${j.where}</div>
      <div><h3>${j.role}${j.now ? '<span class="job__now"><span class="pulse"></span>Now</span>' : ''}</h3><div class="job__org">${j.org}</div><ul>${j.pts.map(p => `<li>${p}</li>`).join('')}</ul></div>
    </article>`).join('')}
  </div>
</section>
<section class="section section--white" aria-labelledby="ed-h">
  <div class="wrap">
    <div class="section__head"><h2 id="ed-h" data-split>Education.</h2><p class="lede" data-reveal>A science degree first, then business school.</p></div>
    <div class="edu">
      <div data-reveal><h3>MBA</h3><p>Lovely Professional University, Mittal School of Business, Punjab</p><p style="margin-top:12px"><b>Oct 2024 – now</b></p></div>
      <div data-reveal><h3>B.Sc. Zoology (Honours)</h3><p>Jupiter Degree College, Bhubaneswar</p><p style="margin-top:12px"><b>2020 – 2023</b>, CGPA <span class="num">8.99</span></p></div>
    </div>
  </div>
</section>
<section class="section" aria-labelledby="ce-h">
  <div class="wrap">
    <div class="section__head"><h2 id="ce-h" data-split>Certifications.</h2><p class="lede" data-reveal>Each one links to the LinkedIn post where I shared it, certificate included. Plus LinkedIn Business Analysis &amp; Process Management (Oct 2024).</p></div>
    <div class="certs">
      ${CERTS.map(([t, s, img, id]) => `<a class="cert" href="https://www.linkedin.com/feed/update/urn:li:activity:${id}/" target="_blank" rel="noopener" data-reveal><div class="cert__img" style="background-image:url(assets/img/li/${img})"><img src="assets/img/li/${img}" alt="" loading="lazy"></div><div class="cert__body"><b>${t}</b><span>${s}</span></div></a>`).join('')}
    </div>
  </div>
</section>
<section class="section section--night section--tight" aria-labelledby="x-h">
  <div class="wrap">
    <div class="section__head" style="margin-bottom:28px"><h2 id="x-h" data-split>Off the clock.</h2><p class="lede" data-reveal>CBSE national cluster archery player. Second place in the school quiz, and a shelf of debate and speech prizes. I also mentor students on Unstop and joined McKinsey.org&rsquo;s Forward programme in 2026.</p></div>
  </div>
</section>`;
  return {
    path: 'experience.html', active: 'experience.html',
    title: 'Experience | Biswajeet Parida',
    desc: 'Work history, education and certifications: InterBiz Consulting, Tutedude, OmSpace Rocket & Exploration, SOLVATIVE, Zeepty, Stellar8Labs. MBA, Lovely Professional University.',
    body,
  };
}

export function contact() {
  const r = '';
  const body = `
<section class="contact" data-enter aria-labelledby="ct-h">
  <div class="wrap contact__grid">
    <div>
      <h1 id="ct-h" data-split>Hiring for growth? <em>Let&rsquo;s talk.</em></h1>
      <p class="lede" data-e="1">I&rsquo;m looking for a performance, growth or marketing-automation role where I own numbers, not just tasks. Email is fastest; I reply within a day.</p>
      <a class="mail" href="mailto:${SITE.email}" data-e="1">${SITE.email}</a>
      <div class="hero__ctas" data-e="1">
        <a class="btn btn--blue" href="mailto:${SITE.email}?subject=Role%20at%20" data-magnetic>Write an email ${arrow}</a>
        <button class="copybtn" data-copy="${SITE.email}">Copy email</button>
      </div>
    </div>
    <div data-e="2">
      <div class="ways">
        <a class="way" href="${SITE.linkedin}" target="_blank" rel="noopener"><span class="ic">${icon(r, 'linkedin')}</span><div><b>LinkedIn</b><span>3,980 followers, 72 posts</span></div>${ext}</a>
        <a class="way" href="${SITE.resume}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#FFCBA8" stroke-width="2" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14h6M9 17h4"/></svg></span><div><b>Résumé</b><span>Two pages, PDF</span></div>${ext}</a>
        <a class="way" href="${SITE.github}" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg></span><div><b>GitHub</b><span>The pages and tools I&rsquo;ve built</span></div>${ext}</a>
      </div>
      <dl class="facts" style="margin-top:28px">
        <div><dt>Based in</dt><dd>Raipur, India</dd></div>
        <div><dt>Open to</dt><dd>Delhi NCR, Bengaluru, remote</dd></div>
        <div><dt>Focus</dt><dd>Performance, SEO, automation</dd></div>
      </dl>
    </div>
  </div>
</section>`;
  return {
    path: 'contact.html', active: 'contact.html',
    title: 'Contact | Biswajeet Parida',
    desc: 'Email Biswajeet Parida about performance marketing, growth and marketing-automation roles. Open to Delhi NCR, Bengaluru and remote.',
    body,
  };
}

export function notFound() {
  return {
    path: '404.html', active: '',
    title: 'Page not found | Biswajeet Parida',
    desc: 'This page does not exist.',
    body: `<section class="contact" data-enter aria-labelledby="nf-h"><div class="wrap"><h1 id="nf-h" data-split>This page <em>bounced.</em></h1><p class="lede" data-e="1">The link is broken or the page moved. Everything worth seeing is one click away.</p><div class="hero__ctas" data-e="1"><a class="btn btn--blue" href="{{BASE}}index.html">Go home ${arrow}</a><a class="btn btn--ghost" href="{{BASE}}work.html">See the work</a></div></div></section>`,
  };
}
