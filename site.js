{
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- project demos ---------- */
const IPL = [163,150,165,156,158,157,164,168,164,166,172,169,170,159,171,183,190,192,196];
$('ipl').innerHTML = IPL.map((v, i) => `<button class="${i > 14 ? 'late' : ''}" aria-label="${2008 + i}: ${v} runs"><i style="height:${v / 2}%"></i></button>`).join('');
const pick = (box, i) => [...box.children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
const ipl = i => { pick($('ipl'), i); $('iplr').innerHTML = `<em>${IPL[i]}</em>runs on average in ${2008 + i}`; };
[...$('ipl').children].forEach((b, i) => { b.onclick = b.onmouseenter = b.onfocus = () => ipl(i); });
ipl(18);

const XI = [['Kaith','Vishal Kaith','Goalkeeper',89.1,50,90],['Sangwan','Aakash Sangwan','Full-back',83.5,12,66],['Fall','Mourtada Sergine Fall','Centre-back',79.3,37,70],['Yuste','Héctor Yuste','Centre-back',69.3,63,70],['Rai','Asish Rai','Full-back',77.2,88,66],['Noguera','Alberto Noguera','Central midfielder',82.8,23,41],['Jahouh','Ahmed Jahouh','Central midfielder',91.3,50,46],['van Nieff','Yoell van Nieff','Central midfielder',82,77,41],['Boumous','Hugo Boumous','Attacking midfielder / winger',91.6,18,16],['Ajaraie','Alaeddine Ajaraie','Striker',85.4,50,12],['Dražić','Dejan Dražić','Attacking midfielder / winger',86.5,82,16]];
$('isl').innerHTML = XI.map(p => `<button class="pl" style="left:${p[4]}%;top:${p[5]}%"><b>${Math.round(p[3])}</b><span>${p[0]}</span></button>`).join('');
const isl = i => { pick($('isl'), i); $('islr').textContent = `${XI[i][1]}, ${XI[i][2].toLowerCase()}, scores ${XI[i][3]}`; };
[...$('isl').children].forEach((b, i) => { b.onclick = () => isl(i); });
isl(8);

/* Model 2 (v2.2.1), ported from Fuel-Cell-Perusal/js/models.js */
function model2(T, il, L) {
  const R = 8.314, F = 96485, z = 2, a = .5, A = 50, E = 1.229 + (T - 298.15) * (-44.43 / (z * F)), i0 = il / 1000, out = [];
  for (let i = .05; i < il; i += .05) {
    const rm = (181.6 * (1 + .03 * (i / A) + .062 * (T / 303) ** 2 * (i / A) ** 2.5)) / (22 - .634 - 3 * (i / A)) * Math.exp(4.18 * ((T - 303) / T));
    const V = E - R * T * Math.log(i / i0) / (z * a * F) - i * rm * L / A + R * T * Math.log(1 - (i - 1e-12) / il) / (z * F);
    out.push([i, V]);
  }
  return { E, out };
}
const fuel = () => {
  const T = +$('fT').value, il = +$('fL').value, um = +$('fM').value, { E, out } = model2(T, il, um / 1e4);
  $('oT').textContent = T + ' K'; $('oL').textContent = il.toFixed(1) + ' A/cm²'; $('oM').textContent = um + ' µm';
  const x = v => 36 + v / 8 * 328, y = v => 226 - Math.max(0, v) / 1.4 * 210;
  const best = out.reduce((m, p) => p[0] * p[1] > m[0] * m[1] ? p : m);
  $('fcr').innerHTML = `<em>${(best[0] * best[1]).toFixed(2)}</em>W/cm² peak power output`;
  const t = '#120b52';
  $('fc').innerHTML = [0, .4, .8, 1.2].map(v => `<path d="M36 ${y(v)}H364" stroke="#d9d0f5"/><text x="28" y="${y(v) + 5}" text-anchor="end" fill="${t}">${v}</text>`).join('')
    + [0, 2, 4, 6, 8].map(v => `<text x="${x(v)}" y="243" text-anchor="middle" fill="${t}">${v}</text>`).join('')
    + `<text x="200" y="260" text-anchor="middle" fill="${t}">Current density</text><path d="M36 ${y(E)}H364" stroke="${t}" stroke-width="2" stroke-dasharray="3 6"/><text x="364" y="${y(E) - 9}" text-anchor="end" fill="${t}">Nernst voltage, ${E.toFixed(2)} V</text>
    <path d="M${out.filter(p => p[1] > 0).map(p => x(p[0]).toFixed(1) + ' ' + y(p[1]).toFixed(1)).join('L')}" fill="none" stroke="#e04e0b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x(best[0])}" cy="${y(best[1])}" r="8" fill="#1b1296" stroke="#fff" stroke-width="2"/>`;
};
['fT', 'fL', 'fM'].forEach(i => { $(i).oninput = fuel; });
fuel();

const GAMES = [['Lobby', 'lobby'], ['Shed!', 'shed'], ['Tidewake', 'tidewake'], ['Midnight Gala', 'gala']];
$('cpick').innerHTML = GAMES.map(g => `<button>${g[0]}</button>`).join('');
const game = i => { pick($('cpick'), i); const [n, f] = GAMES[i]; $('ctv').src = `img/${f}-tv.webp`; $('cph').src = `img/${f}-phone.webp`; $('ctv').alt = `${n} on the TV`; $('cph').alt = `${n} on a phone`; };
[...$('cpick').children].forEach((b, i) => { b.onclick = () => game(i); });
game(0);

const SETS = [['Chest', 14], ['Back', 16], ['Legs', 6], ['Shoulders', 11], ['Arms', 18], ['Core', 8]];
$('kin').innerHTML = SETS.map(s => `<div class="row"><span>${s[0]}</span><div class="track"><i></i></div><div class="step"><button aria-label="Remove a set from ${s[0]}">−</button><button aria-label="Add a set to ${s[0]}">+</button></div></div>`).join('');
const kin = () => {
  SETS.forEach((s, i) => { const t = $('kin').children[i].children[1]; t.className = 'track' + (s[1] >= 10 && s[1] <= 20 ? ' in' : ''); t.firstChild.style.width = s[1] / 24 * 100 + '%'; });
  const low = SETS.filter(s => s[1] < 10).map(s => s[0].toLowerCase());
  $('kinr').textContent = low.length ? 'Train next: ' + low.join(' and ') : 'Every group is up to its target';
};
[...$('kin').children].forEach((r, i) => r.querySelectorAll('button').forEach((b, d) => { b.onclick = () => { SETS[i][1] = Math.max(0, Math.min(24, SETS[i][1] + (d ? 1 : -1))); kin(); }; }));
kin();

const CATS = [['Groceries', 400, 262], ['Eating out', 180, 121], ['Transport', 120, 64], ['Home', 250, 90]];
const TX = [['Corner Market', 48, 0], ['Noodle Bar', 32, 1], ['Hardware Shop', 76, 0], ['City Transit', 25, 2], ['Garden Centre', 41, 3]];
$('txs').innerHTML = TX.map((t, i) => `<div class="tx"><label for="tx${i}">${t[0]}<small>$${t[1]}</small></label><select id="tx${i}">${CATS.map((c, n) => `<option value="${n}"${n === t[2] ? ' selected' : ''}>${c[0]}</option>`).join('')}</select></div>`).join('');
const led = () => {
  const left = CATS.reduce((a, c) => a + c[1] - c[2], 0) - TX.reduce((a, t) => a + t[1], 0), over = CATS.filter((c, n) => c[2] + TX.filter(t => t[2] === n).reduce((a, t) => a + t[1], 0) > c[1]).map(c => c[0].toLowerCase());
  $('ledr').innerHTML = `<em>$${left}</em>left this month${over.length ? ', over on ' + over.join(' and ') : ''}`;
  $('cats').innerHTML = CATS.map((c, n) => { const s = c[2] + TX.filter(t => t[2] === n).reduce((a, t) => a + t[1], 0); return `<div class="cat${s > c[1] ? ' over' : ''}"><div><span>${c[0]}</span><span>$${s} of $${c[1]}</span></div><span class="m"><i style="width:${Math.min(100, s / c[1] * 100)}%"></i></span></div>`; }).join(''); };
TX.forEach((t, i) => { $('tx' + i).onchange = e => { t[2] = +e.target.value; led(); }; });
led();

const HOME = [
  ['Lights', 'M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.8.7-1 1.3-1 2H9c0-.7-.2-1.3-1-2', ['Off', 'On'], 'Tablet to hub, to the device bridge, then to the lights'],
  ['Ceiling fan', 'M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 10c-3-7 5-8 4-3-.4 2-2 3-4 3M14 12c7-3 8 5 3 4-2-.4-3-2-3-4M12 14c3 7-5 8-4 3 .4-2 2-3 4-3M10 12c-7 3-8-5-3-4 2 .4 3 2 3 4', ['Press to start', 'Command sent'], 'Tablet to hub, then one command by radio'],
  ['Music', 'M9 18V5l11-2v13M9 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M17 16m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0', ['Paused', 'Playing'], 'Tablet to hub, to the device bridge, then to the speaker'],
  ['Thermostat', 'M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0M12 9v8', ['70° target', '72° target'], 'Tablet to hub, to an adapter, then to the thermostat'],
  ['Ad blocking', 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4', ['Paused', 'On'], 'Tablet to hub, then to every copy at once'],
  ['Timer', 'M12 13m-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 9v4l3 2M9 2h6', ['Not set', '5 seconds'], 'Tablet to hub, which keeps the timer for every screen'],
];
const hs = [1, 0, 0, 0, 1, 0];
$('tiles').innerHTML = HOME.map(h => `<button class="tile"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${h[1]}"/></svg><b>${h[0]}</b><span></span></button>`).join('');
const home = i => { [...$('tiles').children].forEach((b, n) => { b.setAttribute('aria-pressed', !!hs[n]); b.lastChild.textContent = HOME[n][2][hs[n]]; }); $('trail').textContent = i < 0 ? 'Tap a tile. You\'ll see the path it takes through the house, and this page reacts too.' : `${HOME[i][0]}: ${HOME[i][3]}.`; };

/* ---------- each tile also acts on this page for a few seconds, then everything settles back ---------- */
const fx = document.createElement('div'); fx.id = 'fx'; fx.setAttribute('aria-hidden', 'true'); document.body.append(fx);
let fxOn = -1, fxEnd = null, fxT = [], windTill = 0;
const soon = (f, ms) => fxT.push(setTimeout(f, ms));
const put = (cls, css = '', html = '') => { const e = document.createElement('div'); e.className = cls; e.style.cssText = css; e.innerHTML = html; fx.append(e); e.offsetWidth; e.classList.add('show'); return e; };
const hide = () => [...fx.children].forEach(e => { e.classList.remove('show'); setTimeout(() => e.remove(), 550); });
const torch = e => { fx.style.setProperty('--x', e.clientX + 'px'); fx.style.setProperty('--y', e.clientY + 'px'); };
const FX = [
  b => { const r = b.getBoundingClientRect(); torch({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }); put('dark'); addEventListener('pointermove', torch); return () => removeEventListener('pointermove', torch); },
  b => {
    b.classList.add('spin'); document.body.classList.add('windy'); windTill = still.matches ? 0 : performance.now() + 3600; if (windTill) run();
    for (let n = 0; n < 16; n++) soon(() => { const g = put('gust', `top:${4 + (n * 37) % 92}%;width:${90 + (n * 53) % 170}px`); setTimeout(() => g.remove(), 1200); }, n * 190);
    return () => { windTill = 0; b.classList.remove('spin'); document.body.classList.remove('windy'); };
  },
  () => { const c = ['#1b1296', '#ffd84a', '#cdbcf8', '#fff']; put('eq', '', Array.from({ length: innerWidth < 700 ? 14 : 28 }, (_, n) => `<i style="background:${c[n % 4]};--h:${.4 + (n * 7 % 12) / 20};animation-duration:${.32 + (n * 5 % 7) / 22}s"></i>`).join('')); },
  () => { put('air', `background:${hs[3] ? 'linear-gradient(#ffc27a,#ff5a3c)' : 'linear-gradient(#8fd0ff,#5b9dff)'}`); },
  () => {
    const ads = [['Download more RAM', 'Only 4 GB left at this price.', '#ffd84a', 'left:4%;top:12%', -5], ['You are visitor 1,000,000', 'So was the last person.', '#fff', 'right:5%;top:20%', 4], ['Fix your build with one weird trick', 'Compilers hate it.', '#cdbcf8', 'left:9%;bottom:9%', 3], ['Your cookies are ready', 'Accept all 312 of them.', '#ff9a6b', 'right:9%;bottom:12%', -4]];
    ads.forEach((a, n) => soon(() => put('ad', `background:${a[2]};${a[3]};--r:${a[4]}deg`, `<b>${a[0]}</b>${a[1]}`), n * 280));
  },
  () => { const c = put('count', '', '5'); for (let n = 1; n < 5; n++) soon(() => { c.textContent = 5 - n; }, n * 800); soon(() => { c.textContent = 'Time\'s up'; c.classList.add('up'); }, 4000); },
];
const LAST = [4800, 3600, 4400, 3200, 4200, 4900], REST = [...hs];
function settle() { if (fxOn < 0) return; fxT.forEach(clearTimeout); fxT = []; if (fxEnd) fxEnd(); fxEnd = null; hide(); if (fxOn !== 3) hs[fxOn] = REST[fxOn]; const i = fxOn; fxOn = -1; home(i); }
[...$('tiles').children].forEach((b, i) => { b.onclick = () => {
  const again = fxOn === i && i !== 3; settle(); if (again) return;
  hs[i] = 1 - hs[i]; fxOn = i; home(i); fxEnd = FX[i](b) || null; soon(settle, LAST[i]);
}; });
addEventListener('keydown', e => { if (e.key === 'Escape') settle(); });
home(-1);

/* ---------- the dock ---------- */
const P = [['couch', 'Couchcade', 'Couchcade'], ['home', 'Home automation', 'Home automation'], ['led', 'Pocket Ledger', 'Pocket Ledger'], ['kin', 'Kinetic Lab', 'Kinetic Lab'], ['ipl', 'IPL data', 'IPL data analysis'], ['isl', 'ISL data', 'ISL data analysis'], ['fuel', 'Fuel Cell Perusal', 'Fuel Cell Perusal']];
$('ports').innerHTML = P.map(p => `<button class="port" role="tab" id="t-${p[0]}" aria-controls="p-${p[0]}"><b></b><span>${p[1]}</span></button>`).join('');
const ports = [...$('ports').children], page = $('page');
P.forEach(p => { const e = $('p-' + p[0]); e.setAttribute('role', 'tabpanel'); e.setAttribute('aria-labelledby', 't-' + p[0]); });
let cur = 0, timers = [];
function select(i, focus) {
  cur = i;
  P.forEach((p, n) => { $('p-' + p[0]).classList.toggle('on', n === i); ports[n].setAttribute('aria-selected', n === i); ports[n].tabIndex = n === i ? 0 : -1; });
  const r = $('ports'), b = ports[i];
  if (r.scrollWidth > r.clientWidth) r.scrollTo({ left: b.offsetLeft - r.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: still.matches ? 'auto' : 'smooth' });
  if (focus) b.focus({ preventScroll: true });
}
/* Plugging in works like Windows: the first time, a device is unknown and gets its driver. After that it is remembered. */
const known = new Set(), inst = $('inst');
const later = (f, ms) => timers.push(setTimeout(f, ms));
const tally = () => { $('count').textContent = `${known.size} of ${P.length} devices installed`; };
function unknown() {
  timers.forEach(clearTimeout); timers = [];
  if (known.has(cur) || still.matches) { inst.classList.add('gone'); return; }
  inst.classList.remove('gone', 'known');
  $('iname').textContent = 'Unknown device'; $('istep').textContent = 'New hardware found'; $('stat').textContent = 'New hardware found';
  const b = $('ibar'); b.style.transition = 'none'; b.style.width = 0;
}
function install() {
  const n = P[cur][2], done = () => { known.add(cur); tally(); inst.classList.add('gone'); };
  if (known.has(cur)) { $('stat').textContent = `${n} is ready to use`; inst.classList.add('gone'); return; }
  $('stat').textContent = `Installing the driver for ${n}`;
  if (still.matches) { done(); $('stat').textContent = `${n} is ready to use`; return; }
  const b = $('ibar'); b.offsetWidth; b.style.transition = 'width .75s cubic-bezier(.3,0,.3,1)'; b.style.width = '100%';
  $('istep').textContent = 'Looking for a driver';
  later(() => { $('istep').textContent = 'Installing the driver'; }, 330);
  later(() => { inst.classList.add('known'); $('iname').textContent = n; $('istep').textContent = 'Ready to use'; $('stat').textContent = `${n} is ready to use`; }, 800);
  later(done, 1250);
}
ports.forEach((b, i) => {
  b.onclick = () => { select(i); plugIn(); };
  b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; const n = e.key === 'Home' ? 0 : e.key === 'End' ? P.length - 1 : d ? (i + d + P.length) % P.length : -1; if (n >= 0) { e.preventDefault(); select(n, true); plugIn(); } };
});

/* ---------- the cable: it is the tail of the j ---------- */
$('jay').textContent = 'ı'; $('jay').classList.add('cut');
const plug = $('plug'), live = $('live');
const pos = { x: 0, y: 0, vx: 0, vy: 0 }, bend = { x: 0, y: 0, vx: 0, vy: 0 };
let mode = 'hang', grab = null, raf = 0, seated = false, last = 0;
const at = e => { const r = e.getBoundingClientRect(), o = page.getBoundingClientRect(); return { x: r.left - o.left + r.width / 2, y: r.top - o.top, w: r.width, h: r.height, l: r.left - o.left }; };
const small = () => innerWidth <= 900;
const scale = () => small() ? .72 : 1;
function root() { const r = at($('jay')), f = parseFloat(getComputedStyle($('name')).fontSize); return { x: r.x + STEM.dx * f, y: r.y + r.h * STEM.y + .062 * f, w: f * STEM.w, f }; }
const STEM = { dx: .0085, y: .70, w: .24 };
function goal() {
  if (mode === 'drag') return grab;
  const j = root();
  if (mode === 'hang') return { x: j.x - 70 * scale(), y: j.y + 46 };
  const p = at(ports[cur].firstChild), v = at($('ports'));
  return { x: Math.max(v.l + 20, Math.min(v.l + v.w - 20, p.x)), y: p.y + p.h / 2 - 50 * scale() };
}
function draw() {
  const j = root(), s = scale(), d = Math.hypot(pos.x - j.x, pos.y - j.y);
  const top = pos.y - 12 * s, w = parseFloat(getComputedStyle(live).strokeWidth), n = j.y + j.w * 1.1, b = at($('intro')), m = innerWidth < 1180 ? Math.max(n, b.y + b.h - 6) : n;
  const k = Math.min(small() ? 74 : 120, 34 + d * .3, Math.abs(pos.x - j.x) < 70 ? Math.max(8, (top - m) * .5) : 999);
  /* the stem tapers from the letter's own width into the cable, then swings to the plug */
  live.setAttribute('d', `M${j.x} ${n - 1}V${m}C${j.x + bend.x * .3} ${m + k} ${pos.x + bend.x} ${top - k + bend.y} ${pos.x} ${top}V${top + 6}`);
  const a = j.w / 2, c = w / 2, q = j.w * .55;
  taper.setAttribute('d', `M${j.x - a} ${j.y - 2}H${j.x + a}C${j.x + a} ${j.y + q} ${j.x + c} ${n - q} ${j.x + c} ${n}H${j.x - c}C${j.x - c} ${n - q} ${j.x - a} ${j.y + q} ${j.x - a} ${j.y - 2}z`);
  dot.setAttribute('cx', j.x); dot.setAttribute('cy', j.y - .725 * j.f); dot.setAttribute('r', .128 * j.f); dot.setAttribute('fill', seated ? '#cdbcf8' : '#1b1296');
  plug.setAttribute('transform', `translate(${pos.x} ${pos.y}) rotate(${mode === 'in' && seated ? 0 : Math.max(-28, Math.min(28, pos.vx * .02))}) scale(${s})`);
  $('tip').style.display = seated ? 'none' : '';
}
const taper = document.createElementNS('http://www.w3.org/2000/svg', 'path');
taper.setAttribute('fill', '#1b1296'); live.after(taper);
const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); /* the dot of the j lights up when connected */
taper.after(dot);
function snap() { Object.assign(pos, goal(), { vx: 0, vy: 0 }); Object.assign(bend, { x: 0, y: 0, vx: 0, vy: 0 }); if (mode === 'in') seated = true; draw(); }
function tick(t) {
  const dt = Math.min(.03, (t - last) / 1000 || .016); last = t;
  const g = goal(), K = mode === 'drag' ? 900 : 150, D = mode === 'drag' ? 50 : 21;
  for (let n = 0; n < 2; n++) {
    const h = dt / 2;
    for (const a of ['x', 'y']) {
      const v = 'v' + a, lift = a === 'y' && mode === 'in' && Math.abs(g.x - pos.x) > 26 ? -26 : 0;
      const f = K * (g[a] + lift - pos[a]) - D * pos[v];
      pos[v] += f * h; pos[a] += pos[v] * h;
      bend[v] += (-90 * bend[a] - 6 * bend[v] - pos[v] * 5) * h; bend[a] += bend[v] * h;
      bend[a] = Math.max(-60, Math.min(60, bend[a]));
    }
  }
  const wind = t < windTill; if (wind) bend.vx += (900 + 700 * Math.sin(t / 160)) * dt;
  const off = Math.hypot(g.x - pos.x, g.y - pos.y);
  if (mode === 'in' && !seated && off < 3) { seated = true; install(); }
  draw();
  const calm = off < .3 && Math.abs(pos.vx) + Math.abs(pos.vy) < 2 && Math.abs(bend.x) + Math.abs(bend.y) < .5;
  raf = calm && !wind && mode !== 'drag' ? 0 : requestAnimationFrame(tick);
}
const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
function plugIn() { mode = 'in'; unknown(); ports.forEach(p => p.classList.remove('near')); if (still.matches) { snap(); install(); } else { seated = false; run(); } }
const near = () => { let b = -1, m = 120; ports.forEach((p, i) => { const q = at(p.firstChild), d = Math.hypot(q.x - pos.x, q.y - pos.y - 40); if (d < m) { m = d; b = i; } }); return b; };
let gx = 0, gy = 0;
const where = e => { const o = page.getBoundingClientRect(); return { x: e.clientX - o.left - gx, y: e.clientY - o.top - gy }; };
plug.onpointerdown = e => { e.preventDefault(); plug.setPointerCapture(e.pointerId); gx = gy = 0; const w = where(e); gx = w.x - pos.x; gy = w.y - pos.y; grab = where(e); mode = 'drag'; seated = false; plug.classList.add('drag'); run(); };
plug.onpointermove = e => { if (mode !== 'drag') return; grab = where(e); const n = near(); ports.forEach((p, i) => p.classList.toggle('near', i === n)); };
const drop = () => { if (mode !== 'drag') return; plug.classList.remove('drag'); const n = near(); if (n >= 0) select(n); plugIn(); };
plug.onpointerup = drop; plug.onpointercancel = drop;
$('ports').addEventListener('scroll', () => { if (mode === 'in') { if (seated) snap(); else run(); } }, { passive: true });

/* ---------- the same cable, down the page ---------- */
function chain() {
  const o = page.getBoundingClientRect(), dock = at($('projects')), first = small();
  const nodes = [...document.querySelectorAll('.node')].map(at), sock = at($('sock')), res = at($('research'));
  const x1 = nodes[0].l, x0 = dock.l + dock.w - (first ? 60 : 190), y0 = dock.y + dock.h - 4, x2 = sock.x;
  const turn = (xa, xb, y, r) => { const d = Math.sign(xb - xa); r = Math.min(r, Math.abs(xb - xa) / 2); return `V${y - r}Q${xa} ${y} ${xa + d * r} ${y}H${xb - d * r}Q${xb} ${y} ${xb} ${y + r}`; };
  const s = scale(), ya = y0 + (first ? 46 : 66), yb = res.y - (first ? 50 : 84), end = sock.y + sock.h / 2 - 50 * s;
  $('chain').setAttribute('d', `M${x0} ${y0}${turn(x0, x1, ya, first ? 26 : 54)}${turn(x1, x2, yb, first ? 26 : 54)}V${end - 6}`);
  $('nodes').innerHTML = nodes.map(n => `<g transform="translate(${n.l} ${n.y + 14}) scale(${first ? .54 : 1})"><rect x="-37" y="-17" width="74" height="34" rx="17" fill="#fff" stroke="#1b1296" stroke-width="6"/><rect x="-19" y="-3.5" width="38" height="7" rx="3.5" fill="#1b1296"/></g>`).join('');
  route();
  $('endplug').innerHTML = `<g transform="translate(${x2} ${end}) scale(${s})"><rect x="-9" y="-14" width="18" height="20" rx="4" fill="#1b1296"/><rect x="-26" y="0" width="52" height="52" rx="13" fill="#cdbcf8"/></g>`;
}
/* ---------- a package rides the cable as the visitor scrolls ---------- */
const pkg = $('pkg'), path = $('chain'), STEP = 10;
let table = [], stops = [], len = 0, L = 0, praf = 0, plast = 0;
const lenAt = y => { let a = 0, b = table.length - 1; while (a < b) { const m = (a + b) >> 1; table[m] < y ? a = m + 1 : b = m; } return a * STEP; };
function route() {
  len = path.getTotalLength(); table = [];
  for (let l = 0; l <= len; l += STEP) table.push(path.getPointAtLength(l).y);
  stops = [...document.querySelectorAll('.node')].map(e => lenAt(at(e).y + 14));
  move();
}
/* halfway down the window, reaching the socket when the page ends */
const aim = () => { const top = -page.getBoundingClientRect().top, end = page.offsetHeight - innerHeight; return top > end - 8 ? len : Math.min(len, lenAt(top + innerHeight * .55)); };
function place() {
  const p = path.getPointAtLength(L);
  pkg.setAttribute('transform', `translate(${p.x} ${p.y}) scale(${small() ? .62 : 1})`);
  pkg.style.opacity = len - L < 30 ? 0 : 1;
  stops.forEach((l, i) => $('nodes').children[i].firstChild.setAttribute('fill', L >= l ? '#ff6f2e' : '#fff'));
}
function ride(t) {
  const dt = Math.min(.05, (t - plast) / 1000 || .016), gap = aim() - L; plast = t;
  L += Math.sign(gap) * Math.min(Math.abs(gap) * (1 - Math.exp(-dt * 8)) + 20 * dt, Math.abs(gap));
  place();
  praf = Math.abs(aim() - L) > .5 ? requestAnimationFrame(ride) : 0;
}
function move() { if (!len) return; if (still.matches) { L = aim(); place(); } else if (!praf) { plast = performance.now(); praf = requestAnimationFrame(ride); } }
addEventListener('scroll', move, { passive: true });

const lay = () => { chain(); if (!raf) snap(); };
select(0); tally();
if (!still.matches) { inst.classList.remove('gone'); $('iname').textContent = 'No device connected'; $('istep').textContent = 'Plugging in'; }
const start = () => {
  chain(); snap();
  if (still.matches) plugIn(); else setTimeout(() => { if (mode === 'hang') plugIn(); }, 900);
  const ro = new ResizeObserver(lay); ro.observe(page); ro.observe($('screen'));
};
Promise.race([document.fonts.load('850 80px Anybody', 'Bı').then(() => document.fonts.ready), new Promise(r => setTimeout(r, 2500))]).then(start);
document.fonts.ready.then(() => { if (mode !== 'hang') lay(); });
}
