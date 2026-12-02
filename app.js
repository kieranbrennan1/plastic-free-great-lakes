// Plastic-Free Great Lakes Challenge: a working prototype.
// No server needed for data: everything is saved in this browser (localStorage).
// The live quiz links the teacher's screen to students two ways: other tabs on the same computer
// (BroadcastChannel) and other phones and laptops (PeerJS: a direct WebRTC link; PeerJS's free
// public server only introduces the devices). Scores and schools stay saved on the teacher's browser.

import { WEEKS } from './content.js';

const KEY = 'pfgl-v1';
const QUESTION_SECONDS = 20;
const LB_POINTS = 10000; // collection points per verified pound
const BONUS = 1000; // weekly bonus (per student) for the top collector
const app = document.getElementById('app');

// ---------- tiny helpers ----------
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const fmt1 = (n) => (Math.round(n * 10) / 10).toLocaleString('en-US');
const uid = () => Math.random().toString(36).slice(2, 9);
const LETTERS = ['A', 'B', 'C', 'D'];

const LOGO = () => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 32 32');
  s.innerHTML =
    '<circle cx="16" cy="16" r="16" fill="#1f5673"/><path d="M5 18c3-2 5-2 8 0s5 2 8 0 5-2 6-1" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M5 23c3-2 5-2 8 0s5 2 8 0 5-2 6-1" stroke="#9cc3d8" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="22" cy="10" r="3" fill="#ba0c2f"/>';
  return s;
};
const TROPHY = () => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('width', '28');
  s.setAttribute('height', '28');
  s.innerHTML =
    '<path d="M7 4h10v4a5 5 0 0 1-10 0V4Z M7 6H4a3 3 0 0 0 3 4 M17 6h3a3 3 0 0 1-3 4 M12 13v4 M8 20h8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  return s;
};

// ---------- saved data ----------
function seed() {
  const schools = [
    { id: 's1', name: 'Lakeshore Middle School', city: 'Sandusky', students: 24 },
    { id: 's2', name: 'Maumee Bay Junior High', city: 'Toledo', students: 61 },
    { id: 's3', name: 'North Coast Academy', city: 'Cleveland', students: 38 },
    { id: 's4', name: 'Marblehead Elementary', city: 'Marblehead', students: 17 },
    { id: 's5', name: 'Western Reserve High School', city: 'Huron', students: 45 },
    { id: 's6', name: 'Harbor View STEM School', city: 'Port Clinton', students: 29 },
  ];
  // [quiz points per student, pounds collected] for weeks 1 and 2
  const past = {
    s1: [
      [2650, 9.5],
      [2890, 3.1],
    ],
    s2: [
      [2410, 21.0],
      [2380, 5.9],
    ],
    s3: [
      [3020, 10.2],
      [2760, 4.4],
    ],
    s4: [
      [2210, 8.8],
      [2950, 2.2],
    ],
    s5: [
      [2580, 12.6],
      [2470, 7.8],
    ],
    s6: [
      [2890, 9.0],
      [3110, 3.3],
    ],
  };
  const quiz = {};
  const collect = {};
  for (const s of schools) {
    quiz[s.id] = {};
    collect[s.id] = {};
    past[s.id].forEach(([ps, lbs], i) => {
      quiz[s.id][i + 1] = ps * s.students;
      collect[s.id][i + 1] = { lbs, by: 'Sample teacher' };
    });
  }
  // week 3 is under way: a few schools have already played
  quiz.s3[3] = 2840 * 38;
  quiz.s5[3] = 2510 * 45;
  collect.s2[3] = { lbs: 6.4, by: 'Sample teacher' };
  return { week: 3, schools, quiz, collect, mySchool: null };
}
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (d?.schools) return d;
  } catch {}
  return seed();
}
let db = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(db));
save();
window.addEventListener('storage', (e) => {
  if (e.key === KEY) {
    db = load();
    if (!location.hash.startsWith('#/host') && !location.hash.startsWith('#/play')) route();
  }
});
const school = (id) => db.schools.find((s) => s.id === id);

// ---------- scoring ----------
// Points per student, so a class of 17 can beat a class of 61.
function standings(weeks) {
  const rows = db.schools.map((s) => ({ s, quiz: 0, coll: 0, bonus: 0, lbs: 0 }));
  for (const w of weeks) {
    let top = null;
    for (const r of rows) {
      const q = db.quiz[r.s.id]?.[w] || 0;
      const c = db.collect[r.s.id]?.[w];
      r.quiz += q / r.s.students;
      if (c) {
        r.coll += (c.lbs * LB_POINTS) / r.s.students;
        r.lbs += c.lbs;
        const per = c.lbs / r.s.students;
        if (!top || per > top.per) top = { r, per };
      }
    }
    if (top) top.r.bonus += BONUS;
  }
  for (const r of rows) r.total = r.quiz + r.coll + r.bonus;
  return rows.sort((a, b) => b.total - a.total);
}
const seasonWeeks = () => Array.from({ length: db.week }, (_, i) => i + 1);

