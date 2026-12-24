// The scroll version of the home page: the visitor goes through a marketing funnel, told on the screens marketers use.
// Phone feed, analytics, ads report, experiment, automation, inbox.
// It has its own head and styles (assets/css/story.css, assets/js/story.js) and skips the shared layout.
import { SITE, analytics } from '../layout.mjs';
import { REELS } from '../data/reels.mjs';

const LIVE = 'https://biswajeet-stack.github.io/Biswajeet_Portfolio/';
const TITLE = 'Biswajeet Parida | Performance marketer';
const DESC = 'Go through my funnel: the story of a zoology graduate and teacher who became a performance marketer, with 500+ leads at under ₹600 each.';

// Four real results. win is the index of the right answer.
const ROUNDS = [
  { ctx: 'A five-day Meta test with a ₹493 budget', q: 'Which audience cost less per landing-page view?', opts: [['Women', 2.18, '₹2.18 a view'], ['Men', 2.47, '₹2.47 a view']], win: 0, why: 'Meta sent 68% of the reach to men, but women cost 12% less per view.' },
  { ctx: 'The same test, 415 link clicks', q: 'How many of those clicks reached the page?', opts: [['About three in four', 75, 'That would be 311'], ['About half', 50.4, '209 of 415']], win: 1, why: 'Half the paid clicks were lost before the page loaded. That is a page problem, not an ad problem.' },
  { ctx: 'One month of Instagram, 269.9K views', q: 'Who was watching?', opts: [['Our followers', 28, '28% of views'], ['People who didn’t follow us', 72, '72% of views']], win: 1, why: 'We wrote the first line of every post for a stranger. Link taps rose 320% that month.' },
  { ctx: 'A Kanpur manufacturer on Google', q: 'Which search showed the business more often?', opts: [['“balaji industries”', 72, '72 searches'], ['“industries in kanpur”', 90, '90 searches']], win: 1, why: 'More people were looking for any supplier than for this one by name, so I wrote the profile for them.' },
];

// My career as a campaign report. on: still running.
const ROWS = [
  { name: 'Tutedude live sessions', on: 1, when: 'Oct 2026 to now', res: '102 learners', unit: 'in one session', text: 'Three evenings a week I’m a teacher again, hosting live marketing sessions for an online learning community.' },
  { name: 'InterBiz Consulting', on: 1, when: 'Oct 2026 to now', res: '10 leads', unit: 'from one event', text: 'I pitch to overseas clients, with a list of 200+ prospects I built myself. The 10 leads came from a single happy-hour event.' },
  { name: 'OmSpace, organic content', when: 'May to Jul 2026', res: '660K+ reach', unit: 'for ₹0', text: 'Nobody was following a rocket company, and there was no budget for reach. We planned each story once and cut it for Instagram, LinkedIn and X.', href: 'case-studies/omspace-organic-growth.html', link: 'See the three sprints' },
  { name: 'OmSpace, paid ads', when: 'Sep 2025 to Oct 2026', res: '500+ leads', unit: 'under ₹600 each', text: 'Leads arrived, but nobody knew which ones paid. I planned Meta and Google Ads with the agency, then tied every payment back to its lead: ₹30,000+ in revenue, traced. I also led the marketing team of nine.', href: 'case-studies/paid-lead-engine.html', link: 'See how the ads worked', open: 1 },
  { name: 'SOLVATIVE internship', when: 'Jun to Sep 2025', res: '1 system', unit: 'for cold email', text: 'I built a cold-email workflow in n8n, with AI writing each subject line and body.' },
  { name: 'Zeepty internship', when: 'Mar to Jun 2025', res: '+12% traffic', unit: 'in four weeks', text: 'I took the site’s SEO score from 66 to 72, and brought in 15+ qualified leads in a month.' },
  { name: 'Stellar8Labs internship', when: 'Jan to Feb 2025', res: '120+ sign-ups', unit: 'for one event', text: 'I ran the campaign for a healthcare networking event, and found 15+ technical SEO issues for another client.' },
  { name: 'Shri Balaji Industries', when: 'Nov 2024 to Apr 2025', res: '1,870+ views', unit: 'of its Google profile', text: 'A Kanpur manufacturer that buyers couldn’t find. I took it on during my MBA, and six months of local SEO brought 286+ calls, bookings and clicks.', href: 'case-studies/local-seo-shri-balaji.html', link: 'Read the case study' },
  { name: 'Grade 10 class teacher', when: 'Sep 2023 to Sep 2024', res: '100% passed', unit: 'every student', text: 'Teenagers can leave a dull lesson without leaving their chairs. You learn fast what holds a room.' },
  { name: 'Zoology degree', when: '2020 to 2023', res: '8.99 CGPA', unit: 'with honours', text: 'It trained me to watch closely and write down what happened, not what I hoped would happen. I read an ad report the same way.' },
];

