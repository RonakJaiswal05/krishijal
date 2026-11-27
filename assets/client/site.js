// KrishiJal page behaviour: the bottle that turns with the scroll, the bottle you turn by hand, the field
// calculator and the crop strip's pause button. No library; everything rests under reduced motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// one set of frames for every turning bottle: the bottle cut out of the client's film, 80 frames, 4.5 degrees
// apart. A phone loads every second one (40 frames).
const N = 80;
const STEP = matchMedia('(max-width: 639px)').matches ? 2 : 1;
const snap = (i) => ((Math.round(Math.round(i) / STEP) * STEP) % N + N) % N;
const frameUrl = (i) => `assets/client/cut/c${String(snap(i)).padStart(2, '0')}.webp`;
const loaded = new Map();
const preload = (n = N, step = 1) => {
  const all = [];
  for (let s = 0; s < step; s++) for (let i = s; i < n; i += step) {
    const k = snap(i);
    if (!loaded.has(k)) {
      const im = new Image();
      im.decoding = 'async';
      im.src = frameUrl(k);
      loaded.set(k, im.decode ? im.decode().catch(() => {}) : Promise.resolve());
    }
    all.push(loaded.get(k));
  }
  return Promise.all(all);
};
const whenNear = (el, fn, margin = '120% 0px') => {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: margin });
  io.observe(el);
};

/* ------------------------------------------------------------ the crop strip */
for (const m of document.querySelectorAll('[data-marquee]')) {
  const b = m.querySelector('.marquee__pause');
  b?.addEventListener('click', () => {
    const on = m.classList.toggle('is-paused');
    b.setAttribute('aria-pressed', String(on));
  });
}

/* ------------------------------------------------------------ the bottle that turns with the scroll */
const sc = document.querySelector('[data-showcase]');
if (sc && !reduce) {
  const img = sc.querySelector('.showcase__img');
  const chapters = [...sc.querySelectorAll('.chapter')];
  const degs = sc.querySelectorAll('[data-deg]');
  const dots = [...sc.querySelectorAll('.showcase__dots i')];
  // scroll progress -> frame: hold on the front, turn to the how-to panel (33), hold, turn to the price panel
  // (50), hold, finish the turn back to the front (80 = 0)
  const keys = [[0, 0], [0.1, 0], [0.3, 33], [0.42, 33], [0.6, 50], [0.72, 50], [0.9, 80], [1, 80]];
  const ranges = [[-1, 0.2], [0.22, 0.5], [0.52, 0.8], [0.84, 2]];
  const ease = (x) => x * x * (3 - 2 * x);
  const frameAt = (p) => {
    for (let k = 1; k < keys.length; k++) {
      const [p1, f1] = keys[k];
      const [p0, f0] = keys[k - 1];
      if (p <= p1) return f0 + (f1 - f0) * ease((p - p0) / (p1 - p0 || 1));
    }
    return keys[keys.length - 1][1];
  };
  sc.classList.add('is-live');
  let last = -1, lastCh = -2;
  const render = () => {
    const r = sc.getBoundingClientRect();
    const total = sc.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / (total || 1)));
    const f = frameAt(p);
    const i = snap(f);
    if (i !== last) { last = i; img.src = frameUrl(i); }
    const deg = `${Math.round(f * 4.5)}°`;
    for (const d of degs) if (d.textContent !== deg) d.textContent = deg;
    const ch = ranges.findIndex(([a, b]) => p >= a && p < b);
    if (ch !== lastCh) {
      lastCh = ch;
      chapters.forEach((c, k) => c.classList.toggle('is-on', k === ch));
      dots.forEach((d, k) => d.classList.toggle('is-on', k <= ch));
    }
  };
  // read and draw on every scroll event: one rect read and, only when the frame changes, one src swap (a
  // requestAnimationFrame gate would stall in a throttled, unfocused window)
  whenNear(sc, () => preload(N, 4), '150% 0px');
  addEventListener('scroll', render, { passive: true });
  addEventListener('resize', render);
  render();
}

/* ------------------------------------------------------------ the bottle you turn by hand (order section) */
for (const root of document.querySelectorAll('[data-turn]')) {
  const img = root.querySelector('.turn__img');
  const range = root.querySelector('.turn__range');
  const n = Number(root.dataset.frames) || N;
  let cur = Number(root.dataset.start) || 0;
  const show = (i) => {
    cur = snap(i);
    const next = frameUrl(cur);
    if (!img.src.endsWith(next)) img.src = next;
    range.value = String(cur);
    range.setAttribute('aria-valuetext', `${Math.round(cur * 360 / n)}°`);
  };
  whenNear(root, () => preload(n, 4));
  let x0 = 0, f0 = 0, drag = false;
  img.addEventListener('pointerdown', (e) => {
    preload(n, 4);
    drag = true; x0 = e.clientX; f0 = cur;
    img.setPointerCapture(e.pointerId);
    root.classList.add('is-dragging');
  });
  img.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const step = Math.max(3, (img.clientWidth * 0.9) / n);
    show(f0 + (e.clientX - x0) / step);
  });
  const end = () => { drag = false; root.classList.remove('is-dragging'); };
  img.addEventListener('pointerup', end);
  img.addEventListener('pointercancel', end);
  img.addEventListener('lostpointercapture', end);
  range.addEventListener('input', () => show(Number(range.value)));
  show(cur);
}

