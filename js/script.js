/* ── NAV ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('solid', window.scrollY > 20);
}, { passive: true });

/* ── SCROLL REVEAL ── */
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: .08, rootMargin: '0px 0px -24px 0px' });
reveals.forEach(el => io.observe(el));

/* ── STAT COUNTERS ── */
const statEls = document.querySelectorAll('[data-count]');
const sio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let cur = 0;
    const step = target / 50;
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.round(cur) + suffix;
      if (cur >= target) clearInterval(t);
    }, 18);
    sio.unobserve(el);
  });
}, { threshold: .7 });
statEls.forEach(el => sio.observe(el));

/* ── CERT 3D TILT ── */
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transition = 'transform .07s ease, border-color .3s, box-shadow .3s';
    card.style.transform = `translateY(-4px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform .5s cubic-bezier(0.25,0.1,0.25,1), border-color .3s, box-shadow .3s';
    card.style.transform = '';
  });
});

/* ── HERO PARALLAX ── */
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  const content = hero.querySelector('.hero-content');
  if (window.scrollY < window.innerHeight) {
    content.style.transform = `translateY(${window.scrollY * .18}px)`;
    // smoothstep: s-curve fade over full hero height — no abrupt cutoff
    const _t = Math.min(1, window.scrollY / window.innerHeight);
    content.style.opacity = 1 - _t * _t * (3 - 2 * _t);
  }
}, { passive: true });

/* ── PROGRESS BAR ── */
const prog = document.createElement('div');
prog.className = 'prog';
document.body.prepend(prog);
function updateProg() {
  prog.style.width = (window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100) + '%';
}
window.addEventListener('scroll', updateProg, { passive: true });

/* ── HERO NAME LETTER SPLIT ── */
function splitLetters(el, base) {
  el.innerHTML = [...el.textContent].map((ch, i) =>
    ch === ' '
      ? '<span style="display:inline-block;width:.2em"> </span>'
      : `<span class="letter" style="animation-delay:${(base + i * 0.038).toFixed(3)}s">${ch}</span>`
  ).join('');
}
splitLetters(document.querySelector('.hero-name .line1'), 0.62);
splitLetters(document.querySelector('.hero-name .line2'), 0.78);

/* ── HEADING LINE-MASK REVEAL ── */
function prepLines(el) {
  const raw = el.innerHTML.replace(/<br>/g, '|||');
  const lines = raw.split('|||');
  el.innerHTML = lines.map((ln, i) =>
    `<span class="line-wrap"><span class="line-inner" style="transition-delay:${(i * 0.11 + 0.06).toFixed(2)}s">${ln}</span></span>`
  ).join('');
}
document.querySelectorAll('.section-hed').forEach(prepLines);

/* ── MAGNETIC BUTTONS ── */
document.querySelectorAll('.btn-filled').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.26;
    const y = (e.clientY - r.top - r.height / 2) * 0.36;
    btn.style.setProperty('--rx', ((e.clientX - r.left) / r.width * 100) + '%');
    btn.style.setProperty('--ry', ((e.clientY - r.top) / r.height * 100) + '%');
    btn.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform .45s var(--spring)';
  });
  btn.addEventListener('mouseenter', () => { btn.style.transition = 'transform .1s ease'; });
});

/* ── STAT COUNTERS WITH BURST ── */
const statNodes = document.querySelectorAll('[data-count]');
const statIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let cur = 0;
    const step = target / 52;
    const tim = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.round(cur) + suffix;
      if (cur >= target) {
        clearInterval(tim);
        el.classList.add('burst');
        el.addEventListener('animationend', () => el.classList.remove('burst'), { once: true });
      }
    }, 17);
    statIO.unobserve(el);
  });
}, { threshold: .75 });
statNodes.forEach(el => statIO.observe(el));

/* ── CERT FLOAT STAGGER ── */
document.querySelectorAll('.cert-card').forEach((c, i) => {
  c.style.animation = `certFloat ${3.5 + i * 0.4}s ${i * 0.6}s ease-in-out infinite`;
});

/* ── SECTION EYEBROW TYPEWRITE ── */
const eyebrows = document.querySelectorAll('.section-eyebrow');
const eyeIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const full = el.textContent;
    el.textContent = '';
    let idx = 0;
    const timer = setInterval(() => {
      el.textContent = full.slice(0, ++idx);
      if (idx >= full.length) clearInterval(timer);
    }, 45);
    eyeIO.unobserve(el);
  });
}, { threshold: 1 });
eyebrows.forEach(el => eyeIO.observe(el));


/* ── CURSOR GLOW ── */
const cg = document.createElement('div');
cg.className = 'cursor-glow';
document.body.appendChild(cg);
let cgX = 0, cgY = 0, cgTX = 0, cgTY = 0;
document.addEventListener('mousemove', e => { cgTX = e.clientX; cgTY = e.clientY; });
(function cgLoop() {
  cgX += (cgTX - cgX) * 0.1;
  cgY += (cgTY - cgY) * 0.1;
  cg.style.left = cgX + 'px';
  cg.style.top  = cgY + 'px';
  requestAnimationFrame(cgLoop);
})();

/* ── ACTIVE NAV SECTION ── */
const navSections = [...document.querySelectorAll('section[id]')];
const navAs = [...document.querySelectorAll('.nav-links a')];
const activeIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAs.forEach(a => a.classList.toggle('nav-active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { threshold: 0.35 });
navSections.forEach(s => activeIO.observe(s));

/* ── SECTION DIVIDERS ── */
document.querySelectorAll('section:not(#hero)').forEach(sec => {
  const div = document.createElement('div');
  div.className = 'divider reveal';
  sec.querySelector('.container')?.prepend(div);
});


/* ── PARTICLE FLOW FIELD — curl-noise energy streams ── */
(function(){
  const canvas = document.getElementById('aurora-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0;

  function resize(){
    const r = canvas.getBoundingClientRect();
    W = canvas.width  = Math.round(r.width  || window.innerWidth);
    H = canvas.height = Math.round(r.height || window.innerHeight);
    ctx.fillStyle = '#030a14';
    ctx.fillRect(0, 0, W, H);
  }
  resize();
  window.addEventListener('resize', resize, {passive:true});

  const N    = 650;
  const SPD  = 1.4;
  const px   = new Float32Array(N);
  const py   = new Float32Array(N);
  const page = new Uint16Array(N);   // age in frames
  const pmax = new Uint16Array(N);   // max age in frames

  function spawn(i, scatter){
    px[i]   = scatter ? Math.random() * W
                      : (Math.random() < 0.5 ? Math.random() * W : (Math.random() < 0.5 ? 0 : W));
    py[i]   = Math.random() * H;
    page[i] = scatter ? Math.floor(Math.random() * 200) : 0;
    pmax[i] = 90 + Math.floor(Math.random() * 130);
  }
  for (let i = 0; i < N; i++) spawn(i, true);

  /* ── Flow field: layered trig approximating curl noise ──────────────────
     Returns a 2D velocity [vx, vy] at position (x, y) at time t.
     Three octaves give organic large-scale swirl + fine detail.
  ───────────────────────────────────────────────────────────────────────── */
  function flow(x, y, t){
    const s = 1.8 / Math.max(W, 1);
    const a = x * s, b = y * s;
    const vx = Math.sin(a*1.30 + t*0.200) * Math.cos(b*1.00 - t*0.160)
             + Math.sin(a*2.70 - b*1.80  + t*0.290) * 0.42
             + Math.cos(a*0.60 + b*2.30  - t*0.130) * 0.26;
    const vy = Math.cos(a*1.10 - t*0.170) * Math.sin(b*1.20 + t*0.210)
             + Math.cos(a*2.00 + b*1.50  - t*0.260) * 0.42
             + Math.sin(a*2.40 - b*0.80  + t*0.170) * 0.26;
    return [vx, vy];
  }

  let t0 = null;
  function frame(ts){
    if (!t0) t0 = ts;
    const t = (ts - t0) * 0.001;

    // Partial fade — trails persist for a moment then dissolve
    ctx.globalAlpha = 1;
    ctx.fillStyle   = 'rgba(3,10,20,0.08)';
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < N; i++){
      page[i]++;
      if (page[i] >= pmax[i]){ spawn(i, false); continue; }

      const [vx, vy] = flow(px[i], py[i], t);
      const nx = px[i] + vx * SPD;
      const ny = py[i] + vy * SPD;

      // Fade in & out over particle lifetime
      const life      = page[i] / pmax[i];
      const lifeAlpha = Math.sin(life * Math.PI);

      // Color: hue tracks flow angle (teal–cyan band), lum tracks speed
      const spd = Math.hypot(vx, vy);
      const hue = 175 + Math.atan2(vy, vx) * 12;
      const lum = 48  + Math.min(spd * 16, 36);

      ctx.globalAlpha = lifeAlpha * 0.88;
      ctx.strokeStyle = `hsl(${hue},90%,${lum}%)`;
      ctx.lineWidth   = 0.8 + spd * 0.28;
      ctx.beginPath();
      ctx.moveTo(px[i], py[i]);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      px[i] = nx;
      py[i] = ny;

      // Wrap at boundaries
      if (px[i] < 0)  px[i] += W;
      if (px[i] > W)  px[i] -= W;
      if (py[i] < 0)  py[i] += H;
      if (py[i] > H)  py[i] -= H;
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ── NAV ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('solid', window.scrollY > 20);
}, { passive: true });

/* ── SCROLL REVEAL ── */
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: .08, rootMargin: '0px 0px -24px 0px' });
reveals.forEach(el => io.observe(el));

/* ── STAT COUNTERS ── */
const statEls = document.querySelectorAll('[data-count]');
const sio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let cur = 0;
    const step = target / 50;
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.round(cur) + suffix;
      if (cur >= target) clearInterval(t);
    }, 18);
    sio.unobserve(el);
  });
}, { threshold: .7 });
statEls.forEach(el => sio.observe(el));

/* ── CERT 3D TILT ── */
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    card.style.transition = 'transform .07s ease, border-color .3s, box-shadow .3s';
    card.style.transform = `translateY(-4px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform .5s cubic-bezier(0.25,0.1,0.25,1), border-color .3s, box-shadow .3s';
    card.style.transform = '';
  });
});

