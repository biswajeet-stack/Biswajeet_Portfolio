import { arrow, ext, esc } from './layout.mjs';

const CAT = { work: 'Campaigns & builds', ideas: 'Playbooks & opinions', milestones: 'Milestones', learning: 'Certifications' };
const eye = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`;
const heart = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 10v11M3 10h4l4-7a2.5 2.5 0 0 1 3 2.5V9h5.5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18 21H7"/></svg>`;
const fmtDate = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const k = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 1 : 1).replace(/\.0$/, '') + 'K' : String(n);

export function postCard(p, r, { lazy = true } = {}) {
  const img = p.imgs[0] ? `<div class="post__media" style="background-image:url(${r}assets/img/li/${p.imgs[0]})"><img src="${r}assets/img/li/${p.imgs[0]}" alt="" loading="${lazy ? 'lazy' : 'eager'}" decoding="async"></div>` : '';
  const title = p.title.replace(/^[^\p{L}\p{N}"“]+/u, '').trim();
  const body = p.body.replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim();
  return `<a class="post" href="${p.url}" target="_blank" rel="noopener" data-cat="${p.cat}">
  ${img}
  <div class="post__body">
    <div class="post__top"><span class="post__cat" data-cat="${p.cat}">${CAT[p.cat]}</span><time datetime="${p.date}">${fmtDate(p.date)}</time></div>
    <h3>${esc(title)}</h3>
    <p>${esc(body.slice(0, 320))}</p>
    <div class="post__stats">${p.impressions ? `<span>${eye}${k(p.impressions)} views</span>` : ''}${p.reactions ? `<span>${heart}${p.reactions}</span>` : ''}<span style="margin-left:auto">Read on LinkedIn</span></div>
  </div>
</a>`;
}

export function caseCard(c, r, variant) {
  return `<a class="case case--${variant}" href="${r}case-studies/${c.slug}.html" data-reveal data-cat="${c.cats}">
  <span class="case__go">${arrow}</span>
  <div class="case__media" style="background-image:url(${r}${c.img})"><img src="${r}${c.img}" alt="" loading="lazy" decoding="async"></div>
  <div class="case__body">
    <div class="case__meta"><span>${esc(c.org)}</span><span>${c.year}</span></div>
    <h3>${esc(c.title)}</h3>
    <p>${esc(c.short)}</p>
    <div class="case__kpis">${c.kpis.map(([n, l]) => `<div><span class="num">${n}</span><span>${l}</span></div>`).join('')}</div>
  </div>
</a>`;
}

export function tile(m, r) {
  const tag = m.href ? 'a' : 'div';
  const attrs = m.href ? ` href="${m.href}" target="_blank" rel="noopener"` : '';
  const out = m.href ? (m.href.includes('linkedin.com') ? 'Read the post' : 'Open the live page') : 'From my résumé';
  return `<${tag} class="tile"${attrs} data-cat="${m.cats}" data-reveal>
  <div class="tile__media" style="background-image:url(${r}${m.img})"><img src="${r}${m.img}" alt="" loading="lazy" decoding="async"></div>
  <div class="tile__body">
    <h3>${esc(m.title)}</h3>
    <p>${esc(m.what)}</p>
    <span class="tile__out">${out}${m.href ? ' ' : ''}</span>
  </div>
</${tag}>`;
}

// Instagram reel card: a uniform 9:16 poster with the reel's thumbnail. Play opens Instagram's player in a pop-up.
export function reelCard(m, r) {
  const id = (m.url.match(/instagram\.com\/(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/) || [])[1];
  if (!id) throw new Error('Not an Instagram post or reel link: ' + m.url);
  const kind = /\/p\//.test(m.url) ? 'p' : 'reel';
  const permalink = `https://www.instagram.com/${kind}/${id}/`;
  const thumb = m.thumb ? r + m.thumb : `https://www.instagram.com/p/${id}/media/?size=l`;
  return `<article class="reel" data-reel="${permalink}" data-reveal>
  <div class="reel__thumb" style="background-image:url('${thumb}')"><img src="${thumb}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('no-thumb')"></div>
  ${m.account ? `<span class="reel__acct"><img src="${r}assets/icons/instagram.svg" alt="" width="16" height="16">@${esc(m.account)}</span>` : ''}
  <button class="reel__play" type="button" aria-label="Play reel: ${esc(m.title)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></button>
  <div class="reel__info">
    <h3>${esc(m.title)}</h3>
    <p class="reel__meta">${m.stat ? `<span class="reel__stat"><b>${esc(m.stat)}</b> ${esc(m.statLabel || '')}</span>` : ''}${(m.tags || []).map(t => `<span class="reel__tag">${esc(t)}</span>`).join('')}</p>
  </div>
</article>`;
}

export const icon = (r, name, alt = '') => `<img src="${r}assets/icons/${name}.svg" alt="${alt}" width="16" height="16">`;
export { CAT, fmtDate, k, arrow, ext, esc };
