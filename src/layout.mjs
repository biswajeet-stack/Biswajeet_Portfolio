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

export function layout({ path, title, desc, body, active = '', navTone = 'light', image = 'assets/img/li/7478635591723761664-0.jpg' }) {
  const depth = path.split('/').length - 1;
  const r = '../'.repeat(depth);
  const links = NAV.map(([href, label]) =>
    `<li><a href="${r}${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  const drawer = NAV.map(([href, label]) =>
    `<a href="${r}${href}"${active === href ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="${SITE.name}">
<meta name="theme-color" content="#0E0C1D">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${r}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&family=Geist:wght@300..700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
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
