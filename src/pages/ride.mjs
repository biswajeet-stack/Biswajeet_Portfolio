// Home page: a 3D motorcycle ride through my career. The world itself is in assets/js/ride.js.
// Everything here also works as plain HTML, and story.html tells the same story without 3D.
import { SITE, analytics } from '../layout.mjs';

const LIVE = 'https://biswajeet-stack.github.io/Biswajeet_Portfolio/';
const TITLE = 'Biswajeet Parida | Performance marketer';
const DESC = 'Ride a motorcycle through my story: from a zoology degree to a classroom to a rocket company, and 500+ leads at under ₹600 each.';

// The stops, in riding order. place and when are painted on the milestones.
export const STOPS = [
  { place: 'Bhubaneswar', when: '2020 to 2023', title: 'I started with animals.', text: 'My first degree is in zoology, with honours and a CGPA of 8.99. It trained me to watch closely and write down what happened. I read an ad report the same way.' },
  { place: 'Chhattisgarh', when: '2023 to 2024', title: 'Then I taught teenagers.', text: 'I was class teacher for grade 10. Teenagers can leave a dull lesson without leaving their chairs, so you learn fast what holds a room. Every student passed.' },
  { place: 'Punjab', when: '2024 to 2025', title: 'I moved here to learn marketing.', text: 'I started an MBA and did three internships: 120+ sign-ups for an event at Stellar8Labs, 12% more organic traffic at Zeepty, and an AI cold-email system at SOLVATIVE.', links: [['experience.html', 'See my experience']] },
  { place: 'Kanpur', when: '2024 to 2025', title: 'I put a factory on the map.', text: 'Buyers couldn’t find Shri Balaji Industries on Google. Six months of local SEO brought 1,870+ profile views and 286+ calls, bookings and clicks.', links: [['case-studies/local-seo-shri-balaji.html', 'Read the case study']] },
  { place: 'Ahmedabad', when: '2025 to 2026', title: 'Then a rocket company called.', text: 'At OmSpace I led a marketing team of nine. We brought in 500+ leads at under ₹600 each, and reached 660K+ people with no ad spend.', launch: true, links: [['case-studies/paid-lead-engine.html', 'How the ads worked'], ['case-studies/omspace-organic-growth.html', 'How we reached 660K+'], ['case-studies/automation-system.html', 'What I automated']] },
  { place: 'Raipur', when: 'Now', title: 'Where should I ride next?', text: 'Today I pitch to overseas clients at InterBiz Consulting and host live marketing sessions for Tutedude. I’m open to performance, growth and automation roles in Delhi NCR, Bengaluru or remote.', links: [[`mailto:${SITE.email}?subject=Role%20at%20`, 'Email me'], [SITE.resume, 'Download résumé'], [SITE.linkedin, 'LinkedIn']] },
];

const link = ([href, label], i) => `<a class="${i ? 'more' : 'btn'}" href="${href}"${/^https/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${label}</a>`;

export default function ride() {
  return {
    path: 'index.html',
    html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${TITLE}</title>
<meta name="description" content="${DESC}">
<meta name="author" content="${SITE.name}">
<meta name="theme-color" content="#dfe6e8">
<link rel="canonical" href="${LIVE}">
<meta property="og:type" content="website">
<meta property="og:url" content="${LIVE}">
<meta property="og:title" content="${TITLE}">
<meta property="og:description" content="${DESC}">
<meta property="og:image" content="${LIVE}assets/img/ride-share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/ride.css?v={{V}}">
<link rel="modulepreload" href="assets/js/vendor/three.min.js">
${analytics}
</head>
<body>
<canvas id="world" tabindex="-1" aria-hidden="true"></canvas>
<header class="top"><a class="name" href="index.html">Biswajeet Parida</a><nav aria-label="Main"><a href="story.html">Text version</a><a href="work.html">Work</a><a href="contact.html">Contact</a></nav></header>
<main>
  <section class="intro" data-intro>
    <h1>Ride through my story.</h1>
    <p>I’m Biswajeet, a performance marketer. My road here went through a zoology degree, a classroom and a rocket company.</p>
    <div class="acts"><button class="btn" type="button" data-start>Start riding</button><a class="btn btn--line" href="${SITE.resume}" target="_blank" rel="noopener">Download résumé</a></div>
    <p class="how" data-how>Steer with the arrow keys, or let the bike drive itself to each stop.</p>
  </section>
  <div class="cards" aria-live="polite">
    ${STOPS.map((s, i) => `<article class="card" data-card="${i}"><p class="where">${s.place}, ${s.when === 'Now' ? 'now' : s.when}</p><h2>${s.title}</h2><p>${s.text}</p><div class="acts">${s.launch ? '<button class="btn" type="button" data-launch>Launch the rocket</button>' : ''}${(s.links || []).map((l, n) => link(l, n + (s.launch ? 1 : 0))).join('')}</div></article>`).join('\n    ')}
  </div>
</main>
<div class="bar" data-bar>
  <p class="leads" data-leads aria-live="off"></p>
  <nav class="route" aria-label="Stops">${STOPS.map((s, i) => `<button type="button" data-stop="${i}"><i></i><span>${s.place}</span></button>`).join('')}</nav>
  <button class="btn" type="button" data-next>Ride to Bhubaneswar</button>
</div>
<div class="stick" data-stick aria-hidden="true"><i></i></div>
<script type="application/json" id="stops">${JSON.stringify(STOPS.map(({ place, when }) => ({ place, when })))}</script>
<script type="module" src="assets/js/ride.js?v={{V}}"></script>
</body>
</html>
`,
  };
}
