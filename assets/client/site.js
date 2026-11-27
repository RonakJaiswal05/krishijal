// KrishiJal page behaviour: the bottle on the counter, the bottle you turn, the bill (quantity and total),
// the field calculator, the order slip and the phone's order bar. No library; everything rests under reduced motion.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PRICE = 1200;
const fmt = new Intl.NumberFormat('en-IN');
const rupees = (n) => `₹${fmt.format(n)}`;
const words = JSON.parse(document.getElementById('words')?.textContent || '{}');
const write = (el, text) => {
  if (!el || el.textContent === text) return;
  el.textContent = text;
  if (!reduce) { el.classList.remove('is-written'); void el.offsetWidth; el.classList.add('is-written'); }
};

/* ------------------------------------------------------------ the turning frames: 80, 4.5° apart; a phone loads 40 */
const N = 80;
const STEP = matchMedia('(max-width: 639px)').matches ? 2 : 1;
const snap = (i) => ((Math.round(Math.round(i) / STEP) * STEP) % N + N) % N;
const frameUrl = (i) => `assets/client/cut/c${String(snap(i)).padStart(2, '0')}.webp`;
const cache = new Map();
const preload = (step = 4) => {
  const all = [];
  for (let s = 0; s < step; s++) for (let i = s; i < N; i += step) {
    const k = snap(i);
    if (!cache.has(k)) {
      const im = new Image();
      im.decoding = 'async';
      im.src = frameUrl(k);
      cache.set(k, im.decode ? im.decode().catch(() => {}) : Promise.resolve());
    }
    all.push(cache.get(k));
  }
  return Promise.all(all);
};
const whenNear = (el, fn, margin = '100% 0px') => {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: margin });
  io.observe(el);
};

// drag on a picture to turn it; returns a setter
function dragTurn(img, onFrame, getFrame) {
  let x0 = 0, f0 = 0, drag = false;
  img.addEventListener('pointerdown', (e) => {
    preload(1);
    drag = true; x0 = e.clientX; f0 = getFrame();
    img.setPointerCapture(e.pointerId);
    img.closest('.turn')?.classList.add('is-dragging');
  });
  img.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const step = Math.max(3, (img.clientWidth * 1.4) / N);
    onFrame(f0 + (e.clientX - x0) / step);
  });
  const end = () => { drag = false; img.closest('.turn')?.classList.remove('is-dragging'); };
  img.addEventListener('pointerup', end);
  img.addEventListener('pointercancel', end);
  img.addEventListener('lostpointercapture', end);
}

/* ------------------------------------------------------------ the bottle on the counter: one turn on load, then by hand */
const stage = document.querySelector('[data-hero-bottle]');
if (stage) {
  const img = stage.querySelector('.fieldhero__bottle');
  const sharp = img.getAttribute('src');
  let cur = 0;
  const draw = (f) => {
    cur = f;
    const i = snap(f);
    const u = i === 0 ? sharp : frameUrl(i);
    if (img.getAttribute('src') !== u) img.setAttribute('src', u);
  };
  dragTurn(img, draw, () => cur);
  img.addEventListener('pointerup', () => {
    // settle back to the front so the label faces the farmer
    if (reduce) return draw(0);
    const from = cur, to = Math.round(cur / N) * N, t0 = performance.now();
    const back = (now) => { const p = Math.min(1, (now - t0) / 700); draw(from + (to - from) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(back); else draw(0); };
    requestAnimationFrame(back);
  });
  if (!reduce) {
    const loaded = new Promise((r) => (document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })));
    loaded.then(() => Promise.race([preload(4), new Promise((r) => setTimeout(r, 3500))])).then(() => {
      const t0 = performance.now(), dur = 2000;
      const spin = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        draw(N * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(spin); else draw(0);
      };
      requestAnimationFrame(spin);
    });
  }
}

