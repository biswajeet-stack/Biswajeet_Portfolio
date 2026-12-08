import { arrow, ext, esc } from '../layout.mjs';
import { tile } from '../components.mjs';
import { CASES, MORE, BUILDS } from '../data/work.mjs';
const TOTAL = CASES.length + MORE.length + BUILDS.filter(b => !MORE.some(m => m.href === b.href)).length;

export default function work() {
  const r = '';
  const rows = CASES.map(c => `<a class="wrow" href="case-studies/${c.slug}.html" data-img="${c.img}" data-cat="${c.cats}" data-reveal>
  <span class="wrow__yr">${c.year}</span>
  <h3>${esc(c.title)}</h3>
  <span class="wrow__what">${esc(c.org)}. ${esc(c.tags.join(', '))}</span>
  <span class="wrow__kpi"><span class="num">${c.kpis[0][0]}</span><span>${c.kpis[0][1]}</span></span>
  <span class="wrow__arrow">${arrow}</span>
</a>`).join('');
  const filters = [['all', 'Everything'], ['paid', 'Paid ads'], ['seo', 'SEO'], ['content', 'Content'], ['automation', 'Automation'], ['data', 'Data'], ['web', 'Web builds']];

  const body = `
<section class="phero" data-enter aria-labelledby="w-h">
  <div class="wrap phero__row">
    <div>
      <h1 id="w-h" data-split>Work that moved a <em>number.</em></h1>
      <p class="lede" data-e="1">Four full case studies, then everything else: ad tests, dashboards, SEO audits, shoots and the small tools I built to get campaigns out the door.</p>
    </div>
    <div class="phero__stats" data-e="1">
      <div><span class="num" data-count="${TOTAL}">${TOTAL}</span><span>projects</span></div>
      <div><span class="num" data-count="6">6</span><span>companies</span></div>
    </div>
  </div>
</section>

<section class="section--tight" aria-labelledby="cs-h" style="padding-top:0">
  <div class="wrap">
    <h2 id="cs-h" class="kicker" style="font-size:1rem">Case studies</h2>
    <div class="worklist">${rows}</div>
  </div>
</section>
<div class="reveal-img" aria-hidden="true"></div>

<section class="section" aria-labelledby="more-h">
  <div class="wrap">
    <div class="section__head">
      <h2 id="more-h" data-split>Everything else <em>I&rsquo;ve shipped.</em></h2>
      <p class="lede" data-reveal>Filter by the kind of work. Cards with a post or a live page open it in a new tab.</p>
    </div>
    <div class="filters" data-filters="#grid" role="group" aria-label="Filter projects">
      ${filters.map(([f, l], i) => `<button class="filter" data-f="${f}" aria-pressed="${i === 0}">${l}</button>`).join('')}
    </div>
    <div class="gridwork" id="grid">
      ${MORE.map(m => tile(m, r)).join('')}
      ${BUILDS.filter(b => !MORE.some(m => m.href === b.href)).map(b => `<a class="tile" href="${b.href}" target="_blank" rel="noopener" data-cat="web" data-reveal>
        <div class="tile__body" style="padding:24px 22px">
          <span class="chip chip--light" style="justify-self:start">Live page</span>
          <h3>${esc(b.title)}</h3>
          <p>${esc(b.what)}</p>
          <span class="tile__out">Open the live page</span>
        </div></a>`).join('')}
    </div>
  </div>
</section>`;

  return {
    path: 'work.html', active: 'work.html',
    title: 'Work | Biswajeet Parida',
    desc: 'Case studies and projects: Meta and Google Ads lead generation, 660K organic reach, Razorpay to Zoho CRM automation, local SEO, dashboards and web builds.',
    body,
  };
}