// ---------- page frame ----------
function frame(active, ...content) {
  const link = (href, text, id) => h('a', { href, class: active === id ? 'on' : null }, text);
  return [
    h(
      'header',
      { class: 'bar' },
      h('a', { class: 'brand', href: '#/' }, LOGO(), 'Plastic-Free Great Lakes'),
      h('nav', {}, link('#/teacher', 'Teacher', 'teacher'), link('#/play', 'Join a game', 'play'), link('#/standings', 'Standings', 'standings')),
    ),
    ...content,
    h(
      'footer',
      { class: 'foot' },
      h('span', {}, 'A student concept for Ohio Sea Grant and Stone Lab · ENGLISH 3304 · Sample schools and scores'),
      h(
        'button',
        {
          onclick: () => {
            if (confirm('Reset all sample schools and scores?')) {
              db = seed();
              save();
              location.hash = '#/';
              route();
            }
          },
        },
        'Reset sample data',
      ),
    ),
  ];
}

// ---------- home ----------
function home() {
  const wk = WEEKS[db.week - 1];
  const top = standings(seasonWeeks())[0];
  const step = (n, title, text) => h('div', { class: 'step' }, h('div', { class: 'num' }, n), h('b', {}, title), h('p', {}, text));
  return frame(
    'home',
    h(
      'section',
      { class: 'hero' },
      h(
        'div',
        { class: 'hero-in' },
        h('div', { class: 'eyebrow', style: 'color:#f5b7c2' }, `Week ${db.week} of 12 · Grades 5–12`),
        h('h1', {}, 'Learn about Lake Erie. Collect plastic. Win a trip to Stone Lab.'),
        h(
          'p',
          {},
          'Every week your class gets a short lesson, a live quiz and a plastic to collect. Points go to your school, and the top school wins a field trip.',
        ),
        h(
          'div',
          { class: 'row' },
          h('a', { class: 'btn red big', href: '#/teacher' }, "I'm a teacher"),
          h('a', { class: 'btn ghost big', href: '#/play' }, 'Join a game'),
        ),
      ),
      h('span', { class: 'photo-credit' }, 'Put-in-Bay harbor, home of Stone Lab · Photo: Eoghanacht, CC0'),
    ),
    h(
      'main',
      {},
      h(
        'div',
        { class: 'steps' },
        step(1, 'Learn', 'A 10-minute lesson on plastic and Lake Erie, ready to put on the board.'),
        step(2, 'Play', 'A live quiz on every student’s screen. Right and fast answers earn the most points.'),
        step(3, 'Collect', `This week: ${wk.collect.toLowerCase()}. Teachers weigh and check every pound.`),
        step(4, 'Climb', 'Points are counted per student, so small schools compete fairly with big ones.'),
      ),
      h(
        'div',
        { class: 'leader' },
        h('div', { class: 'trophy' }, TROPHY()),
        h(
          'div',
          { class: 'grow' },
          h('span', { class: 'small' }, 'Leading the race for the Stone Lab field trip'),
          h('b', {}, top.s.name),
          h('span', { class: 'small' }, `${top.s.city} · ${fmt(top.total)} points per student`),
        ),
        h('a', { class: 'btn ghost', href: '#/standings' }, 'See standings'),
      ),
    ),
  );
}

// ---------- teacher ----------
let selWeek = null;
function teacher() {
  const me = school(db.mySchool);
  if (!me) return frame('teacher', h('main', {}, registerCard()));
  if (selWeek == null) selWeek = db.week;
  const rows = standings(seasonWeeks());
  const rank = rows.findIndex((r) => r.s.id === me.id) + 1;
  const mine = rows[rank - 1];

  const strip = h(
    'div',
    { class: 'weeks' },
    WEEKS.map((w, i) => {
      const n = i + 1;
      const cls = ['wk', n < db.week ? 'past' : n === db.week ? 'now' : 'later', n === selWeek ? 'sel' : ''].join(' ');
      return h(
        'button',
        {
          class: cls,
          title: w.topic,
          onclick: () => {
            selWeek = n;
            route();
          },
        },
        n,
        h('small', {}, n < db.week ? 'Done' : n === db.week ? 'Now' : 'Later'),
      );
    }),
  );

  return frame(
    'teacher',
    h(
      'main',
      {},
      h(
        'div',
        { class: 'row pagehead' },
        h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, `${me.city} · ${me.students} students taking part`), h('h1', {}, me.name)),
        h(
          'select',
          {
            style: 'width:auto',
            onchange: (e) => {
              db.mySchool = e.target.value === 'new' ? null : e.target.value;
              save();
              route();
            },
          },
          db.schools.map((s) => h('option', { value: s.id, selected: s.id === me.id }, s.name)),
          h('option', { value: 'new' }, '+ Register a new school'),
        ),
      ),
      h(
        'div',
        { class: 'row', style: 'gap:14px' },
        stat('Place', `${rank} of ${rows.length}`),
        stat('Points per student', fmt(mine.total)),
        stat('Plastic collected', `${fmt1(mine.lbs)} lb`),
      ),
      strip,
      weekPanel(me, selWeek),
    ),
  );
}
const stat = (label, value) => h('div', { class: 'stat grow' }, h('div', { class: 'stat-label' }, label), h('div', { class: 'stat-value' }, value));