const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></svg>';
const post = (img, alt, text, href) => `<article class="post">
  <header><img src="assets/img/profile.jpg" alt="" width="34" height="34"><b>Biswajeet Parida</b></header>
  <img class="post__img" src="${img}" alt="${alt}">
  <div class="post__act"><button type="button" data-like aria-pressed="false">${heart}<span>Like</span></button><a href="${href}" target="_blank" rel="noopener">See the original</a></div>
  <p>${text}</p>
</article>`;
const li = id => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`;
const win = (title, inner, cls = '') => `<div class="win ${cls}"><div class="win__bar"><i></i><i></i><i></i><span>${title}</span></div>${inner}</div>`;

const feed = `<div class="phone"><div class="phone__screen" tabindex="0" role="region" aria-label="My feed, scrollable">
  <div class="stories" id="reels-h">${REELS.map((r, i) => `<a href="${r.url}" target="_blank" rel="noopener" aria-label="Watch my reel: ${r.title}"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7l8 5-8 5z"/></svg></i>${['Kamra', 'Station', 'Pets', '1,000 km', 'First love'][i] || 'Reel'}</a>`).join('')}</div>
  ${post('assets/img/li/7478635591723761664-0.jpg', 'A gold trophy engraved with Biswajeet Kumar Parida, Voice of the Mission Award', 'The Voice of the Mission Award. A voice is only as strong as the team behind it.', li('7478635591723761664'))}
  ${post('assets/img/li/7432352411781955584-0.jpg', 'A reel being filmed against a green screen', 'Shooting a reel in-house. Most of the job is what happens off camera.', li('7432352411781955584'))}
  ${post('assets/img/li/7531921905092550656-0.jpg', 'A graphic saying 102 learners joined the live session', '102 learners turned up to one live session. Not bad for a former grade 10 teacher.', li('7531921905092550656'))}
</div></div>`;

const body = `
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="top__name" href="index.html"><img src="assets/img/profile.jpg" alt="" width="36" height="36">Biswajeet Parida</a>
  <nav aria-label="Main"><a href="index.html">Ride</a><a href="work.html">Work</a><a href="linkedin.html">Posts</a><a href="experience.html">Experience</a><a href="contact.html">Contact</a></nav>
</header>

<main id="main">
<section class="step hero" data-stage="An impression">
  <div class="copy">
    <h1>You just became an impression.</h1>
    <p>That’s where every campaign starts: someone sees a post. I’m Biswajeet, a performance marketer, and my job is what happens next.</p>
    <p>Scroll down and go through my funnel yourself. My own career is the campaign.</p>
    <div class="acts"><a class="btn" href="#session">Start scrolling</a><a class="btn btn--line" href="${SITE.resume}" target="_blank" rel="noopener">Download résumé</a></div>
  </div>
  ${feed}
</section>

<section class="step" id="session" data-stage="A session">
  <div class="copy">
    <h2>You stayed, so now you’re a session.</h2>
    <p>This is you, live. A dashboard only shows what people did, never why. Working out the why is the part I like.</p>
    <p>I picked that up before marketing. My first degree is in zoology, where you watch closely and write down what happened.</p>
  </div>
  ${win('Analytics, right now', `<div class="ga">
    <div class="ga__now"><p>On this page now</p><strong>You</strong></div>
    <div class="ga__chart"><p>Your scrolling, last 30 seconds</p><div class="bars" data-bars aria-hidden="true"></div></div>
    <dl class="ga__stats"><div><dt>Time here</dt><dd data-time>0s</dd></div><div><dt>Page seen</dt><dd data-depth>0%</dd></div><div><dt>Clicks</dt><dd data-clicks>0</dd></div><div><dt>Device</dt><dd data-device>Unknown</dd></div></dl>
    <p class="note">These numbers are counted in your browser. The site also uses Google Analytics and Microsoft Clarity.</p>
  </div>`)}
</section>

<section class="step step--wide" id="report" data-stage="Engaged">
  <div class="copy">
    <h2>Here’s my career as an ads report.</h2>
    <p>From a zoology degree to a classroom to a rocket company. Open any row to see what happened.</p>
  </div>
  ${win('Campaigns', `<div class="ads">
    <div class="tabs" role="group" aria-label="Filter campaigns"><button type="button" data-tab="all" aria-pressed="true">All</button><button type="button" data-tab="on" aria-pressed="false">Active</button><button type="button" data-tab="off" aria-pressed="false">Completed</button></div>
    <div class="ads__head" aria-hidden="true"><span>Campaign</span><span>Status</span><span>Dates</span><span>Result</span></div>
    ${ROWS.map(r => `<details class="row" data-on="${r.on ? 'on' : 'off'}"${r.open ? ' open' : ''}><summary><b>${r.name}</b><span class="stat${r.on ? ' stat--on' : ''}">${r.on ? 'Active' : 'Completed'}</span><span class="row__when">${r.when}</span><span class="row__res"><b>${r.res}</b> ${r.unit}</span></summary><div class="row__more"><p>${r.text}</p>${r.href ? `<a href="${r.href}">${r.link}</a>` : ''}</div></details>`).join('\n    ')}
  </div>`)}
