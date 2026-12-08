/* Motion + interaction layer. Everything degrades to a complete static page. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- smooth scroll (Lenis) wired to ScrollTrigger ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    if (hasGSAP && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = $(a.getAttribute('href'));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -90 }); }
    }));
  }
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------- nav: scrolled state, hide on scroll down, progress ---------- */
  const nav = $('.nav');
  const prog = $('.nav__progress');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 24);
    nav.classList.toggle('is-hidden', y > 420 && y > lastY && !document.body.classList.contains('menu-open'));
    lastY = y;
    const h = document.documentElement.scrollHeight - innerHeight;
    if (prog) prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('.nav__burger');
  if (burger) burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open);
    $('.drawer').setAttribute('aria-hidden', !open);
    if (lenis) open ? lenis.stop() : lenis.start();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) burger.click(); });

  /* ---------- split headings into words (aria keeps the sentence) ---------- */
  $$('[data-split]').forEach(el => {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
            const i = document.createElement('span'); i.textContent = part; w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
    el.classList.add('split');
  });

  /* ---------- count-up ---------- */
  const fmt = (v, el) => {
    const d = +(el.dataset.dec || 0);
    let s = d ? v.toFixed(d) : Math.round(v).toLocaleString('en-IN');
    return (el.dataset.pre || '') + s + (el.dataset.suf || '');
  };
  const countUp = el => {
    const end = parseFloat(el.dataset.count);
    if (reduce) { el.textContent = fmt(end, el); return; }
    const dur = 1600, t0 = performance.now();
    const step = t => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(end * e, el);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- in-view helper (bars, gauges, counts) ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.classList.add('in-view');
    if (el.dataset.count) countUp(el);
    $$('[data-count]', el).forEach(c => { if (!c.dataset.done) { c.dataset.done = 1; countUp(c); } });
    io.unobserve(el);
  }), { threshold: 0.25 });
  $$('[data-inview], [data-count]').forEach(el => { if (!el.closest('[data-enter]')) io.observe(el); });

  /* ---------- hero entrance + scroll reveals ---------- */
  if (hasGSAP && !reduce) {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: .1 });
    const enter = $$('[data-enter]');
    enter.forEach(el => gsap.set(el, { opacity: 1 }));
    const heroWords = $$('[data-enter] .split .w > span');
    tl.from(heroWords, { yPercent: 110, duration: 1.2, stagger: .045 })
      .from($$('[data-enter] [data-e="1"]'), { y: 24, opacity: 0, duration: 1, stagger: .08 }, '-=.9')
      .from($$('[data-enter] [data-e="2"]'), { y: 40, opacity: 0, scale: .96, duration: 1.3, stagger: .1 }, '-=1')
      .add(() => $$('[data-enter] [data-count]').forEach(c => { c.dataset.done = 1; countUp(c); }), '-=1.1');

    $$('section:not([data-enter]) [data-split]').forEach(h => {
      gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: h, start: 'top 85%' } });
    });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .09, overwrite: true })
    });
    $$('[data-parallax]').forEach(img => {
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    // timeline line
    const tline = $('.timeline__line i');
    if (tline) {
      gsap.to(tline, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: true } });
      $$('.job').forEach(j => ScrollTrigger.create({ trigger: j, start: 'top 70%', onEnter: () => j.classList.add('lit'), onLeaveBack: () => j.classList.remove('lit') }));
    }
    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    $$('[data-enter] [data-count]').forEach(c => countUp(c));
    $$('.job').forEach(j => j.classList.add('lit'));
  }

  /* ---------- magnetic buttons ---------- */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    $$('[data-magnetic]').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * .22, y = (e.clientY - r.top - r.height / 2) * .3;
        b.style.transform = `translate(${x}px, ${y}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  /* ---------- funnel particles ---------- */
  const fun = $('.funnel canvas');
  if (fun) {
    const ctx = fun.getContext('2d');
    const DPR = Math.min(2, devicePixelRatio || 1);
    let W = 0, H = 0, parts = [], running = true, last = performance.now();
    const half = y => { // half-width of the funnel at normalised height y (0 top, 1 bottom)
      const top = .47, bot = .13;
      return top + (bot - top) * Math.pow(y, .85);
    };
    const resize = () => {
      const r = fun.getBoundingClientRect();
      W = r.width; H = r.height;
      fun.width = W * DPR; fun.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };
    const spawn = () => ({ x: (Math.random() - .5) * 2 * half(0) * .95, y: -.02, v: .16 + Math.random() * .12, r: 1 + Math.random() * 1.6, out: false, vx: 0, a: 1, keep: Math.random() });
    const gates = [.25, .5, .75];
    const passRate = [.55, .5, .42]; // share that continues past each stage
    const draw = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (!running) return requestAnimationFrame(draw);
      ctx.clearRect(0, 0, W, H);
      if (parts.length < 170) for (let i = 0; i < 3; i++) parts.push(spawn());
      for (const p of parts) {
        const prevY = p.y;
        p.y += p.v * dt * (p.out ? .6 : 1);
        if (!p.out) {
          gates.forEach((g, i) => { if (prevY < g && p.y >= g) {
            const need = passRate.slice(0, i + 1).reduce((a, b) => a * b, 1);
            if (p.keep > need) { p.out = true; p.vx = (p.x > 0 ? 1 : -1) * (.05 + Math.random() * .08); }
          }});
          const lim = half(Math.max(0, p.y)) * .92;
          if (p.x > lim) p.x = lim; if (p.x < -lim) p.x = -lim;
        } else { p.x += p.vx * dt; p.a -= dt * 1.6; }
        const conv = !p.out && p.y > .75;
        ctx.globalAlpha = Math.max(0, p.a) * (conv ? 1 : .85);
        ctx.fillStyle = conv ? '#FFCBA8' : (p.out ? '#4A4370' : '#C7B8FF');
        ctx.beginPath(); ctx.arc(W / 2 + p.x * W, p.y * H, conv ? p.r + .8 : p.r, 0, 6.283); ctx.fill();
      }
      parts = parts.filter(p => p.y < 1.02 && p.a > 0);
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    };
    // funnel outline path in the svg
    const svg = $('.funnel__shape');
    if (svg) {
      const pts = [];
      for (let i = 0; i <= 40; i++) { const y = i / 40; pts.push([50 + half(y) * 100, y * 100]); }
      const left = pts.map(([x, y]) => [100 - x, y]).reverse();
      const d = 'M' + pts.map(p => p.join(',')).join(' L') + ' L' + left.map(p => p.join(',')).join(' L') + ' Z';
      svg.innerHTML = `<defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C7B8FF" stop-opacity=".2"/><stop offset="1" stop-color="#FFCBA8" stop-opacity=".22"/></linearGradient></defs><path d="${d}" fill="url(#fg)" stroke="rgba(199,184,255,.4)" stroke-width=".35" vector-effect="non-scaling-stroke"/>`;
    }
    resize(); addEventListener('resize', resize);
    if (!reduce) {
      new IntersectionObserver(([e]) => { running = e.isIntersecting; }).observe(fun);
      document.addEventListener('visibilitychange', () => { running = !document.hidden; });
      requestAnimationFrame(draw);
    }
  }

  /* ---------- automation flow wires with travelling pulses ---------- */
  $$('.flow').forEach(flow => {
    const hub = $('.flow__node--hub', flow);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('wires'); flow.prepend(svg);
    const build = () => {
      const fr = flow.getBoundingClientRect(), hr = hub.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${fr.width} ${fr.height}`);
      let html = '';
      $$('.flow__node:not(.flow__node--hub)', flow).forEach((n, i) => {
        const r = n.getBoundingClientRect();
        const isIn = n.classList.contains('flow__node--in');
        const x1 = isIn ? r.right - fr.left : hr.right - fr.left;
        const y1 = isIn ? r.top - fr.top + r.height / 2 : hr.top - fr.top + hr.height / 2;
        const x2 = isIn ? hr.left - fr.left : r.left - fr.left;
        const y2 = isIn ? hr.top - fr.top + hr.height / 2 : r.top - fr.top + r.height / 2;
        const mx = (x1 + x2) / 2;
        const d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
        html += `<path class="wire" id="w${i}${flow.dataset.k || ''}" d="${d}"/>`;
        if (!reduce) html += `<circle class="pulse-dot" r="3"><animateMotion dur="${2.2 + i * .35}s" begin="${isIn ? 0 : .9 + i * .3}s" repeatCount="indefinite" path="${d}"/></circle>`;
      });
      svg.innerHTML = html;
    };
    build(); addEventListener('resize', build);
  });

  /* ---------- filters (posts + work) ---------- */
  $$('[data-filters]').forEach(group => {
    const target = $(group.dataset.filters);
    const items = $$('[data-cat]', target).filter(el => !el.classList.contains('post__cat'));
    const btns = $$('.filter', group);
    btns.forEach(b => {
      const c = b.dataset.f;
      const n = c === 'all' ? items.length : items.filter(i => i.dataset.cat.split(' ').includes(c)).length;
      const s = document.createElement('span'); s.className = 'count'; s.textContent = n; b.appendChild(s);
      b.addEventListener('click', () => {
        btns.forEach(x => x.setAttribute('aria-pressed', x === b));
        const show = i => c === 'all' || i.dataset.cat.split(' ').includes(c);
        const run = () => items.forEach(i => { i.hidden = !show(i); });
        if (document.startViewTransition && !reduce) { const vt = document.startViewTransition(run); vt.ready.catch(() => {}); vt.finished.catch(() => {}); } else run();
        if (hasGSAP && window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 400);
      });
    });
  });

  /* ---------- hover image reveal on work rows ---------- */
  const rev = $('.reveal-img');
  if (rev && matchMedia('(hover: hover)').matches) {
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf;
    const imgs = {};
    $$('.wrow[data-img]').forEach(row => {
      const src = row.dataset.img;
      if (!imgs[src]) { const im = new Image(); im.src = src; im.alt = ''; rev.appendChild(im); imgs[src] = im; }
      row.addEventListener('pointerenter', () => { rev.classList.add('on'); Object.values(imgs).forEach(i => i.classList.toggle('on', i === imgs[src])); });
      row.addEventListener('pointerleave', () => rev.classList.remove('on'));
    });
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; });
    // scrolling moves rows away from a still pointer without firing pointerleave
    addEventListener('scroll', () => {
      if (rev.classList.contains('on') && !document.elementFromPoint(x, y)?.closest('.wrow[data-img]')) rev.classList.remove('on');
    }, { passive: true });
    const loop = () => {
      cx += (x - cx) * .14; cy += (y - cy) * .14;
      const rot = Math.max(-8, Math.min(8, (x - cx) * .06));
      rev.style.transform = `translate(${cx + 30}px, ${cy - 110}px) rotate(${rot}deg) scale(${rev.classList.contains('on') ? 1 : .85})`;
      raf = requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- case-study TOC highlighting ---------- */
  const toc = $$('.cs-toc a');
  if (toc.length) {
    const secs = toc.map(a => [a, document.getElementById(a.getAttribute('href').slice(1))]).filter(([, el]) => el);
    let ticking = false;
    const mark = () => {
      ticking = false;
      let cur = secs[0];
      for (const s of secs) if (s[1].getBoundingClientRect().top < innerHeight * .4) cur = s;
      toc.forEach(a => a.classList.toggle('active', a === cur[0]));
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(mark); } }, { passive: true });
    mark();
  }

  /* ---------- copy email ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; b.classList.add('done'); }
    catch { location.href = 'mailto:' + b.dataset.copy; }
    setTimeout(() => { b.textContent = 'Copy email'; b.classList.remove('done'); }, 2200);
  }));

  /* ---------- seo gauge ---------- */
  $$('.gauge').forEach(g => {
    const ring = $('.ring', g), c = 2 * Math.PI * 46, val = +g.dataset.val;
    ring.style.strokeDasharray = c; ring.style.strokeDashoffset = c;
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { ring.style.strokeDashoffset = c * (1 - val / 100); o.disconnect(); } }, { threshold: .4 }).observe(g);
  });

  /* ---------- Instagram reels: uniform posters; Play opens Instagram's player in a pop-up ---------- */
  let igScript;
  const loadIG = () => igScript || (igScript = new Promise((res, rej) => {
    const sc = document.createElement('script');
    sc.src = 'https://www.instagram.com/embed.js'; sc.async = true;
    sc.onload = res; sc.onerror = () => { igScript = null; rej(); };
    document.body.appendChild(sc);
  }));
  const reelCards = $$('[data-reel]');
  if (reelCards.length) {
    const dlg = document.createElement('dialog');
    dlg.className = 'reel-modal';
    dlg.setAttribute('data-lenis-prevent', '');
    dlg.setAttribute('aria-label', 'Instagram reel');
    document.body.appendChild(dlg);
    let wait;
    const close = () => dlg.open && dlg.close();
    dlg.addEventListener('close', () => { clearInterval(wait); dlg.innerHTML = ''; dlg.classList.remove('is-ready'); lenis?.start(); });
    dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
    const open = async (card) => {
      const url = card.dataset.reel;
      const title = $('h3', card)?.textContent || 'Reel';
      dlg.innerHTML = `<button class="reel-modal__x" type="button" aria-label="Close">&times;</button>
        <div class="reel-modal__wait"><i></i><span>Loading Instagram&rsquo;s player&hellip;</span></div>
        <blockquote class="instagram-media" data-instgrm-permalink="${url}?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"><a href="${url}" target="_blank" rel="noopener">${title}</a></blockquote>`;
      $('.reel-modal__x', dlg).addEventListener('click', close);
      dlg.showModal();
      lenis?.stop();
      window.Quest?.award('reel');
      const fail = () => {
        clearInterval(wait);
        const w = $('.reel-modal__wait', dlg);
        if (w) w.innerHTML = `<span>Instagram&rsquo;s player didn&rsquo;t load here.</span><a href="${url}" target="_blank" rel="noopener">Watch it on Instagram &rarr;</a>`;
      };
      try { await loadIG(); } catch { return fail(); }
      window.instgrm?.Embeds.process();
      // Instagram sizes its iframe once the reel loads; a private or deleted reel never gets a height.
      const started = Date.now();
      wait = setInterval(() => {
        const f = $('iframe', dlg);
        if (f && f.offsetHeight > 150) { clearInterval(wait); dlg.classList.add('is-ready'); }
        else if (Date.now() - started > 12000) fail();
      }, 150);
    };
    reelCards.forEach(card => card.addEventListener('click', () => open(card))); // the play button inside is the keyboard target
    // Warm up Instagram's script when the reels come near the screen, so Play feels instant.
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); loadIG().catch(() => {}); } }, { rootMargin: '400px' });
    io.observe(reelCards[0]);
  }
})();
