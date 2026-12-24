import { arrow, esc } from '../layout.mjs';
import { icon } from '../components.mjs';
import { CASES } from '../data/work.mjs';

const R = '../';
const hbar = (label, val, max, shown, color = 'var(--cobalt)') =>
  `<div class="hbar"><span>${label}</span><div class="hbar__track"><i style="--w:${(val / max * 100).toFixed(1)}%;background:${color}"></i></div><span class="num">${shown}</span></div>`;
const results = items => `<div class="results" data-inview>${items.map(([n, l, opt = {}]) =>
  `<div><span class="num"${opt.count ? ` data-count="${opt.count}"${opt.pre ? ` data-pre="${opt.pre}"` : ''}${opt.suf ? ` data-suf="${opt.suf}"` : ''}${opt.dec ? ` data-dec="${opt.dec}"` : ''}` : ''}>${n}</span><span>${l}</span></div>`).join('')}</div>`;
const fig = (src, alt) => `<figure class="figure" data-reveal style="margin-inline:0"><img src="${R}${src}" alt="${esc(alt)}" loading="lazy"></figure>`;
const chips = list => `<div class="toolrow">${list.map(([i, l]) => `<span class="chip chip--light">${i ? icon(R, i) : ''}${l}</span>`).join('')}</div>`;

function page(c, { facts, sections, cover }) {
  const i = CASES.indexOf(c), next = CASES[(i + 1) % CASES.length];
  const toc = sections.map(s => `<a href="#${s.id}">${s.label}</a>`).join('');
  const body = `
<section class="cs-hero" data-enter aria-labelledby="c-h">
  <div class="wrap">
    <a class="cs-back" href="${R}work.html" data-e="1">${arrow}All work</a>
    <h1 id="c-h" data-split>${esc(c.title)}</h1>
    <p class="lede" data-e="1">${esc(c.short)}</p>
    <dl class="cs-facts" data-e="1">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <div class="cs-cover" data-e="2" style="background-image:url(${R}${cover || c.img})"><img src="${R}${cover || c.img}" alt=""></div>
  </div>
</section>
<section class="section" aria-label="Case study">
  <div class="wrap cs-body">
    <nav class="cs-toc" aria-label="On this page">${toc}</nav>
    <article>${sections.map(s => `<section id="${s.id}"><h2 data-split>${s.title}</h2>${s.html}</section>`).join('')}
      <a class="next-case" href="${R}case-studies/${next.slug}.html"><div><span>Next case study</span><h3>${esc(next.title)}</h3></div><span class="btn btn--blue" aria-hidden="true">${arrow}</span></a>
    </article>
  </div>
</section>`;
  return {
    path: `case-studies/${c.slug}.html`, active: 'work.html',
    title: `${c.title} | Biswajeet Parida`,
    desc: c.short, body, image: cover || c.img,
  };
}

const bySlug = s => CASES.find(c => c.slug === s);

