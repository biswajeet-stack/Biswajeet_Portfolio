/* A motorcycle ride through six stops. Everything in the world is built here from simple shapes. */
import * as T from './vendor/three.min.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement, canvas = $('#world');
const stops = JSON.parse($('#stops').textContent);
const touch = matchMedia('(pointer: coarse)').matches, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FONT = '"Hanken Grotesk", system-ui, sans-serif';

let renderer;
try { renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { /* the plain page stays */ }
if (renderer) {
  await Promise.race([Promise.all([document.fonts.load(`700 40px ${FONT}`), document.fonts.load(`500 40px ${FONT}`)]), new Promise(r => setTimeout(r, 2500))]).catch(() => {});
  start();
} else { $('[data-start]').hidden = true; $('[data-how]').hidden = true; }

function start() {
  root.classList.add('is-3d');
  if (touch) $('[data-how]').textContent = 'Drag anywhere to steer, or let the bike drive itself to each stop.';

  /* ---------- scene ---------- */
  const SKY = '#dfe6e8';
  const scene = new T.Scene(); scene.background = new T.Color(SKY); scene.fog = new T.Fog(SKY, 55, 125);
  const camera = new T.PerspectiveCamera(34, 1, 1, 220);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
  let ratio = Math.min(devicePixelRatio || 1, touch ? 1.5 : 1.75);
  const air = new T.HemisphereLight('#f4f7f8', '#a9b09a', 2.1); scene.add(air);
  const sun = new T.DirectionalLight('#fff3df', 2.1);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(touch ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04;
  Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 1, far: 110 });
  scene.add(sun, sun.target);

  const mats = new Map();
  const mat = c => { if (!mats.has(c)) mats.set(c, new T.MeshLambertMaterial({ color: c, flatShading: true })); return mats.get(c); };
  const C = { ink: '#3c4854', white: '#f3f4f0', blue: '#6484a3', deep: '#44688f', clay: '#bd8b74', sand: '#d9cfb8', wood: '#9a826c', leaf: '#8fa585', leaf2: '#a3b38f', steel: '#a8b3ba', gold: '#d3b777' };
  const mesh = (geo, c, x = 0, y = 0, z = 0, parent = scene) => { const m = new T.Mesh(geo, typeof c === 'string' ? mat(c) : c); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const box = (w, h, d, c, x, y, z, p) => mesh(new T.BoxGeometry(w, h, d), c, x, y, z, p);
  const cyl = (r1, r2, h, c, x, y, z, p, n = 14) => mesh(new T.CylinderGeometry(r1, r2, h, n), c, x, y, z, p);
  const group = (x = 0, y = 0, z = 0, p = scene) => { const g = new T.Group(); g.position.set(x, y, z); p.add(g); return g; };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // A picture drawn on a canvas. Screens glow at night; signs (lit) darken with everything else.
  const paint = (w, h, draw, lit) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d');
    const text = (s, x, y, size, color = C.ink, weight = 600, align = 'left') => {
      g.font = `${weight} ${size}px ${FONT}`;
      const room = align === 'center' ? w - 24 : w - x - 12, wide = g.measureText(s).width;
      if (wide > room) g.font = `${weight} ${size * room / wide}px ${FONT}`;
      g.fillStyle = color; g.textAlign = align; g.fillText(s, x, y);
    };
    const rect = (x, y, w, h, color, r = 0) => { g.fillStyle = color; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
    draw({ g, text, rect });
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
    return lit ? new T.MeshLambertMaterial({ map: t }) : new T.MeshBasicMaterial({ map: t });
  };
  const plane = (w, h, m, x, y, z, p) => { const q = mesh(new T.PlaneGeometry(w, h), m, x, y, z, p); q.castShadow = q.receiveShadow = false; return q; };

  /* ---------- road ---------- */
  const AT = [[44, -8], [92, 10], [142, -10], [190, 8], [240, -8], [290, 6]];
  const curve = new T.CatmullRomCurve3([[-34, 6], [0, 2], [22, 4], ...AT.slice(0, 1), [68, -2], AT[1], [118, 2], AT[2], [166, 0], AT[3], [214, 2], AT[4], [266, 0], AT[5], [312, 4]].map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal');
  const N = 700, pts = curve.getSpacedPoints(N), length = curve.getLength();
  const nearest = (x, z) => { let b = 0, d = Infinity; for (let i = 0; i <= N; i++) { const q = (pts[i].x - x) ** 2 + (pts[i].z - z) ** 2; if (q < d) { d = q; b = i; } } return [b, Math.sqrt(d)]; };
  const ribbon = (half, y, c, from = 0, to = N) => {
    const pos = [], idx = [];
    for (let i = from; i <= to; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z), nx = -(b.z - a.z) / l, nz = (b.x - a.x) / l;
      pos.push(pts[i].x + nx * half, y, pts[i].z + nz * half, pts[i].x - nx * half, y, pts[i].z - nz * half);
      if (i < to) { const k = (i - from) * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = mesh(g, new T.MeshLambertMaterial({ color: c, side: T.DoubleSide })); m.castShadow = false; return m;
  };
  ribbon(3.5, .02, '#d3cdb9'); ribbon(2.7, .04, '#8b949a');
  for (let i = 4; i < N - 6; i += 12) ribbon(.09, .06, '#e9ebe6', i, i + 5);

  // The ground changes colour from the green coast to the dry west.
  const ground = new T.PlaneGeometry(520, 200, 104, 40); ground.rotateX(-Math.PI / 2); ground.translate(140, 0, -10);
  const tones = [[-60, '#b5c3a6'], [70, '#bcc5a3'], [140, '#cfca9f'], [195, '#c8c6a8'], [245, '#d8ccb0'], [300, '#bfc6a8']].map(([x, c]) => [x, new T.Color(c)]);
  const tint = x => { let i = 0; while (i < tones.length - 2 && x > tones[i + 1][0]) i++; const [a, ca] = tones[i], [b, cb] = tones[i + 1]; return ca.clone().lerp(cb, Math.min(1, Math.max(0, (x - a) / (b - a)))); };
  const gp = ground.attributes.position, gc = [];
  for (let i = 0; i < gp.count; i++) { const c = tint(gp.getX(i)).offsetHSL(0, 0, (rnd() - .5) * .018); gc.push(c.r, c.g, c.b); }
  ground.setAttribute('color', new T.Float32BufferAttribute(gc, 3));
  mesh(ground, new T.MeshLambertMaterial({ vertexColors: true })).castShadow = false;

  /* ---------- trees, rocks, crops, hills ---------- */
  const dummy = new T.Object3D();
  const scatter = (parts, spots) => parts.forEach(([geo, c, y]) => {
    const m = new T.InstancedMesh(geo, mat(c), spots.length); m.castShadow = m.receiveShadow = true;
    spots.forEach(([x, z, s, r], i) => { dummy.position.set(x, y * s, z); dummy.rotation.set(0, r, 0); dummy.scale.setScalar(s); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); });
    m.computeBoundingSphere(); scene.add(m);
  });
  const free = (x, z, gap) => nearest(x, z)[1] > gap && !AT.some(([a, b]) => Math.abs(x - a) < 17 && z > b - 24 && z < b + 24) && !(x > -12 && x < 26 && z > -14 && z < 22);
  const spots = (n, x0, x1, gap, s0, s1, z0 = -62, z1 = 13) => { const o = []; for (let k = 0; k < n * 8 && o.length < n; k++) { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0); if (free(x, z, gap)) o.push([x, z, s0 + rnd() * (s1 - s0), rnd() * 6]); } return o; };
  const crown = new T.IcosahedronGeometry(1.5, 1), trunk = new T.CylinderGeometry(.16, .24, 2, 6);
  scatter([[trunk, C.wood, 1], [crown, C.leaf, 2.9]], spots(touch ? 70 : 110, -50, 235, 6, .8, 1.6));
  scatter([[trunk, C.wood, 1], [crown, C.leaf2, 2.7]], spots(touch ? 40 : 70, 60, 330, 6, .6, 1.2));
  scatter([[new T.DodecahedronGeometry(.6, 0), '#b3b5aa', .25]], spots(80, -50, 330, 4.5, .4, 1.5));
  scatter([[new T.ConeGeometry(.18, 1.1, 5), '#cdb873', .5]], spots(touch ? 260 : 520, 116, 176, 5, .8, 1.3, -44, 20));
  const palm = new T.CylinderGeometry(.14, .22, 5, 6), frond = new T.ConeGeometry(1.9, .7, 7, 1, true);
  scatter([[palm, C.wood, 2.5], [frond, C.leaf, 5]], spots(34, -45, 66, 6, .8, 1.2));
  scatter([[new T.ConeGeometry(14, 11, 7), '#b9c4c0', 4]], Array.from({ length: 15 }, (_, i) => [-60 + i * 29, -76 - rnd() * 10, .8 + rnd() * .8, rnd() * 6]));

  /* ---------- milestones ---------- */
  const solids = [];
  const solid = (x, z, r) => solids.push([x, z, r]);
  stops.forEach((s, i) => {
    const [x, z] = AT[i], g = group(x - 6.2, 0, z - 4.7);
    const face = paint(256, 320, ({ text, rect }) => { rect(0, 0, 256, 110, C.gold); rect(0, 110, 256, 210, C.white); text('Stop', 128, 74, 52, C.ink, 700, 'center'); text(s.place, 128, 196, 46, C.ink, 700, 'center'); text(s.when, 128, 262, 32, C.ink, 500, 'center'); }, true);
    box(2, 2.5, .5, C.white, 0, 1.25, 0, g); plane(2, 2.5, face, 0, 1.25, .26, g); solid(x - 6.2, z - 4.7, 1.2);
  });

  /* ---------- screens ---------- */
  const phone = (x, z, h, m, turn = 0) => { const g = group(x, 0, z), w = h * .5; g.rotation.y = turn; box(w + .3, h + .3, .4, C.ink, 0, h / 2 + .3, 0, g); plane(w, h, m, 0, h / 2 + .3, .21, g); solid(x, z, w * .6); return g; };
  const app = (name, big, small, c) => paint(320, 640, ({ text, rect }) => {
    rect(0, 0, 320, 640, '#f6f8f8'); rect(0, 0, 320, 92, c); text(name, 24, 58, 34, '#fff', 700);
    rect(22, 118, 276, 210, '#e1e8eb', 14); [60, 96, 82, 130, 158].forEach((v, i) => rect(44 + i * 48, 308 - v, 32, v, c, 5));
    text(big, 24, 416, 76, C.ink, 700); text(small, 24, 464, 30, '#5b6874', 500); rect(22, 506, 276, 16, '#dfe5e8', 8); rect(22, 540, 200, 16, '#dfe5e8', 8);
  });

  /* 1. Zoology: deer in a grove, with a hide to watch them from */
  const deer = [];
  { const [x, z] = AT[0];
    [[-3, -11, .4], [2.5, -13.5, -.7], [6.5, -10, 2.6]].forEach(([dx, dz, r]) => {
      const g = group(x + dx, 0, z + dz); g.rotation.y = r;
      box(1.9, .85, .75, C.clay, 0, 1.45, 0, g);
      [[-.7, -.25], [-.7, .25], [.7, -.25], [.7, .25]].forEach(([a, b]) => box(.17, 1.1, .17, C.clay, a, .55, b, g));
      const neck = group(.85, 1.7, 0, g); box(.32, 1.15, .32, C.clay, .2, .45, 0, neck); box(.75, .4, .4, C.clay, .45, 1.05, 0, neck);
      [-1, 1].forEach(s => { const a = box(.08, .8, .08, C.wood, .25, 1.6, s * .22, neck); a.rotation.x = s * .4; });
      deer.push(neck); solid(x + dx, z + dz, 1.2);
    });
    const h = group(x - 8, 0, z - 13); [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([a, b]) => box(.2, 4, .2, C.wood, a, 2, b, h)); box(2.8, .2, 2.8, C.wood, 0, 3, 0, h); box(2.8, .9, .15, C.wood, 0, 3.6, 1.3, h); const roof = cyl(0, 2.5, 1.3, C.sand, 0, 5.4, 0, h, 4); roof.rotation.y = Math.PI / 4; [[-1, -1], [1, 1], [-1, 1], [1, -1]].forEach(([a, b]) => box(.15, 1.8, .15, C.wood, a, 4, b, h)); solid(x - 8, z - 13, 2);
  }
  /* 2. The classroom, outdoors */
  { const [x, z] = AT[1], g = group(x + 1, 0, z - 13);
    box(9.6, 5, .35, C.wood, 0, 3.7, 0, g);
    plane(9, 4.4, paint(900, 440, ({ g: c, text, rect }) => { rect(0, 0, 900, 440, '#4c625b'); text('Class 10', 50, 92, 52, '#dfe8e0', 600); text('Everyone passed.', 50, 230, 96, '#f3f4f0', 700); text('Lesson one: keep their attention.', 50, 330, 44, '#cfdcd3', 500); c.strokeStyle = '#e4d6a4'; c.lineWidth = 6; c.beginPath(); c.moveTo(50, 254); c.lineTo(780, 262); c.stroke(); }, true), 0, 3.7, .2, g);
    [-3.6, 3.6].forEach(a => box(.3, 1.4, .3, C.wood, a, .7, 0, g)); [-4, -1.5, 1.5, 4].forEach(a => solid(x + 1 + a, z - 13, 1.2));
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const d = group(-4.2 + i * 2.8, 0, 3.2 + r * 2.2, g); box(1.5, .12, .8, C.sand, 0, .95, 0, d); box(.1, .95, .6, C.wood, -.6, .47, 0, d); box(.1, .95, .6, C.wood, .6, .47, 0, d); box(.8, .1, .5, C.blue, 0, .55, .85, d); }
  }
  /* 3. Three internships, three phones */
  { const [x, z] = AT[2];
    phone(x - 5.4, z - 11.5, 7, app('Stellar8Labs', '120+', 'event sign-ups', '#7d9486'), .22);
    phone(x + .4, z - 13, 8.4, app('Zeepty', '+12%', 'organic traffic', C.blue));
    phone(x + 6.2, z - 11.5, 7, app('SOLVATIVE', '1 system', 'for AI cold email', '#a5806f'), -.22);
  }
  /* 4. The factory and its map pin */
  const pin = group(AT[3][0] + 1, 7.3, AT[3][1] - 13); pin.scale.setScalar(.9);
  { const [x, z] = AT[3], g = group(x + 1, 0, z - 13);
    box(11, 4, 6, '#cfc6b6', 0, 2, 0, g); [-3.7, 0, 3.7].forEach(a => { const r = cyl(0, 2.6, 1.8, C.steel, a, 4.9, 0, g, 4); r.rotation.y = Math.PI / 4; });
    [[4.6, 8], [3, 7]].forEach(([a, h]) => cyl(.45, .55, h, C.clay, a, h / 2, -3.6, g));
    plane(8, 1.3, paint(800, 130, ({ text, rect }) => { rect(0, 0, 800, 130, C.white); text('Shri Balaji Industries', 400, 90, 72, C.ink, 700, 'center'); }, true), 0, 2.9, 3.02, g); box(2, 1.9, .1, C.ink, 0, .95, 3, g);
    [-4, 0, 4].forEach(a => solid(x + 1 + a, z - 13, 3.6));
    mesh(new T.SphereGeometry(1.5, 20, 14), C.clay, 0, 1.6, 0, pin); const tip = cyl(1.25, 0, 2.4, C.clay, 0, 0, 0, pin, 20); tip.position.y = -.1; mesh(new T.SphereGeometry(.62, 14, 10), C.white, 0, 1.7, 1.05, pin);
  }
  /* 5. The launch pad and the dashboard */
  const rocket = group(AT[4][0] + 6.5, .9, AT[4][1] - 13);
  { const [x, z] = AT[4];
    cyl(3.4, 3.8, .9, C.steel, x + 6.5, .45, z - 13, scene, 20); solid(x + 6.5, z - 13, 4);
    cyl(.95, .95, 6.5, C.white, 0, 4, 0, rocket, 20); cyl(0, .95, 2.4, C.deep, 0, 8.45, 0, rocket, 20); cyl(.97, .97, .5, C.deep, 0, 5.8, 0, rocket, 20); cyl(.55, .85, .7, C.ink, 0, .45, 0, rocket);
    for (let i = 0; i < 4; i++) { const f = group(0, 1.5, 0, rocket); f.rotation.y = i * Math.PI / 2 + .4; box(1.1, 1.8, .14, C.clay, 1.3, 0, 0, f); }
    const tower = group(x + 9.8, .4, z - 14.4); [[-.6, -.6], [.6, -.6], [-.6, .6], [.6, .6]].forEach(([a, b]) => box(.16, 9, .16, C.clay, a, 4.5, b, tower)); for (let i = 1; i < 7; i++) box(1.36, .12, 1.36, C.clay, 0, i * 1.4, 0, tower);
    const m = group(x - 4.2, 0, z - 12); m.rotation.y = .14; box(10.4, 6.3, .4, C.ink, 0, 4.6, 0, m); box(.9, 1.6, .5, C.ink, 0, .8, -.1, m); box(3.6, .2, 1.8, C.ink, 0, .1, 0, m); [-3.5, 0, 3.5].forEach(a => solid(x - 4.2 + a, z - 12, 1.6));
    plane(9.9, 5.8, paint(990, 580, ({ g: c, text, rect }) => {
      rect(0, 0, 990, 580, '#f6f8f8'); rect(0, 0, 990, 70, '#dfe6e9'); text('Campaign overview', 32, 47, 32, C.ink, 600);
      [['500+', 'leads'], ['<₹600', 'per lead'], ['660K+', 'reached for ₹0']].forEach(([a, b], i) => { text(a, 32 + i * 325, 172, 88, C.ink, 700); text(b, 34 + i * 325, 218, 34, '#5b6874', 500); });
      c.beginPath(); c.moveTo(32, 540); [20, 46, 40, 90, 84, 140, 176, 236].forEach((v, i) => c.lineTo(32 + i * 132, 530 - v)); c.strokeStyle = C.deep; c.lineWidth = 8; c.lineJoin = 'round'; c.stroke(); c.lineTo(956, 548); c.lineTo(32, 548); c.fillStyle = 'rgba(100,132,163,.22)'; c.fill();
    }), 0, 4.6, .21, m);
  }
  /* 6. The next message */
  { const [x, z] = AT[5];
    phone(x + 2, z - 12.5, 9, paint(360, 720, ({ text, rect }) => {
      rect(0, 0, 360, 720, '#e4eaec'); rect(0, 0, 360, 96, C.deep); text('Biswajeet', 28, 62, 38, '#fff', 700);
      rect(22, 130, 250, 78, '#fff', 20); text('Are you open to work?', 40, 178, 21, C.ink, 500); rect(116, 232, 222, 78, '#cfdeea', 20); text('Yes. Tell me more.', 136, 280, 23, C.ink, 500);
      rect(22, 334, 210, 78, '#fff', 20); text('Can you hit a target?', 40, 382, 19, C.ink, 500); rect(116, 436, 222, 78, '#cfdeea', 20); text('500+ leads so far.', 136, 484, 23, C.ink, 500); rect(22, 634, 316, 60, '#fff', 30); text('Your message', 48, 673, 25, '#7c8891', 500);
    }));
    const g = group(x - 4.5, 0, z - 9); box(.35, 2, .35, C.wood, 0, 1, 0, g); box(1.5, 1.1, 2, C.deep, 0, 2.4, 0, g); const top = cyl(.75, .75, 2, C.deep, 0, 2.95, 0, g, 16); top.rotation.x = Math.PI / 2; box(.1, .9, .5, C.clay, .82, 3.1, .3, g); solid(x - 4.5, z - 9, 1);
  }
  /* A tea stall, because no Indian road trip skips one */
  { const g = group(168, 0, -8.5); box(4, 1.1, 1.4, C.blue, 0, .55, 0, g); [[-1.9, -.7], [1.9, -.7], [-1.9, 1.3], [1.9, 1.3]].forEach(([a, b]) => box(.12, 3, .12, C.wood, a, 1.5, b, g)); const r = box(4.6, .12, 2.8, C.sand, 0, 3.05, .3, g); r.rotation.x = .12;
    plane(2.4, .8, paint(240, 80, ({ text, rect }) => { rect(0, 0, 240, 80, C.white); text('Chai', 120, 58, 56, C.ink, 700, 'center'); }, true), 0, 2.6, 1.42, g); cyl(.3, .25, .5, C.steel, -.8, 1.35, 0, g); [0, .4, .8].forEach(a => cyl(.1, .08, .22, C.clay, a, 1.21, .3, g)); solid(168, -8.5, 2.3); }

  /* ---------- loose things you can knock over ---------- */
  const loose = [];
  const addLoose = (m, r) => { loose.push({ m, r, v: new T.Vector3(), w: new T.Vector3(), rest: m.position.y, asleep: true }); };
  [...'BISWAJEET'].forEach((ch, i) => {
    const face = paint(128, 128, ({ text, rect }) => { rect(0, 0, 128, 128, i % 2 ? '#e8ecea' : '#d5dfe6'); text(ch, 64, 104, 112, C.ink, 800, 'center'); }, true), side = mat(i % 2 ? '#e8ecea' : '#d5dfe6');
    const m = mesh(new T.BoxGeometry(1.9, 1.9, 1.9), [side, side, side, side, face, side], 3 + i * 2.15, .95, -4.6); addLoose(m, 1.25);
  });
  [[30, 1], [32, 7], [80, 1], [104, 9], [128, -9], [154, -2], [203, 1], [252, -9], [276, 6]].forEach(([x, z]) => { const [i] = nearest(x, z), g = group(pts[i].x, .5, pts[i].z + 3.4); cyl(.05, .34, .95, C.clay, 0, 0, 0, g, 12); box(.8, .08, .8, C.clay, 0, -.46, 0, g); cyl(.17, .23, .2, C.white, 0, .02, 0, g, 12); addLoose(g, .8); });

  /* ---------- leads to collect ---------- */
  const leadMat = paint(128, 88, ({ g, rect }) => { rect(0, 0, 128, 88, '#fbfaf4'); g.strokeStyle = C.deep; g.lineWidth = 7; g.strokeRect(3, 3, 122, 82); g.beginPath(); g.moveTo(4, 6); g.lineTo(64, 52); g.lineTo(124, 6); g.stroke(); });
  const edge = mat(C.white), leads = [];
  for (let k = 0; k < 24; k++) { const i = Math.round((.13 + k * .0355) * N), a = pts[i], b = pts[i + 1], l = Math.hypot(b.x - a.x, b.z - a.z), s = [0, 1.3, 0, -1.3][k % 4]; leads.push(mesh(new T.BoxGeometry(1.15, .8, .12), [edge, edge, edge, edge, leadMat, leadMat], a.x - (b.z - a.z) / l * s, 1.3, a.z + (b.x - a.x) / l * s)); }
  let got = 0;
  const count = () => { $('[data-leads]').textContent = got === leads.length ? 'All 24 leads collected' : `${got} of ${leads.length} leads`; };
  count();

  /* ---------- the bike and rider ---------- */
  const bike = group(4, 0, 2.4), lean = group(0, 0, 0, bike), wheels = [];
  [-.95, .95].forEach(x => { const w = group(x, .5, 0, lean); const tyre = mesh(new T.TorusGeometry(.4, .13, 8, 20), C.ink, 0, 0, 0, w); tyre.castShadow = true; for (let i = 0; i < 3; i++) { const s = box(.72, .05, .05, C.steel, 0, 0, 0, w); s.rotation.z = i * Math.PI / 3; } wheels.push(w); });
  box(.75, .45, .36, C.steel, -.02, .62, 0, lean); box(.72, .36, .42, C.deep, .22, 1.08, 0, lean); box(.95, .16, .4, C.ink, -.5, 1.06, 0, lean); box(.5, .32, .5, C.clay, -.95, 1.28, 0, lean);
  const fork = box(.09, 1, .3, C.steel, .82, .92, 0, lean); fork.rotation.z = .3; box(.08, .08, .95, C.ink, .62, 1.42, 0, lean); mesh(new T.SphereGeometry(.17, 12, 8), C.white, .86, 1.22, 0, lean); const pipe = cyl(.07, .09, .95, C.steel, -.55, .42, .27, lean, 8); pipe.rotation.z = Math.PI / 2;
  const torso = box(.42, .78, .52, '#5d7482', -.22, 1.6, 0, lean); torso.rotation.z = -.2; mesh(new T.SphereGeometry(.29, 16, 12), C.white, -.08, 2.2, 0, lean); box(.12, .16, .4, C.ink, .16, 2.2, 0, lean);
  [-1, 1].forEach(s => { const arm = box(.78, .15, .15, '#5d7482', .24, 1.64, s * .34, lean); arm.rotation.z = -.42; const leg = box(.62, .19, .19, C.ink, .02, 1.1, s * .3, lean); leg.rotation.z = -.25; box(.17, .62, .17, C.ink, .24, .74, s * .3, lean); });

  /* ---------- day and night ---------- */
  // The day passes along the road: morning at the start, sunset at Kanpur, night at the launch pad, sunrise at Raipur.
  const DAY = [
    // x, sky, light from above, light from below, its strength, sun or moon colour, its strength, where it hangs, how dark it is
    [0, '#dfe6e8', '#f4f7f8', '#a9b09a', 2.1, '#fff0d8', 2.1, [-26, 32, 22], 0],
    [92, '#d9e5ea', '#f6f9fa', '#adb49d', 2.3, '#fff8ec', 2.2, [-9, 46, 20], 0],
    [142, '#e2e2da', '#f6f3ec', '#b0ac92', 2.1, '#ffeac8', 2.2, [18, 34, 22], 0],
    [190, '#e6c9b4', '#f1ddd2', '#a39a8c', 1.85, '#ffca9c', 2.1, [32, 17, 20], .3],
    [214, '#77788f', '#9fa6c0', '#5d6170', 1.15, '#d9b3a8', .9, [26, 22, 20], .75],
    [232, '#33435b', '#93a9c9', '#4a566a', 1.25, '#bccfea', 1.15, [-20, 38, 22], 1],
    [256, '#33435b', '#93a9c9', '#4a566a', 1.25, '#bccfea', 1.15, [-20, 38, 22], 1],
    [290, '#ecd5c3', '#f3e4dc', '#a59d90', 1.9, '#ffd9ae', 2.1, [-32, 19, 20], .08],
  ].map(([x, sky, up, down, a, sunC, b, at, dark]) => ({ x, sky: new T.Color(sky), up: new T.Color(up), down: new T.Color(down), a, sunC: new T.Color(sunC), b, at: new T.Vector3(...at), dark }));
  const sunAt = DAY[0].at.clone(); let hour = 4, dark = 0;

  const starPos = []; for (let i = 0; i < 420; i++) starPos.push(150 + rnd() * 190, 4 + rnd() * 62, -112 - rnd() * 8);
  const starGeo = new T.BufferGeometry(); starGeo.setAttribute('position', new T.Float32BufferAttribute(starPos, 3));
  const starMat = new T.PointsMaterial({ color: '#eef3fa', size: 2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false });
  scene.add(new T.Points(starGeo, starMat));
  const moonMat = new T.MeshBasicMaterial({ color: '#f1efe2', transparent: true, opacity: 0, fog: false });
  plane(1, 1, moonMat, 231, 19.5, -108).geometry = new T.CircleGeometry(3.1, 32);

  // Lamps along the dark stretch, each with a soft pool of light under it.
  const bulb = new T.MeshBasicMaterial({ color: '#8d8a80' }), off = new T.Color('#a09c90'), on = new T.Color('#ffe2a6');
  const glow = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,222,156,1)'); r.addColorStop(1, 'rgba(255,222,156,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return new T.MeshBasicMaterial({ map: t, transparent: true, opacity: 0, depthWrite: false, fog: false }); })();
  const pool = (x, z, s) => { const p = plane(s, s, glow, x, .09, z); p.rotation.x = -Math.PI / 2; };
  [180, 199, 212, 225, 249, 262, 275].forEach(x => { const [i] = nearest(x, 0), px = pts[i].x, pz = pts[i].z - 4.3; box(.16, 5.4, .16, C.ink, px, 2.7, pz); box(.14, .14, 1.7, C.ink, px, 5.35, pz + .75); box(.34, .16, .6, bulb, px, 5.22, pz + 1.4).castShadow = false; pool(px, pz + 2.2, 11); solid(px, pz, .3); });
  { const [x, z] = AT[3]; [-4.2, 4.2].forEach(a => plane(1.5, .9, bulb, x + 1 + a, 1.6, z - 9.97)); }
  pool(168, -5.8, 7);

  const beam = new T.SpotLight('#ffe6b8', 0, 24, .5, .7, 1.1); beam.position.set(1, 1.3, 0); beam.target.position.set(9, 0, 0); bike.add(beam, beam.target);
  const lamp = mesh(new T.SphereGeometry(.13, 10, 8), bulb, 1, 1.22, 0, lean); lamp.castShadow = false;
  const flame = mesh(new T.ConeGeometry(.6, 3, 14), new T.MeshBasicMaterial({ color: '#ffc27a' }), 0, -1.3, 0, rocket); flame.rotation.x = Math.PI; flame.castShadow = false; flame.visible = false;
  const blast = new T.PointLight('#ffb36b', 0, 46, 1.2); scene.add(blast);

  const daylight = dt => {
    hour += (Math.max(0, Math.min(290, pos.x)) - hour) * (dt ? 1 - Math.exp(-dt * 1.7) : 1);
    let i = 0; while (i < DAY.length - 2 && hour > DAY[i + 1].x) i++;
    const a = DAY[i], b = DAY[i + 1], k = Math.min(1, Math.max(0, (hour - a.x) / (b.x - a.x))), mix = (p, q) => p + (q - p) * k;
    scene.background.lerpColors(a.sky, b.sky, k); scene.fog.color.copy(scene.background);
    air.color.lerpColors(a.up, b.up, k); air.groundColor.lerpColors(a.down, b.down, k); air.intensity = mix(a.a, b.a);
    sun.color.lerpColors(a.sunC, b.sunC, k); sun.intensity = mix(a.b, b.b); sunAt.lerpVectors(a.at, b.at, k);
    dark = mix(a.dark, b.dark);
    starMat.opacity = moonMat.opacity = Math.max(0, dark - .5) * 2; glow.opacity = dark * .5; bulb.color.lerpColors(off, on, Math.min(1, dark * 2)); beam.intensity = dark * 60;
    const burning = launchAt && lift < 90; flame.visible = !!burning; blast.intensity = burning ? (30 + dark * 50) * (still ? 1 : 1 + Math.sin(clock * 5) * .06) : 0;
    if (burning) { flame.scale.y = still ? 1 : 1 + Math.sin(clock * 9) * .1; blast.position.set(rocket.position.x, rocket.position.y + .8, rocket.position.z + 2.5); }
  };

  /* ---------- smoke and dust ---------- */
  const puffs = [], puffGeo = new T.IcosahedronGeometry(1, 1);
  for (let i = 0; i < (touch ? 36 : 64); i++) { const m = mesh(puffGeo, '#e6e6de', 0, -9, 0); m.castShadow = m.receiveShadow = false; m.scale.setScalar(.001); puffs.push({ m, life: 0, max: 1, size: 1, v: new T.Vector3() }); }
  let nextPuff = 0;
  const puff = (x, y, z, vx, vy, vz, size, max) => { const p = puffs[nextPuff++ % puffs.length]; p.m.position.set(x, y, z); p.v.set(vx, vy, vz); p.size = size; p.life = p.max = max; };

  /* ---------- input ---------- */
  const keys = new Set(), MAP = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
  let riding = false, auto = null, here = -1, visited = -1, launchAt = 0;
  const pos = bike.position; let heading = 0, speed = 0, steer = 0;
  addEventListener('keydown', e => { const k = MAP[e.code]; if (!k || !riding || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); keys.add(k); takeOver(); });
  addEventListener('keyup', e => keys.delete(MAP[e.code]));
  const letGo = () => { keys.clear(); stick = null; stickEl.classList.remove('is-on'); };
  const stickEl = $('[data-stick]'); let stick = null;
  canvas.addEventListener('pointerdown', e => { if (!riding || stick) return; canvas.setPointerCapture(e.pointerId); stick = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; stickEl.style.left = `${e.clientX}px`; stickEl.style.top = `${e.clientY}px`; stickEl.firstChild.style.transform = ''; stickEl.classList.add('is-on'); });
  canvas.addEventListener('pointermove', e => { if (!stick || e.pointerId !== stick.id) return; let dx = e.clientX - stick.x, dy = e.clientY - stick.y; const l = Math.hypot(dx, dy), k = Math.min(1, 46 / (l || 1)); stick.dx = dx * k / 46; stick.dy = dy * k / 46; if (l > 8) takeOver(); stickEl.firstChild.style.transform = `translate(${dx * k}px, ${dy * k}px)`; });
  ['pointerup', 'pointercancel'].forEach(n => canvas.addEventListener(n, e => { if (stick && e.pointerId === stick.id) letGo(); }));
  addEventListener('blur', letGo);

  const stopIndex = AT.map(([x, z]) => nearest(x, z)[0]);
  const nextBtn = $('[data-next]'), routeBtns = $$('[data-stop]'), cards = $$('[data-card]');
  const target = () => auto ? auto.stop : (here >= 0 ? here + 1 : visited + 1) % stops.length;
  const label = () => { const n = target(); nextBtn.textContent = auto ? `Riding to ${stops[n].place}` : visited === stops.length - 1 && n === 0 ? 'Back to the start' : `Ride to ${stops[n].place}`; nextBtn.disabled = !!auto; };
  const takeOver = () => { if (auto) { auto = null; label(); } };
  const go = n => { if (n === here) return; auto = { stop: n, i: nearest(pos.x, pos.z)[0] }; label(); };
  const begin = () => { riding = true; root.classList.add('is-riding'); $('[data-intro]').hidden = true; canvas.focus({ preventScroll: true }); };
  $('[data-start]').addEventListener('click', () => { begin(); go(0); });
  nextBtn.addEventListener('click', () => go(target()));
  routeBtns.forEach((b, i) => b.addEventListener('click', () => go(i)));
  let tMinus = 0; // seconds until the rocket leaves by itself
  const pad = $('[data-launch]');
  const launch = () => { tMinus = 0; if (launchAt) return; launchAt = clock; pad.disabled = true; pad.textContent = 'Lift-off!'; };
  pad.addEventListener('click', launch);
  document.addEventListener('click', e => { if (e.target.closest('a[href^="mailto:"], a[href*="drive.google.com"]')) try { const k = 'bkp-funnel-v1', s = JSON.parse(localStorage.getItem(k)) || {}; s.done = s.done || []; if (!s.done.includes('contact')) { s.done.push('contact'); localStorage.setItem(k, JSON.stringify(s)); } } catch { /* storage is off */ } });

  const arrive = n => {
    if (n === here) return;
    here = n; if (n >= 0) visited = n; if (n === 4 && !still && !launchAt) tMinus = 3;
    cards.forEach((c, i) => c.classList.toggle('is-on', i === n));
    routeBtns.forEach((b, i) => { if (i === n) { b.setAttribute('aria-current', 'true'); b.classList.add('is-seen'); } else b.removeAttribute('aria-current'); });
    label();
  };

  /* ---------- each frame ---------- */
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), look = new T.Vector3(), eye = new T.Vector3();
  let clock = 0, wide = true, lift = 0;
  const move = dt => {
    let want = 0, turn = 0;
    if (auto) {
      const end = stopIndex[auto.stop], dir = Math.sign(end - auto.i) || 1;
      while (auto.i !== end && Math.hypot(pts[auto.i].x - pos.x, pts[auto.i].z - pos.z) < 5) auto.i += dir;
      const p = pts[auto.i], d = Math.hypot(p.x - pos.x, p.z - pos.z), left = Math.abs(end - auto.i) / N * length + d;
      turn = Math.max(-1, Math.min(1, wrap(Math.atan2(p.z - pos.z, p.x - pos.x) - heading) * 2.6));
      want = Math.min(17, 2.5 + left * .8) * (Math.abs(turn) > .95 ? .45 : 1);
      if (auto.i === end && d < 2.2) { auto = null; want = 0; label(); }
    } else if (stick && Math.hypot(stick.dx, stick.dy) > .18) {
      turn = Math.max(-1, Math.min(1, wrap(Math.atan2(stick.dy, stick.dx) - heading) * 2.4)); want = 17 * Math.hypot(stick.dx, stick.dy) * (Math.abs(turn) > .95 ? .5 : 1);
    } else {
      want = (keys.has('up') ? 17 : 0) - (keys.has('down') ? 6 : 0); turn = ((keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0)) * (speed < -.2 ? -1 : 1);
    }
    speed += (want - speed) * (1 - Math.exp(-dt * (Math.abs(want) > Math.abs(speed) ? 1.5 : 2.6)));
    if (Math.abs(speed) < .03 && !want) speed = 0;
    steer += (turn - steer) * (1 - Math.exp(-dt * 8));
    heading = wrap(heading + steer * dt * 2.5 * Math.min(1, Math.abs(speed) / 5));
    pos.x += Math.cos(heading) * speed * dt; pos.z += Math.sin(heading) * speed * dt;
    solids.forEach(([x, z, r]) => { const dx = pos.x - x, dz = pos.z - z, d = Math.hypot(dx, dz), R = r + .8; if (d < R && d > 0) { pos.x = x + dx / d * R; pos.z = z + dz / d * R; speed *= .93; } });
    pos.x = Math.max(-32, Math.min(310, pos.x)); pos.z = Math.max(-46, Math.min(28, pos.z));
    bike.rotation.y = -heading; lean.rotation.x = steer * Math.min(1, Math.abs(speed) / 12) * .42;
    wheels.forEach(w => { w.rotation.z -= speed * dt / .52; });
    if (!still && Math.abs(speed) > 6 && Math.random() < dt * 14 && nearest(pos.x, pos.z)[1] > 2.6) puff(pos.x - Math.cos(heading), .2, pos.z - Math.sin(heading), 0, .7, 0, .42, .8);

    leads.forEach(m => { if (m.visible && Math.hypot(m.position.x - pos.x, m.position.z - pos.z) < 1.7) { m.visible = false; got++; count(); } });
    loose.forEach(o => {
      const p = o.m.position, dx = p.x - pos.x, dz = p.z - pos.z, d = Math.hypot(dx, dz);
      if (d < o.r + .6 && Math.abs(speed) > 1 && p.y < 2.5) { const f = Math.abs(speed) * .75; o.v.set(dx / d * f, 2 + f * .3, dz / d * f); o.w.set(dz / d * f * .5, (Math.random() - .5) * 2, -dx / d * f * .5); o.asleep = false; }
      if (o.asleep) return;
      o.v.y -= 20 * dt; p.addScaledVector(o.v, dt); o.m.rotation.x += o.w.x * dt; o.m.rotation.y += o.w.y * dt; o.m.rotation.z += o.w.z * dt;
      if (p.y < o.rest) { p.y = o.rest; o.v.y *= -.3; const k = Math.exp(-dt * 5); o.v.x *= k; o.v.z *= k; o.w.multiplyScalar(k); if (o.v.lengthSq() < .06) { const q = Math.PI / 2; ['x', 'z'].forEach(a => { o.m.rotation[a] = Math.round(o.m.rotation[a] / q) * q; }); o.asleep = true; } }
    });

    let at = -1; AT.forEach(([x, z], i) => { if (Math.hypot(pos.x - x, pos.z - z) < (here === i ? 11 : 6)) at = i; });
    if (!auto || at === auto.stop || at < 0) arrive(at);
  };

  const animate = dt => {
    leads.forEach((m, i) => { m.rotation.y = clock * 1.3 + i; m.position.y = 1.3 + Math.sin(clock * 2 + i) * .12; });
    pin.position.y = 7.3 + Math.sin(clock * 1.6) * .35; pin.rotation.y = Math.sin(clock * .7) * .4;
    deer.forEach((n, i) => { n.rotation.z = -1.15 + Math.min(1, Math.max(0, Math.sin(clock * .5 + i * 2.1) * 2.2 + .7)) * 1.15; });
    if (tMinus > 0) {
      if (here !== 4) { tMinus = 0; pad.textContent = 'Launch the rocket'; }
      else if ((tMinus -= dt) <= 0) launch();
      else { const t = `Launching in ${Math.ceil(tMinus)}`; if (pad.textContent !== t) pad.textContent = t; }
    }
    lift = 0;
    if (launchAt) {
      const t = clock - launchAt, fly = Math.max(0, t - 1.4); lift = fly * fly * 2.4;
      rocket.position.y = .9 + lift; rocket.visible = lift < 90;
      if (t < 4.5 && Math.random() < dt * 40) { const a = Math.random() * 6.28, s = 2 + Math.random() * 3; puff(rocket.position.x, Math.min(rocket.position.y, 14) + .1, rocket.position.z, Math.cos(a) * s, .6, Math.sin(a) * s, .8 + Math.random(), 2.4); }
      if (t > 10) { launchAt = 0; rocket.position.y = .9; rocket.visible = true; const b = $('[data-launch]'); b.disabled = false; b.textContent = 'Launch another'; }
    }
    puffs.forEach(p => { if (p.life <= 0) return; p.life -= dt; const k = Math.max(0, p.life / p.max); p.m.position.addScaledVector(p.v, dt); p.v.multiplyScalar(Math.exp(-dt * 1.4)); p.m.scale.setScalar(Math.max(.001, p.size * Math.sin(Math.PI * Math.min(1, 1.15 - k)) * (1.3 - k * .5))); });
  };

  // The camera keeps one angle, so the signs always read. At a stop it moves back to show the landmark.
  const film = dt => {
    const tall = camera.aspect < .8, park = here >= 0 && Math.abs(speed) < 9;
    let x = pos.x, y = 1, z = pos.z, back = tall ? 33 : 25, up = tall ? 21 : 14;
    if (!riding) { x = wide ? 5 : 11.6; z = wide ? 0 : 3; y = wide ? .8 : -5; back = wide ? 34 : 60; up = wide ? 12 : 24; }
    else if (park) { const [a, b] = AT[here]; x = wide ? a - 3.4 : a + .8; z = b - 7; y = wide ? 2.7 : -5; back = wide ? 32 : here === 4 ? 60 : 48; up = wide ? [9.5, 9.5, 9.5, 7.5, 5.2, 7][here] : here === 4 ? 12 : 17; y += Math.min(16, lift * .45) * (here === 4 ? 1 : 0); }
    const k = dt ? 1 - Math.exp(-dt * (still ? 6 : 2.6)) : 1;
    look.lerp(new T.Vector3(x, y, z), k); eye.lerp(new T.Vector3(x + (park || !riding ? 0 : 2), y + up, z + back), k);
    camera.position.copy(eye); camera.lookAt(look);
    sun.target.position.set(look.x, 0, look.z); sun.position.set(look.x + sunAt.x, sunAt.y, look.z + sunAt.z);
  };

  const size = () => { const w = innerWidth, h = innerHeight; wide = w > 860 || w > h * 1.3; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 44 : 34; camera.updateProjectionMatrix(); };
  addEventListener('resize', size); size(); daylight(0); film(0);

  // If the device struggles, draw fewer pixels.
  let last = performance.now(), slow = 0, frames = 0;
  renderer.setAnimationLoop(now => {
    const raw = (now - last) / 1000; last = now;
    const dt = Math.min(.05, raw);
    if (raw < .5 && ++frames > 60) { slow = slow * .97 + raw * .03; if (frames > 200 && slow > .03 && ratio > .8) { ratio = Math.max(.8, ratio * .8); frames = 60; slow = 0; size(); } }
    clock += dt; if (riding) move(dt); animate(dt); daylight(dt); film(dt); renderer.render(scene, camera);
  });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.href = 'story.html'; });
}