</section>

<section class="step" id="ab-h" data-stage="Engaged">
  <div class="copy">
    <h2>Now you run the test.</h2>
    <p>Four real results from my campaigns. Pick a winner before you see the data.</p>
    <p>The first two come from a five-day test that cost ₹493. A small test is a cheap way to be wrong.</p>
  </div>
  ${win('Experiment', `<div class="game" data-game>
    <p class="game__n" data-score>Round 1 of 4</p>
    <p data-ctx></p><h3 data-q></h3>
    <div class="game__opts" data-opts></div>
    <div class="game__foot"><p aria-live="polite" data-why></p><button class="btn" type="button" data-next hidden>Next round</button></div>
    <noscript><p>The game needs JavaScript. The results are in the <a href="work.html">case studies</a>.</p></noscript>
  </div>`)}
  <script type="application/json" id="rounds">${JSON.stringify(ROUNDS).replace(/</g, '\\u003c')}</script>
</section>

<section class="step" id="lead" data-stage="A lead">
  <div class="copy">
    <h2>You’re interested. Don’t get lost now.</h2>
    <p>At OmSpace, every new customer meant ten minutes of copy and paste. So I built a system that does it.</p>
    <p>Make a pretend payment and watch what happens. <a href="case-studies/automation-system.html">See how it’s built</a></p>
    <div class="acts" data-pays><button class="btn" type="button" data-pay="199">Pay ₹199</button><button class="btn" type="button" data-pay="698">Pay ₹698</button></div>
    <p class="note" aria-live="polite" data-simsay>Nothing is charged. It’s a demo.</p>
  </div>
  <div class="duo">
    ${win('Workflow', `<ol class="flow" data-flow>
      <li>Payment confirmed in Razorpay</li><li>Plan checked in Pabbly</li><li>Contact added to Zoho CRM</li><li>Row added to the master sheet</li><li>Lead given to the next salesperson</li><li>Welcome sent on WhatsApp and email</li><li data-premium>Ebooks and counselling link sent</li>
    </ol>`)}
    <div class="phone phone--small"><div class="phone__screen lock"><p class="lock__time" data-clock>9:41</p><p class="lock__who">The customer’s phone</p><div data-notes></div></div></div>
  </div>
</section>

<section class="step" id="inbox" data-stage="Almost converted">
  <div class="copy">
    <h2>One step left: convert.</h2>
    <p>I’m open to performance, growth and marketing-automation roles in Delhi NCR, Bengaluru or remote. I reply within a day.</p>
    <p>Pick what fits, and the email writes itself.</p>
    <p class="mail">${SITE.email}</p>
    <div class="acts"><a class="btn btn--line" href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="btn btn--line" href="${SITE.resume}" target="_blank" rel="noopener">Download résumé</a></div>
  </div>
  ${win('New message', `<form class="draft" data-draft data-to="${SITE.email}">
    <p class="draft__line">To <b>Biswajeet Parida</b></p>
    <fieldset><legend>The role</legend><label><input type="radio" name="role" value="performance marketing" checked><span>Performance</span></label><label><input type="radio" name="role" value="growth"><span>Growth</span></label><label><input type="radio" name="role" value="marketing automation"><span>Automation</span></label></fieldset>
    <fieldset><legend>Where</legend><label><input type="radio" name="place" value="in Delhi NCR" checked><span>Delhi NCR</span></label><label><input type="radio" name="place" value="in Bengaluru"><span>Bengaluru</span></label><label><input type="radio" name="place" value="working remotely"><span>Remote</span></label></fieldset>
    <p class="draft__body" data-text>Hi Biswajeet, we have a performance marketing role in Delhi NCR. Do you have time to talk this week?</p>
    <a class="btn" data-send href="mailto:${SITE.email}">Open in my email app</a>
  </form>`)}
</section>
</main>
<footer class="foot"><p>© 2026 ${SITE.name}</p><nav aria-label="Footer"><a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a><a href="mailto:${SITE.email}">Email</a></nav></footer>
<p class="you" aria-hidden="true">You’re now: <b data-you>An impression</b></p>
<script src="assets/js/story.js?v={{V}}" defer></script>`;

export default function story() {
  return {
    path: 'story.html',
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${TITLE}</title>
<meta name="description" content="${DESC}">
<meta name="author" content="${SITE.name}">
<meta name="theme-color" content="#e9edf1">
<link rel="canonical" href="${LIVE}story.html">
<meta property="og:type" content="website">
<meta property="og:url" content="${LIVE}story.html">
<meta property="og:title" content="${TITLE}">
<meta property="og:description" content="${DESC}">
<meta property="og:image" content="${LIVE}assets/img/li/7478635591723761664-0.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/story.css?v={{V}}">
${analytics}
</head>
<body>${body}
</body>
</html>
`,
  };
}