function registerCard() {
  let name, city, students;
  const err = h('p', { class: 'muted small' });
  return h(
    'div',
    { class: 'card', style: 'max-width:560px;margin:0 auto' },
    h('div', { class: 'eyebrow' }, 'Teachers'),
    h('h1', { style: 'font-size:30px;font-weight:800' }, 'Sign your school up'),
    h('p', { class: 'muted' }, 'Free for grades 5–12. Runs for 12 weeks.'),
    h('label', {}, 'Your school'),
    db.schools.length
      ? h(
          'select',
          {
            onchange: (e) => {
              if (e.target.value) {
                db.mySchool = e.target.value;
                save();
                route();
              }
            },
          },
          h('option', { value: '' }, 'Already signed up? Pick your school'),
          db.schools.map((s) => h('option', { value: s.id }, `${s.name} (${s.city})`)),
        )
      : null,
    h('label', {}, 'New school name'),
    (name = h('input', { type: 'text', placeholder: 'e.g. Bay View Middle School' })),
    h('label', {}, 'City'),
    (city = h('input', { type: 'text', placeholder: 'e.g. Sandusky' })),
    h('label', {}, 'Students taking part'),
    (students = h('input', { type: 'number', min: '1', placeholder: 'e.g. 25' })),
    h('p', { class: 'muted small' }, 'Scores are divided by this number so schools of every size compete fairly.'),
    err,
    h(
      'button',
      {
        class: 'btn red',
        onclick: () => {
          const n = Number(students.value);
          if (!name.value.trim() || !city.value.trim() || !(n >= 1)) {
            err.textContent = 'Fill in all three to sign up.';
            return;
          }
          const s = { id: uid(), name: name.value.trim(), city: city.value.trim(), students: Math.round(n) };
          db.schools.push(s);
          db.quiz[s.id] = {};
          db.collect[s.id] = {};
          db.mySchool = s.id;
          save();
          route();
        },
      },
      'Sign up',
    ),
  );
}

function weekPanel(me, n) {
  const w = WEEKS[n - 1];
  const open = n <= db.week;
  const played = db.quiz[me.id]?.[n];
  const logged = db.collect[me.id]?.[n];

  const quizCard = h(
    'div',
    { class: 'card' },
    h('div', { class: 'eyebrow' }, `Week ${n} lesson and quiz`),
    h('h2', { style: 'font-size:24px;margin-bottom:8px' }, w.topic),
    h('p', { class: 'muted' }, `${w.lesson.length} short slides, then a ${w.quiz.length}-question live quiz.`),
    h(
      'div',
      { class: 'row' },
      h('a', { class: 'btn ghost', href: `#/lesson/${n}` }, 'Teach the lesson'),
      open
        ? h('a', { class: 'btn red', href: `#/host/${n}` }, played ? 'Play again' : 'Host the quiz')
        : h('button', { class: 'btn', disabled: true }, `Opens in week ${n}`),
    ),
    played ? h('div', { class: 'done-note' }, `Played: ${fmt(played / me.students)} points per student. Playing again keeps your best score.`) : null,
  );

  let lbs, by, ok;
  const err = h('p', { class: 'small', style: 'color:var(--scarlet);min-height:18px;margin:8px 0 0' });
  const collectCard = h(
    'div',
    { class: 'card' },
    h('div', { class: 'eyebrow' }, `Week ${n} collection`),
    h('h2', { style: 'font-size:24px;margin-bottom:8px' }, w.collect),
    h('p', { class: 'muted' }, w.collectNote),
    logged
      ? h(
          'div',
          { class: 'done-note' },
          `Logged: ${fmt1(logged.lbs)} lb, checked by ${logged.by} (${fmt((logged.lbs * LB_POINTS) / me.students)} points per student).`,
        )
      : null,
    open
      ? h(
          'div',
          {},
          h('label', {}, logged ? 'Change the weight (pounds)' : 'Weight on the scale (pounds)'),
          (lbs = h('input', { type: 'number', min: '0', step: '0.1', placeholder: 'e.g. 8.5', value: logged ? logged.lbs : null })),
          h('label', {}, 'Checked by (staff member)'),
          (by = h('input', { type: 'text', placeholder: 'e.g. Ms. Rivera', value: logged ? logged.by : null })),
          h(
            'label',
            { class: 'check' },
            (ok = h('input', { type: 'checkbox' })),
            'Collected safely with gloves, all items clean and empty, and it goes to recycling after weighing.',
          ),
          err,
          h(
            'button',
            {
              class: 'btn',
              onclick: () => {
                const v = Number(lbs.value);
                if (!(v > 0)) return (err.textContent = 'Enter the weight in pounds.');
                if (!by.value.trim()) return (err.textContent = 'Add the staff member who checked it.');
                if (!ok.checked) return (err.textContent = 'Tick the safety box to log it.');
                db.collect[me.id] = db.collect[me.id] || {};
                db.collect[me.id][n] = { lbs: Math.round(v * 10) / 10, by: by.value.trim() };
                save();
                route();
              },
            },
            'Log the weigh-in',
          ),
          h(
            'ul',
            { class: 'rules' },
            h('li', {}, 'Collect plastic that is already used. Never buy new plastic to win points.'),
            h('li', {}, 'A staff member weighs and checks every collection.'),
          ),
        )
      : h('p', { class: 'muted small' }, `Weigh-ins open in week ${n}.`),
  );
  return h('div', { class: 'grid2' }, quizCard, collectCard);
}