/* ── HERO PARALLAX ── */
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  const content = hero.querySelector('.hero-content');
  if (window.scrollY < window.innerHeight) {
    content.style.transform = `translateY(${window.scrollY * .18}px)`;
    // smoothstep: s-curve fade over full hero height — no abrupt cutoff
    const _t = Math.min(1, window.scrollY / window.innerHeight);
    content.style.opacity = 1 - _t * _t * (3 - 2 * _t);
  }
}, { passive: true });

/* ── PROGRESS BAR ── */
const prog = document.createElement('div');
prog.className = 'prog';
document.body.prepend(prog);
function updateProg() {
  prog.style.width = (window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100) + '%';
}
window.addEventListener('scroll', updateProg, { passive: true });

/* ── HERO NAME LETTER SPLIT ── */
function splitLetters(el, base) {
  el.innerHTML = [...el.textContent].map((ch, i) =>
    ch === ' '
      ? '<span style="display:inline-block;width:.2em"> </span>'
      : `<span class="letter" style="animation-delay:${(base + i * 0.038).toFixed(3)}s">${ch}</span>`
  ).join('');
}
splitLetters(document.querySelector('.hero-name .line1'), 0.62);
splitLetters(document.querySelector('.hero-name .line2'), 0.78);

/* ── HEADING LINE-MASK REVEAL ── */
function prepLines(el) {
  const raw = el.innerHTML.replace(/<br>/g, '|||');
  const lines = raw.split('|||');
  el.innerHTML = lines.map((ln, i) =>
    `<span class="line-wrap"><span class="line-inner" style="transition-delay:${(i * 0.11 + 0.06).toFixed(2)}s">${ln}</span></span>`
  ).join('');
}
document.querySelectorAll('.section-hed').forEach(prepLines);

