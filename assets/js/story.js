/* Home page story: live session stats, campaign filter, experiment, automation demo, email draft. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  // Share progress with the XP quest on the other pages (assets/js/quest.js).
  const award = id => {
    try {
      const s = JSON.parse(localStorage.getItem('bkp-funnel-v1')) || {};
      s.done = s.done || [];
      if (!s.done.includes(id)) { s.done.push(id); localStorage.setItem('bkp-funnel-v1', JSON.stringify(s)); }
    } catch {}
  };

  const all = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- feed ---------- */
  all('[data-like]').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', on);
    $('span', b).textContent = on ? 'Liked' : 'Like';
  }));

  /* ---------- the visitor, live ---------- */
  const t0 = Date.now(), bars = $('[data-bars]'), moved = Array(30).fill(0);
  let last = scrollY, now = 0, deepest = 0, clicks = 0;
  bars.innerHTML = '<i></i>'.repeat(30);
  $('[data-device]').textContent = innerWidth < 700 ? 'Phone' : matchMedia('(pointer: coarse)').matches ? 'Tablet' : 'Desktop';
  const depth = () => {
    now += Math.abs(scrollY - last); last = scrollY;
    deepest = Math.max(deepest, Math.min(100, Math.round((scrollY + innerHeight) / document.documentElement.scrollHeight * 100)));
    $('[data-depth]').textContent = `${deepest}%`;
  };
  addEventListener('scroll', depth, { passive: true });
  depth();
  addEventListener('click', () => { $('[data-clicks]').textContent = ++clicks; }, true);
  setInterval(() => {
    if (document.hidden) return;
    moved.push(now); moved.shift(); now = 0;
    const max = Math.max(400, ...moved);
    all('i', bars).forEach((b, n) => { b.style.height = `${4 + moved[n] / max * 96}%`; });
    const s = Math.round((Date.now() - t0) / 1000);
    $('[data-time]').textContent = s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
  }, 1000);

  /* ---------- funnel stage ---------- */
  const you = $('[data-you]');
  let converted = false;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !converted) you.textContent = e.target.dataset.stage;
  }), { rootMargin: '-50% 0px -50% 0px' });
  all('[data-stage]').forEach(s => io.observe(s));
  document.addEventListener('click', e => {
    if (e.target.closest('.stories a')) award('reel');
    if (!e.target.closest('a[href^="mailto:"], a[href*="drive.google.com"]')) return;
    award('contact');
    if (e.target.closest('a[href^="mailto:"]')) { converted = true; you.textContent = 'Converted. Thank you!'; }
  });

  /* ---------- campaign filter ---------- */
  all('[data-tab]').forEach(b => b.addEventListener('click', () => {
    all('[data-tab]').forEach(t => t.setAttribute('aria-pressed', t === b));
    all('.row').forEach(r => { r.hidden = b.dataset.tab !== 'all' && r.dataset.on !== b.dataset.tab; });
  }));

  /* ---------- the four-round game ---------- */
  const game = $('[data-game]');
  if (game) {
    const rounds = JSON.parse($('#rounds').textContent);
    const opts = $('[data-opts]'), why = $('[data-why]'), next = $('[data-next]'), scoreEl = $('[data-score]');
    let i = 0, right = 0;
    const show = () => {
      const r = rounds[i], max = Math.max(...r.opts.map(o => o[1]));
      scoreEl.textContent = `Round ${i + 1} of ${rounds.length}`;
      $('[data-ctx]').textContent = r.ctx; $('[data-q]').textContent = r.q;
      why.textContent = ''; next.hidden = true; opts.replaceChildren();
      r.opts.forEach(([label, value, shown], k) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'opt';
        b.innerHTML = '<i></i><span></span><span><small></small></span>';
        $('span', b).textContent = label;
        b.style.setProperty('--w', `${value / max * 100}%`);
        b.addEventListener('click', () => {
          [...opts.children].forEach((o, n) => {
            o.disabled = true; o.classList.add('is-open'); o.classList.toggle('is-win', n === r.win);
            $('small', o).textContent = r.opts[n][2];
          });
          const ok = k === r.win;
          if (ok) { right++; award('abtest'); }
          why.textContent = `${ok ? 'You called it.' : 'Not this one.'} ${r.why}`;
          next.textContent = i < rounds.length - 1 ? 'Next round' : 'See your score';
          next.hidden = false; next.focus({ preventScroll: true });
        });
        opts.append(b);
      });
    };
    next.addEventListener('click', () => {
      if (i >= rounds.length) { i = 0; right = 0; return show(); }
      if (++i < rounds.length) return show();
      if (right === rounds.length) award('perfect');
      scoreEl.textContent = 'Finished';
      $('[data-ctx]').textContent = 'Your score'; $('[data-q]').textContent = `${right} out of ${rounds.length}`;
      opts.replaceChildren();
      why.textContent = right === rounds.length ? 'A perfect read. We should talk.' : 'This is why I test before I spend.';
      next.textContent = 'Play again';
    });
    show();
  }

  /* ---------- automation demo ---------- */
  const steps = all('[data-flow] li'), notes = $('[data-notes]'), say = $('[data-simsay]'), pays = all('[data-pay]');
  $('[data-clock]').textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const note = (from, text) => {
    const n = document.createElement('div');
    n.className = 'notif'; n.innerHTML = '<b></b><span></span>';
    $('b', n).textContent = from; $('span', n).textContent = text;
    notes.prepend(n);
  };
  pays.forEach(b => b.addEventListener('click', () => {
    const premium = b.dataset.pay === '698', run = steps.filter(s => premium || !('premium' in s.dataset));
    steps.forEach(s => s.classList.remove('is-on')); notes.replaceChildren();
    pays.forEach(p => { p.disabled = true; });
    say.textContent = `₹${b.dataset.pay} received.`;
    run.forEach((s, n) => setTimeout(() => {
      s.classList.add('is-on');
      if (n === 0) note('Payment', `₹${b.dataset.pay} paid. Thank you!`);
      if (n === 5) { note('WhatsApp', 'Welcome aboard! Here’s what happens next.'); note('Email', 'Welcome to your course'); }
      if (n === 6) note('Email', 'Your ebooks, and a link to book your counselling call');
      if (n === run.length - 1) {
        say.textContent = `Done: ${run.length} steps, and nobody typed a thing.`;
        pays.forEach(p => { p.disabled = false; });
      }
    }, still ? 0 : 300 + n * 450));
  }));

  /* ---------- email draft ---------- */
  const draft = $('[data-draft]');
  const write = () => {
    const f = new FormData(draft), role = f.get('role'), place = f.get('place');
    const text = `Hi Biswajeet, we have a ${role} role ${place}. Do you have time to talk this week?`;
    $('[data-text]').textContent = text;
    $('[data-send]').href = `mailto:${draft.dataset.to}?subject=${encodeURIComponent(`A ${role} role`)}&body=${encodeURIComponent(text)}`;
  };
  draft.addEventListener('change', write);
  draft.addEventListener('submit', e => e.preventDefault());
  write();
})();