// ---------- lesson slides ----------
function lesson(n) {
  const w = WEEKS[n - 1];
  let i = 0;
  const body = h('div', { class: 'stage-body' });
  const draw = () => {
    body.replaceChildren();
    const [title, text] = w.lesson[i];
    body.append(
      h('div', { class: 'slide' }, h('div', { class: 'eyebrow' }, `Week ${n} · ${w.topic}`), h('h2', {}, title), h('p', {}, text)),
      h(
        'div',
        { class: 'dots' },
        w.lesson.map((_, k) => h('span', { class: k === i ? 'on' : null })),
      ),
      h(
        'div',
        { class: 'row' },
        i > 0 ? h('button', { class: 'btn ghost', onclick: () => go(-1) }, 'Back') : null,
        i < w.lesson.length - 1
          ? h('button', { class: 'btn ghost big', onclick: () => go(1) }, 'Next')
          : h('a', { class: 'btn red big', href: `#/host/${n}` }, 'Start the quiz'),
      ),
    );
  };
  const go = (d) => {
    i = Math.max(0, Math.min(w.lesson.length - 1, i + d));
    draw();
  };
  onKey = (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };
  draw();
  return [
    h(
      'div',
      { class: 'stage' },
      h(
        'div',
        { class: 'stage-top' },
        h('a', { href: '#/teacher' }, '← Back to teacher'),
        h('span', { class: 'grow' }),
        h('span', { class: 'pill' }, `Lesson · Week ${n}`),
      ),
      body,
    ),
  ];
}

// ---------- game link ----------
const peerId = (pin) => `pfgl-game-${pin}`;
function hostLink(pin, onMsg, onReady) {
  const bc = new BroadcastChannel(`pfgl-${pin}`);
  const conns = new Set();
  let seq = 0;
  let peer = null;
  bc.onmessage = ({ data }) => onMsg(data);
  if (window.Peer) {
    peer = new window.Peer(peerId(pin), { debug: 0 });
    peer.on('open', () => onReady(true));
    peer.on('error', () => onReady(false));
    peer.on('connection', (c) => {
      conns.add(c);
      c.on('data', onMsg);
      c.on('close', () => conns.delete(c));
    });
  } else setTimeout(() => onReady(false));
  const link = {
    send(m) {
      const msg = { ...m, seq: ++seq };
      bc.postMessage(msg);
      for (const c of conns) if (c.open) c.send(msg);
    },
    close() {
      link.send({ t: 'closed' });
      setTimeout(() => {
        bc.close();
        peer?.destroy();
      }, 300);
    },
  };
  return link;
}
function playerLink(pin, onMsg) {
  const bc = new BroadcastChannel(`pfgl-${pin}`);
  let last = 0;
  let peer = null;
  let conn = null;
  const queue = [];
  // the same message can arrive both ways on one computer: handle it once
  const got = (m) => {
    if (m?.seq) {
      if (m.seq <= last) return;
      last = m.seq;
    }
    onMsg(m);
  };
  bc.onmessage = ({ data }) => got(data);
  if (window.Peer) {
    peer = new window.Peer({ debug: 0 });
    peer.on('open', () => {
      conn = peer.connect(peerId(pin), { reliable: true });
      conn.on('open', () => queue.splice(0).forEach((m) => conn.send(m)));
      conn.on('data', got);
    });
    peer.on('error', () => {});
  }
  return {
    send(m) {
      bc.postMessage(m);
      if (conn?.open) conn.send(m);
      else queue.push(m);
    },
    close() {
      bc.close();
      peer?.destroy();
    },
  };
}

// ---------- live quiz: teacher's screen ----------
const BOT_NAMES = [
  'Ava',
  'Liam',
  'Mia',
  'Noah',
  'Zoe',
  'Eli',
  'Maya',
  'Leo',
  'Ivy',
  'Owen',
  'Nora',
  'Jack',
  'Lila',
  'Sam',
  'Ruby',
  'Max',
  'Cora',
  'Ben',
  'Aria',
  'Finn',
];
let cleanup = () => {};
let onKey = null;

