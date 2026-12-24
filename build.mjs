// Builds the static site into the repo root, ready for GitHub Pages.
// Run: node build.mjs   (BASE, default /Biswajeet_Portfolio/, is the path GitHub Pages serves the site from; only the 404 page uses it)
import fs from 'node:fs';
import path from 'node:path';
import { layout } from './src/layout.mjs';
import story from './src/pages/story.mjs';
import ride from './src/pages/ride.mjs';
import work from './src/pages/work.mjs';
import cases from './src/pages/cases.mjs';
import { linkedin, experience, contact, notFound } from './src/pages/other.mjs';

const BASE = process.env.BASE || '/Biswajeet_Portfolio/';
// cache-busting stamp for the CSS and JS links: a hash of their contents
import crypto from 'node:crypto';
const V = crypto.createHash('sha1').update(fs.readFileSync('assets/css/site.css')).update(fs.readFileSync('assets/js/site.js')).update(fs.readFileSync('assets/js/quest.js')).update(fs.readFileSync('assets/css/story.css')).update(fs.readFileSync('assets/js/story.js')).update(fs.readFileSync('assets/css/ride.css')).update(fs.readFileSync('assets/js/ride.js')).digest('hex').slice(0, 8);
const posts = JSON.parse(fs.readFileSync('src/data/posts.json', 'utf8'));

const pages = [ride(), story(), work(), ...cases(), linkedin(posts), experience(), contact(), notFound()];
for (const p of pages) {
  let html = (p.html ?? layout(p)).replaceAll('{{BASE}}', BASE).replaceAll('{{V}}', V);
  if (p.path === '404.html') {
    // the 404 page is served at any depth, so its own links must be absolute
    html = html.replace(/(href|src)="(?!https?:|mailto:|#|\/|data:)([^"]+)"/g, `$1="${BASE}$2"`);
  }
  fs.mkdirSync(path.dirname(p.path) || '.', { recursive: true });
  fs.writeFileSync(p.path, html);
  console.log('built', p.path, (html.length / 1024).toFixed(1) + ' KB');
}
fs.writeFileSync('.nojekyll', '');
