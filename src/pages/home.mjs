import { SITE, arrow, ext, esc } from '../layout.mjs';
import { postCard, caseCard, icon, reelCard } from '../components.mjs';
import { REELS } from '../data/reels.mjs';
import { CASES, BUILDS } from '../data/work.mjs';

const TOOLS = [
  ['meta', 'Meta Ads'], ['googleads', 'Google Ads'], ['googleanalytics', 'Google Analytics 4'], ['googletagmanager', 'Tag Manager'],
  ['googlesearchconsole', 'Search Console'], ['semrush', 'Semrush'], ['zoho', 'Zoho CRM'], ['powerbi', 'Power BI'],
  ['pabbly', 'Pabbly Connect'], ['n8n', 'n8n'], ['razorpay', 'Razorpay'], ['whatsapp', 'AiSensy WhatsApp'],
  ['microsoftexcel', 'Excel'], ['figma', 'Figma'], ['canva', 'Canva'], ['storyblok', 'Storyblok'],
  ['linkedin', 'LinkedIn'], ['instagram', 'Instagram'],
];

export default function home(posts) {
  const path = 'index.html', r = '';
  const tool = ([k, l]) => k === 'pabbly'
    ? `<span class="marquee__item"><span class="dot" style="background:#2563EB">P</span>${l}</span>`
    : `<span class="marquee__item"><img src="assets/icons/${k}.svg" alt="" width="26" height="26">${l}</span>`;
  const marquee = TOOLS.map(tool).join('');
  const featured = ['7478658753907658752', '7457367377261776897', '7381000848589451264']
    .map(id => posts.find(p => p.id === id)).map(p => postCard(p, r)).join('');
  const followers = '3,980';

  const body = `
<section class="hero" data-enter aria-labelledby="hero-h">
  <div class="wrap hero__grid">
    <div>
      <div class="hero__status" data-e="1"><span class="pulse"></span>Open to roles in Delhi NCR, Bengaluru or remote</div>
      <h1 id="hero-h" data-split>I turn attention into leads you can <em>count.</em></h1>
      <p class="lede" data-e="1">I&rsquo;m Biswajeet, a performance marketer who builds the whole funnel: the ads, the content, and the automation that catches every lead. In my last role that meant 500+ leads at under ₹600 each for a space-tech startup, and 660K people reached without a rupee of ad spend.</p>
      <div class="hero__ctas" data-e="1">
        <a class="btn btn--blue" href="work.html" data-magnetic>See the work ${arrow}</a>
        <a class="btn btn--ghost" href="${SITE.resume}" target="_blank" rel="noopener">Download résumé</a>
      </div>
      <div class="hero__proof" data-e="1">
        <div><span class="num" data-count="9">9</span><span>person team led</span></div>
        <div><span class="num" data-count="20" data-suf="+">20+</span><span>automations live</span></div>
        <div><span class="num" data-count="3980">${followers}</span><span>LinkedIn followers</span></div>
      </div>
    </div>
    <div class="funnel" data-e="2" aria-label="Funnel from my last role: 660 thousand organic reach, 500 plus paid leads, under 600 rupees per lead, 30 thousand rupees revenue traced in the CRM.">
      <div class="funnel__top"><span><b>Funnel</b>, OmSpace 2025–26</span><span class="funnel__live"><i></i>Live</span></div>
      <div class="funnel__stage">
        <svg class="funnel__shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>
        <canvas aria-hidden="true"></canvas>
        <div class="funnel__rows" aria-hidden="true">
          <div class="funnel__row"><span class="label">Organic reach, three sprints</span><span class="num"><span data-count="660" data-suf="K+">660K+</span><small>zero ad spend</small></span></div>
          <div class="funnel__row"><span class="label">Paid leads</span><span class="num"><span data-count="500" data-suf="+">500+</span><small>Meta + Google</small></span></div>
          <div class="funnel__row"><span class="label">Cost per lead</span><span class="num">&lt;₹<span data-count="600">600</span><small>₹2–3 lakh budget</small></span></div>
          <div class="funnel__row"><span class="label">Revenue traced in CRM</span><span class="num">₹<span data-count="30" data-suf="K+">30K+</span><small>Razorpay to Zoho</small></span></div>
        </div>
      </div>
      <div class="funnel__foot">
        <span class="chip">${icon(r, 'meta')}Meta Ads</span><span class="chip">${icon(r, 'googleads')}Google Ads</span><span class="chip">${icon(r, 'zoho')}Zoho CRM</span><span class="chip">${icon(r, 'powerbi')}Power BI</span>
      </div>
    </div>
  </div>
</section>

<div class="marquee" aria-label="Tools I use every week"><div class="marquee__track">${marquee}${marquee.replace(/<span class="marquee__item"/g, '<span class="marquee__item" aria-hidden="true"')}</div></div>

${REELS.length ? `<section class="section section--tight" aria-labelledby="reels-h">
  <div class="wrap">
    <div class="section__head">
      <div><p class="kicker" data-reveal>Reels I made</p><h2 id="reels-h" data-split>Short films, <em>shot on a phone.</em></h2></div>
      <p class="lede" data-reveal>Concept, shoot and edit, all mine, from my creator account @biswajeet_capture. Tap any reel to watch it here.</p>
    </div>
    <div class="reels">${REELS.map(m => reelCard(m, r)).join('')}</div>
  </div>
</section>

` : ''}
<section class="section" aria-labelledby="do-h">
  <div class="wrap">
    <div class="section__head">
      <h2 id="do-h" data-split>Three jobs, <em>one funnel.</em></h2>
      <p class="lede" data-reveal>Most marketers pick a lane. I work across the three that decide whether a campaign pays: buying attention, earning it, and never losing the lead once it arrives.</p>
    </div>
    <div class="disc">
      <article class="disc__card" data-reveal data-inview>
        <div class="frag" aria-hidden="true">
          <table class="adtable">
            <thead><tr><th>Campaign</th><th>Leads</th><th>CPL</th></tr></thead>
            <tbody>
              <tr><td><span class="camp">${icon(r, 'meta')}Meta, lead form</span></td><td>500+</td><td class="tag-good">&lt;₹600</td></tr>
              <tr><td><span class="camp">${icon(r, 'meta')}5-day test</span></td><td>209 LPV</td><td class="tag-good">₹2.36</td></tr>
              <tr><td><span class="camp">${icon(r, 'googleads')}Search</span></td><td>live</td><td>tracked</td></tr>
            </tbody>
          </table>
          <div class="bar-mini"><i style="--w:78%"></i></div>
        </div>
        <h3>Paid and performance</h3>
        <p>Meta and Google Ads planned with the agency, then read like a P&amp;L: cost per lead, drop-off between click and page view, which audience converts cheaper.</p>
        <ul><li>500+ leads under ₹600 each</li><li>Audience tests that move budget</li><li>PPC and keyword research certified</li></ul>
      </article>
      <article class="disc__card" data-reveal>
        <div class="frag" aria-hidden="true">
          <div class="gauge" data-val="72">
            <svg viewBox="0 0 112 112"><circle class="ring-bg" cx="56" cy="56" r="46" fill="none" stroke-width="10"/><circle class="ring" cx="56" cy="56" r="46" fill="none" stroke-width="10" transform="rotate(-90 56 56)"/></svg>
            <div class="gauge__txt"><span class="num">72</span><div class="muted">SEO score, up from 66</div></div>
          </div>
          <div class="kw"><div><span>“industries in kanpur”</span><b>90 searches</b></div><div><span>Organic traffic, 4 weeks</span><b>+12%</b></div></div>
        </div>
        <h3>SEO and content</h3>
        <p>Technical audits, Google Business Profiles and content calendars that reach people who don&rsquo;t follow you yet. 72% of one sprint&rsquo;s views came from non-followers.</p>
        <ul><li>Local, technical and international SEO</li><li>Reels, shoots and newsletters</li><li>660K+ organic reach in three sprints</li></ul>
      </article>
      <article class="disc__card" data-reveal>
        <div class="frag" aria-hidden="true">
          <div class="flow" data-k="h">
            <div class="flow__node flow__node--in">${icon(r, 'razorpay')}Payment</div>
            <div class="flow__node flow__node--hub"><span class="dot" style="width:22px;height:22px;border-radius:6px;background:#2563EB;color:#fff;display:grid;place-items:center;font-size:.7rem;font-weight:800">P</span>Pabbly<br>Connect</div>
            <div class="flow__node flow__node--out">${icon(r, 'zoho')}Zoho CRM</div>
            <div class="flow__node flow__node--out">${icon(r, 'whatsapp')}WhatsApp</div>
            <div class="flow__node flow__node--out">${icon(r, 'powerbi')}Power BI</div>
          </div>
        </div>
        <h3>Automation and CRM</h3>
        <p>The plumbing behind the campaigns: a payment lands in the CRM in real time, the hot lead goes to a salesperson, and the customer gets the right welcome on WhatsApp and email.</p>
        <ul><li>20+ workflows in Pabbly, AiSensy, n8n</li><li>Zoho CRM and Zoho People set-up</li><li>Power BI lead segmentation</li></ul>
      </article>
    </div>
  </div>
</section>

<section class="section section--tight arena-wrap" aria-labelledby="ab-h">
  <div class="wrap">
    <div class="section__head">
      <div><p class="kicker" data-reveal>Mini-game &middot; 4 rounds</p><h2 id="ab-h" data-split>Call the <em>A/B test.</em></h2></div>
      <p class="lede" data-reveal>Four real results from my campaigns. Pick the winner before I show the data. Media buyers guess right about half the time.</p>
    </div>
    <div class="arena" data-arena data-reveal>
      <div class="arena__top"><span class="arena__round">Round <b data-ab-n>1</b> of 4</span><span class="arena__score">Score <b data-ab-score>0</b></span></div>
      <p class="arena__ctx" data-ab-ctx></p>
      <h3 class="arena__q" data-ab-q></h3>
      <div class="arena__opts" data-ab-opts></div>
      <div class="arena__result" data-ab-result hidden aria-live="polite"></div>
      <div class="arena__foot"><button class="btn btn--blue" data-ab-next hidden>Next round</button></div>
    </div>
  </div>
  <script type="application/json" id="ab-data">${JSON.stringify([
    { ctx: '5-day Meta test, &#8377;493 budget', q: 'Which audience got cheaper landing-page views?', opts: [['Women', 2.18, '&#8377;2.18 per view'], ['Men', 2.47, '&#8377;2.47 per view']], win: 0, why: 'The algorithm sent 68% of reach to men, yet women were 12% cheaper per landing-page view. Budget moved to the cheaper audience.' },
    { ctx: 'June Instagram sprint, 269.9K views', q: 'Who watched most of the content?', opts: [['Existing followers', 28, '28% of views'], ['Non-followers', 72, '72% of views']], win: 1, why: 'Hooks and formats were written for strangers, so discovery did the heavy lifting. Link taps rose 320%.' },
    { ctx: 'Same Meta test, 415 link clicks', q: 'How many of those clicks actually saw the landing page?', opts: [['About three in four', 75, 'would be 311 of 415'], ['About half', 50.4, '209 of 415']], win: 1, why: 'Half the paid clicks were lost before the page loaded. Fixing load speed was worth more than any creative change.' },
    { ctx: 'Google Business Profile, Kanpur manufacturer', q: 'Which search showed the business more often?', opts: [['&ldquo;balaji industries&rdquo;', 72, '72 searches'], ['&ldquo;industries in kanpur&rdquo;', 90, '90 searches']], win: 1, why: 'A generic category search beat the brand name. People were finding a supplier, not looking one up, so the profile was written for that search.' }
  ]).replace(/</g, '\u003c')}</script>
</section>

<section class="section section--white" aria-labelledby="work-h">
  <div class="wrap">
    <div class="section__head">
      <h2 id="work-h" data-split>Selected work, <em>with the numbers.</em></h2>
      <div data-reveal><p class="lede" style="margin-bottom:20px">Four projects told end to end: the problem, what I set up, and what moved.</p><a class="link" href="work.html">See every project &rarr;</a></div>
    </div>
    <div class="feature">
      ${caseCard(CASES[0], r, 'a')}${caseCard(CASES[2], r, 'b')}${caseCard(CASES[3], r, 'c')}${caseCard(CASES[1], r, 'd')}
    </div>
  </div>
</section>

<section class="section section--night statement" aria-labelledby="st-h">
  <div class="wrap statement__grid">
    <div class="statement__photo" data-reveal><img src="assets/img/li/7478635591723761664-0.jpg" alt="The Voice of the Mission Award trophy held up outside the OmSpace office" loading="lazy" data-parallax></div>
    <div>
      <p class="kicker" data-reveal>Voice of the Mission Award, OMSPACE EMERGENCE 6.0</p>
      <h2 id="st-h" class="sr-only" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Recognition</h2>
      <blockquote data-reveal>&ldquo;A voice is only as strong as <span class="hl">the team behind it.</span>&rdquo;</blockquote>
      <cite data-reveal>From my post accepting the award for leading OmSpace&rsquo;s 9-person marketing team.</cite>
      <div class="awards">
        <div class="award" data-reveal><b>Employee of the Month</b><span>OmSpace, February 2026</span></div>
        <div class="award" data-reveal><b>McKinsey.org Forward</b><span>Selected for the 2026 programme</span></div>
        <div class="award" data-reveal><b>Mentor on Unstop</b><span>Business and management</span></div>
        <div class="award" data-reveal><b>Session host, Tutedude</b><span>102 learners live in one night</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="li-h">
  <div class="wrap">
    <div class="section__head">
      <h2 id="li-h" data-split>I write about the work, <em>in public.</em></h2>
      <div data-reveal><p class="lede" style="margin-bottom:20px">72 LinkedIn posts so far: campaign breakdowns, playbooks and the occasional opinion. My most-read one reached 39.5K people.</p><a class="link" href="linkedin.html">Read all 72 posts &rarr;</a></div>
    </div>
    <div class="counts" data-inview style="margin-bottom:56px">
      <div><span class="num" data-count="72">72</span><p>posts since December 2024</p></div>
      <div><span class="num" data-count="3980">3,980</span><p>followers on LinkedIn</p></div>
      <div><span class="num" data-count="39.5" data-dec="1" data-suf="K">39.5K</span><p>impressions on my most-read post</p></div>
      <div><span class="num" data-count="13">13</span><p>certifications shared along the way</p></div>
    </div>
    <div class="posts" data-reveal>${featured}</div>
  </div>
</section>

<section class="section section--white section--tight" aria-labelledby="b-h">
  <div class="wrap">
    <div class="section__head">
      <h2 id="b-h" data-split>I also build <em>the pages.</em></h2>
      <p class="lede" data-reveal>When a campaign needs an RSVP page, a quiz or a lead magnet by Friday, I ship it myself. All of these are live.</p>
    </div>
    <div class="worklist">
      ${BUILDS.slice(0, 6).map((b, i) => `<a class="wrow" href="${b.href}" target="_blank" rel="noopener" data-reveal><span class="wrow__yr">Live</span><h3>${esc(b.title)}</h3><span class="wrow__what">${esc(b.what)}</span><span class="wrow__kpi"></span><span class="wrow__arrow">${ext}</span></a>`).join('')}
    </div>
  </div>
</section>`;

  return {
    path, active: 'index.html',
    title: 'Biswajeet Parida | Performance marketer, SEO and marketing automation',
    desc: 'Performance marketer from India: Meta and Google Ads, SEO and content, and the Zoho, Pabbly and Power BI automation behind them. 500+ leads under ₹600 each.',
    body,
  };
}