export default function cases() {
  return [
    page(bySlug('paid-lead-engine'), {
      facts: [['Role', 'Digital Marketing Specialist, team lead'], ['Company', 'OmSpace Rocket &amp; Exploration'], ['When', 'Sep 2025 – Oct 2026'], ['Budget', '₹2–3 lakh, with an ad agency']],
      sections: [
        { id: 'brief', label: 'The brief', title: 'Leads were arriving. Nobody could say which ones paid.', html: `
<p>OmSpace, an aerospace startup in Ahmedabad, opened an education vertical: workshops and courses for students who want into space-tech. Ads ran through an agency on a ₹2–3 lakh budget. Leads landed in spreadsheets, sales reached them late, and the agency got data too messy to optimise on.</p>
<p>My job was to make paid acquisition accountable: enough leads at a cost the business could live with, and a clean line from each lead to revenue.</p>` },
        { id: 'approach', label: 'What I did', title: 'Campaigns, then the tracking to judge them.', html: `
<ol class="steps">
<li><div><b>Planned Meta and Google Ads with the agency.</b>Lead-form campaigns on Meta for reach and volume, Google Search to catch people already looking for space courses.</div></li>
<li><div><b>Wired payments straight into the CRM.</b>A Razorpay webhook creates the contact in Zoho CRM the moment someone pays, so every rupee is tied to the lead that produced it.</div></li>
<li><div><b>Segmented leads in Power BI.</b>State-wise and age-based reports showed where demand sat. They went back to the agency as targeting input, not just as a monthly PDF.</div></li>
<li><div><b>Tested small before scaling.</b>One ₹493 five-day Meta test showed women converted cheaper than men and that half the clicks never reached the page. Both findings changed the next brief.</div></li>
</ol>
${fig('assets/img/li/7406980680095744000-0.jpg', 'Power BI dashboard of education leads by background, state and price point')}` },
        { id: 'results', label: 'Results', title: 'What it delivered.', html: `
${results([['500+', 'leads from Meta and Google', { count: 500, suf: '+' }], ['&lt;₹600', 'cost per lead'], ['₹30K+', 'revenue traced in the CRM', { count: 30, pre: '₹', suf: 'K+' }]])}
<div class="chart" data-inview><h4>The ₹493 Meta test: cost per landing-page view</h4>
${hbar('Women', 2.18, 2.6, '₹2.18', 'var(--cobalt)')}${hbar('Men', 2.47, 2.6, '₹2.47', 'var(--peach)')}${hbar('All', 2.36, 2.6, '₹2.36', 'var(--ink)')}
<p class="muted" style="margin:14px 0 0;font-size:.92rem">48.7K impressions, 43.8K reach, 415 link clicks. The algorithm sent 68% of reach to men; women were the cheaper audience.</p></div>
<div class="chart" data-inview><h4>Where the clicks went</h4>
<div class="stack"><i style="--w:50.4%;background:var(--cobalt)">209 reached the page</i><i style="--w:49.6%;background:var(--signal)">206 dropped</i></div>
<div class="legend"><span style="--c:var(--cobalt)">Landing-page views</span><span style="--c:var(--signal)">Lost between click and load</span></div></div>
${fig('assets/img/li/7457367377261776897-0.jpg', 'Meta Ads Manager report from the five-day test')}` },
        { id: 'learned', label: 'What I learned', title: 'What I would do next time.', html: `
<ul><li>Give the cheaper audience its own ad set and budget instead of trusting the algorithm&rsquo;s default split.</li>
<li>Fix landing-page speed before buying more clicks: a 50% drop-off is a page problem, not an ad problem.</li>
<li>Send the agency segments every week. Cleaner input data was the single biggest lever on cost per lead.</li></ul>
${chips([['meta', 'Meta Ads'], ['googleads', 'Google Ads'], ['razorpay', 'Razorpay'], ['zoho', 'Zoho CRM'], ['powerbi', 'Power BI'], ['microsoftexcel', 'Excel']])}` },
      ],
    }),

    page(bySlug('omspace-organic-growth'), {
      cover: 'assets/img/rocket.jpg',
      facts: [['Role', 'Led a 9-person marketing team'], ['Company', 'OmSpace Rocket &amp; Exploration'], ['When', 'May – July 2026'], ['Ad spend', '₹0']],
      sections: [
        { id: 'brief', label: 'The brief', title: 'Make a rocket company visible without buying reach.', html: `
<p>OmSpace builds sounding rockets in Gujarat. The story is strong, but the audience that cares (engineers, students, business partners) was not following the brand yet, and there was no budget to buy reach.</p>
<p>The goal for three monthly sprints: reach people who don&rsquo;t already follow OmSpace, and turn some of that reach into visits and intent.</p>` },
        { id: 'approach', label: 'What I did', title: 'One story, cut for each platform.', html: `
<ol class="steps">
<li><div><b>Built a cross-platform calendar.</b>Launch milestones, behind-the-scenes shoots and founder stories planned once, then cut for Instagram, LinkedIn and X.</div></li>
<li><div><b>Wrote for discovery, not followers.</b>Hooks, formats and posting times picked so the algorithms would show posts to non-followers. That is where 72% of June&rsquo;s views came from.</div></li>
<li><div><b>Joined content to technical SEO.</b>Posts pointed to pages that were ready to rank, so a spike in attention became site sessions instead of likes.</div></li>
<li><div><b>Produced it in-house.</b>Green-screen reels, interview shoots and a monthly newsletter, made with the team rather than an agency.</div></li>
</ol>
<div class="figure-pair">${fig('assets/img/li/7432352411781955584-0.jpg', 'Behind the scenes of a green-screen reel shoot')}${fig('assets/img/li/7445857405806223360-0.jpg', 'Cover of the OmSpace March 2026 newsletter')}</div>` },
        { id: 'results', label: 'Results', title: '660K+ people reached, ₹0 spent.', html: `
${results([['460K+', 'reach, May to June', { count: 460, suf: 'K+' }], ['202K+', 'reach in July', { count: 202, suf: 'K+' }], ['+320%', 'external link taps, June']])}
<div class="chart" data-inview><h4>May sprint, by channel</h4>
${hbar('Instagram views', 316, 316, '316K+', 'var(--pink)')}${hbar('LinkedIn impressions', 108, 316, '108K+', 'var(--sky)')}${hbar('X impressions', 36, 316, '36K+', 'var(--ink)')}
<p class="muted" style="margin:14px 0 0;font-size:.92rem">1,691 new Instagram followers, LinkedIn impressions up 241% on the year, and website traffic up 54% with 2.3K+ sessions.</p></div>
<div class="chart" data-inview><h4>June: who saw the 269.9K Instagram views</h4>
<div class="stack"><i style="--w:72%;background:var(--cobalt)">72% non-followers</i><i style="--w:28%;background:var(--line-2);color:var(--text)">28%</i></div>
<div class="legend"><span style="--c:var(--cobalt)">Reached through discovery</span><span style="--c:var(--line-2)">Existing followers</span></div></div>
<div class="chart" data-inview><h4>July: who visited the LinkedIn page</h4>
${hbar('Engineering', 21.5, 21.5, '21.5%')}${hbar('Business dev', 9.7, 21.5, '9.7%')}${hbar('Operations', 8.4, 21.5, '8.4%')}${hbar('Research', 4.6, 21.5, '4.6%')}${hbar('Sales', 4.4, 21.5, '4.4%')}
<p class="muted" style="margin:14px 0 0;font-size:.92rem">90.9K LinkedIn impressions, 1,347 reactions, 111.8K Instagram views and 680 new followers in the month, all organic.</p></div>
${fig('assets/img/li/7478658753907658752-0.jpg', 'Summary graphic of the omnichannel organic growth sprint')}` },
        { id: 'learned', label: 'What I learned', title: 'Structure beats budget.', html: `
<ul><li>Write the first line for a stranger. Non-followers decide in a second whether a post is for them.</li>
<li>Count link taps and sessions, not only views. The +320% in link taps is the number that told us the content was working.</li>
<li>B2B intent shows up in the visitor mix: engineering and business development led LinkedIn traffic, which is who a rocket company sells to.</li></ul>
${chips([['instagram', 'Instagram'], ['linkedin', 'LinkedIn'], ['x', 'X'], ['googlesearchconsole', 'Search Console'], ['googleanalytics', 'GA4'], ['canva', 'Canva']])}` },
      ],
    }),

    page(bySlug('automation-system'), {
      facts: [['Role', 'Designed and built it'], ['Company', 'OmSpace Rocket &amp; Exploration'], ['When', 'Sep 2025 – Oct 2026'], ['Stack', 'Pabbly, Razorpay, Zoho, AiSensy']],
      sections: [
        { id: 'brief', label: 'The brief', title: 'Every new customer meant ten minutes of copy-paste.', html: `
<p>Each payment kicked off manual work: log the lead, send a welcome email, share the ebook, book the counselling call, hand the lead to a salesperson. It was slow, it broke when someone was on leave, and premium customers got the same welcome as everyone else.</p>` },
        { id: 'approach', label: 'What I built', title: 'One payment, six things happen.', html: `
<div class="chart" data-inview style="padding:28px"><div class="flow" data-k="cs" style="grid-template-columns:1fr 1.1fr 1fr;gap:12px 40px">
  <div class="flow__node flow__node--in" style="grid-row:3">${icon(R, 'razorpay')}Customer pays on Razorpay</div>
  <div class="flow__node flow__node--hub" style="grid-row:1 / 6"><span class="dot" style="width:26px;height:26px;border-radius:7px;background:var(--lav);color:#fff;display:grid;place-items:center;font-size:.8rem;font-weight:800">P</span>Pabbly Connect<br><span class="muted" style="font-weight:500">checks the tier: ₹199 or ₹698</span></div>
  <div class="flow__node flow__node--out">${icon(R, 'zoho')}Contact created in Zoho CRM</div>
  <div class="flow__node flow__node--out">${icon(R, 'microsoftexcel')}Logged in the master sheet</div>
  <div class="flow__node flow__node--out"><span class="dot" style="width:16px;height:16px;border-radius:4px;background:var(--mint)"></span>Hot lead to sales, round-robin</div>
  <div class="flow__node flow__node--out">${icon(R, 'whatsapp')}WhatsApp + Gmail welcome</div>
  <div class="flow__node flow__node--out"><span class="dot" style="width:16px;height:16px;border-radius:4px;background:var(--signal)"></span>Premium: ebooks + Calendly link</div>
</div></div>
<ol class="steps">
<li><div><b>Real-time capture.</b>The Razorpay webhook creates the Zoho CRM contact and logs it in a master Google Sheet within seconds.</div></li>
<li><div><b>Round-robin routing.</b>The hot lead is assigned to the next salesperson through Callyzer, so follow-up starts while interest is high.</div></li>
<li><div><b>Tiered onboarding.</b>The workflow reads the amount paid and sends the matching WhatsApp template through AiSensy and a matching Gmail welcome.</div></li>
<li><div><b>Self-serve for premium buyers.</b>Ebooks and project guides arrive by email, with a Calendly link to book the one-to-one counselling session.</div></li>
<li><div><b>Documented so it outlives me.</b>A Master Automation File and SOPs for the education vertical, plus fixes to the certificate-delivery automation.</div></li>
</ol>
${fig('assets/img/li/7381000848589451264-0.jpg', 'Pabbly Connect workflow diagram for the payment automation')}` },
        { id: 'results', label: 'Results', title: 'No more copy-paste.', html: `
${results([['20+', 'workflows deployed', { count: 20, suf: '+' }], ['0', 'manual steps per payment'], ['₹30K+', 'revenue linked to leads', { count: 30, pre: '₹', suf: 'K+' }]])}
<p>Sales follow-up got faster because the lead reached a named person immediately. Customers got a welcome that matched what they paid for. And the same plumbing later delivered certificates and ebooks for every programme the company launched.</p>` },
        { id: 'tools', label: 'Tools', title: 'Tools.', html: chips([['razorpay', 'Razorpay webhooks'], ['', 'Pabbly Connect'], ['zoho', 'Zoho CRM + People'], ['whatsapp', 'AiSensy WhatsApp'], ['n8n', 'n8n'], ['powerbi', 'Power BI']]) },
      ],
    }),

    page(bySlug('local-seo-shri-balaji'), {
      facts: [['Role', 'SEO and Google Business Profile'], ['Client', 'Shri Balaji Industries, Kanpur'], ['When', 'Nov 2024 – Apr 2025'], ['Budget', 'No ads']],
      sections: [
        { id: 'brief', label: 'The brief', title: 'A good manufacturer nobody could find.', html: `
<p>Shri Balaji Industries is a manufacturer in Kanpur. Buyers searching for suppliers in the city weren&rsquo;t finding it, because its Google presence was thin: missing details, few photos, no regular updates.</p>
<p>I took it on during my MBA as a real client project, with one aim: show up when someone in Kanpur searches for this kind of business.</p>` },
        { id: 'approach', label: 'What I did', title: 'Fix the profile, then keep it alive.', html: `
<ol class="steps">
<li><div><b>Rebuilt the Google Business Profile.</b>Accurate details and services, high-quality photos and a keyword-rich description.</div></li>
<li><div><b>Targeted industry plus location.</b>Copy and categories built around how buyers actually search, like &ldquo;industries in Kanpur&rdquo;.</div></li>
<li><div><b>Posted regularly and tracked monthly.</b>Updates kept the profile fresh, and each month&rsquo;s numbers decided what to change next.</div></li>
</ol>
${fig('assets/img/li/7314855110101123073-0.jpg', 'Shri Balaji Industries Google Business Profile with 5.0 rating')}` },
        { id: 'results', label: 'Results', title: 'Six months later.', html: `
${results([['1,870+', 'profile views', { count: 1870, suf: '+' }], ['602', 'searches showed the profile', { count: 602 }], ['286+', 'calls, bookings and clicks', { count: 286, suf: '+' }]])}
<div class="chart" data-inview><h4>Top searches that found the business</h4>
${hbar('Industries in Kanpur', 90, 90, '90')}${hbar('Balaji Industries', 72, 90, '72')}
<p class="muted" style="margin:14px 0 0;font-size:.92rem">59% of traffic came from Google Search on mobile, so the profile was written for people deciding on the move.</p></div>
<p>The same playbook became <a class="link" href="https://biswajeet-stack.github.io/Pehchan-/" target="_blank" rel="noopener">Pehchan+</a>, my local SEO studio for salons, cafés, studios and clinics.</p>
${chips([['', 'Google Business Profile'], ['googlesearchconsole', 'Search Console'], ['semrush', 'Semrush'], ['googleanalytics', 'GA4']])}` },
      ],
    }),
  ];
}