/* ------------------------------------------------------------ the field calculator */
const calc = document.querySelector('[data-calc]');
if (calc) {
  const words = JSON.parse(document.getElementById('calc-words')?.textContent || '{}');
  const tanksIn = calc.querySelector('[data-tanks]');
  const spraysIn = calc.querySelector('[data-sprays]');
  const out = (k) => document.querySelector(`[data-out="${k}"]`);
  const fmt = new Intl.NumberFormat('en-IN');
  const limits = new Map([[tanksIn, [1, 500]], [spraysIn, [1, 12]]]);
  const read = (el) => {
    const [lo, hi] = limits.get(el);
    const v = parseInt(String(el.value).replace(/[^0-9]/g, ''), 10);
    return Math.min(hi, Math.max(lo, Number.isFinite(v) ? v : lo));
  };
  const set = (el, text) => {
    if (!el || el.textContent === text) return;
    el.textContent = text;
    if (!reduce) { el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump'); }
  };
  let bottles = 1;
  const update = () => {
    const tanks = read(tanksIn) * read(spraysIn);
    bottles = Math.max(1, Math.ceil(tanks / 30));
    const spare = bottles * 30 - tanks;
    set(out('tanks'), fmt.format(tanks));
    set(out('bottles'), fmt.format(bottles));
    set(out('cost'), `₹${fmt.format(bottles * 1200)}`);
    const sp = out('spare');
    if (sp) sp.textContent = spare ? words.spare[1].replace('{n}', spare) : words.spare[0];
    const buy = out('buy');
    if (buy) buy.firstChild.textContent = words.buy[bottles === 1 ? 0 : 1].replace('{n}', bottles);
  };
  for (const b of calc.querySelectorAll('[data-step]')) {
    b.addEventListener('click', () => {
      const input = b.parentElement.querySelector('input');
      const [lo, hi] = limits.get(input);
      input.value = String(Math.min(hi, Math.max(lo, read(input) + Number(b.dataset.step))));
      update();
    });
  }
  for (const input of [tanksIn, spraysIn]) {
    input.addEventListener('input', update);
    input.addEventListener('blur', () => { input.value = String(read(input)); update(); });
  }
  // the calculator's button carries its bottle count into the order form
  out('buy')?.addEventListener('click', () => {
    const q = document.querySelector('[data-qty]');
    if (q) q.value = String(bottles);
  });
  update();
}

/* ------------------------------------------------------------ the hero bottle: one turn on load, then it follows
   the pointer (a drag on a touch screen) and comes back to the front */
const stage = document.querySelector('[data-hero-bottle]');
if (stage) {
  const img = stage.querySelector('.kj-hero__bottle');
  const sharp = img.getAttribute('src');
  const hero = stage.closest('.kj-hero');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let cur = 0, target = 0, raf = 0, busy = false;
  const draw = (f) => {
    const i = snap(f);
    const u = i === 0 ? sharp : frameUrl(i);
    if (img.getAttribute('src') !== u) img.setAttribute('src', u);
  };
  const follow = () => {
    raf = 0;
    cur += (target - cur) * 0.14;
    if (Math.abs(target - cur) < 0.08) cur = target;
    draw(cur);
    if (cur !== target) raf = requestAnimationFrame(follow);
  };
  const go = (t) => { target = t; if (!raf && !busy) raf = requestAnimationFrame(follow); };
  const ready = new Promise((res) => (document.readyState === 'complete' ? res() : addEventListener('load', res, { once: true })))
    .then(() => Promise.race([preload(N, 4), new Promise((r) => setTimeout(r, 4000))]));
  if (!reduce) {
    ready.then(() => {
      busy = true;
      const t0 = performance.now(), dur = 2200;
      const spin = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        draw(N * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(spin);
        else { busy = false; cur = 0; draw(0); stage.classList.add('is-ready'); if (target) go(target); }
      };
      requestAnimationFrame(spin);
    });
  } else {
    ready.then(() => stage.classList.add('is-ready'));
  }
  if (fine && hero) {
    hero.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2);
      go(Math.max(-1, Math.min(1, x)) * 20);
    });
    hero.addEventListener('pointerleave', () => go(0));
  } else {
    let x0 = 0, f0 = 0, drag = false;
    img.addEventListener('pointerdown', (e) => { drag = true; x0 = e.clientX; f0 = cur; img.setPointerCapture(e.pointerId); preload(N, 2); });
    img.addEventListener('pointermove', (e) => { if (!drag) return; cur = target = f0 + (e.clientX - x0) / 6; draw(cur); });
    const end = () => { if (!drag) return; drag = false; go(Math.round(cur / N) * N); };
    img.addEventListener('pointerup', end);
    img.addEventListener('pointercancel', end);
  }
}