/* ------------------------------------------------------------ the bottle you turn and read */
for (const root of document.querySelectorAll('[data-turn]')) {
  const img = root.querySelector('.turn__img');
  const range = root.querySelector('.turn__range');
  const views = [...root.querySelectorAll('[data-turn-to]')];
  let cur = Number(root.dataset.start) || 0, anim = 0;
  const show = (f) => {
    cur = snap(f);
    const u = frameUrl(cur);
    if (!img.getAttribute('src').endsWith(u)) img.setAttribute('src', u);
    range.value = String(cur);
    range.setAttribute('aria-valuetext', `${Math.round(cur * 4.5)}°`);
    for (const b of views) b.setAttribute('aria-pressed', String(Math.abs(Number(b.dataset.turnTo) - cur) <= STEP));
  };
  whenNear(root, () => preload(2));
  dragTurn(img, (f) => { cancelAnimationFrame(anim); show(f); }, () => cur);
  range.addEventListener('input', () => { cancelAnimationFrame(anim); show(Number(range.value)); });
  for (const b of views) b.addEventListener('click', () => {
    preload(1);
    cancelAnimationFrame(anim);
    const to = Number(b.dataset.turnTo);
    let d = ((to - cur) % N + N) % N; if (d > N / 2) d -= N;
    if (reduce || !d) return show(to);
    const from = cur, t0 = performance.now(), dur = Math.min(900, 240 + Math.abs(d) * 20);
    const tick = (now) => { const p = Math.min(1, (now - t0) / dur); show(from + d * (1 - Math.pow(1 - p, 3))); if (p < 1) anim = requestAnimationFrame(tick); };
    anim = requestAnimationFrame(tick);
  });
  show(cur);
}

/* ------------------------------------------------------------ the bottle count: one number for the strip and the slip */
let bottles = 1;
const setBottles = (n) => {
  bottles = Math.min(99, Math.max(1, Math.round(Number(n) || 1)));
  for (const o of document.querySelectorAll('[data-qty-out]')) write(o, String(bottles));
  for (const i of document.querySelectorAll('[data-qty-in]')) if (document.activeElement !== i) i.value = String(bottles);
  for (const t of document.querySelectorAll('[data-total]')) write(t, rupees(bottles * PRICE));
};
for (const b of document.querySelectorAll('[data-qty-step]')) b.addEventListener('click', () => setBottles(bottles + Number(b.dataset.qtyStep)));
for (const i of document.querySelectorAll('[data-qty-in]')) {
  i.addEventListener('input', () => { const v = parseInt(i.value.replace(/\D/g, ''), 10); if (v) setBottles(v); });
  i.addEventListener('blur', () => setBottles(i.value.replace(/\D/g, '')));
}
// the strip's order button carries the count to the slip
document.querySelector('[data-quick-order]')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const slip = document.getElementById('order');
  slip?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  setTimeout(() => slip?.querySelector('input[name="name"]')?.focus({ preventScroll: true }), reduce ? 0 : 600);
});

/* ------------------------------------------------------------ the dose flows once into view */
const flow = document.querySelector('[data-flow]');
if (flow) {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { flow.classList.add('is-on'); io.disconnect(); } }, { threshold: 0.5 });
  io.observe(flow);
}