function host(n) {
  const me = school(db.mySchool);
  if (!me) {
    location.hash = '#/teacher';
    return [];
  }
  const w = WEEKS[n - 1];
  const pin = String(Math.floor(100000 + Math.random() * 900000));
  let online = null; // true once other devices can join
  const seenJoins = new Set();
  const ch = hostLink(
    pin,
    (m) => onMsg(m),
    (ok) => {
      online = ok;
      if (stage === 'lobby') draw();
    },
  );
  const players = new Map(); // name -> { score, bot, answer, ms, gain }
  const timers = [];
  let stage = 'lobby';
  let qi = -1;
  let qStart = 0;
  let tick = null;

  cleanup = () => {
    ch.close();
    timers.forEach(clearTimeout);
    clearInterval(tick);
  };

  const body = h('div', { class: 'stage-body' });
  const top = h('span', { class: 'pill' }, `Week ${n} quiz`);
  const send = (m) => ch.send(m);
  const ranked = () => [...players.entries()].map(([name, p]) => ({ name, ...p })).sort((a, b) => b.score - a.score);

  function onMsg(m) {
    if (m?.t === 'join') {
      if (seenJoins.has(m.id)) return;
      seenJoins.add(m.id);
      if (stage !== 'lobby') return send({ t: 'reject', id: m.id, why: 'This game already started.' });
      let name = m.name.slice(0, 16);
      let k = 2;
      while (players.has(name)) name = `${m.name.slice(0, 13)} ${k++}`;
      players.set(name, { score: 0, bot: false });
      send({ t: 'welcome', id: m.id, name, school: me.name });
      draw();
    }
    if (m?.t === 'ans' && stage === 'question') answer(m.name, m.choice);
  }

  function answer(name, choice) {
    const p = players.get(name);
    if (!p || p.answer != null) return;
    p.answer = choice;
    p.ms = performance.now() - qStart;
    const done = [...players.values()].filter((x) => x.answer != null).length;
    const counter = body.querySelector('.answered');
    if (counter) counter.textContent = `${done} of ${players.size} answered`;
    if (done === players.size) reveal();
  }

  function addBots() {
    const free = BOT_NAMES.filter((b) => !players.has(b));
    free.slice(0, 20).forEach((b) => players.set(b, { score: 0, bot: true }));
    draw();
  }

  function ask() {
    qi++;
    stage = 'question';
    const q = w.quiz[qi];
    for (const p of players.values()) {
      p.answer = null;
      p.gain = 0;
    }
    qStart = performance.now();
    send({ t: 'q', i: qi, n: w.quiz.length, q: q.q, options: q.options });
    // sample students answer at random times; about 7 in 10 get it right
    for (const [name, p] of players) {
      if (!p.bot) continue;
      const right = Math.random() < 0.7;
      const choice = right ? q.answer : [0, 1, 2, 3].filter((x) => x !== q.answer)[Math.floor(Math.random() * 3)];
      timers.push(setTimeout(() => answer(name, choice), 1500 + Math.random() * 12000));
    }
    draw();
    clearInterval(tick);
    tick = setInterval(() => {
      if (performance.now() - qStart >= QUESTION_SECONDS * 1000) reveal();
    }, 200);
  }

  function reveal() {
    if (stage !== 'question') return;
    clearInterval(tick);
    timers.forEach(clearTimeout);
    timers.length = 0;
    stage = 'reveal';
    const q = w.quiz[qi];
    for (const p of players.values()) {
      if (p.answer === q.answer) {
        p.gain = Math.round(1000 * (1 - Math.min(p.ms, QUESTION_SECONDS * 1000) / (QUESTION_SECONDS * 1000) / 2));
        p.score += p.gain;
      }
    }
    const r = ranked();
    send({
      t: 'reveal',
      answer: q.answer,
      why: q.why,
      results: Object.fromEntries(r.map((p, k) => [p.name, { right: p.answer === q.answer, gain: p.gain, score: p.score, rank: k + 1 }])),
    });
    draw();
  }

  function finish() {
    stage = 'final';
    const total = ranked().reduce((s, p) => s + p.score, 0);
    db = load();
    db.quiz[me.id] = db.quiz[me.id] || {};
    db.quiz[me.id][n] = Math.max(db.quiz[me.id][n] || 0, total);
    save();
    send({ t: 'end', results: Object.fromEntries(ranked().map((p, k) => [p.name, { score: p.score, rank: k + 1 }])) });
    draw(total);
  }

  function draw(total) {
    body.replaceChildren();
    if (stage === 'lobby') {
      const url = `${location.origin}${location.pathname}#/play`;
      const site = `${location.host}${location.pathname}`.replace(/\/(index\.html)?$/, '');
      body.append(
        h('div', { class: 'pill' }, w.topic),
        h('p', { style: 'font-size:20px;margin:22px 0 0' }, 'Students: go to ', h('b', {}, site), ', tap ', h('b', {}, 'Join a game'), ' and type this PIN'),
        h('div', { class: 'pin' }, pin.replace(/(\d{3})(\d{3})/, '$1 $2')),
        h(
          'p',
          { class: 'small', style: 'opacity:.7;margin:0' },
          online === null ? 'Connecting…' : online ? 'Phones, tablets and laptops can join.' : 'No internet link right now: students can join from tabs on this computer.',
        ),
        h(
          'div',
          { class: 'joined' },
          players.size ? [...players.keys()].map((nm) => h('span', {}, nm)) : h('p', { style: 'opacity:.75' }, 'Waiting for students to join…'),
        ),
        h(
          'div',
          { class: 'row' },
          h('button', { class: 'btn red big', disabled: !players.size, onclick: ask }, `Start with ${players.size} student${players.size === 1 ? '' : 's'}`),
          h(
            'button',
            {
              class: 'btn ghost',
              onclick: () => window.open(url, '_blank'),
            },
            'Open a student screen',
          ),
          h('button', { class: 'linkbtn', style: 'color:#fff', onclick: addBots }, 'Fill with a sample class'),
        ),
      );
    }
    if (stage === 'question' || stage === 'reveal') {
      const q = w.quiz[qi];
      const counts = [0, 0, 0, 0];
      for (const p of players.values()) if (p.answer != null) counts[p.answer]++;
      const done = counts.reduce((a, b) => a + b, 0);
      top.textContent = `Question ${qi + 1} of ${w.quiz.length}`;
      const bar = h('i', { style: stage === 'question' ? `animation: shrink ${QUESTION_SECONDS}s linear forwards` : 'transform:scaleX(0)' });
      body.append(
        h('div', { class: 'timer' }, bar),
        h('div', { class: 'question' }, q.q),
        h(
          'div',
          { class: 'tiles' },
          q.options.map((o, k) =>
            h(
              'div',
              { class: `tile t${k} ${stage === 'reveal' ? (k === q.answer ? 'right' : 'faded') : ''}` },
              h('span', { class: 'letter' }, LETTERS[k]),
              o,
              stage === 'reveal' ? h('span', { class: 'count' }, counts[k]) : null,
            ),
          ),
        ),
        ...(stage === 'question'
          ? [h('div', { class: 'answered' }, `${done} of ${players.size} answered`)]
          : [
              h('div', { class: 'why' }, q.why),
              h(
                'div',
                { class: 'row', style: 'margin-top:24px' },
                h('button', { class: 'btn ghost big', onclick: () => ((stage = 'board'), draw()) }, 'Scores'),
              ),
            ]),
      );
    }
    if (stage === 'board') {
      const last = qi === w.quiz.length - 1;
      body.append(
        h('h2', { style: 'font-size:38px;font-weight:800' }, 'Top 5'),
        h(
          'div',
          { class: 'board' },
          ranked()
            .slice(0, 5)
            .map((p, k) => h('div', {}, h('span', {}, `${k + 1}. ${p.name}`), h('span', {}, fmt(p.score)))),
        ),
        h('button', { class: 'btn red big', onclick: last ? finish : ask }, last ? 'Final results' : 'Next question'),
      );
    }
    if (stage === 'final') {
      top.textContent = 'Final results';
      const r = ranked();
      const spot = (p, place, height, color) =>
        p
          ? h(
              'div',
              {},
              h('div', { class: 'who' }, p.name),
              h('div', { class: 'pts' }, fmt(p.score)),
              h('div', { class: 'block', style: `height:${height}px;background:${color}` }, place),
            )
          : h('div', {});
      body.append(
        h('h2', { style: 'font-size:38px;font-weight:800' }, 'Podium'),
        h('div', { class: 'podium' }, spot(r[1], 2, 130, '#2f6f9a'), spot(r[0], 1, 180, 'var(--gold)'), spot(r[2], 3, 100, 'var(--scarlet)')),
        h(
          'p',
          { style: 'font-size:20px' },
          `Class total ${fmt(total)} points. `,
          h('b', {}, `${fmt(total / me.students)} points per student`),
          ` go to ${me.name}.`,
        ),
        h(
          'div',
          { class: 'row' },
          h('a', { class: 'btn red big', href: '#/standings' }, 'See standings'),
          h('a', { class: 'btn ghost big', href: '#/teacher' }, 'Back to teacher'),
        ),
      );
    }
  }

  draw();
  return [
    h(
      'div',
      { class: 'stage' },
      h('div', { class: 'stage-top' }, h('a', { href: '#/teacher' }, '← Leave game'), h('span', { class: 'grow' }), top, h('span', { class: 'pill' }, me.name)),
      body,
    ),
  ];
}

