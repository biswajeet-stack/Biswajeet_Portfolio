// Shared chrome for every page: head, nav, drawer, closing call to action, footer.
export const SITE = {
  name: 'Biswajeet Kumar Parida',
  email: 'biswajeetkumarp@gmail.com',
  linkedin: 'https://www.linkedin.com/in/biswajeet-marketing',
  github: 'https://github.com/biswajeet-stack',
  resume: 'https://drive.google.com/file/d/1vGUFgclKd_1VVwkWAkfeMkRaVPb0NyaU/view?usp=sharing',
  ga: 'G-B5ERB8DNP6',
  clarity: 'zxx2tyoz01',
};

// Google Analytics and Microsoft Clarity, on every page.
export const analytics = `<script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.ga}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.ga}');</script>
<script>(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${SITE.clarity}");</script>`;

export const NAV = [
  ['index.html', 'Home'],
  ['work.html', 'Work'],
  ['linkedin.html', 'Posts'],
  ['experience.html', 'Experience'],
  ['contact.html', 'Contact'],
];

export const arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
export const ext = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// A stretch of the road from the 3D ride.
const tree = (x, y, s, c = 'leaf') => `<g transform="translate(${x} ${y}) scale(${s})"><path class="trunk" d="M-3 0h6v-24h-6z"/><path class="${c}" d="M0-74 22-62 28-38 14-20h-28L-28-38-22-62z"/></g>`;
const road = (bikeX, lamp = false) => `<svg class="road"${lamp ? ' data-inview' : ''} viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<path class="far" d="M0 150 150 70 290 140 430 48 600 140 760 78 900 138 1060 40 1230 136 1350 84 1440 130V220H0z"/>
<path class="near" d="M0 160 220 128 480 156 760 126 1040 154 1280 124 1440 148V220H0z"/><path class="land" d="M0 164h1440v56H0z"/>
${tree(120, 166, .9)}${tree(176, 168, .7, 'leaf2')}${tree(392, 166, .8, 'leaf2')}${tree(560, 167, .6)}${tree(880, 166, .85)}${tree(934, 168, .65, 'leaf2')}${tree(1210, 166, .95, 'leaf2')}${tree(1290, 168, .7)}
${lamp ? `<g class="pad" transform="translate(900 172)"><path d="M-30 0h60v-6h-60zM22-6V-86h4V-6zM10-70h14v3H10zM10-40h14v3H10z" fill="#5b6b80"/><g class="smoke"><circle cx="-20" cy="-8" r="15"/><circle cx="4" cy="-12" r="18"/><circle cx="26" cy="-8" r="14"/></g><g class="rocket"><path class="flame" d="M-7-8h14L0 34z" fill="#ffc27a"/><path d="M-10-26-19-8h38l-9-18z" fill="#b0664c"/><path d="M-10-8v-56C-10-80-4-90 0-96 4-90 10-80 10-64v56z" fill="#e8ecee"/><path d="M-9-70C-8-82-3-91 0-96 3-91 8-82 9-70z" fill="#7f9cba"/></g></g>` : ''}
<path class="tar" d="M0 178h1440v32H0z"/><path class="dash" d="M0 194h1440"/>
<g transform="translate(${bikeX} 190)"><g class="bike">${lamp ? '<path d="M30-24 170-4V4H60z" fill="#ffe2a6" opacity=".28"/>' : ''}
<g fill="none" stroke="#27323f" stroke-width="5"><circle cx="-22" cy="-11" r="10"/><circle cx="24" cy="-11" r="10"/><path d="M24-11 16-34h-8"/></g>
<path d="M-26-26h34l10 8-10 8h-26z" fill="#44688f"/><path d="M-34-36h14v11h-14z" fill="#b0664c"/><path d="M-14-26-8-52 4-50 16-36 13-32 2-40 0-27z" fill="#3b4a58"/><circle cx="0" cy="-59" r="8" fill="#f1ede2"/></g></g></svg>`;
const stars = `<svg class="stars" aria-hidden="true">${Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 61.8 % 100).toFixed(1)}%" cy="${(i * 37.3 % 97).toFixed(1)}%" r="${i % 5 ? 1 : 1.6}"/>`).join('')}</svg>`;

export function layout({ path, title, desc, body, active = '', navTone = 'light', image = 'assets/img/li/7478635591723761664-0.jpg' }) {
  const depth = path.split('/').length - 1;
  const r = '../'.repeat(depth);
  const links = NAV.map(([href, label]) =>
    `<li><a href="${r}${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  const drawer = NAV.map(([href, label]) =>
    `<a href="${r}${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  if (body.includes('class="phero"')) body = body.replace('</section>', `</section>\n<div class="road-day">${road(850)}</div>`);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${SITE.name}">
<meta name="theme-color" content="#edf1f1">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${r}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}assets/css/site.css?v={{V}}">
<script>document.documentElement.classList.add('js')</script>
${analytics}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav${navTone === 'dark' ? ' nav--dark' : ''}">
  <div class="wrap nav__in">
    <a class="brand" href="${r}index.html" aria-label="Biswajeet Parida, home">
      <img src="${r}assets/img/biswajeet.jpg" alt="" width="38" height="38">
      <span>Biswajeet Parida<small>Performance marketer</small></span>
    </a>
    <nav aria-label="Main"><ul class="nav__links">${links}</ul></nav>
    <a class="btn btn--blue nav__cta" href="${r}contact.html" data-magnetic>Hire me</a>
    <button class="nav__burger" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><span></span><span></span></button>
  </div>
  <div class="nav__progress" aria-hidden="true"></div>
</header>
<div class="drawer" id="drawer" aria-hidden="true">
  ${drawer}
  <p>${SITE.email}</p>
</div>
<main id="main">
${body}
</main>
<section class="close" aria-labelledby="close-h">
  ${stars}
  <div class="wrap">
    <h2 class="close__big" id="close-h"><a href="${r}contact.html">Let&rsquo;s grow <em>something.</em></a></h2>
    <div class="close__row">
      <p>Open to performance, growth and marketing-automation roles in Delhi NCR, Bengaluru or remote. I reply within a day.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn--light" href="mailto:${SITE.email}" data-magnetic>Email me ${arrow}</a>
        <a class="btn btn--line-light" href="${SITE.resume}" target="_blank" rel="noopener">Download résumé</a>
      </div>
    </div>
  </div>
  <a class="again" href="${r}index.html">${road(520, true)}<span>Take the ride through my story</span></a>
  <footer class="footer">
    <div class="wrap footer__in">
      <span>© 2026 ${SITE.name}. Built by hand, hosted on GitHub Pages.</span>
      <nav aria-label="Footer">
        <a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a>
        <a href="mailto:${SITE.email}">Email</a>
      </nav>
    </div>
  </footer>
</section>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
<script src="${r}assets/js/site.js?v={{V}}" defer></script>
<script src="${r}assets/js/quest.js?v={{V}}" defer></script>
</body>
</html>
`;
}