/* ------------------------------------------------------------ the field calculator */
const calc = document.querySelector('[data-calc]');
if (calc) {
  const tanksIn = calc.querySelector('[data-tanks]');
  const spraysIn = calc.querySelector('[data-sprays]');
  const caps = calc.querySelector('[data-capsules]');
  const out = (k) => calc.querySelector(`[data-out="${k}"]`);
  const limits = new Map([[tanksIn, [1, 500]], [spraysIn, [1, 12]]]);
  const read = (el) => {
    const [lo, hi] = limits.get(el);
    const v = parseInt(String(el.value).replace(/\D/g, ''), 10);
    return Math.min(hi, Math.max(lo, Number.isFinite(v) ? v : lo));
  };
  let need = 2;
  const SHOW = 3; // bottles drawn as capsule rows; more are counted in words
  const drawCaps = (tanks, b) => {
    const rows = Math.min(b, SHOW);
    let html = '';
    for (let r = 0; r < rows; r++) {
      html += '<div class="capsules__bottle">';
      for (let c = 0; c < 30; c++) html += `<span class="cap${r * 30 + c < tanks ? ' is-lit' : ''}"></span>`;
      html += '</div>';
    }
    if (b > SHOW) html += `<p class="capsules__more">${(words.more || '+{n}').replace('{n}', b - SHOW)}</p>`;
    caps.innerHTML = html;
  };
  const update = () => {
    const tanks = read(tanksIn) * read(spraysIn);
    need = Math.max(1, Math.ceil(tanks / 30));
    const spare = need * 30 - tanks;
    write(out('tanks'), fmt.format(tanks));
    write(out('bottles'), fmt.format(need));
    write(out('cost'), rupees(need * PRICE));
    out('spare').textContent = spare ? words.spare[1].replace('{n}', spare) : words.spare[0];
    out('buy').querySelector('span').textContent = words.buy[need === 1 ? 0 : 1].replace('{n}', need);
    drawCaps(tanks, need);
  };
  for (const b of calc.querySelectorAll('[data-step]')) b.addEventListener('click', () => {
    const input = b.parentElement.querySelector('input');
    const [lo, hi] = limits.get(input);
    input.value = String(Math.min(hi, Math.max(lo, read(input) + Number(b.dataset.step))));
    update();
  });
  for (const input of [tanksIn, spraysIn]) {
    input.addEventListener('input', update);
    input.addEventListener('blur', () => { input.value = String(read(input)); update(); });
  }
  out('buy').addEventListener('click', () => setBottles(need));
  update();
}

/* ------------------------------------------------------------ the order slip */
const form = document.querySelector('[data-order]');
if (form) {
  const status = form.querySelector('[data-status]');
  const checks = {
    name: (v) => v.trim().length >= 2,
    phone: (v) => v.replace(/\D/g, '').replace(/^(91|0)/, '').length === 10,
    village: (v) => v.trim().length >= 2,
    district: (v) => v.trim().length >= 2,
  };
  const mark = (input, ok) => {
    const err = document.getElementById(input.getAttribute('aria-describedby'));
    input.setAttribute('aria-invalid', String(!ok));
    if (err) err.hidden = ok;
  };
  for (const name of Object.keys(checks)) {
    const input = form.elements[name];
    input.addEventListener('blur', () => { if (input.getAttribute('aria-invalid') === 'true') mark(input, checks[name](input.value)); });
  }
  form.addEventListener('submit', async (e) => {
    const bad = Object.keys(checks).map((n) => form.elements[n]).filter((i) => !checks[i.name](i.value));
    for (const n of Object.keys(checks)) mark(form.elements[n], !bad.includes(form.elements[n]));
    status.classList.remove('is-bad');
    if (bad.length) {
      e.preventDefault();
      status.classList.add('is-bad');
      status.textContent = form.dataset.msgErrors.replace('{n}', bad.length);
      bad[0].focus();
      return;
    }
    e.preventDefault();
    const endpoint = form.dataset.endpoint;
    if (!endpoint) { status.textContent = form.dataset.msgPreview; return; } // no order service yet: the slip says so and sends nothing
    status.textContent = form.dataset.msgSending;
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      status.textContent = form.dataset.msgSent;
      form.querySelector('button[type="submit"]').disabled = true;
    } catch {
      status.classList.add('is-bad');
      status.textContent = form.dataset.msgFailed;
    }
  });
}

/* ------------------------------------------------------------ the phone's order bar: after the counter, never over the slip */
const bar = document.querySelector('[data-bar]');
const counter = document.querySelector('.fieldhero');
const slip = document.getElementById('order');
if (bar && counter && slip) {
  let pastCounter = false, atSlip = false;
  const set = () => { bar.hidden = !pastCounter || atSlip; };
  new IntersectionObserver(([e]) => { pastCounter = !e.isIntersecting && e.boundingClientRect.top < 0; set(); }).observe(counter);
  new IntersectionObserver(([e]) => { atSlip = e.isIntersecting; set(); }, { rootMargin: '0px 0px -30% 0px' }).observe(slip);
}