// ---------- live quiz: student's screen ----------
function play() {
  const body = h('div', { class: 'stage-body' });
  let ch = null;
  let myName = null;
  let total = 0;
  cleanup = () => ch?.close();

  function joinScreen(msg = '') {
    let pinIn, nameIn;
    const err = h('div', { class: 'err' }, msg);
    body.replaceChildren(
      h(
        'div',
        { class: 'phone' },
        h('div', { class: 'big-msg' }, 'Join a game'),
        h('p', { style: 'opacity:.8;margin-top:0' }, 'Type the PIN on your teacher’s screen.'),
        (pinIn = h('input', { type: 'text', inputmode: 'numeric', placeholder: 'Game PIN', maxlength: '7' })),
        (nameIn = h('input', { type: 'text', placeholder: 'Your first name', maxlength: '16' })),
        err,
        h(
          'button',
          {
            class: 'btn red big',
            style: 'width:100%',
            onclick: () => {
              const pin = pinIn.value.replace(/\D/g, '');
              const name = nameIn.value.trim();
              if (pin.length !== 6 || !name) return (err.textContent = 'Enter the 6-digit PIN and your first name.');
              connect(pin, name);
            },
          },
          'Join',
        ),
      ),
    );
    pinIn.focus();
  }

  function connect(pin, name) {
    ch?.close();
    const id = uid();
    wait('Joining…', 'Finding your teacher’s game.');
    const fail = setTimeout(() => joinScreen('No game found with that PIN. Check the number on the big screen.'), window.Peer ? 9000 : 1500);
    ch = playerLink(pin, (m) => {
      if (m.t === 'welcome' && m.id === id) {
        clearTimeout(fail);
        myName = m.name;
        wait(`You’re in, ${myName}!`, `Playing for ${m.school}. Watch the big screen.`);
      }
      if (m.t === 'reject' && m.id === id) {
        clearTimeout(fail);
        joinScreen(m.why);
      }
      if (!myName) return;
      if (m.t === 'q') question(m);
      if (m.t === 'reveal') result(m.results[myName], m.why);
      if (m.t === 'end') {
        const r = m.results[myName];
        wait(`You finished #${r.rank}`, `${fmt(r.score)} points for your school. Nice work!`);
      }
      if (m.t === 'closed') joinScreen('The teacher ended the game.');
    });
    ch.send({ t: 'join', id, name });
  }

  function wait(big, small) {
    body.replaceChildren(
      h(
        'div',
        { class: 'phone' },
        h('div', { class: 'big-msg' }, big),
        h('p', { style: 'font-size:18px;opacity:.85' }, small),
        total ? h('div', { class: 'pill' }, `${fmt(total)} points`) : null,
      ),
    );
  }

  function question(m) {
    body.replaceChildren(
      h(
        'div',
        { class: 'phone' },
        h('div', { class: 'pill' }, `Question ${m.i + 1} of ${m.n}`),
        h('p', { style: 'font-size:18px;font-weight:700' }, m.q),
        h(
          'div',
          { class: 'tiles' },
          m.options.map((o, k) =>
            h(
              'button',
              {
                class: `tile t${k}`,
                onclick: () => {
                  ch.send({ t: 'ans', name: myName, choice: k });
                  wait('Answer in!', 'Waiting for everyone else…');
                },
              },
              h('span', { class: 'letter' }, LETTERS[k]),
              o,
            ),
          ),
        ),
      ),
    );
  }

  function result(r, why) {
    if (!r) return;
    total = r.score;
    body.replaceChildren(
      h(
        'div',
        { class: 'phone' },
        h('div', { class: `big-msg ${r.right ? 'result-good' : 'result-bad'}` }, r.right ? `Correct! +${fmt(r.gain)}` : 'Not this time'),
        h('p', { style: 'font-size:17px;opacity:.9' }, why),
        h('div', { class: 'pill' }, `${fmt(r.score)} points · #${r.rank}`),
      ),
    );
  }

  joinScreen();
  return [h('div', { class: 'stage' }, h('div', { class: 'stage-top' }, h('a', { href: '#/' }, '← Plastic-Free Great Lakes')), body)];
}

