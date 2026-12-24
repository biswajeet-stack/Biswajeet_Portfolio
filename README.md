# Biswajeet Parida, portfolio

Performance marketing, SEO and marketing automation work, served with GitHub Pages.

Live: https://biswajeet-stack.github.io/Biswajeet_Portfolio/

## Pages

- `index.html`: home, a 3D motorcycle ride through six career stops (`src/pages/ride.mjs`, `assets/js/ride.js`)
- `story.html`: the same story as a scroll page, without 3D (`src/pages/story.mjs`)
- `work.html`: every project, with filters
- `case-studies/*.html`: four full case studies
- `linkedin.html`: all LinkedIn posts, filterable by type
- `experience.html`: roles, education and certifications
- `contact.html`

## Editing

The HTML is generated. Edit the sources in `src/`, then rebuild:

```
node build.mjs
```

To see the site on your computer, double-click `preview.cmd` or run `node preview.mjs`. Opening the HTML file directly doesn't show the 3D world.

- `src/data/posts.json`: LinkedIn posts (text, date, category, metrics, images in `assets/img/li/`)
- `src/data/work.mjs`: case studies, project tiles and web builds
- `src/data/reels.mjs`: Instagram reels on the home page (link, title, stat, tags). Cards show the reel thumbnail; Instagram's player opens in a pop-up on click
- `src/pages/*.mjs`: page templates
- `src/layout.mjs`: shared head, nav, footer and contact links (`SITE`)
- `assets/css/site.css` and `assets/js/site.js`: styles and motion (GSAP, ScrollTrigger and Lenis from a CDN)
- `assets/js/quest.js`: the "Your funnel" XP quest and the A/B test game

The `BASE` environment variable (default `/Biswajeet_Portfolio/`) is the path the site is served from. Only the 404 page uses it, because GitHub serves that page at any depth.