/* ── MAGNETIC BUTTONS ── */
document.querySelectorAll('.btn-filled').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.26;
    const y = (e.clientY - r.top - r.height / 2) * 0.36;
    btn.style.setProperty('--rx', ((e.clientX - r.left) / r.width * 100) + '%');
    btn.style.setProperty('--ry', ((e.clientY - r.top) / r.height * 100) + '%');
    btn.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform .45s var(--spring)';
  });
  btn.addEventListener('mouseenter', () => { btn.style.transition = 'transform .1s ease'; });
});

/* ── STAT COUNTERS WITH BURST ── */
const statNodes = document.querySelectorAll('[data-count]');
const statIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    let cur = 0;
    const step = target / 52;
    const tim = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.round(cur) + suffix;
      if (cur >= target) {
        clearInterval(tim);
        el.classList.add('burst');
        el.addEventListener('animationend', () => el.classList.remove('burst'), { once: true });
      }
    }, 17);
    statIO.unobserve(el);
  });
}, { threshold: .75 });
statNodes.forEach(el => statIO.observe(el));

/* ── CERT FLOAT STAGGER ── */
document.querySelectorAll('.cert-card').forEach((c, i) => {
  c.style.animation = `certFloat ${3.5 + i * 0.4}s ${i * 0.6}s ease-in-out infinite`;
});

/* ── SECTION EYEBROW TYPEWRITE ── */
const eyebrows = document.querySelectorAll('.section-eyebrow');
const eyeIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const full = el.textContent;
    el.textContent = '';
    let idx = 0;
    const timer = setInterval(() => {
      el.textContent = full.slice(0, ++idx);
      if (idx >= full.length) clearInterval(timer);
    }, 45);
    eyeIO.unobserve(el);
  });
}, { threshold: 1 });
eyebrows.forEach(el => eyeIO.observe(el));