// ---------- standings ----------
let view = 'season';
function standingsPage() {
  const weeks = view === 'season' ? seasonWeeks() : [Number(view)];
  const rows = standings(weeks);
  const label = view === 'season' ? `Season so far (weeks 1–${db.week})` : `Week ${view}`;
  const pick = h(
    'select',
    {
      style: 'width:auto',
      onchange: (e) => {
        view = e.target.value;
        route();
      },
    },
    h('option', { value: 'season', selected: view === 'season' }, `Season so far (weeks 1–${db.week})`),
    seasonWeeks().map((w) => h('option', { value: String(w), selected: view === String(w) }, `Week ${w}: ${WEEKS[w - 1].collect}`)),
  );
  const leader = rows[0];
  return frame(
    'standings',
    h(
      'main',
      {},
      h('div', { class: 'row pagehead' }, h('div', { class: 'grow' }, h('div', { class: 'eyebrow' }, label), h('h1', {}, 'Standings')), pick),
      h(
        'div',
        { class: 'leader' },
        h('div', { class: 'trophy' }, TROPHY()),
        h(
          'div',
          { class: 'grow' },
          h('span', { class: 'small' }, view === 'season' ? 'In line for the Stone Lab field trip after week 12' : `Top school in week ${view}`),
          h('b', {}, leader.s.name),
          h('span', { class: 'small' }, `${leader.s.city} · ${fmt(leader.total)} points per student`),
        ),
        h('button', { class: 'btn ghost', onclick: () => downloadPost(rows, label) }, 'Download social post'),
      ),
      h(
        'div',
        { class: 'card', style: 'padding:8px 12px' },
        h(
          'table',
          {},
          h(
            'thead',
            {},
            h(
              'tr',
              {},
              h('th', {}, '#'),
              h('th', {}, 'School'),
              h('th', {}, 'Quiz'),
              h('th', {}, 'Plastic'),
              h('th', {}, 'Collection'),
              h('th', {}, 'Top-collector bonus'),
              h('th', {}, 'Total'),
            ),
          ),
          h(
            'tbody',
            {},
            rows.map((r, k) =>
              h(
                'tr',
                { class: r.s.id === db.mySchool ? 'mine' : null },
                h('td', { class: 'rank' }, k + 1),
                h('td', {}, h('div', { class: 'school-name' }, r.s.name), h('div', { class: 'muted small' }, `${r.s.city} · ${r.s.students} students`)),
                h('td', {}, fmt(r.quiz)),
                h('td', {}, `${fmt1(r.lbs)} lb`),
                h('td', {}, fmt(r.coll)),
                h('td', {}, r.bonus ? `+${fmt(r.bonus)}` : '–'),
                h('td', { class: 'total' }, fmt(r.total)),
              ),
            ),
          ),
        ),
      ),
      h(
        'div',
        { class: 'how' },
        h('div', {}, h('b', {}, 'Quiz'), 'Every point the class scores in the live quiz, divided by the students taking part.'),
        h(
          'div',
          {},
          h('b', {}, 'Collection'),
          `${fmt(LB_POINTS)} points for each pound a staff member weighs and checks, divided by the students taking part.`,
        ),
        h('div', {}, h('b', {}, 'Top-collector bonus'), `+${BONUS} each week for the school that collects the most pounds per student.`),
      ),
    ),
  );
}

