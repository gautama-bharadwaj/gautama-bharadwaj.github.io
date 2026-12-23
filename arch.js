/* How it's built: one renderer, four systems. Coordinates are on a 1060-wide board. */
{
const W = 1060;
const ARCH = {
  couch: {
    h: 440, name: 'Couchcade architecture',
    zones: [[572, 26, 476, 372, 'One Node.js process']],
    nodes: {
      tv: [12, 48, 196, 74, 'TV browser', 'Draws and plays sound'], phone: [12, 214, 196, 74, 'Phones', 'Send input, show your hand'],
      tun: [262, 350, 196, 74, 'Cloudflare Tunnel', 'Only for online play'],
      io: [592, 62, 200, 96, 'HTTP and WebSocket', 'Pages, QR codes, limits'], room: [592, 286, 200, 88, 'Rooms', 'Codes, PIN, idle clean-up'],
      ses: [840, 286, 190, 88, 'Session', 'Lobby, playing, results'], game: [840, 62, 190, 96, 'Game modules', 'Rules, 60 ticks a second'],
    },
    edges: {
      tv: [[592, 85], [208, 85]], in: [[208, 251], [510, 251], [510, 116], [592, 116]],
      t1: [[110, 288], [110, 387], [262, 387]], t2: [[458, 387], [540, 387], [540, 142], [592, 142]],
      r: [[692, 158], [692, 286]], s: [[792, 330], [840, 330]], g: [[935, 286], [935, 158]], back: [[840, 110], [792, 110]],
    },
    tags: [[300, 73, 'Snapshots of the game'], [300, 239, 'Joystick, buttons, cards']],
    flows: [
      ['Press a button', [['The phone sends only its input: a direction and two buttons, or a card choice.', 'in'], ['The room code keeps each group apart, so several parties can share a server.', 'r'], ['The session checks the phase and passes the input on.', 's'], ['The game applies its rules. Nothing is decided on a phone or the TV.', 'g'], ['A snapshot goes out and the TV draws it.', 'back,tv']]],
      ['A phone drops out', [['The phone locks or loses Wi-Fi and its socket closes.', 'in'], ['The session pauses the game if it was waiting on that player.', 'r,s'], ['The TV counts down 45 seconds for them to come back and carry on.', 'g,back,tv'], ['If they don\'t, the game moves them along, and a reload lets them rejoin later.', '@game']]],
      ['Play from anywhere', [['The server opens an outgoing tunnel, so no router ports are opened.', '-t2'], ['A remote phone reaches the same server over HTTPS.', 't1,t2'], ['A room code, a host PIN and per-address limits keep strangers out.', 'r']]],
    ],
    why: [['The server is authoritative', 'Rules run in one place. The TV only draws and phones only send input, so screens can\'t disagree.'], ['One contract for every game', 'Joining, hosting, reconnecting and results belong to the platform. A new game brings only rules, a renderer and a cover.'], ['No build step to develop', 'Plain ES modules and two runtime dependencies. One source ships as macOS, Windows and Linux downloads, npx and Docker.'], ['Bandwidth runs out first', '50 card games with 8 players each used under 1 ms of every 16 ms tick, so upload speed is the limit, not the CPU.']],
  },
  home: {
    h: 452, name: 'Home automation architecture',
    zones: [[228, 78, 266, 268, 'Home server'], [544, 78, 266, 214, 'Raspberry Pi']],
    nodes: {
      ipad: [12, 118, 160, 78, 'Wall tablet', 'Control panel'],
      hub: [248, 118, 226, 78, 'Hub', 'One API for every screen'], ha: [248, 252, 226, 74, 'Integrations', 'An adapter for each device'],
      br: [564, 118, 226, 78, 'Device bridge', 'Owns the Bluetooth link'], scr: [564, 214, 226, 62, 'Touchscreen app', 'Shares the same code'],
      radio: [866, 12, 182, 74, 'Ceiling fan', 'One-way radio'], bulb: [866, 118, 182, 78, 'Lights and music', 'Two-way'], thermo: [866, 252, 182, 74, 'Climate', 'Two-way'],
      dns: [248, 376, 542, 64, 'Network-wide ad blocking', 'Several copies, kept in sync'],
    },
    edges: { a: [[172, 157], [248, 157]], b: [[474, 157], [564, 157]], c: [[790, 157], [866, 157]], d: [[440, 118], [440, 49], [866, 49]], e: [[290, 196], [290, 252]], f: [[474, 310], [866, 310]], g: [[677, 214], [677, 196]], h: [[248, 178], [200, 178], [200, 408], [248, 408]] },
    tags: [],
    flows: [
      ['Tap a light', [['The tablet changes its tile at once and asks the hub.', 'a'], ['The hub passes the request to the service that owns that device.', 'b'], ['The bridge sends it to the light.', 'c'], ['The other screens pick up the change.', '-g']]],
      ['Start the fan', [['The tablet asks the hub.', 'a'], ['The hub sends the command once. The fan can\'t confirm it, so a retry could undo it.', 'd'], ['The screen shows what was sent, not a state it can\'t know.', '@radio']]],
      ['Set the temperature', [['The tablet sends the new target to the hub.', 'a'], ['The hub hands it to the adapter for that device.', 'e'], ['The adapter speaks the device\'s own protocol, so no screen has to.', 'f']]],
      ['Pause ad blocking', [['The tablet asks the hub for a short pause.', 'a'], ['The hub applies it to every copy together, so they never disagree.', 'h'], ['Blocking turns itself back on.', '@dns']]],
    ],
    why: [['One owner for each device', 'A single service holds each connection, and everything else goes through it. Screens never compete for a device.'], ['Don\'t claim what you can\'t know', 'Some devices can\'t report back, so no screen pretends to show their state, and commands are never repeated.'], ['No single point of failure', 'The part the whole network depends on runs in several copies. Settings change in one place and are copied to the rest.'], ['Many screens, one codebase', 'Every screen runs the same logic for weather, scores and timers, so a fix reaches all of them.']],
  },
  led: {
    h: 392, name: 'Pocket Ledger architecture',
    zones: [[480, 26, 392, 354, 'Cloud']],
    nodes: {
      bank: [12, 150, 160, 78, 'Transactions', 'Read-only source'], job: [232, 150, 190, 78, 'Scheduled pipeline', 'Sort, test, deploy'],
      page: [500, 62, 186, 74, 'Web app', 'Static page and data'], api: [500, 176, 186, 74, 'Edits API', 'Checks every version'], db: [500, 290, 186, 74, 'Database', 'Edits, rules, history'],
      gate: [738, 62, 114, 188, 'Login', 'Every request'], user: [916, 118, 132, 78, 'Phone, laptop', 'Runs the maths'],
    },
    edges: { a: [[172, 189], [232, 189]], b: [[374, 150], [374, 99], [500, 99]], c: [[686, 99], [738, 99]], c2: [[852, 140], [916, 140]], d: [[916, 174], [852, 174]], d2: [[738, 213], [686, 213]], e: [[593, 250], [593, 290]], r: [[500, 213], [422, 213]] },
    tags: [],
    flows: [
      ['Every morning', [['The pipeline pulls new transactions.', 'a'], ['It sorts them into categories, then tests the budget maths before going on.', '@job'], ['If the tests pass, it deploys a new version.', 'b'], ['The dashboard opens after login, and works out every total in the browser.', 'c,c2']]],
      ['Correct a category', [['The totals change on screen immediately.', '@user'], ['The edit passes the login check and reaches the API.', 'd,d2'], ['If another device saved something newer, the edit is refused instead of overwriting it.', '@api'], ['It is saved with an undo log, and every device sees it.', 'e']]],
      ['Tap Refresh', [['The button calls the API, never the data source.', 'd,d2'], ['The API starts the same pipeline that runs each morning.', 'r'], ['A new version deploys and the open app reloads itself.', 'b,c,c2']]],
    ],
    why: [['Code and data stay apart', 'The code can be reviewed and backed up like any project without exposing any data.'], ['Two implementations, one answer', 'Totals are computed in the pipeline and in the browser. Tests compare them and stop the deploy if they differ.'], ['Stale screens can\'t win', 'Each budget save says which version it was based on, so an old tab can\'t undo a newer change.'], ['One way to deploy', 'The morning run and the Refresh button use the same pipeline, so both get the same checks.']],
  },
  kin: {
    h: 392, name: 'Kinetic Lab architecture',
    zones: [[214, 26, 650, 354, 'Python package, on a laptop or in GitHub Actions']],
    nodes: {
      api: [12, 164, 150, 78, 'Strava API', 'Activities, runs'], sync: [234, 164, 164, 78, 'Sync', 'New activities only'], parse: [234, 290, 164, 74, 'Workout parser', 'Text into sets'],
      db: [452, 164, 164, 78, 'SQLite', 'Activities and sets'], enc: [452, 290, 164, 74, 'Encrypted cache', 'Between runs'],
      an: [674, 164, 170, 78, 'Analysis', 'pandas: PRs, streaks'], loc: [916, 70, 132, 78, 'Local app', 'Flask'], pub: [916, 254, 132, 78, 'Public page', 'GitHub Pages'],
    },
    edges: { a: [[162, 203], [234, 203]], b: [[398, 203], [452, 203]], c: [[616, 203], [674, 203]], d: [[844, 184], [886, 184], [886, 109], [916, 109]], e: [[844, 222], [886, 222], [886, 293], [916, 293]], p: [[316, 242], [316, 290]], q: [[398, 327], [425, 327], [425, 222], [452, 222]], x: [[534, 242], [534, 290]] },
    tags: [],
    flows: [
      ['Daily update', [['The job restores its encrypted database from the last run.', '-x'], ['It asks Strava only for new activities, plus three days of overlap to catch edits.', 'a,b'], ['Records, streaks and muscle balance are recalculated.', 'c'], ['Titles and activity ids are stripped, and a static page is published.', 'e'], ['The database is encrypted and saved for tomorrow.', 'x']]],
      ['Log a gym session', [['A lifting app posts the workout to Strava as plain text.', 'a'], ['The parser turns that text into exercises, weights and reps.', 'p'], ['Each set is stored and compared with every earlier one.', 'q,c']]],
      ['Run it yourself', [['The same package syncs to a database on your laptop.', 'a,b'], ['A local app reads it in read-only mode.', 'c,d']]],
    ],
    why: [['Built around rate limits', 'Syncing is incremental and can stop halfway. The next run picks up what is still missing.'], ['State without a server', 'The free runner forgets everything, so the database travels between runs in an encrypted cache.'], ['Privacy at the edges', 'GPS data is dropped before anything is stored, and titles are replaced before anything is published.'], ['One analysis, two front ends', 'The local app and the public page render the same numbers from the same code.']],
  },
};
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const line = p => { let d = `M${p[0]}`; for (let i = 1; i < p.length - 1; i++) { const [x, y] = p[i], f = q => { const l = Math.hypot(q[0] - x, q[1] - y), k = Math.min(16, l / 2) / l; return [x + (q[0] - x) * k, y + (q[1] - y) * k]; }; d += `L${f(p[i - 1])}Q${x},${y} ${f(p[i + 1])}`; } return d + `L${p[p.length - 1]}`; };
for (const key in ARCH) {
  const A = ARCH[key], panel = document.getElementById('p-' + key), box = document.createElement('div');
  box.className = 'arch'; box.hidden = true;
  box.innerHTML = `<div class="flows" role="group" aria-label="Follow a request">${A.flows.map(f => `<button>${f[0]}</button>`).join('')}</div>
  <div class="board" tabindex="0" role="region" aria-label="${A.name}, scrolls sideways on small screens"><svg viewBox="0 0 ${W} ${A.h}" role="img" aria-label="${A.name}">
  ${A.zones.map(z => `<rect class="zone" x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" rx="20"/><text class="zt" x="${z[0] + 20}" y="${z[1] + 25}">${z[4]}</text>`).join('')}
  ${Object.entries(A.edges).map(([k, p]) => `<path class="edge" data-e="${k}" d="${line(p)}"/>`).join('')}
  ${A.tags.map(t => `<text class="tag" x="${t[0]}" y="${t[1]}">${t[2]}</text>`).join('')}
  ${Object.entries(A.nodes).map(([k, n]) => `<g class="nd" data-n="${k}"><rect x="${n[0]}" y="${n[1]}" width="${n[2]}" height="${n[3]}" rx="13"/><text class="nt" x="${n[0] + n[2] / 2}" y="${n[1] + n[3] / 2 - 4}">${n[4]}</text><text class="ns" x="${n[0] + n[2] / 2}" y="${n[1] + n[3] / 2 + 17}">${n[5]}</text></g>`).join('')}
  <g class="pk"><rect x="-13" y="-12" width="26" height="24" rx="5"/><path d="M-13-3H13M0-12V-3"/></g></svg></div>
  <ol class="steps" aria-live="polite"></ol>
  <h4>Decisions behind it</h4><dl class="why">${A.why.map(w => `<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('')}</dl>`;
  panel.append(box);
  const svg = box.querySelector('svg'), pk = box.querySelector('.pk'), board = box.querySelector('.board'), ol = box.querySelector('ol'), btns = [...box.querySelectorAll('.flows button')];
  const E = k => svg.querySelector(`[data-e="${k}"]`), N = k => svg.querySelector(`[data-n="${k}"]`);
  let run = 0;
  /* the nodes a path touches light up with it */
  const touch = k => { const p = A.edges[k]; for (const q of [p[0], p[p.length - 1]]) for (const n in A.nodes) { const [x, y, w, h] = A.nodes[n]; if (q[0] >= x - 1 && q[0] <= x + w + 1 && q[1] >= y - 1 && q[1] <= y + h + 1) N(n).classList.add('on'); } };
  const light = s => s.split(',').forEach(k => { if (k[0] === '@') N(k.slice(1)).classList.add('on'); else { const e = k.replace('-', ''); E(e).classList.add('on'); touch(e); } });
  const glide = (k, me) => new Promise(done => {
    const back = k[0] === '-', p = E(k.replace('-', '')), len = p.getTotalLength(), ms = Math.max(420, len * 1.7), t0 = performance.now();
    pk.style.opacity = 1;
    const go = t => { if (me !== run) return done(); let u = Math.min(1, Math.max(0, (t - t0) / ms)); const v = 1 - (1 - u) ** 3, q = p.getPointAtLength(len * (back ? 1 - v : v)); pk.setAttribute('transform', `translate(${q.x} ${q.y})`); if (board.scrollWidth > board.clientWidth) board.scrollLeft = q.x / W * svg.clientWidth - board.clientWidth / 2; u < 1 ? requestAnimationFrame(go) : done(); };
    go(t0);
  });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function play(i) {
    const me = ++run, steps = A.flows[i][1];
    btns.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    svg.querySelectorAll('.on').forEach(e => e.classList.remove('on')); pk.style.opacity = 0;
    ol.innerHTML = steps.map(s => `<li>${s[0]}</li>`).join('');
    for (let n = 0; n < steps.length; n++) {
      if (me !== run) return;
      ol.children[n].classList.add('on');
      const parts = steps[n][1].split(',');
      if (calm.matches) { light(steps[n][1]); continue; }
      for (const k of parts) { if (k[0] === '@') light(k); else { await glide(k, me); if (me !== run) return; light(k); } }
      await wait(650);
    }
    if (me === run) pk.style.opacity = 0;
  }
  btns.forEach((b, i) => { b.onclick = () => play(i); });
  const seg = panel.querySelector('.seg'), set = on => { panel.classList.toggle('built', on); box.hidden = !on; [...seg.children].forEach((b, n) => b.setAttribute('aria-pressed', !!n === on)); if (on) play(0); else run++; };
  seg.children[0].onclick = () => set(false); seg.children[1].onclick = () => set(true);
}
}