/* ── CURSOR GLOW ── */
const cg = document.createElement('div');
cg.className = 'cursor-glow';
document.body.appendChild(cg);
let cgX = 0, cgY = 0, cgTX = 0, cgTY = 0;
document.addEventListener('mousemove', e => { cgTX = e.clientX; cgTY = e.clientY; });
(function cgLoop() {
  cgX += (cgTX - cgX) * 0.1;
  cgY += (cgTY - cgY) * 0.1;
  cg.style.left = cgX + 'px';
  cg.style.top  = cgY + 'px';
  requestAnimationFrame(cgLoop);
})();

/* ── ACTIVE NAV SECTION ── */
const navSections = [...document.querySelectorAll('section[id]')];
const navAs = [...document.querySelectorAll('.nav-links a')];
const activeIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAs.forEach(a => a.classList.toggle('nav-active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { threshold: 0.35 });
navSections.forEach(s => activeIO.observe(s));

/* ── SECTION DIVIDERS ── */
document.querySelectorAll('section:not(#hero)').forEach(sec => {
  const div = document.createElement('div');
  div.className = 'divider reveal';
  sec.querySelector('.container')?.prepend(div);
});


/* ── PARTICLE FLOW FIELD — curl-noise energy streams ── */
(function(){
  const canvas = document.getElementById('aurora-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0;

  function resize(){
    const r = canvas.getBoundingClientRect();
    W = canvas.width  = Math.round(r.width  || window.innerWidth);
    H = canvas.height = Math.round(r.height || window.innerHeight);
    ctx.fillStyle = '#030a14';
    ctx.fillRect(0, 0, W, H);
  }
  resize();
  window.addEventListener('resize', resize, {passive:true});

  const N    = 650;
  const SPD  = 1.4;
  const px   = new Float32Array(N);
  const py   = new Float32Array(N);
  const page = new Uint16Array(N);   // age in frames
  const pmax = new Uint16Array(N);   // max age in frames

  function spawn(i, scatter){
    px[i]   = scatter ? Math.random() * W
                      : (Math.random() < 0.5 ? Math.random() * W : (Math.random() < 0.5 ? 0 : W));
    py[i]   = Math.random() * H;
    page[i] = scatter ? Math.floor(Math.random() * 200) : 0;
    pmax[i] = 90 + Math.floor(Math.random() * 130);
  }
  for (let i = 0; i < N; i++) spawn(i, true);

  /* ── Flow field: layered trig approximating curl noise ──────────────────
     Returns a 2D velocity [vx, vy] at position (x, y) at time t.
     Three octaves give organic large-scale swirl + fine detail.
  ───────────────────────────────────────────────────────────────────────── */
  function flow(x, y, t){
    const s = 1.8 / Math.max(W, 1);
    const a = x * s, b = y * s;
    const vx = Math.sin(a*1.30 + t*0.200) * Math.cos(b*1.00 - t*0.160)
             + Math.sin(a*2.70 - b*1.80  + t*0.290) * 0.42
             + Math.cos(a*0.60 + b*2.30  - t*0.130) * 0.26;
    const vy = Math.cos(a*1.10 - t*0.170) * Math.sin(b*1.20 + t*0.210)
             + Math.cos(a*2.00 + b*1.50  - t*0.260) * 0.42
             + Math.sin(a*2.40 - b*0.80  + t*0.170) * 0.26;
    return [vx, vy];
  }

  let t0 = null;
  function frame(ts){
    if (!t0) t0 = ts;
    const t = (ts - t0) * 0.001;

    // Partial fade — trails persist for a moment then dissolve
    ctx.globalAlpha = 1;
    ctx.fillStyle   = 'rgba(3,10,20,0.08)';
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < N; i++){
      page[i]++;
      if (page[i] >= pmax[i]){ spawn(i, false); continue; }

      const [vx, vy] = flow(px[i], py[i], t);
      const nx = px[i] + vx * SPD;
      const ny = py[i] + vy * SPD;

      // Fade in & out over particle lifetime
      const life      = page[i] / pmax[i];
      const lifeAlpha = Math.sin(life * Math.PI);

      // Color: hue tracks flow angle (teal–cyan band), lum tracks speed
      const spd = Math.hypot(vx, vy);
      const hue = 175 + Math.atan2(vy, vx) * 12;
      const lum = 48  + Math.min(spd * 16, 36);

      ctx.globalAlpha = lifeAlpha * 0.88;
      ctx.strokeStyle = `hsl(${hue},90%,${lum}%)`;
      ctx.lineWidth   = 0.8 + spd * 0.28;
      ctx.beginPath();
      ctx.moveTo(px[i], py[i]);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      px[i] = nx;
      py[i] = ny;

      // Wrap at boundaries
      if (px[i] < 0)  px[i] += W;
      if (px[i] > W)  px[i] -= W;
      if (py[i] < 0)  py[i] += H;
      if (py[i] > H)  py[i] -= H;
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

