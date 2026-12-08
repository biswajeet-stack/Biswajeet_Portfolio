/* "Your funnel": the visitor moves down a marketing funnel by exploring the site.
   Progress lives in localStorage, so it carries across pages and visits.
   Also runs the A/B test mini-game on the home page. */
(() => {
  const KEY = 'bkp-funnel-v1';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.querySelector('link[href*="assets/css/site.css"]')?.getAttribute('href').split('assets/')[0] || '';

  const QUESTS = [
    { id: 'arrive',  xp: 10, label: 'Landed on the site' },
    { id: 'work',    xp: 15, label: 'Browsed the Work page', href: 'work.html' },
    { id: 'case',    xp: 20, label: 'Opened a case study', href: 'case-studies/paid-lead-engine.html' },
    { id: 'filter',  xp: 10, label: 'Filtered the project grid', href: 'work.html#grid' },
    { id: 'abtest',  xp: 15, label: 'Called an A/B test right', href: 'index.html#ab-h' },
    { id: 'posts',   xp: 10, label: 'Visited the Posts page', href: 'linkedin.html' },
    { id: 'readpost', xp: 10, label: 'Opened a LinkedIn post', href: 'linkedin.html' },
    { id: 'exp',     xp: 15, label: 'Walked the experience timeline', href: 'experience.html' },
    { id: 'reel',    xp: 10, label: 'Bonus: played one of my reels', href: 'index.html#reels-h', bonus: true },
    { id: 'perfect', xp: 20, label: 'Bonus: called all four A/B tests', href: 'index.html#ab-h', bonus: true },
    { id: 'contact', xp: 25, label: 'Reached out: email, copy or résumé', href: 'contact.html' }
  ];
  const STAGES = [
    { name: 'Awareness', at: 0 },
    { name: 'Interest', at: 30 },
    { name: 'Consideration', at: 65 },
    { name: 'Intent', at: 100 },
    { name: 'Converted', at: Infinity }
  ];
  const MAX = QUESTS.filter(q => !q.bonus).reduce((s, q) => s + q.xp, 0);

  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { state = {}; }
  state.done = state.done || [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
  const xp = () => state.done.reduce((s, id) => s + (QUESTS.find(q => q.id === id)?.xp || 0), 0);
  const stageIdx = () => state.done.includes('contact') ? 4 : STAGES.reduce((i, s, k) => (xp() >= s.at ? k : i), 0);

  /* ---------- UI ---------- */
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const hud = el('div', 'quest');
  hud.innerHTML = `
    <button class="quest__pill" aria-expanded="false" aria-controls="quest-panel">
      <svg class="quest__ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="bg"/><circle cx="20" cy="20" r="16" class="fg" pathLength="100"/></svg>
      <span class="quest__txt"><b data-q-stage></b><span data-q-xp></span></span>
    </button>
    <div class="quest__panel" id="quest-panel" role="dialog" aria-label="Your journey through my funnel" hidden>
      <div class="quest__head"><span>Your journey through my funnel</span><button class="quest__x" aria-label="Close">&times;</button></div>
      <ol class="quest__stages">${STAGES.map(s => `<li>${s.name}</li>`).join('')}</ol>
      <div class="quest__bar"><i></i></div>
      <p class="quest__next" data-q-next></p>
      <ul class="quest__list">${QUESTS.map(q => `<li data-q="${q.id}">${q.href ? `<a href="${root}${q.href}">${q.label}</a>` : `<span>${q.label}</span>`}<em>+${q.xp}</em></li>`).join('')}</ul>
      <button class="quest__reset">Start over</button>
    </div>`;
  const toasts = el('div', 'toasts'); toasts.setAttribute('aria-live', 'polite');
  document.body.append(hud, toasts);
  const pill = hud.querySelector('.quest__pill'), panel = hud.querySelector('.quest__panel');

  const render = () => {
    const x = xp(), si = stageIdx();
    hud.querySelector('[data-q-stage]').textContent = STAGES[si].name;
    hud.querySelector('[data-q-xp]').textContent = `${x} XP`;
    const pct = Math.min(100, Math.round((x / MAX) * 100));
    hud.querySelector('.fg').style.strokeDashoffset = 100 - pct;
    hud.querySelector('.quest__bar i').style.width = pct + '%';
    hud.querySelectorAll('.quest__stages li').forEach((li, i) => { li.classList.toggle('on', i <= si); li.classList.toggle('now', i === si); });
    hud.querySelectorAll('.quest__list li').forEach(li => li.classList.toggle('done', state.done.includes(li.dataset.q)));
    const next = QUESTS.find(q => !q.bonus && !state.done.includes(q.id));
    hud.querySelector('[data-q-next]').innerHTML = si === 4
      ? 'Converted. Thanks for going all the way down the funnel. I&rsquo;ll reply within a day.'
      : next ? `Next step: <a href="${root}${next.href}">${next.label.toLowerCase()}</a>` : '';
    hud.classList.toggle('is-converted', si === 4);
    pill.setAttribute('aria-label', `Funnel stage ${STAGES[si].name}, ${x} XP. Show progress`);
  };

  const toast = (html, kind = '') => {
    const t = el('div', `toast ${kind}`, html);
    toasts.appendChild(t);
    requestAnimationFrame(() => t.classList.add('in'));
    setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 500); }, kind === 'stage' ? 4200 : 2800);
  };

  const award = id => {
    const q = QUESTS.find(q => q.id === id);
    if (!q || state.done.includes(id)) return;
    const before = stageIdx();
    state.done.push(id); save();
    toast(`<b>+${q.xp} XP</b><span>${q.label}</span>`);
    const after = stageIdx();
    if (after > before) {
      setTimeout(() => toast(`<b>Stage unlocked</b><span>${STAGES[after].name}</span>`, 'stage'), 600);
      pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
      if (after === 4) confetti();
    }
    render();
  };
  window.Quest = { award };

  const open = v => {
    panel.hidden = !v; pill.setAttribute('aria-expanded', v);
    if (v) { hud.classList.remove('intro'); state.seenIntro = 1; save(); }
  };
  pill.addEventListener('click', () => open(panel.hidden));
  hud.querySelector('.quest__x').addEventListener('click', () => { open(false); pill.focus(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); pill.focus(); } });
  document.addEventListener('click', e => { if (!panel.hidden && !hud.contains(e.target)) open(false); });
  hud.querySelector('.quest__reset').addEventListener('click', () => { state = { done: [], seenIntro: 1 }; save(); render(); award('arrive'); });

  /* ---------- confetti (pastel, short) ---------- */
  function confetti() {
    if (reduce) return;
    const c = el('canvas', 'confetti'); document.body.appendChild(c);
    const ctx = c.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const cols = ['#C7B8FF', '#F7B2D9', '#FFCBA8', '#A8EBD0', '#A9D4FF', '#FBE3A1'];
    const ps = Array.from({ length: 140 }, () => ({
      x: innerWidth * (.2 + Math.random() * .6), y: innerHeight * .35,
      vx: (Math.random() - .5) * 11, vy: -Math.random() * 12 - 4,
      r: 4 + Math.random() * 5, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: cols[(Math.random() * cols.length) | 0]
    }));
    const t0 = performance.now();
    const tick = t => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ps.forEach(p => {
        p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
      });
      if (t - t0 < 3200) requestAnimationFrame(tick); else c.remove();
    };
    requestAnimationFrame(tick);
  }

  /* ---------- what counts ---------- */
  const path = location.pathname;
  const onPage = f => path.endsWith('/' + f) || path.endsWith(f);
  render();
  if (!state.seenIntro) {
    hud.classList.add('intro');
    const tip = el('div', 'quest__tip', 'You&rsquo;re at the top of my funnel. Explore to move down it.');
    hud.appendChild(tip);
    setTimeout(() => { tip.remove(); hud.classList.remove('intro'); }, 7000);
  }
  setTimeout(() => {
    award('arrive');
    if (onPage('work.html')) award('work');
    if (path.includes('/case-studies/')) award('case');
    if (onPage('linkedin.html')) award('posts');
    if (onPage('experience.html')) award('exp');
  }, 1400);

  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest('.filter') && document.querySelector('#grid')) award('filter');
    if (t.closest('a.post, a[href*="linkedin.com/feed/update"]')) award('readpost');
    if (t.closest('a[href^="mailto:"], [data-copy], a[href*="drive.google.com"]')) award('contact');
  });

  /* ---------- A/B test arena ---------- */
  const arena = document.querySelector('[data-arena]');
  const data = document.getElementById('ab-data');
  if (arena && data) {
    const rounds = JSON.parse(data.textContent);
    const $ = s => arena.querySelector(s);
    let i = 0, score = 0, finished = false;
    const show = () => {
      const r = rounds[i];
      $('[data-ab-n]').textContent = i + 1;
      $('[data-ab-ctx]').innerHTML = r.ctx;
      $('[data-ab-q]').innerHTML = r.q;
      $('[data-ab-result]').hidden = true;
      $('[data-ab-next]').hidden = true;
      const opts = $('[data-ab-opts]'); opts.innerHTML = '';
      const max = Math.max(...r.opts.map(o => o[1]));
      r.opts.forEach((o, k) => {
        const b = el('button', 'arena__opt', `<span class="arena__tag">Variant ${'AB'[k]}</span><span class="arena__lbl">${o[0]}</span><span class="arena__bar"><i style="--w:${(o[1] / max) * 100}%"></i></span><span class="arena__val">${o[2]}</span>`);
        b.addEventListener('click', () => pick(k));
        opts.appendChild(b);
      });
    };
    const pick = k => {
      const r = rounds[i], right = k === r.win;
      if (right) score++;
      $('[data-ab-score]').textContent = score;
      arena.querySelectorAll('.arena__opt').forEach((b, n) => {
        b.disabled = true;
        b.classList.add('revealed', n === r.win ? 'win' : 'lose');
        if (n === k) b.classList.add('picked');
      });
      const res = $('[data-ab-result]');
      res.innerHTML = `<b class="${right ? 'ok' : 'no'}">${right ? 'Right call.' : 'Not this time.'}</b> ${r.why}`;
      res.hidden = false;
      if (right) award('abtest');
      const nb = $('[data-ab-next]');
      nb.hidden = false;
      nb.textContent = i < rounds.length - 1 ? 'Next round' : 'See your score';
      nb.focus({ preventScroll: true });
    };
    const finish = () => {
      const verdict = score === 4 ? 'Perfect read. You should be running my ad account.'
        : score >= 2 ? 'Solid instincts. The data still beats a gut call, which is the point.'
        : 'Most people guess the same way. That is why I test before spending.';
      $('[data-ab-ctx]').textContent = 'Final score';
      $('[data-ab-q]').innerHTML = `${score} of ${rounds.length} called right.`;
      $('[data-ab-opts]').innerHTML = '';
      const res = $('[data-ab-result]'); res.innerHTML = verdict; res.hidden = false;
      const nb = $('[data-ab-next]'); nb.textContent = 'Play again';
      if (score === rounds.length) award('perfect');
    };
    $('[data-ab-next]').addEventListener('click', () => {
      if (finished) { finished = false; i = 0; score = 0; $('[data-ab-score]').textContent = 0; show(); }
      else if (i < rounds.length - 1) { i++; show(); }
      else { finished = true; finish(); }
    });
    show();
  }
})();
