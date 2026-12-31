(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), step = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const FONT = '"Inter Display", Inter, system-ui, sans-serif', TRACK = -.02;

  // one day, four moments
  const DAY = [
    { k: 'dawn', h: 6, word: 'Energy', bar: '#0f2f55' },
    { k: 'sun', h: 15, word: 'Motivation', bar: '#a85a1c' },
    { k: 'gym', h: 19, word: 'Strength', bar: '#12291c' },
    { k: 'night', h: 26, word: 'Sleep', bar: '#1c0b09' }
  ], N = DAY.length;
  const mod = (a, n) => ((a % n) + n) % n;
  const hourAt = i => DAY[mod(i, N)].h + 24 * Math.floor(i / N);
  const timeAt = s => { const b = Math.floor(s), f = s - b; return hourAt(b) + f * (hourAt(b + 1) - hourAt(b)); };
  const say = h => { h = mod(Math.round(h), 24); return (h % 12 || 12) + ' ' + (h < 12 ? 'AM' : 'PM'); };

  // the name of the ad travels on to the form, nothing about the person does
  const q = new URLSearchParams(location.search);
  $$('a.btn').forEach(a => { const u = new URL(a.href); ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(k => q.get(k) && u.searchParams.set(k, q.get(k))); a.href = u; });

  const load = src => { const m = new Image(); m.decoding = 'async'; m.src = src; m.alt = ''; m.draggable = false;
    const again = n => m.decode().then(() => true, () => n > 2 ? false : new Promise(r => setTimeout(r, 500 * (n + 1))).then(() => { m.src = src + (n ? '?' + n : '?'); return again(n + 1); })); m.ready = again(0); return m; };
  const SHARP = new Promise(ok => { const t = new Image(); t.onload = () => ok(t.width === 1); t.onerror = () => ok(false); t.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAJQAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAQAAAAEAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAALW1kYXQSAAoIGAAGiAhoNCAyFxlHh4Yhh5555oJAAJBBEdQxGr5n8CV4'; });
  const trio = f => ({ photo: load(f + '-s.webp'), man: load(f + '-man-s.webp'), paint: load(f + '-paint-s.webp') });
  let line = Promise.resolve(), opened = false; // sharp pictures come one scene after another, after the light ones of the opening; 3 PM is the first
  const sharpen = (set, f, still, then) => { if (set.asked) return; set.asked = true; line = line.then(() => SHARP).then(yes => { if (!yes || !still() || (navigator.connection && navigator.connection.saveData)) return; const big = ['photo', 'man', 'paint'].map(k => { const m = new Image(); m.decoding = 'async'; m.src = `${f}${k === 'photo' ? '' : '-' + k}.avif`; return m; });
    return Promise.all(big.map(m => m.decode())).then(() => { if (!still()) return; big.forEach((m, i) => { const k = ['photo', 'man', 'paint'][i], old = set[k]; m.alt = ''; m.draggable = false; m.style.cssText = old.style.cssText; if (old.parentNode) old.replaceWith(m); set[k] = m; }); set.sharp = true; then(); }, () => { }); }); };
  const cover = (bw, bh, iw, ih, px, py) => { const s = Math.max(bw / iw, bh / ih), w = iw * s, h = ih * s; return { x: (bw - w) * px, y: (bh - h) * py, w, h }; };

  // letters: drawn one by one with the kerning of the font
  const meter = document.createElement('canvas').getContext('2d');
  const widths = new Map();
  const shape = txt => { // positions in em
    let r = widths.get(txt); if (r) return r;
    meter.font = `600 200px ${FONT}`; const at = []; let x = 0;
    for (let i = 0; i < txt.length; i++) { const a = meter.measureText(txt.slice(0, i)).width / 200; at.push(a + i * TRACK); x = meter.measureText(txt.slice(0, i + 1)).width / 200 + i * TRACK; }
    const ap = txt.indexOf('’'); if (ap > 0) { for (let i = ap; i < at.length; i++) at[i] += i === ap ? .035 : .06; x += .06; } // the apostrophe needs air
    r = { at, w: x }; widths.set(txt, r); return r;
  };
  const put = (c, txt, x, y, size, a = 1, sy = 1) => {
    if (a <= .004) return; const g = shape(txt); c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(1, sy); c.font = `600 ${size}px ${FONT}`;
    for (let i = 0; i < txt.length; i++) if (txt[i] !== ' ') c.fillText(txt[i], g.at[i] * size, 0); c.restore();
  };
  const CAP = .727;
  let E = { live: false }, last2 = '';

  /* ---------- the day ---------- */
  const day = $('#day'), stage = $('#stage'), modes = $('#modes');
  let W = 0, H = 0, wide = false, dpr = 1, block = null, s = 1, v = 0, to = 1, mode = { r: .5, z: 1 }, raf = 0, last = 0, held = null, swiped = -1e3, eye = { x: 0, y: 0, tx: 0, ty: 0 }, touched = false, fontsReady = false, settled = 1;
  const sc = DAY.map(d => { const el = document.createElement('div'); el.className = 'sc'; const ink = document.createElement('canvas'); stage.appendChild(el); return { ...d, el, ink, c: ink.getContext('2d'), set: null, kind: '' }; });
  const words = DAY.map((d, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = d.word; b.setAttribute('aria-label', `${say(d.h)}, ${d.word}`); b.addEventListener('click', () => { if (performance.now() - swiped < 350) return; touched = true; go(near(i)); }); modes.appendChild(b); return b; });
  let wordW = [];
  const spot = (i, b, d) => { // where word i stands, d places away from word b in the middle
    const a = wordW[mod(b, N)] / 2, me = wordW[i] * .4, gap = 19, k = Math.sign(d); if (!d) return 0; return k * (a + me + gap + (Math.abs(d) > 1 ? wordW[mod(b + k, N)] * .8 + gap : 0)); };
  const near = i => { const b = Math.round(s), k = mod(i - b, N); return b + (k > N / 2 ? k - N : k); };

  function dress(x, kind) { // photo, letters, man
    if (x.kind === kind) return x.set.ok; x.kind = kind; x.el.textContent = '';
    const t = `img/${x.k}-${kind}`, set = trio(t); x.file = t;
    x.el.append(set.photo, x.ink, set.man); x.set = set; x.live = false;
    return set.ok = Promise.all([set.photo.ready, set.man.ready, set.paint.ready]).then(() => { if (x.set === set && set.photo.naturalWidth) { x.live = true; place(x); wake(); better(); } });
  }
  const better = (b = Math.round(s)) => { if (!opened) return; for (let i = 0; i < N; i++) { const x = sc[mod(b + i, N)]; if (x.live && x.set) { const set = x.set; sharpen(set, x.file, () => x.set === set, () => { place(x); lay(); }); } } };
  function place(x) {
    const p = x.set.photo; if (!p.naturalWidth) return; const r = x.rect = wide ? cover(W * 1.02, H * 1.02, p.naturalWidth, p.naturalHeight, .60, .5) : block.photo; if (wide) r.x -= W * .01;
    for (const m of [x.set.photo, x.set.man]) { m.style.width = r.w + 'px'; m.style.height = r.h + 'px'; m.style.top = r.y + 'px'; }
    x.ink.width = Math.round(W * dpr); x.ink.height = Math.round(block.zone[1] * dpr); x.ink.style.width = W + 'px'; x.ink.style.height = block.zone[1] + 'px'; x.ink.style.top = '0'; x.drawn = '';
  }
  function measure() {
    W = day.clientWidth; H = day.clientHeight; wide = W / H > 1.05; dpr = Math.min(devicePixelRatio || 1, wide ? 2 : 3);
    const pad = wide ? Math.min(48, Math.max(20, W * .034)) : 20, one = shape('HOW’S YOUR').w, two = Math.max(...DAY.map(d => shape(say(d.h) + '?').w));
    let bw = wide ? Math.min(W * .60, H * 1.02) : W - pad * 2; const f1 = bw / one, f2 = bw / two, gap = bw * .04;
    const deep = f2 * CAP * .24, tall = f1 * CAP + gap + f2 * CAP, head = Math.min(H * .365, 78 + tall - deep + Math.max(0, H - 640) * .36), ih = Math.max(H, W * 1692 / 1290, (H - head) / .635), iw = ih * 1290 / 1692;
    const photo = { x: (W - iw) / 2, y: head - ih * .365, w: iw, h: ih }; if (photo.y > 0) { photo.h += photo.y / .365; photo.w = photo.h * 1290 / 1692; photo.x = (W - photo.w) / 2; photo.y = head - photo.h * .365; }
    const base = wide ? H * .605 : head + deep;
    block = { photo, x: pad - f2 * .03, f1, f2, base, top: base - f2 * CAP - gap, zone: [0, Math.min(H, Math.ceil(base + f2 * .5))] };
    sc.forEach(x => x.set && place(x)); wordW = words.map(w => w.offsetWidth - 20); lay();
  }
  function letters(x, time, shift) {
    const c = x.c, b = block, key = time.toFixed(4) + '|' + shift.toFixed(1); if (x.drawn === key) return; x.drawn = key;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, x.ink.width, x.ink.height); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = '#000'; c.textBaseline = 'alphabetic';
    put(c, 'HOW’S YOUR', b.x + b.f1 * -.01, b.top, b.f1);
    // the hour turns like a drum, the capital letters stand on its front
    const mid = b.base - b.f2 * CAP / 2, R = b.f2 * .50, A = 1.38;
    const roll = (str, x0, d) => { const an = d * A; if (Math.abs(an) > 1.45) return; const sy = Math.cos(an); put(c, str, x0, mid + Math.sin(an) * R + b.f2 * CAP / 2 * sy, b.f2, 1 - step(.5, .98, Math.abs(d)), sy); };
    c.save(); c.beginPath(); c.rect(0, b.base - b.f2 * (CAP + .045), W, b.f2 * (CAP + .13)); c.clip(); // the slot the drum turns in
    const n0 = Math.floor(time), f = time - n0, num = h => String(mod(h, 12) || 12), w0 = shape(num(n0)).w, w1 = shape(num(n0 + 1)).w;
    for (let k = -1; k <= 2; k++) roll(num(n0 + k), b.x, n0 + k - time);
    const half = Math.floor(time / 12), into = time - half * 12, turn = step(11, 12, into), px = b.x + (w0 + (w1 - w0) * step(0, 1, f) + .20) * b.f2, ap = k => mod(k, 2) ? 'PM' : 'AM';
    roll(ap(half), px, -turn); roll(ap(half + 1), px, 1 - turn);
    const wa = shape(ap(half)).w, wb = shape(ap(half + 1)).w; put(c, '?', px + (wa + (wb - wa) * turn + TRACK + .03) * b.f2, b.base, b.f2);
    c.restore();
    // now fill the letters with the wall itself, painted
    const r = x.rect; if (x.set.paint.naturalWidth) { c.globalCompositeOperation = 'source-in'; c.drawImage(x.set.paint, r.x + shift, r.y, r.w, r.h); } else { c.globalCompositeOperation = 'source-in'; c.fillStyle = '#F7F7F1'; c.fillRect(0, 0, W, H); }
  }
  const hands = $$('.btn .clock').map(k => k.children), labs = $$('.btn .lab');
  function lay() {
    if (!W) return; const b = Math.floor(s + 1e-6), f = clamp(s - b, 0, 1), time = timeAt(s), A = mod(b, N), B = mod(b + 1, N), par = W * (wide ? .16 : .3);
    sc.forEach((x, i) => {
      const on = i === A || (i === B && f > .0005); if (x.vis !== on) { x.vis = on; x.el.style.visibility = on ? 'visible' : 'hidden'; } if (!on || !x.live) return;
      const inc = i === B && i !== A && f > .0005, edge = inc ? (1 - f) * W : 0, shift = inc ? (1 - f) * par : -f * par;
      x.el.style.zIndex = inc ? 2 : 1; x.el.style.transform = `translate3d(${edge}px,0,0)`;
      x.set.photo.style.transform = `translate3d(${x.rect.x - edge + shift - eye.x * W * .004}px,${-eye.y * H * .003}px,0)`; x.set.man.style.transform = `translate3d(${x.rect.x - edge + shift * 1.22 + eye.x * W * .0075}px,${eye.y * H * .005}px,0)`; x.ink.style.transform = `translate3d(${-edge - eye.x * W * .0015}px,0,0)`;
      if (fontsReady) letters(x, time, shift);
    });
    words.forEach((w, i) => { const d = mod(i - s + N / 2, N) - N / 2; let at = 0; if (!wide) { const d0 = mod(i - b + 1, N) - 1, x0 = spot(i, b, d0); at = x0 + (spot(i, b + 1, d0 - 1) - x0) * f; } const o = 1 - Math.min(1, Math.abs(d)) * .56; w.style.opacity = (wide ? o : o * (1 - step(1.15, 1.7, Math.abs(d)))).toFixed(3); w.style.transform = wide ? '' : `translate3d(calc(-50% + ${at.toFixed(1)}px),0,0) scale(${(1 - Math.min(1, Math.abs(d)) * .2).toFixed(3)})`; });
    const hr = time % 12 * 30, mn = time * 360; hands.forEach(([h, m]) => { h.style.transform = `rotate(${hr}deg)`; m.style.transform = `rotate(${mn}deg)`; });
  }
  function settle() { // the hour that stays: it goes into the button, the first card and the last line
    const i = mod(Math.round(s), N); settled = i; const t = say(DAY[i].h); labs.forEach(l => l.textContent = `Start with my ${t}`); words.forEach((w, k) => w.setAttribute('aria-pressed', k === i));
    $('.day h1').textContent = `How’s your ${t}? Men’s hormone care, online.`; $('meta[name=theme-color]').content = DAY[i].bar; $$('#felt button').forEach((b, k) => { const on = k === i || !!b.own; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); last2 = ''; endDraw(); arm();
  }
  function tick(t) {
    raf = 0; const dt = Math.min(.034, (t - (last || t - 16)) / 1000); last = t;
    const ez = 1 - Math.exp(-dt * 7); eye.x += (eye.tx - eye.x) * ez; eye.y += (eye.ty - eye.y) * ez; const looking = Math.abs(eye.tx - eye.x) + Math.abs(eye.ty - eye.y) > .002, moving = s !== to || v !== 0;
    if (!held && !moving) { lay(); if (looking) wake(); else last = 0; return; }
    if (!held) { const w = 2 * Math.PI / mode.r; for (let i = 0; i < 4; i++) { v += (-w * w * (s - to) - 2 * mode.z * w * v) * dt / 4; s += v * dt / 4; } if (Math.abs(s - to) < .0006 && Math.abs(v) < .004) { s = to; v = 0; lay(); last = 0; settle(); if (looking) wake(); return; } }
    lay(); wake();
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function go(n, r = .62, z = 1) { clearTimeout(timer); to = n; mode = { r, z }; if (calm) { s = to; v = 0; lay(); settle(); return; } wake(); }

  // the finger: the edge of the next moment stays under it
  day.addEventListener('pointerdown', e => { if (e.button || e.target.closest('a')) return; held = { id: e.pointerId, x: e.clientX, s, m: [[e.timeStamp, e.clientX]], on: false }; });
  addEventListener('pointermove', e => {
    if (!held || e.pointerId !== held.id) return; const dx = e.clientX - held.x; if (!held.on) { if (Math.abs(dx) < 8) return; held.on = true; held.x = e.clientX; held.s = s; touched = true; clearTimeout(timer); day.classList.add('held'); try { day.setPointerCapture(e.pointerId); } catch (_) { } return; }
    s = held.s - (e.clientX - held.x) / W; held.m.push([e.timeStamp, e.clientX]); if (held.m.length > 6) held.m.shift(); wake();
  });
  const drop = e => {
    if (!held || (e.pointerId !== undefined && e.pointerId !== held.id)) return; const h = held; held = null; day.classList.remove('held'); if (!h.on) return; swiped = performance.now();
    const a = h.m[0], b = h.m[h.m.length - 1], dt = b[0] - a[0]; v = dt > 0 && e.timeStamp - b[0] < 80 ? -(b[1] - a[1]) / dt * 1000 / W : 0; v = clamp(v, -5, 5);
    const at = s + v * .22, n = clamp(Math.round(at), Math.round(h.s) - 1, Math.round(h.s) + 1); go(n, .5, Math.abs(v) > .6 ? .84 : 1);
  };
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  if (!calm && matchMedia('(hover: hover)').matches) { day.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; eye.tx = e.clientX / W * 2 - 1; eye.ty = e.clientY / H * 2 - 1; wake(); }); day.addEventListener('pointerleave', () => { eye.tx = eye.ty = 0; wake(); }); }
  let wheel = 0; day.addEventListener('wheel', e => { if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 1.2) return; e.preventDefault(); touched = true; const now = performance.now(); if (now - wheel < 620 || Math.abs(e.deltaX) < 12) return; wheel = now; go(Math.round(to) + Math.sign(e.deltaX), .6); }, { passive: false });
  addEventListener('keydown', e => { if (scrollY > H * .6 || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return; touched = true; go(Math.round(to) + (e.key === 'ArrowRight' ? 1 : -1)); });

  // until somebody touches it, the day goes by on its own
  let timer = 0, seen = true;
  const arm = () => { clearTimeout(timer); if (!touched && !calm && seen && !document.hidden) timer = setTimeout(() => go(Math.round(to) + 1, 1.15), 4200); };
  new IntersectionObserver(([e]) => { seen = e.intersectionRatio > .55; seen ? arm() : clearTimeout(timer); }, { threshold: [0, .55, 1] }).observe(day);
  document.addEventListener('visibilitychange', arm);

  /* ---------- now, next, then ---------- */
  const felt = $('#felt'); DAY.forEach(d => { const b = document.createElement('button'); b.type = 'button'; b.textContent = d.word; b.addEventListener('click', () => { b.own = !b.classList.contains('on'); b.classList.toggle('on', b.own); b.setAttribute('aria-pressed', b.own); }); felt.appendChild(b); });
  const svg = (n, o) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); Object.entries(o).forEach(([k, x]) => e.setAttribute(k, x)); return e; };
  $$('#read li').forEach(l => { const t = svg('svg', { viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true' }); t.append(svg('path', { d: 'M2.5 8.6 6.2 12.2 13.5 4.4', stroke: 'currentColor', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })); l.append(t); });
  const cards = $$('.card').map(el => {
    const n = el.dataset.img, x = { el, n, word: el.dataset.word.toUpperCase(), ink: document.createElement('canvas'), up: calm ? 1 : 0 }; x.c = x.ink.getContext('2d');
    x.start = () => { if (x.set) return; const f = `img/${n}`; x.set = trio(f); el.prepend(x.set.photo, x.ink, x.set.man); Promise.all([x.set.photo.ready, x.set.man.ready, x.set.paint.ready]).then(() => { x.live = true; x.draw(); sharpen(x.set, f, () => true, () => x.draw()); }); };
    x.draw = () => {
      if (!x.live || !fontsReady) return; const w = el.clientWidth, h = el.clientHeight, d = Math.min(devicePixelRatio || 1, 2), p = x.set.photo, r = cover(w, h, p.naturalWidth, p.naturalHeight, .5, .4), c = x.c; if (x.ink.width !== Math.round(w * d) || x.ink.height !== Math.round(h * d)) { x.ink.width = Math.round(w * d); x.ink.height = Math.round(h * d); }
      const g = shape(x.word), size = (w - w * .11) / g.w, base = r.y + r.h * .262 + size * CAP * .20; // the head ends at 26 % of the photo
      c.setTransform(d, 0, 0, d, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); c.fillStyle = '#000'; const e = 1 - Math.pow(1 - x.up, 3);
      put(c, x.word, w * .055 - size * .02, base + (1 - e) * size * .62, size, Math.min(1, x.up * 2.2)); c.globalCompositeOperation = 'source-in'; c.drawImage(x.set.paint, r.x, r.y, r.w, r.h);
    };
    x.show = () => { if (x.shown) return; x.shown = true; const t0 = performance.now(), run = t => { x.up = clamp((t - t0) / 900, 0, 1); x.draw(); if (x.up < 1) requestAnimationFrame(run); }; if (!calm) requestAnimationFrame(run); if (n === 'next') $$('#read li').forEach((l, i) => setTimeout(() => l.classList.add('on'), calm ? 0 : 700 + i * 520)); if (n === 'then' && !calm) { let k = 0; const pick = $('#pick'), sway = setInterval(() => { pick.classList.toggle('b'); if (++k > 5) clearInterval(sway); }, 1500); } };
    return x;
  });
  const near2 = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && cards.find(x => x.el === e.target).start()), { rootMargin: '900px 0px' });
  const inView = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const x = cards.find(x => x.el === e.target); if (x.live) x.show(); else { x.start(); Promise.all([x.set.photo.ready, x.set.man.ready, x.set.paint.ready]).then(x.show); } } }), { threshold: .35 });
  cards.forEach(x => { near2.observe(x.el); inView.observe(x.el); });

  /* ---------- tomorrow ---------- */
  const end = $('#end'); E = { ink: document.createElement('canvas'), up: calm ? 1 : 0, kind: '' }; E.c = E.ink.getContext('2d');
  const endBox = () => {
    const w = end.clientWidth, h = end.clientHeight, k = w / h > 1.05 ? 'd' : 'm'; E.w = w; E.h = h;
    if (E.on && E.kind !== k) { E.kind = k; const f = `img/ridge-${k}`; $$('img,canvas', end).forEach(m => m.remove()); E.set = trio(f); end.prepend(E.set.photo, E.ink, E.set.man); E.live = false; const set = E.set; E.ok = Promise.all([set.photo.ready, set.man.ready, set.paint.ready]).then(() => { if (E.set === set) { E.live = true; endBox(); sharpen(set, f, () => E.set === set, endBox); } }); }
    if (E.live) { const p = E.set.photo, r = E.r = cover(w, h, p.naturalWidth, p.naturalHeight, .5, k === 'm' ? .75 : .7); [p, E.set.man].forEach(m => { m.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`; }); const d = Math.min(devicePixelRatio || 1, 2); E.d = d; E.ink.width = Math.round(w * d); E.ink.height = Math.round(h * d); E.ink.style.cssText = `width:${w}px;height:${h}px`; last2 = ''; endDraw(); }
  };
  function endDraw() {
    if (!E.live || !fontsReady) return; const t = say(DAY[settled].h), key = t + E.up + E.w + E.h; if (key === last2) return; last2 = key;
    const { w, h, c, d, r } = E, m = E.kind === 'm', line = r.y + r.h * (m ? .742 : .635), an = settled === -1 ? 'AN' : 'A', L = m ? ['TOMORROW', `HAS ${an} ${t}`, 'TOO.'] : ['TOMORROW', `HAS ${an} ${t} TOO.`], bw = m ? w - 40 : Math.min(w * .74, h * 1.34);
    $('#endtext').textContent = `Tomorrow has a ${t} too.`;
    c.setTransform(d, 0, 0, d, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); c.fillStyle = '#000'; const e = 1 - Math.pow(1 - E.up, 3), drop = (1 - e) * (line - r.y) * .55;
    const f0 = bw / shape(L[0]).w, sizes = m ? [f0, Math.min(f0, bw / shape(L[1]).w), f0] : L.map(x => bw / shape(x).w), gap = m ? f0 * .17 : bw * .028; let total = sizes.reduce((a, f) => a + f * CAP + gap, -gap), y = m ? Math.max(72, (r.y + r.h * .55 - total) * .52) : Math.max(54, r.y + r.h * .389 + sizes[1] * CAP * .24 - total);
    const x0 = m ? 20 : (w - bw) / 2; sizes.forEach((f, i) => { y += f * CAP; put(c, L[i], x0 - f * .03, y + drop, f); y += gap; });
    c.globalCompositeOperation = 'source-in'; c.drawImage(E.set.paint, r.x, r.y, r.w, r.h);
  }
  new IntersectionObserver(([e]) => { if (e.isIntersecting) { E.on = true; endBox(); } }, { rootMargin: '1000px 0px' }).observe(end);
  new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); if (calm) return; E.on = true; endBox(); E.ok.then(() => { const t0 = performance.now(), run = t => { E.up = clamp((t - t0) / 1500, 0, 1); endDraw(); if (E.up < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); }); }, { threshold: .3 }).observe(end);

  // phone: the button stays at hand between the first and the last one
  const stay = $('.stay'), shown = new Map(), io = new IntersectionObserver(es => { es.forEach(e => shown.set(e.target, e.isIntersecting)); stay.classList.toggle('up', shown.size === 2 && ![...shown.values()].some(Boolean)); }); [$('.go1'), $('.go2')].forEach(b => io.observe(b));

  /* ---------- start ---------- */
  const kind = () => day.clientWidth / day.clientHeight > 1.05 ? 'd' : 'm';
  const fonts = Promise.race([document.fonts.load(`600 100px ${FONT}`, 'HOW’S 3 PM?'), new Promise(r => setTimeout(r, 2500))]);
  s = to = calm ? 1 : 0; measure(); settle(); clearTimeout(timer);
  const first = dress(sc[0], kind()), second = dress(sc[1], kind());
  fonts.then(() => { fontsReady = true; widths.clear(); measure(); });
  Promise.all([fonts, first, second]).then(() => { measure(); opened = true; better(1); setTimeout(() => { if (!touched && !calm) go(1, 1.25); }, 420); dress(sc[2], kind()); dress(sc[3], kind()); });
  let rt = 0; addEventListener('resize', () => { cancelAnimationFrame(rt); rt = requestAnimationFrame(() => { if (day.clientWidth === W && Math.abs(day.clientHeight - H) < 2) return; const k = kind(); measure(); sc.forEach(x => x.set && dress(x, k)); cards.forEach(x => x.draw()); endBox(); }); });
  window.__day = { set(x) { touched = true; clearTimeout(timer); to = s = x; v = 0; lay(); settle(); }, raw(x) { touched = true; clearTimeout(timer); to = s = x; v = 0; lay(); }, get s() { return s; } };
})();