// 1080 x 1080 image for OSG/SL's Instagram, Facebook and X
async function downloadPost(rows, label) {
  const c = document.createElement('canvas');
  c.width = c.height = 1080;
  const x = c.getContext('2d');
  await document.fonts.ready;
  const img = new Image();
  img.src = 'lake.jpg';
  await img.decode().catch(() => {});
  x.fillStyle = '#143b50';
  x.fillRect(0, 0, 1080, 1080);
  if (img.naturalWidth) {
    const r = Math.max(1080 / img.naturalWidth, 380 / img.naturalHeight);
    x.drawImage(img, (1080 - img.naturalWidth * r) / 2, (380 - img.naturalHeight * r) / 2, img.naturalWidth * r, img.naturalHeight * r);
  }
  const g = x.createLinearGradient(0, 120, 0, 380);
  g.addColorStop(0, 'rgba(20,59,80,0)');
  g.addColorStop(1, 'rgba(20,59,80,1)');
  x.fillStyle = g;
  x.fillRect(0, 0, 1080, 380);
  x.fillStyle = '#f5b7c2';
  x.font = '700 30px Montserrat, sans-serif';
  x.fillText(label.toUpperCase(), 70, 300);
  x.fillStyle = '#fff';
  x.font = '800 64px Montserrat, sans-serif';
  x.fillText('Plastic-Free Great Lakes', 70, 360);
  rows.slice(0, 5).forEach((r, k) => {
    const y = 430 + k * 112;
    x.fillStyle = k === 0 ? '#c98a0b' : 'rgba(255,255,255,0.1)';
    x.beginPath();
    x.roundRect(70, y, 940, 92, 16);
    x.fill();
    x.fillStyle = '#fff';
    x.font = '800 44px Montserrat, sans-serif';
    x.fillText(String(k + 1), 100, y + 62);
    x.font = '700 34px Montserrat, sans-serif';
    x.fillText(r.s.name, 170, y + 46);
    x.font = '500 24px Montserrat, sans-serif';
    x.fillText(r.s.city, 170, y + 76);
    x.font = '800 36px Montserrat, sans-serif';
    x.textAlign = 'right';
    x.fillText(fmt(r.total), 980, y + 58);
    x.textAlign = 'left';
  });
  x.fillStyle = 'rgba(255,255,255,0.75)';
  x.font = '600 24px Montserrat, sans-serif';
  x.fillText('Points per student · Top school wins a field trip to Stone Lab', 70, 1030);
  const a = document.createElement('a');
  a.download = `plastic-free-great-lakes-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.png`;
  a.href = c.toDataURL('image/png');
  a.click();
}

// ---------- router ----------
function route() {
  cleanup();
  cleanup = () => {};
  onKey = null;
  const [, page, arg] = location.hash.split('/');
  const n = Math.min(12, Math.max(1, Number(arg) || db.week));
  let view;
  if (page === 'teacher') view = teacher();
  else if (page === 'lesson') view = lesson(n);
  else if (page === 'host') view = host(n);
  else if (page === 'play') view = play();
  else if (page === 'standings') view = standingsPage();
  else view = home();
  app.replaceChildren(...view);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
window.addEventListener('keydown', (e) => onKey?.(e));
route();
