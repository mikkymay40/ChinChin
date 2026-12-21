/* Little Wonder World — app */
{
const { SUBJ, TOPICS, R, pick, shuffle } = DATA;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = s => String(s ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const dkey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const GN = g => `ป.${g}`;
const SUB = Object.fromEntries(SUBJ.map(s => [s.id, s]));
const ic = (n, c) => ART.icon(n, c || 'ico');
const MASCOT = { thai: 'bunny', math: 'bear', eng: 'cat', sci: 'chick', soc: 'fox' };
const TICON = { 'm-count': 't:12', 'm-compare': 'scale', 'm-add': 't:+', 'm-sub': 't:−', 'm-pattern': 'puzzle', 'm-shape': 'shapes', 'm-money': 'coin', 'm-mul': 't:×', 'm-div': 't:÷', 'm-clock': 'clock', 'm-word': 'book', 'm-place': 't:100', 'm-frac': 'pie', 'm-area': 'ruler', 'm-dec': 't:0.5', 'm-pct': 't:%', 'm-eq': 't:x=?', 'm-ooo': 't:( )', 'm-gcd': 't:÷×',
  't-cons': 't:ก', 't-vowel': 't:า', 't-picword': 'flower', 't-tone': 't:่ ้', 't-anto': 't:↔', 't-rhyme': 'music', 't-class': 'tag', 't-sentence': 'blocks', 't-read': 'book', 't-spell': 'pencil', 't-idiom': 'chat', 't-royal': 'crown',
  'e-abc': 't:Aa', 'e-vocab': 'apple', 'e-color': 'palette', 'e-num': 't:10', 'e-listen': 'speaker', 'e-spell': 'blocks', 'e-opp': 't:⇄', 'e-gram': 'pencil', 'e-sent': 'chat',
  's-living': 'leaf', 's-sense': 'eye', 's-plant': 'flower', 's-animal': 'paw', 's-food': 'apple', 's-body': 'heart', 's-matter': 'drop', 's-earth': 'globe', 's-planet': 'planet', 's-energy': 'bulb',
  'o-thai': 'flag', 'o-good': 'kid', 'o-holiday': 'calendar', 'o-map': 'compass', 'o-money': 'piggy', 'o-region': 'map', 'o-history': 'castle', 'o-asean': 'globe' };
const SUBC = { thai: '#ddf1ff', math: '#fff0b8', eng: '#e4f2d8', sci: '#fbe1e9', soc: '#e8ddf8' };
const tIcon = t => ic(TICON[t.id] || 'star', 'ico tic');

/* ---------- state ---------- */
const KEY = 'lww-v1';
const fresh = () => ({ v: 1, setup: false, name: '', pet: 'fox', grade: 1, stars: 0, coins: 30, lv: {}, stat: {}, days: {}, diff: {},
  mission: { date: '', lv: 0, correct: 0, subj: [], game: 0, fed: 0, claimed: false },
  stickers: [], care: { full: 80, happy: 80, t: Date.now(), owned: [], wear: [], fed: 0 }, gallery: [], games: 0, exams: [], sound: true, goal: 20, total: 0,
  voice: { style: 'kid', slow: false, auto: null, cheer: true, th: '', en: '' } });
let S = fresh();
const load = (o) => { if (o && typeof o === 'object') S = Object.assign(fresh(), o, { care: Object.assign(fresh().care, o.care || {}), mission: Object.assign(fresh().mission, o.mission || {}), voice: Object.assign(fresh().voice, o.voice || {}) }); };
try { const raw = localStorage.getItem(KEY); if (raw) load(JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const STICKERS = [['🦄', 'ยูนิคอร์น'], ['🌈', 'สายรุ้ง'], ['🍩', 'โดนัท'], ['🚀', 'จรวด'], ['🐳', 'วาฬ'], ['🌻', 'ทานตะวัน'], ['🧁', 'คัพเค้ก'], ['🦖', 'ไดโนเสาร์'], ['🎠', 'ม้าหมุน'], ['🐙', 'ปลาหมึก'], ['🍉', 'แตงโม'], ['🪐', 'ดาวเสาร์'], ['🦋', 'ผีเสื้อ'], ['🎈', 'ลูกโป่ง'], ['🐼', 'แพนด้า'], ['🍓', 'สตรอว์เบอร์รี'], ['🦕', 'คอยาว'], ['🎨', 'จานสี'], ['🐧', 'เพนกวิน'], ['🌙', 'พระจันทร์'], ['🦁', 'สิงโต'], ['🍦', 'ไอศกรีม'], ['🐢', 'เต่าน้อย'], ['🏰', 'ปราสาท'], ['🦉', 'นกฮูก'], ['🎁', 'กล่องของขวัญ'], ['🐬', 'โลมา'], ['🌟', 'ดาวประกาย'], ['🐝', 'ผึ้งน้อย'], ['👑', 'มงกุฎ']];
const subjCorrect = id => Object.entries(S.stat).filter(([t]) => TOPICS[t]?.subj === id).reduce((a, [, v]) => a + v.c, 0);
const BADGES = [
  ['flag', 'นักผจญภัยมือใหม่', 'ผ่านด่านแรก', () => Object.keys(S.lv).length >= 1],
  ['t:ก', 'หนอนหนังสือ', 'ตอบภาษาไทยถูก 50 ข้อ', () => subjCorrect('thai') >= 50],
  ['t:123', 'ยอดนักคิดเลข', 'ตอบคณิตถูก 50 ข้อ', () => subjCorrect('math') >= 50],
  ['t:ABC', 'English Star', 'ตอบอังกฤษถูก 50 ข้อ', () => subjCorrect('eng') >= 50],
  ['flask', 'นักวิทย์น้อย', 'ตอบวิทย์ถูก 50 ข้อ', () => subjCorrect('sci') >= 50],
  ['globe', 'พลเมืองดี', 'ตอบสังคมถูก 50 ข้อ', () => subjCorrect('soc') >= 50],
  ['t:100', 'ร้อยข้อ', 'ตอบถูกรวม 100 ข้อ', () => S.total >= 100],
  ['trophy', 'ห้าร้อยข้อ', 'ตอบถูกรวม 500 ข้อ', () => S.total >= 500],
  ['fire', 'ไฟลุก 3 วัน', 'เรียนติดกัน 3 วัน', () => streak() >= 3],
  ['rocket', 'ไฟลุก 7 วัน', 'เรียนติดกัน 7 วัน', () => streak() >= 7],
  ['star', 'นักล่าดาว', 'สะสมดาว 50 ดวง', () => S.stars >= 50],
  ['book', 'นักสะสม', 'มีสติกเกอร์ 10 แผ่น', () => S.stickers.length >= 10],
  ['heart', 'เพื่อนรักสัตว์', 'ให้อาหารสัตว์เลี้ยง 10 ครั้ง', () => S.care.fed >= 10],
  ['palette', 'ศิลปินน้อย', 'บันทึกภาพวาด 1 ภาพ', () => S.gallery.length >= 1],
  ['paper', 'พร้อมสอบ', 'ทำข้อสอบจำลองครบ 1 ชุด', () => S.exams.length >= 1],
  ['game', 'เซียนเกม', 'เล่นมินิเกม 5 ครั้ง', () => S.games >= 5]
];
const haveBadge = new Set(BADGES.filter(b => b[3]()).map(b => b[1]));
function checkBadges() {
  for (const b of BADGES) if (!haveBadge.has(b[1]) && b[3]()) { haveBadge.add(b[1]); toast(`ได้เหรียญตรา “${b[1]}”`, b[0]); }
}
function streak() {
  let n = 0; const d = new Date();
  if (!S.days[dkey(d)]) d.setDate(d.getDate() - 1);
  while (S.days[dkey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function mission() {
  if (S.mission.date !== dkey()) S.mission = { date: dkey(), lv: 0, correct: 0, subj: [], game: 0, fed: 0, claimed: false };
  return S.mission;
}
const MISSIONS = () => [['book', 'ผ่านแบบฝึก 3 ด่าน', 3, m => m.lv], ['check', `ตอบถูก ${S.goal} ข้อ`, S.goal, m => m.correct], ['rainbow', 'ฝึก 3 วิชาที่ต่างกัน', 3, m => m.subj.length], ['game', 'เล่นมินิเกม 1 ครั้ง', 1, m => m.game], ['apple', 'ให้อาหารสัตว์เลี้ยง', 1, m => m.fed]];
const missionsDone = () => { const m = mission(); return MISSIONS().filter(x => x[3](m) >= x[2]).length; };
function grantSticker() {
  const left = STICKERS.filter(s => !S.stickers.includes(s[0]));
  if (!left.length) { S.coins += 10; return null; }
  const s = left[0]; S.stickers.push(s[0]); return s;
}
function careTick() {
  const c = S.care, h = (Date.now() - c.t) / 36e5;
  if (h > 0.02) { c.full = Math.max(0, c.full - h * 4); c.happy = Math.max(0, c.happy - h * 3); c.t = Date.now(); }
  return c;
}
const petMood = () => { const c = careTick(); return c.full < 25 || c.happy < 25 ? 'sad' : c.happy > 70 ? 'joy' : 'happy'; };

/* ---------- sound, speech, effects ---------- */
let AC;
function tone(seq) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    let t = AC.currentTime;
    for (const [f, d, type] of seq) {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.18, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .05); t += d * .75;
    }
  } catch (e) {}
}
const SFX = { ok: () => tone([[660, .12], [880, .18]]), no: () => tone([[300, .18, 'triangle'], [240, .25, 'triangle']]), tap: () => tone([[520, .06]]), win: () => tone([[523, .14], [659, .14], [784, .14], [1046, .3]]), pop: () => tone([[900, .07], [1200, .06]]) };
/* voice: the device's own speech voices, tuned to sound like a bright, friendly child */
const canSay = 'speechSynthesis' in window;
let VOICES = [];
const loadVoices = () => { try { VOICES = speechSynthesis.getVoices() || []; } catch (e) {} };
if (canSay) { loadVoices(); try { speechSynthesis.addEventListener('voiceschanged', loadVoices); } catch (e) {} }
const VSTYLE = { kid: { p: 1.6, r: .95, n: 'เสียงเด็กน่ารัก' }, sis: { p: 1.25, r: .95, n: 'เสียงพี่สาวใจดี' }, calm: { p: 1, r: .92, n: 'เสียงปกติ' } };
const vLang = v => v.lang.replace('_', '-').toLowerCase();
const voicesFor = lg => VOICES.filter(v => vLang(v).startsWith(lg));
function pickVoice(lg) {
  const vs = voicesFor(lg), want = S.voice[lg];
  if (want) { const v = vs.find(v => v.name === want); if (v) return v; }
  const sc = v => { const n = v.name; let k = 0;
    if (/female|woman|girl|หญิง|kanya|premwadee|narisa|achara|samantha|karen|moira|tessa|zira|aria|jenny|ava|allison|susan|serena|libby|sonia|emma|ana\b/i.test(n)) k += 4;
    if (/natural|neural|enhanced|premium|online/i.test(n)) k += 3;
    if (/google/i.test(n)) k += 2;
    if (/\b(male|man)\b|pattara|niwat|daniel|fred|alex|david|mark|guy|ryan|thomas/i.test(n) && !/female/i.test(n)) k -= 5;
    if (lg === 'en' && /en-us/.test(vLang(v))) k += 1;
    return k; };
  return vs.slice().sort((a, b) => sc(b) - sc(a))[0];
}
const autoRead = () => S.voice.auto === null ? S.grade <= 2 : S.voice.auto;
function say(t, l, o = {}) {
  if (!canSay || !t) return;
  try {
    const lg = (l || (/[\u0E00-\u0E7F]/.test(t) ? 'th-TH' : 'en-US')).slice(0, 2).toLowerCase();
    const st = VSTYLE[S.voice.style] || VSTYLE.kid;
    const u = new SpeechSynthesisUtterance(t);
    u.lang = lg === 'th' ? 'th-TH' : 'en-US';
    u.pitch = st.p; u.rate = st.r * (S.voice.slow ? .78 : 1) * (lg === 'en' ? .9 : 1); u.volume = 1;
    const v = pickVoice(lg); if (v) u.voice = v;
    const el = document.querySelector('.tutor .critter, .guide .critter');
    u.onstart = () => el?.classList.add('talk'); u.onend = u.onerror = () => el?.classList.remove('talk');
    if (!o.queue) speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch (e) {}
}
/* turn a question into words a child hears clearly */
function speakable(h) {
  return strip(String(h || '').replace(/<span class="frac"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, ' เศษ $1 ส่วน $2 '))
    .replace(/_{2,}|\?(?=\s|$)/g, m => m[0] === '_' ? ' ช่องว่าง ' : m)
    .replace(/×/g, ' คูณ ').replace(/÷/g, ' หาร ').replace(/−/g, ' ลบ ').replace(/\+/g, ' บวก ').replace(/=/g, ' เท่ากับ ').replace(/[“”"]/g, ' ');
}
function readQ(q) {
  let t = speakable(q.p);
  if (q.v && /class="eq"/.test(q.v)) t += ' ' + speakable(q.v).replace(/\?/g, ' เท่าไร ');
  say(t, /[\u0E00-\u0E7F]/.test(t) ? 'th-TH' : 'en-US');
  if (q.say && !/passage/.test(q.v || '')) say(q.say.t, q.say.l, { queue: 1 });
}
function confetti(n = 60) {
  const box = document.createElement('div'); box.className = 'conf';
  const cols = ['#ff8fa3', '#ffd84a', '#7cc4ff', '#8fd694', '#c8b6ff', '#ffb86b'];
  box.innerHTML = Array.from({ length: n }, () => `<i style="left:${R(0, 100)}%;background:${pick(cols)};animation-delay:${Math.random() * .4}s;animation-duration:${1.2 + Math.random()}s"></i>`).join('');
  document.body.append(box); setTimeout(() => box.remove(), 2600);
}
function toast(msg, sym = 'star') {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `${ART.ICONS[sym] || sym.startsWith('t:') ? ic(sym, 'ico big') : `<span style="font-size:28px">${sym}</span>`}${esc(msg)}`;
  document.body.append(t); setTimeout(() => t.remove(), 2800);
}

/* ---------- chrome ---------- */
function stats() {
  $('#stats').innerHTML = `<span class="chip" title="ดาว">${ic('star')} ${S.stars}</span><span class="chip" title="เหรียญ">${ic('coin')} ${S.coins}</span><span class="chip" title="เรียนติดกัน">${ic('fire')} ${streak()}</span><span class="chip">${GN(S.grade)}</span>`;
  $('#logo-pet').innerHTML = ART.critter(S.pet, { acc: S.care.wear });
}
const V = $('#view');
const ROUTES = { home, games, pet, rewards, me, art, exam, parent };
SUBJ.forEach(s => ROUTES[s.id] = () => world(s.id));
let cleanup = null;
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  closePlay(true);
  SHEET.className = 'sheet'; document.body.style.overflow = '';
  document.querySelectorAll('.modal').forEach(m => { if (!m.querySelector('#setup-name')) m.remove(); });
  const v = (location.hash || '#home').slice(1);
  const fn = ROUTES[v] || home;
  document.querySelectorAll('nav.tabs a').forEach(a => a.classList.toggle('on', a.dataset.v === (ROUTES[v] ? v : 'home') || (a.dataset.v === 'home' && SUB[v])));
  stats(); fn(); window.scrollTo(0, 0);
  if (!S.setup) setup();
}
addEventListener('hashchange', route);
{ const NI = { home: 'house', games: 'game', pet: 'paw', rewards: 'trophy', me: 'kid' };
  document.querySelectorAll('nav.tabs a[data-v]').forEach(a => { const sv = a.querySelector('svg'); if (sv) sv.outerHTML = ic(NI[a.dataset.v] || 'star', 'ico nav-i'); }); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); route(); } });
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };

/* ---------- setup ---------- */
function petPicker(sel) {
  return Object.entries(ART.PETS).map(([k, p]) => `<button type="button" data-pet="${k}" class="${k === sel ? 'on' : ''}" aria-pressed="${k === sel}">${ART.critter(k)}${p.name}</button>`).join('');
}
function gradePicker(sel) { return [1, 2, 3, 4, 5, 6].map(g => `<button type="button" data-g="${g}" class="${g === sel ? 'on' : ''}">${GN(g)}</button>`).join(''); }
function setup() {
  if ($('.modal')) return;
  const m = document.createElement('div'); m.className = 'modal';
  let pet = S.pet, g = S.grade;
  m.innerHTML = `<div class="card"><h2 class="row">${ic('rainbow', 'ico big')} ยินดีต้อนรับสู่ Little Wonder World!</h2>
    <label>ชื่อเล่นของหนู<input type="text" id="setup-name" maxlength="16" placeholder="เช่น น้องข้าวหอม" value="${esc(S.name)}"></label>
    <div><b>เลือกเพื่อนคู่ใจ</b><div class="pets" id="sp">${petPicker(pet)}</div></div>
    <div><b>เรียนชั้นไหน</b><div class="gsel" id="sg">${gradePicker(g)}</div></div>
    <button class="btn" id="start">ออกผจญภัยกันเลย!</button></div>`;
  document.body.append(m);
  m.querySelector('#sp').onclick = e => { const b = e.target.closest('[data-pet]'); if (!b) return; pet = b.dataset.pet; m.querySelector('#sp').innerHTML = petPicker(pet); SFX.tap(); };
  m.querySelector('#sg').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; g = +b.dataset.g; m.querySelector('#sg').innerHTML = gradePicker(g); SFX.tap(); };
  m.querySelector('#start').onclick = () => { S.name = m.querySelector('#setup-name').value.trim() || 'นักผจญภัย'; S.pet = pet; S.grade = g; S.setup = true; save(); m.remove(); SFX.win(); route(); };
}

/* ---------- home ---------- */
function islandMini(s) {
  const O = ART.OL;
  return `<svg class="isl" viewBox="-70 -60 140 140" aria-hidden="true"><ellipse cx="0" cy="66" rx="40" ry="6" fill="#0001"/>
    <path d="M-60 0 Q-50 50 -10 64 Q0 80 10 64 Q50 50 60 0Z" fill="#d7a878" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-40 24 q8 6 16 0M10 34 q8 6 16 0" fill="none" stroke="#b98757" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="0" cy="0" rx="62" ry="16" fill="#9ee09f" stroke="${O}" stroke-width="3"/>
    <circle cx="-42" cy="-12" r="11" fill="#6cc97a" stroke="${O}" stroke-width="3"/><circle cx="46" cy="-8" r="8" fill="#ffd1dc" stroke="${O}" stroke-width="3"/><circle cx="46" cy="-8" r="3" fill="#ffd84d"/>
    <rect x="-24" y="-52" width="48" height="44" rx="14" fill="#fff" stroke="${O}" stroke-width="3"/>
    <text x="0" y="-21" text-anchor="middle" font-size="${s.mark.length > 2 ? 17 : 24}" font-weight="700" fill="var(--${s.id}-i)" font-family="Mali,sans-serif">${s.mark}</text>
    ${ART.sparkle(-56, -40, 7, '#ffd84d')}${ART.sparkle(56, -46, 5, '#fff')}</svg>`;
}
const topicsFor = (sid, g) => SUB[sid].topics.filter(t => g >= t.g[0] && g <= t.g[1]);
const starsIn = (sid, g) => { let got = 0, max = 0; for (const t of topicsFor(sid, g)) for (let d = 1; d <= 3; d++) { max += 3; got += S.lv[`${t.id}:${g}:${d}`] || 0; } return [got, max]; };
function home() {
  const m = mission(), done = missionsDone(), all = MISSIONS().length;
  V.innerHTML = `
  <section class="hero"><img class="hero-img" src="img/scene-meadow.webp" alt="เพื่อนๆ กระต่าย หมี แมว ลูกเจี๊ยบ และจิ้งจอก โบกมือทักทายหน้าโรงเรียนปราสาท" width="1280" height="960">
    <div class="hi"><div class="wrap"><div class="bubble"><h1>สวัสดี ${esc(S.name)}! ${ic('rainbow', 'ico big')}</h1><p>วันนี้เราจะไปผจญภัยที่ไหนกันดี?</p></div></div></div>
  </section>
  <div class="wrap">
    <section class="sec"><div class="card mission">
      <div class="row"><h3 style="flex:1">ภารกิจวันนี้</h3><span class="chip" style="background:var(--okbg);color:var(--ok)">${done}/${all} สำเร็จ</span></div>
      <div class="mbar"><i style="width:${done / all * 100}%"></i></div>
      <div class="mlist">${MISSIONS().map(([e, t, goal, f]) => { const v = Math.min(goal, f(m)); return `<div class="mitem ${v >= goal ? 'done' : ''}"><span class="tick">${ic(v >= goal ? 'check' : e)}</span>${t}<span class="n">${v}/${goal}</span></div>`; }).join('')}</div>
      ${done === all && !m.claimed ? `<button class="btn chestbtn" id="chest">${ic('chest', 'ico big')} เปิดหีบสมบัติ!</button>` : m.claimed ? `<p class="mute">เปิดหีบสมบัติวันนี้แล้ว พรุ่งนี้มาใหม่นะ ✨</p>` : `<p class="mute row">${ic('chest', 'ico big')} ทำอีก ${all - done} ภารกิจ รับหีบสมบัติ!</p>`}
    </div></section>
    <section class="sec"><h2>เลือกโลกที่อยากสำรวจ</h2><img class="banner map" src="img/scene-map.webp" alt="แผนที่เกาะลอยฟ้าแห่งการเรียนรู้" width="1280" height="960" loading="lazy">
      <div class="worlds">${SUBJ.map(s => { const [got, max] = starsIn(s.id, S.grade); return `<a class="world w-${s.id}" href="#${s.id}"><span class="wpic">${islandMini(s)}<span class="wm">${ART.critter(MASCOT[s.id])}</span></span><b>${s.name}</b><small>${s.sub}</small><span class="pp">⭐ ${got}/${max}</span></a>`; }).join('')}</div>
    </section>
    <section class="sec"><h2>สถานที่พิเศษ</h2>
      <div class="places">
        <a class="place" href="#pet"><span class="pic" style="background:var(--sci)">${ART.critter(S.pet, { mood: petMood(), acc: S.care.wear })}</span>ห้องสัตว์เลี้ยง<small>ให้อาหาร แต่งตัว</small></a>
        <a class="place" href="#art"><span class="pic" style="background:var(--math)">${ic('palette', 'ico pic-i')}</span>ห้องศิลปะ<small>ระบายสี วาดภาพ</small></a>
        <a class="place" href="#games"><span class="pic" style="background:var(--thai)">${ic('balloon', 'ico pic-i')}</span>มินิเกม<small>เล่นสนุก ได้เหรียญ</small></a>
        <a class="place" href="#exam"><span class="pic" style="background:var(--eng)">${ic('paper', 'ico pic-i')}</span>ห้องสอบจำลอง<small>ข้อสอบ ${GN(S.grade)}</small></a>
        <a class="place" href="#parent"><span class="pic" style="background:var(--soc)">${ic('family', 'ico pic-i')}</span>มุมผู้ปกครอง<small>ดูพัฒนาการ</small></a>
      </div>
    </section>
  </div>`;
  $('.hero .critter')?.setAttribute('aria-hidden', 'true');
  const c = $('#chest');
  if (c) c.onclick = () => { m.claimed = true; S.coins += 30; const s = grantSticker(); save(); SFX.win(); confetti(); toast(s ? `ได้ 30 เหรียญ และสติกเกอร์ ${s[1]}!` : 'ได้ 30 เหรียญ!', s ? s[0] : 'coin'); checkBadges(); home(); stats(); };
}

/* ---------- world ---------- */
function world(sid) {
  const s = SUB[sid], g = S.grade, ts = topicsFor(sid, g);
  const done = ts.filter(t => S.lv[`${t.id}:${g}:1`]).length, bossOpen = done >= Math.ceil(ts.length / 2), bossSt = S.lv[`boss-${sid}:${g}:3`] || 0;
  const st = n => `<span class="st">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;
  V.innerHTML = `
  <section class="wband deco" style="background:var(--${sid})"><div class="wrap wtop">
    <div class="wtxt"><div class="row"><span class="wmark" style="color:var(--${sid}-i)">${s.mark}</span><h1 style="color:var(--${sid}-i)">${s.name}</h1></div>
    <p style="margin-top:8px">${s.sub} · แต่ละบทมี 3 ด่าน ผ่านด่านง่ายเพื่อเปิดด่านถัดไป</p></div>
    <div class="guide"><div class="gb">${['สวัสดีจ้า! มาเรียนด้วยกันนะ', 'พร้อมลุยหรือยัง?', 'วันนี้ทำได้แน่นอน!', 'เก็บดาวให้ครบเลย!'][R(0, 3)]}</div>${ART.critter(MASCOT[sid], { mood: 'joy' })}</div>
    </div><div class="wrap">
    <div class="gsel" id="wg">${gradePicker(g)}</div>
  </div></section>
  <div class="wrap">
    <div class="topics">${ts.map(t => { const a = S.stat[t.id], pct = a && a.c + a.w ? Math.round(a.c / (a.c + a.w) * 100) : null;
      return `<div class="topic"><div class="hd"><span class="ic" style="background:var(--${sid})">${ic(TICON[t.id] || 'star', 'ico tic')}</span><div><b>${t.name}</b><span class="acc">${pct === null ? 'ยังไม่เคยฝึก' : `ตอบถูก ${pct}% · ระดับ ${['', 'ง่าย', 'กลาง', 'ยาก'][S.diff[t.id] || 1]}`}</span></div></div>
      <div class="lvls">${[1, 2, 3].map(d => { const n = S.lv[`${t.id}:${g}:${d}`] || 0, lock = d > 1 && !S.lv[`${t.id}:${g}:${d - 1}`];
        return `<button class="lvl ${lock ? 'lock' : ''}" data-t="${t.id}" data-d="${d}" ${lock ? 'aria-disabled="true"' : ''}>${lock ? ic('lock') + ' ' : ''}${['', 'ง่าย', 'กลาง', 'ยาก'][d]}${st(n)}</button>`; }).join('')}</div></div>`; }).join('')}</div>
    <div class="boss">${ART.critter(MASCOT[sid], { acc: ['crown'] })}<div style="flex:1"><h3>ด่านบอส: ${s.short} ${GN(g)}</h3><p class="mute">${bossOpen ? `รวมทุกบท 10 ข้อ ระดับยาก ${bossSt ? '· ' + '★'.repeat(bossSt) : ''}` : `ผ่านด่านง่ายให้ได้ ${Math.ceil(ts.length / 2)} บทเพื่อเปิด (ตอนนี้ ${done})`}</p></div>
      <button class="btn sm" id="boss" ${bossOpen ? '' : 'disabled'}>${bossOpen ? 'ท้าบอส!' : ic('lock')}</button></div>
  </div>`;
  $('#wg').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; S.grade = +b.dataset.g; save(); stats(); world(sid); };
  V.querySelector('.topics').onclick = e => {
    const b = e.target.closest('.lvl'); if (!b) return;
    if (b.classList.contains('lock')) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); toast('ผ่านด่านก่อนหน้าก่อนนะ', 'lock'); return; }
    startPlay({ mode: 'level', topics: [b.dataset.t], d: +b.dataset.d, n: 8, sid });
  };
  const bb = $('#boss'); if (bb) bb.onclick = () => startPlay({ mode: 'boss', topics: ts.map(t => t.id), d: 3, n: 10, sid });
}

/* ---------- play engine ---------- */
const P0 = { on: false };
let P = P0;
const PLAY = $('#play'), SHEET = $('#sheet');
const praise = ['เก่งมาก!', 'สุดยอด!', 'ถูกต้อง!', 'เยี่ยมไปเลย!', 'ฉลาดจัง!', 'ว้าว เก่งสุดๆ!'];
const cheer = ['ไม่เป็นไรนะ ลองใหม่!', 'เกือบถูกแล้ว!', 'สู้ๆ นะ!', 'ค่อยๆ คิดนะ'];

function startPlay(o) {
  P = Object.assign({ on: true, i: 0, correct: 0, run: 0, miss: 0, seen: new Set(), log: [], g: o.grade || S.grade }, o);
  P.d0 = P.d;
  PLAY.classList.add('on'); document.body.style.overflow = 'hidden';
  if (P.mode === 'exam' && P.timed) { P.end = Date.now() + 20 * 60e3; P.tick = setInterval(examTick, 1000); }
  nextQ();
}
function closePlay(silent) {
  if (!P.on) return;
  clearInterval(P.tick); P = P0;
  PLAY.classList.remove('on'); PLAY.innerHTML = ''; SHEET.className = 'sheet'; document.body.style.overflow = '';
  if (canSay) try { speechSynthesis.cancel(); } catch (e) {}
  if (!silent) route();
}
function genQ() {
  if (P.mode === 'exam') { const sid = P.order[P.i] || pick(SUBJ).id; P.topics = topicsFor(sid, P.g).map(t => t.id); P.d = R(1, 3); }
  for (let k = 0; k < 30; k++) {
    const t = TOPICS[pick(P.topics)], q = t.gen(P.d, P.g);
    if (P.mode === 'exam' && !['choice', 'input'].includes(q.k)) continue;
    const sig = q.p + (q.v || '') + (q.a ?? '') + JSON.stringify(q.pairs || q.tiles || '');
    if (P.seen.has(sig) && k < 25) continue;
    P.seen.add(sig); q.tid = t.id; return q;
  }
  const t = TOPICS[P.topics[0]], q = t.gen(P.d, P.g); q.tid = t.id; return q;
}
function examTick() {
  const left = Math.max(0, P.end - Date.now()), el = $('#etime');
  if (el) el.innerHTML = `${ic('timer')} ${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`;
  if (!left) { clearInterval(P.tick); while (P.log.length < P.n) P.log.push({ q: { p: '(หมดเวลา)', a: '-', tid: 'x' }, ok: false, given: '-' }); finish(); }
}
function nextQ() {
  if (P.i >= P.n) return finish();
  const q = P.q = genQ(); P.mt = { sel: null, done: 0, miss: 0 }; P.build = []; P.inp = ''; P.locked = false; P.hint = 0;
  const lvTxt = P.mode === 'exam' ? '' : `<span class="chip">${['', 'ง่าย', 'กลาง', 'ยาก'][P.d]}</span>`;
  const tutorMood = P.run >= 2 ? 'joy' : 'happy';
  let sayTxt = q.p;
  let vis = q.v || '';
  if (q.auto && !canSay) vis = `<div class="word big">${esc(q.say.t)}</div>` + vis;
  PLAY.innerHTML = `
    <div class="ptop"><button class="x" id="px" aria-label="ออก">✕</button><div class="pbar"><i style="width:${P.i / P.n * 100}%"></i></div>
      <span class="chip">${P.i + 1}/${P.n}</span>${lvTxt}${P.mode === 'exam' && P.timed ? `<span class="chip" id="etime">${ic('timer')}</span>` : ''}</div>
    <div class="pbody">
      <div class="tutor">${ART.critter(S.pet, { mood: tutorMood, acc: S.care.wear })}<div class="say">${sayTxt}</div>${canSay ? `<button class="spk" id="spk" aria-label="ฟังโจทย์">${ic('speaker')}</button>` : ''}</div>
      <div class="qcard">${vis || `<div class="qpic" aria-hidden="true">${ic(TICON[q.tid] || 'star', 'ico qbig')}</div>`}</div>
      <div id="ans"></div>
    </div>`;
  $('#px').onclick = () => quitAsk();
  const spk = $('#spk'); if (spk) spk.onclick = () => q.auto ? say(q.say.t, q.say.l) : readQ(q);
  if (canSay && P.mode !== 'exam' || q.auto) {
    if (q.auto) setTimeout(() => say(q.say.t, q.say.l), 350);
    else if (autoRead()) setTimeout(() => P.q === q && readQ(q), 350);
  }
  ({ choice: renderChoice, input: renderInput, match: renderMatch, build: renderBuild })[q.k]();
  if (P.mode === 'exam' && P.timed) examTick();
}
function quitAsk() {
  if (P.i === 0 || $('.modal')) return closePlay();
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card" style="text-align:center;justify-items:center">${ART.critter(S.pet, { mood: 'sad' }).replace('class="critter"', 'class="critter" style="width:110px"')}<h3>จะออกจากด่านนี้จริงไหม?</h3><p class="mute">ข้อที่ทำไปแล้วจะไม่ถูกบันทึกดาว</p><div class="row" style="justify-content:center"><button class="btn alt" id="q-no">เล่นต่อ</button><button class="btn" id="q-yes">ออก</button></div></div>`;
  document.body.append(m);
  m.querySelector('#q-no').onclick = () => m.remove();
  m.querySelector('#q-yes').onclick = () => { m.remove(); closePlay(); };
}
function renderChoice() {
  const q = P.q, emo = q.ch.some(c => String(c).includes('class="emo"'));
  $('#ans').innerHTML = `<div class="choices ${q.ch.length === 2 || emo ? 'two' : ''}">${q.ch.map((c, i) => `<button class="ch${strip(c).length <= 2 && !emo ? ' sym' : ''}" data-i="${i}">${c}</button>`).join('')}</div>
    ${q.ch.length >= 4 && P.mode !== 'exam' ? `<div class="tools"><button class="btn alt sm" id="hint">${ic('bulb')} ตัวช่วย (ตัดตัวเลือก)</button></div>` : ''}`;
  $('#ans .choices').onclick = e => {
    const b = e.target.closest('.ch'); if (!b || P.locked) return;
    const v = q.ch[+b.dataset.i], ok = String(v) === String(q.a);
    if (P.mode !== 'exam') {
      b.classList.add(ok ? 'ok' : 'no');
      if (!ok) [...document.querySelectorAll('.ch')].find(x => String(q.ch[+x.dataset.i]) === String(q.a))?.classList.add('ok');
    }
    answer(ok, strip(v));
  };
  const h = $('#hint');
  if (h) h.onclick = () => { if (P.hint) return; P.hint = 1; const wrong = shuffle([...document.querySelectorAll('.ch')].filter(x => String(q.ch[+x.dataset.i]) !== String(q.a))).slice(0, 2); wrong.forEach(x => x.classList.add('gone')); h.disabled = true; SFX.tap(); };
}
function renderInput() {
  const q = P.q;
  $('#ans').innerHTML = `<div class="answer"><span class="box" id="inp">&nbsp;</span>${q.u ? `<span style="font-size:22px">${q.u}</span>` : ''}</div>
    <div class="pad">${[7, 8, 9, 4, 5, 6, 1, 2, 3].map(n => `<button data-k="${n}">${n}</button>`).join('')}<button data-k="${q.dec ? '.' : 'c'}">${q.dec ? '.' : 'C'}</button><button data-k="0">0</button><button data-k="b" aria-label="ลบ">⌫</button><button class="go" data-k="ok" style="grid-column:span 3">ตอบ ✓</button></div>`;
  const draw = () => { $('#inp').textContent = P.inp ? P.inp.replace(/\B(?=(\d{3})+(?!\d))/g, ',').replace(/(\.\d*),/g, '$1') : '\u00a0'; };
  const key = k => {
    if (P.locked) return;
    if (k === 'ok') { if (!P.inp) return; const v = parseFloat(P.inp); answer(Math.abs(v - q.a) < 1e-6, P.inp); return; }
    if (k === 'b') P.inp = P.inp.slice(0, -1); else if (k === 'c') P.inp = '';
    else if (k === '.') { if (!P.inp.includes('.')) P.inp = (P.inp || '0') + '.'; }
    else if (P.inp.replace('.', '').length < 9) P.inp = P.inp === '0' ? k : P.inp + k;
    SFX.tap(); draw();
  };
  $('#ans .pad').onclick = e => { const b = e.target.closest('[data-k]'); if (b) key(b.dataset.k); };
  P.keys = e => { if (!P.on || P.q !== q) return; if (/^[0-9]$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('b'); else if (e.key === 'Enter') key('ok'); else if (e.key === '.' && q.dec) key('.'); };
}
addEventListener('keydown', e => {
  if (SHEET.classList.contains('on') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); $('#next')?.click(); return; }
  if (P.on && P.keys && P.q?.k === 'input') P.keys(e);
});
function renderMatch() {
  const q = P.q, L = shuffle(q.pairs.map((p, i) => [p[0], i])), Rr = shuffle(q.pairs.map((p, i) => [p[1], i]));
  $('#ans').innerHTML = `<div class="match"><div class="col">${L.map(([t, i]) => `<button class="mt" data-s="L" data-i="${i}">${t}</button>`).join('')}</div><div class="col">${Rr.map(([t, i]) => `<button class="mt" data-s="R" data-i="${i}">${t}</button>`).join('')}</div></div>`;
  $('#ans .match').onclick = e => {
    const b = e.target.closest('.mt'); if (!b || P.locked) return;
    const m = P.mt;
    if (!m.sel || m.sel.dataset.s === b.dataset.s) { document.querySelectorAll('.mt.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); m.sel = b; SFX.tap(); return; }
    if (m.sel.dataset.i === b.dataset.i) { [m.sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); }); m.done++; SFX.pop(); }
    else { m.miss++; [m.sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); }); SFX.no(); }
    m.sel = null;
    if (m.done === q.pairs.length) answer(m.miss <= 1, `ผิด ${m.miss} ครั้ง`);
  };
}
function renderBuild() {
  const q = P.q;
  const draw = () => {
    $('#ans').innerHTML = `<div class="slots" id="slots">${P.build.length ? P.build.map((ti, k) => `<button class="tile" data-k="${k}">${esc(q.tiles[ti])}</button>`).join(q.j === ' → ' ? '<span>→</span>' : '') : '<span class="mute">แตะคำด้านล่าง</span>'}${q.end && P.build.length ? `<b style="font-size:24px">${q.end}</b>` : ''}</div>
      <div class="tiles">${q.tiles.map((t, i) => `<button class="tile ${P.build.includes(i) ? 'used' : ''}" data-i="${i}">${esc(t)}</button>`).join('')}</div>
      <div class="tools"><button class="btn alt sm" id="bclr">↺ เริ่มใหม่</button><button class="btn sm" id="bok" ${P.build.length === q.a.length ? '' : 'disabled'}>ตรวจคำตอบ ✓</button></div>`;
    $('#slots').onclick = e => { const b = e.target.closest('[data-k]'); if (!b || P.locked) return; P.build.splice(+b.dataset.k, 1); SFX.tap(); draw(); };
    $('#ans .tiles').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || P.locked || P.build.includes(+b.dataset.i)) return; if (P.build.length < q.a.length) { P.build.push(+b.dataset.i); SFX.tap(); draw(); } };
    $('#bclr').onclick = () => { if (P.locked) return; P.build = []; draw(); };
    $('#bok').onclick = () => { if (P.locked) return; const got = P.build.map(i => q.tiles[i]); answer(got.join('|') === q.a.join('|'), got.join(q.j || '')); };
  };
  draw();
}
function answer(ok, given) {
  if (P.locked) return; P.locked = true;
  const q = P.q, t = TOPICS[q.tid];
  P.log.push({ q, ok, given });
  const st = S.stat[q.tid] = S.stat[q.tid] || { c: 0, w: 0 };
  ok ? st.c++ : st.w++;
  const day = S.days[dkey()] = S.days[dkey()] || { q: 0, c: 0 };
  day.q++; if (ok) { day.c++; S.total++; mission().correct++; }
  const m = mission(); if (!m.subj.includes(t.subj)) m.subj.push(t.subj);
  if (ok) P.correct++;
  let note = '';
  if (P.mode === 'level' || P.mode === 'boss') {
    if (ok) { P.run = Math.max(1, P.run + 1); if (P.run >= 3 && P.d < 3 && P.mode === 'level') { P.d++; P.run = 0; note = '🚀 เก่งจัง! ข้อต่อไปยากขึ้นนะ'; } }
    else { P.run = Math.min(-1, P.run - 1); if (P.d > 1 && P.mode === 'level' && P.run <= -2) { P.d--; P.run = 0; note = '🌱 ลองแบบง่ายขึ้นก่อนนะ'; } }
    if (P.mode === 'level') S.diff[t.id] = P.d;
  }
  save();
  if (P.mode === 'exam') { P.i++; setTimeout(nextQ, 120); return; }
  ok ? (SFX.ok(), confetti(18)) : SFX.no();
  const ansTxt = q.k === 'choice' ? q.a : q.k === 'input' ? `${Number(q.a).toLocaleString('en-US')}${q.u ? ' ' + q.u : ''}` : q.k === 'build' ? esc(q.a.join(q.j || '')) + (q.end || '') : '';
  SHEET.className = 'sheet on ' + (ok ? 'good' : 'bad');
  SHEET.innerHTML = `<div class="in">${ART.critter(S.pet, { mood: ok ? 'joy' : 'sad', acc: S.care.wear })}<div class="msg"><b>${ok ? pick(praise) : pick(cheer)}</b>
    ${!ok && ansTxt ? `<div>คำตอบคือ <b style="display:inline;font-size:inherit;color:inherit">${ansTxt}</b></div>` : ''}
    ${q.ex ? `<div class="mute">${ic('bulb')} ${q.ex}</div>` : ''}${note ? `<div><b style="display:inline;font-size:16px;color:var(--soc-i)">${note}</b></div>` : ''}</div>
    <button class="btn" id="next">${P.i + 1 >= P.n ? 'ดูผล' : 'ต่อไป'} →</button></div>`;
  if (S.voice.cheer) { const w = SHEET.querySelector('.msg b')?.textContent || ''; say(ok ? w : w + (ansTxt && !ok ? ' คำตอบคือ ' + speakable(ansTxt) : ''), 'th-TH'); }
  $('#next').onclick = () => { SHEET.className = 'sheet'; P.i++; nextQ(); };
  $('#next').focus({ preventScroll: true });
}
function finish() {
  SHEET.className = 'sheet';
  const n = P.n, c = P.correct;
  if (P.mode === 'exam') return examResult();
  const stars = c >= n ? 3 : c >= Math.ceil(n * .75) ? 2 : c >= Math.ceil(n * .5) ? 1 : 0;
  const key = P.mode === 'boss' ? `boss-${P.sid}:${P.g}:3` : `${P.topics[0]}:${P.g}:${P.d0}`;
  const prev = S.lv[key] || 0, gain = Math.max(0, stars - prev);
  if (stars) S.lv[key] = Math.max(prev, stars);
  S.stars += gain;
  const coins = c + stars * 2 + (P.mode === 'boss' && stars ? 15 : 0); S.coins += coins;
  if (stars) mission().lv++;
  let stk = null; if (stars === 3 && prev < 3) stk = grantSticker();
  save();
  stars ? (SFX.win(), confetti(stars * 40)) : SFX.no();
  const mood = stars >= 2 ? 'joy' : stars ? 'happy' : 'sad';
  const t = P.mode === 'boss' ? `ด่านบอส${SUB[P.sid].short}` : TOPICS[P.topics[0]].name;
  PLAY.innerHTML = `<div class="ptop"><button class="x" id="px" aria-label="ปิด">✕</button></div><div class="pbody"><div class="result">
    ${ART.critter(S.pet, { mood, acc: S.care.wear })}
    <h2>${stars === 3 ? 'สุดยอดไปเลย!' : stars === 2 ? 'เก่งมาก!' : stars ? 'ผ่านแล้ว!' : 'เกือบแล้ว ลองอีกครั้งนะ!'}</h2>
    <p class="mute">${esc(t)} · ${GN(P.g)} · ${['', 'ง่าย', 'กลาง', 'ยาก'][P.d0]}</p>
    <div class="bigstars">${[1, 2, 3].map(i => `<span>${i <= stars ? '★' : '<i>★</i>'}</span>`).join('')}</div>
    <div class="tally"><div><b>${c}/${n}</b>ตอบถูก</div><div><b>+${coins}</b>${ic('coin')} เหรียญ</div><div><b>+${gain}</b>${ic('star')} ดาวใหม่</div></div>
    ${stk ? `<div class="card row"><span style="font-size:48px">${stk[0]}</span><div><b>ได้สติกเกอร์ใหม่!</b><p class="mute">${stk[1]} ถูกเก็บไว้ในสมุดสะสมแล้ว</p></div></div>` : ''}
    ${P.log.some(l => !l.ok) ? `<details class="card" style="width:100%;text-align:left"><summary><b>ทบทวนข้อที่ผิด (${P.log.filter(l => !l.ok).length})</b></summary>${P.log.filter(l => !l.ok).map(l => `<p style="margin-top:10px">❓ ${strip(l.q.p)}<br><span class="mute">หนูตอบ: ${esc(l.given)}</span><br>✅ ${l.q.k === 'choice' ? strip(l.q.a) : l.q.k === 'input' ? l.q.a : l.q.k === 'build' ? esc(l.q.a.join(l.q.j || '')) : esc(strip(l.q.ex))}</p>`).join('')}</details>` : ''}
    <div class="row" style="justify-content:center"><button class="btn alt" id="again">↺ เล่นอีกครั้ง</button>${P.mode === 'level' && P.d0 < 3 && stars ? `<button class="btn" id="up">ด่านถัดไป →</button>` : `<button class="btn" id="back">กลับแผนที่</button>`}</div>
  </div></div>`;
  const o = { mode: P.mode, topics: P.topics, d: P.d0, n: P.n, sid: P.sid };
  $('#px').onclick = () => closePlay();
  $('#again').onclick = () => startPlay(o);
  const up = $('#up'); if (up) up.onclick = () => startPlay(Object.assign(o, { d: o.d + 1 }));
  const bk = $('#back'); if (bk) bk.onclick = () => closePlay();
  checkBadges(); stats();
}

/* ---------- games ---------- */
function games() {
  V.innerHTML = `<section class="wband" style="background:var(--thai)"><div class="wrap"><h1 style="color:var(--thai-i)">มินิเกม</h1><p>เล่นสนุก ฝึกสมอง แล้วรับเหรียญไปซื้อของให้เพื่อนคู่ใจ · เล่นแล้ว ${S.games} ครั้ง</p></div></section>
  <div class="wrap sec"><div class="grid">
    <button class="gtile" style="background:var(--math)" data-g="race"><span class="pic">${ic('rocket', 'ico pic-i')}</span><span><b>คิดเลขเร็ว</b><span class="mute">ตอบให้ได้มากที่สุดใน 60 วินาที</span></span></button>
    <button class="gtile" style="background:var(--soc)" data-g="memory"><span class="pic">${ic('t:?', 'ico pic-i', '#c8b6ff', '#fff')}</span><span><b>จับคู่ความจำ</b><span class="mute">เปิดการ์ดหาคู่ภาพกับคำศัพท์</span></span></button>
    <button class="gtile" style="background:var(--sci)" data-g="balloon"><span class="pic">${ic('balloon', 'ico pic-i')}</span><span><b>ป๊อปลูกโป่ง</b><span class="mute">แตะเฉพาะลูกโป่งที่ตรงกับโจทย์</span></span></button>
    <button class="gtile" style="background:var(--eng)" data-g="spell"><span class="pic">${ic('blocks', 'ico pic-i')}</span><span><b>สะกดคำมาราธอน</b><span class="mute">สะกดคำอังกฤษติดต่อกันให้ได้มากที่สุด</span></span></button>
  </div></div>`;
  V.querySelector('.grid').onclick = e => { const b = e.target.closest('[data-g]'); if (b) ({ race, memory, balloon, spell: spellRun })[b.dataset.g](); };
}
function gameDone(score, coins, label) {
  S.games++; mission().game++; S.coins += coins; save(); SFX.win(); confetti(); checkBadges(); stats();
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card" style="text-align:center;justify-items:center">${ART.critter(S.pet, { mood: 'joy', acc: S.care.wear }).replace('class="critter"', 'class="critter" style="width:120px"')}<h2>${label}</h2><div class="tally"><div><b>${score}</b>คะแนน</div><div><b>+${coins}</b>${ic('coin')} เหรียญ</div></div><button class="btn" id="gd">เยี่ยม!</button></div>`;
  document.body.append(m); m.querySelector('#gd').onclick = () => { m.remove(); games(); };
}
function race() {
  const pool = ['m-add', 'm-sub', 'm-mul', 'm-div'].filter(id => S.grade >= TOPICS[id].g[0]);
  let score = 0, left = 60, inp = '', q;
  const nq = () => { do { q = TOPICS[pick(pool)].gen(S.grade >= 4 ? 2 : 1, Math.min(S.grade, 3)); } while (q.k !== 'input'); inp = ''; draw(); };
  const draw = () => {
    V.innerHTML = `<div class="wrap sec"><div class="hud"><span class="rule">${ic('rocket')} คิดเลขเร็ว</span><span class="chip" style="font-size:20px">${ic('timer')} ${left}</span><span class="chip" style="font-size:20px">${ic('check')} ${score}</span></div>
      <div class="qcard" style="margin-top:14px">${q.v || `<div class="eq" style="font-size:22px">${q.p}</div>`}</div>
      <div class="answer"><span class="box" id="ri">${inp || '&nbsp;'}</span></div>
      <div class="pad">${[7, 8, 9, 4, 5, 6, 1, 2, 3].map(n => `<button data-k="${n}">${n}</button>`).join('')}<button data-k="c">C</button><button data-k="0">0</button><button data-k="b">⌫</button><button class="go" data-k="ok" style="grid-column:span 3">ตอบ ✓</button></div></div>`;
    V.querySelector('.pad').onclick = e => { const b = e.target.closest('[data-k]'); if (b) key(b.dataset.k); };
  };
  const key = k => {
    if (left <= 0) return;
    if (k === 'ok') { if (!inp) return; if (+inp === q.a) { score++; SFX.ok(); nq(); } else { SFX.no(); inp = ''; const b = $('#ri'); b.textContent = '\u00a0'; b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); } return; }
    if (k === 'b') inp = inp.slice(0, -1); else if (k === 'c') inp = ''; else if (inp.length < 7) inp += k;
    $('#ri').textContent = inp || '\u00a0';
  };
  const kd = e => { if (/^[0-9]$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('b'); else if (e.key === 'Enter') key('ok'); };
  addEventListener('keydown', kd);
  const tm = setInterval(() => { left--; const c = V.querySelector('.hud .chip'); if (c) c.innerHTML = `${ic('timer')} ${left}`; if (left <= 0) { stop(); gameDone(score, score * 2, score >= 15 ? 'เร็วปานจรวด! 🚀' : 'หมดเวลาแล้ว!'); } }, 1000);
  const stop = () => { clearInterval(tm); removeEventListener('keydown', kd); cleanup = null; };
  cleanup = stop;
  nq();
}
function memory() {
  const pairs = DATA.memoryPairs(S.grade);
  const cards = shuffle(pairs.flatMap((p, i) => [{ i, t: `<span class="emo">${p[0]}</span>` }, { i, t: `<span class="w">${esc(p[1])}</span>` }]));
  let open = [], moves = 0, found = 0, busy = false;
  V.innerHTML = `<div class="wrap sec"><div class="hud"><span class="rule">${ic('t:?', 'ico', '#c8b6ff', '#fff')} จับคู่ภาพกับคำ</span><span class="chip" id="mv">เปิด 0 ครั้ง</span></div>
    <div class="mem">${cards.map((c, k) => `<button data-k="${k}" aria-label="การ์ด ${k + 1}">?</button>`).join('')}</div></div>`;
  V.querySelector('.mem').onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b || busy || b.classList.contains('open') || b.classList.contains('done')) return;
    const c = cards[+b.dataset.k]; b.classList.add('open'); b.innerHTML = c.t; open.push(b); SFX.tap();
    if (open.length === 2) {
      moves++; $('#mv').textContent = `เปิด ${moves} ครั้ง`;
      const [a, d] = open;
      if (cards[+a.dataset.k].i === cards[+d.dataset.k].i) { a.classList.add('done'); d.classList.add('done'); open = []; found++; SFX.pop(); if (found === pairs.length) setTimeout(() => gameDone(Math.max(10, 40 - moves), Math.max(8, 26 - moves), 'ความจำเยี่ยม! 🧠'), 500); }
      else { busy = true; setTimeout(() => { [a, d].forEach(x => { x.classList.remove('open'); x.textContent = '?'; }); open = []; busy = false; }, 900); }
    }
  };
}
function balloon() {
  const g = S.grade;
  const rules = [
    { t: 'แตะเลขคู่', make: () => { const n = R(1, 30); return [n, n % 2 === 0]; } },
    { t: 'แตะเลขคี่', make: () => { const n = R(1, 30); return [n, n % 2 === 1]; } },
    { t: 'แตะสัตว์', make: () => { const a = Math.random() < .5; return [pick(a ? ['🐶', '🐱', '🐰', '🐸', '🐢', '🐟', '🦁', '🐘'] : ['🚗', '⚽', '🍎', '📚', '⏰', '🌂', '✏️', '🎁']), a]; } }
  ];
  if (g >= 2) rules.push({ t: 'แตะสระภาษาอังกฤษ (a e i o u)', make: () => { const l = pick('abcdefghijklmnopqrstuvwxyz'.split('')); const ok = 'aeiou'.includes(l); return [Math.random() < .35 ? pick('aeiou'.split('')) : l, null]; }, chk: l => 'aeiou'.includes(l) });
  if (g >= 3) rules.push({ t: 'แตะผลคูณของ 3', make: () => { const n = Math.random() < .4 ? 3 * R(1, 12) : R(1, 40); return [n, n % 3 === 0]; } });
  if (g >= 4) rules.push({ t: 'แตะจำนวนที่มากกว่า 0.5', make: () => { const n = R(1, 99) / 100; return [n, n > .5]; } });
  const rule = pick(rules);
  let score = 0, left = 40, alive = true, list = [], last = 0, spawnT = 0;
  V.innerHTML = `<div class="wrap sec"><div class="hud"><span class="rule">${ic('balloon')} ${rule.t}</span><span class="chip" id="bt" style="font-size:20px">${ic('timer')} 40</span><span class="chip" id="bs" style="font-size:20px">${ic('star')} 0</span></div><div class="sky" id="sky"></div></div>`;
  const sky = $('#sky'), cols = ['#ff8fa3', '#ffd84a', '#7cc4ff', '#8fd694', '#c8b6ff', '#ffb86b'];
  const spawn = () => {
    let [label, ok] = rule.make(); if (rule.chk) ok = rule.chk(label);
    const el = document.createElement('button'); el.className = 'bal'; el.style.setProperty('--c', pick(cols));
    el.textContent = label; const W = sky.clientWidth; el.style.left = R(4, Math.max(5, W - 80)) + 'px';
    const b = { el, ok, y: -10, v: 50 + Math.random() * 40 + (40 - left) * 1.2 };
    el.onclick = () => { if (!alive || b.hit) return; b.hit = 1; if (b.ok) { score++; SFX.pop(); el.classList.add('pop'); setTimeout(() => el.remove(), 250); } else { score = Math.max(0, score - 1); SFX.no(); el.classList.add('shake'); } $('#bs').innerHTML = `${ic('star')} ${score}`; };
    sky.append(el); list.push(b);
  };
  const H = () => sky.clientHeight;
  const loop = ts => {
    if (!alive) return;
    const dt = last ? Math.min(.05, (ts - last) / 1000) : 0; last = ts; spawnT -= dt;
    if (spawnT <= 0) { spawn(); spawnT = .75; }
    for (const b of list) { b.y += b.v * dt; b.el.style.transform = `translateY(${-b.y}px)`; }
    list = list.filter(b => { if (b.y > H() + 100) { b.el.remove(); return false; } return true; });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  const tm = setInterval(() => { left--; $('#bt').innerHTML = `${ic('timer')} ${left}`; if (left <= 0) { stop(); gameDone(score, score * 2 + 4, score >= 15 ? 'นักป๊อปมือทอง! 🎈' : 'หมดเวลาแล้ว!'); } }, 1000);
  const stop = () => { alive = false; clearInterval(tm); cleanup = null; };
  cleanup = stop;
}
function spellRun() {
  let score = 0, lives = 3, alive = true;
  cleanup = () => { alive = false; };
  const t = TOPICS['e-spell'];
  const nq = () => {
    if (!alive) return;
    const q = t.gen(score < 4 ? 1 : score < 9 ? 2 : 3, 4); let built = [];
    const draw = () => {
      V.innerHTML = `<div class="wrap sec"><div class="hud"><span class="rule">${ic('blocks')} สะกดคำมาราธอน</span><span class="chip" style="font-size:20px">${ic('heart').repeat(lives)}${ic('heart', 'ico off').repeat(3 - lives)}</span><span class="chip" style="font-size:20px">⭐ ${score}</span></div>
        <div class="qcard" style="margin-top:14px">${q.v}${canSay ? `<button class="spk" id="ss" aria-label="ฟังเสียง">${ic('speaker')}</button>` : ''}</div>
        <div class="slots">${built.map(i => `<span class="tile">${q.tiles[i]}</span>`).join('') || '<span class="mute">แตะตัวอักษร</span>'}</div>
        <div class="tiles">${q.tiles.map((l, i) => `<button class="tile ${built.includes(i) ? 'used' : ''}" data-i="${i}">${l}</button>`).join('')}</div>
        <div class="tools"><button class="btn alt sm" id="sc">↺ ล้าง</button></div></div>`;
      V.querySelector('.tiles').onclick = e => {
        const b = e.target.closest('[data-i]'); if (!b || built.includes(+b.dataset.i)) return;
        built.push(+b.dataset.i); SFX.tap();
        const w = built.map(i => q.tiles[i]).join('');
        if (built.length === q.a.length) {
          if (w === q.a.join('')) { score++; SFX.ok(); confetti(14); setTimeout(nq, 500); draw(); return; }
          lives--; SFX.no(); toast(`คำที่ถูกคือ ${q.a.join('')}`, 'bulb');
          if (lives <= 0) { alive = false; gameDone(score, score * 3, score >= 8 ? 'แชมป์สะกดคำ! 🏆' : 'จบเกมแล้ว!'); return; }
          setTimeout(nq, 900); built = [];
        }
        draw();
      };
      $('#sc').onclick = () => { built = []; draw(); };
      const ss = $('#ss'); if (ss) ss.onclick = () => say(q.say.t, 'en-US');
    };
    draw();
  };
  nq();
}

/* ---------- pet room ---------- */
const FOOD = [['apple', 'แอปเปิล', 5, 15, 2], ['milk', 'นม', 4, 10, 1], ['fish', 'ปลาย่าง', 8, 25, 3], ['cake', 'เค้ก', 12, 25, 12]];
const ACC = [['bow', 'โบว์ชมพู', 30], ['glasses', 'แว่นตา', 40], ['scarf', 'ผ้าพันคอ', 40], ['hat', 'หมวกปาร์ตี้', 50], ['crown', 'มงกุฎ', 120]];
let playCool = 0;
function pet() {
  const c = careTick(), mood = petMood(), p = ART.PETS[S.pet];
  V.innerHTML = `<div class="wrap sec">
    <div class="row" style="margin-bottom:12px"><h1 style="flex:1">บ้านของ${p.name}</h1><span class="chip">${ic('coin')} ${S.coins}</span></div>
    <div class="room" id="room"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="400" fill="#ffe3ec"/><rect y="0" width="800" height="16" fill="#ffc9da"/>
      ${Array.from({ length: 12 }, (_, i) => `<circle cx="${i * 70 + 20}" cy="${60 + (i % 2) * 50}" r="6" fill="#fff" opacity=".7"/>`).join('')}
      <rect x="70" y="60" width="180" height="140" rx="14" fill="#9fd8ff" stroke="#fff" stroke-width="10"/><path d="M160 60 V200 M70 130 H250" stroke="#fff" stroke-width="8"/><circle cx="215" cy="95" r="18" fill="#ffd23f"/>
      ${ART.cloud(120, 160, .5)}
      <rect x="560" y="90" width="150" height="16" rx="6" fill="#c79a6c"/><rect x="580" y="58" width="24" height="32" rx="4" fill="#7cc4ff"/><rect x="610" y="50" width="20" height="40" rx="4" fill="#ff8fa3"/><circle cx="670" cy="74" r="16" fill="#8fd694"/>
      <rect y="290" width="800" height="110" fill="#f6d3a8"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 100}" y="290" width="4" height="110" fill="#e9bf8e"/>`).join('')}
      <ellipse cx="400" cy="360" rx="230" ry="34" fill="#c8b6ff"/><ellipse cx="400" cy="360" rx="190" ry="24" fill="#e0d4ff"/>
    </svg><div class="pet" id="pt" role="button" tabindex="0" aria-label="ลูบหัว">${ART.critter(S.pet, { mood, acc: S.care.wear })}</div></div>
    <div class="card" style="margin-top:14px"><div class="bars">
      <div class="meter"><span>${ic('apple')} ความอิ่ม ${Math.round(c.full)}%</span><div class="mbar"><i style="width:${c.full}%"></i></div></div>
      <div class="meter h"><span>${ic('heart')} ความสุข ${Math.round(c.happy)}%</span><div class="mbar"><i style="width:${c.happy}%"></i></div></div>
    </div><p class="mute" style="margin-top:8px">${mood === 'sad' ? `${p.name}หิวและเหงาแล้ว มาดูแลหน่อยนะ` : mood === 'joy' ? `${p.name}มีความสุขมาก! ขอบคุณที่ตั้งใจเรียน` : `แตะที่${p.name}เพื่อลูบหัว ทำแบบฝึกเพื่อรับเหรียญมาซื้ออาหาร`}</p></div>
    <section class="sec"><h2>ให้อาหาร</h2><div class="shop" id="food">${FOOD.map(([e, n, cost], i) => `<button class="item" data-f="${i}">${ic(e, 'ico e')}${n}<small>🪙 ${cost}</small></button>`).join('')}
      <button class="item" data-play="1">${ic('ball', 'ico e')}เล่นด้วยกัน<small>ฟรี</small></button></div></section>
    <section class="sec"><h2>ร้านแต่งตัว</h2><div class="shop" id="acc">${ACC.map(([k, n, cost]) => { const own = S.care.owned.includes(k), on = S.care.wear.includes(k);
      return `<button class="item ${on ? 'on' : ''}" data-a="${k}">${ART.critter(S.pet, { acc: [k] })}${n}<small>${own ? (on ? 'ใส่อยู่ · แตะเพื่อถอด' : 'แตะเพื่อใส่') : `🪙 ${cost}`}</small></button>`; }).join('')}</div></section>
  </div>`;
  const heart = (sym = 'heart') => { const h = document.createElement('span'); h.className = 'hearts'; h.innerHTML = ic(sym, 'ico big'); h.style.left = (40 + Math.random() * 20) + '%'; h.style.top = '35%'; $('#room').append(h); setTimeout(() => h.remove(), 1000); };
  const pt = $('#pt');
  const pat = () => { c.happy = Math.min(100, c.happy + 2); save(); heart(); SFX.pop(); };
  pt.onclick = pat; pt.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pat(); } };
  $('#food').onclick = e => {
    const b = e.target.closest('.item'); if (!b) return;
    if (b.dataset.play) {
      if (Date.now() < playCool) { toast(`${p.name}ขอพักแป๊บนึงนะ`, 'moon'); return; }
      playCool = Date.now() + 20000; c.happy = Math.min(100, c.happy + 12); c.full = Math.max(0, c.full - 4); save(); heart('ball'); SFX.win(); setTimeout(pet, 700); return;
    }
    const [e2, n, cost, full, hap] = FOOD[+b.dataset.f];
    if (S.coins < cost) { toast('เหรียญไม่พอ ไปทำแบบฝึกเพิ่มกันนะ', 'coin'); return; }
    if (c.full >= 100) { toast(`${p.name}อิ่มแล้ว`, 'heart'); return; }
    S.coins -= cost; c.full = Math.min(100, c.full + full); c.happy = Math.min(100, c.happy + hap); c.fed++; mission().fed++; save();
    pt.innerHTML = ART.critter(S.pet, { mood: 'eat', acc: S.care.wear }); heart(e2); SFX.ok(); checkBadges(); stats();
    setTimeout(pet, 900);
  };
  $('#acc').onclick = e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const k = b.dataset.a, item = ACC.find(a => a[0] === k);
    if (!S.care.owned.includes(k)) { if (S.coins < item[2]) { toast('เหรียญไม่พอ ไปทำแบบฝึกเพิ่มกันนะ', 'coin'); return; } S.coins -= item[2]; S.care.owned.push(k); SFX.win(); confetti(30); }
    S.care.wear = S.care.wear.includes(k) ? S.care.wear.filter(x => x !== k) : [...S.care.wear, k];
    save(); stats(); pet();
  };
}

/* ---------- rewards ---------- */
function rewards() {
  const got = BADGES.filter(b => b[3]()).length;
  V.innerHTML = `<section class="wband" style="background:var(--math)"><div class="wrap"><img class="banner" src="img/scene-reward.webp" alt="เพื่อนๆ ฉลองรับถ้วยรางวัล เหรียญ และหีบสมบัติ" width="1280" height="960"><h1 style="color:var(--math-i)">รางวัลของฉัน</h1>
    <div class="tally" style="justify-content:flex-start;margin-top:12px"><div><b>${ic('star')} ${S.stars}</b>ดาว</div><div><b>${ic('coin')} ${S.coins}</b>เหรียญ</div><div><b>${ic('book')} ${S.stickers.length}/${STICKERS.length}</b>สติกเกอร์</div><div><b>🏅 ${got}/${BADGES.length}</b>เหรียญตรา</div></div></div></section>
  <div class="wrap">
    <section class="sec"><h2>สมุดสะสมสติกเกอร์</h2><p class="mute" style="margin-bottom:12px">ได้สติกเกอร์เมื่อทำด่านได้ 3 ดาวครั้งแรก และเมื่อเปิดหีบสมบัติภารกิจรายวัน</p>
      <div class="album">${STICKERS.map(([e, n]) => S.stickers.includes(e) ? `<div class="stk"><div>${e}<small>${n}</small></div></div>` : `<div class="stk off"><div>❔<small>ยังไม่ได้</small></div></div>`).join('')}</div></section>
    <section class="sec"><h2>เหรียญตราความสำเร็จ</h2>
      <div class="badges">${BADGES.map(([sym, n, d, f], i) => `<div class="badge">${ART.medal(sym, ['#ffc83d', '#7cc4ff', '#8fd694', '#ff8fa3', '#c8b6ff'][i % 5], f())}<b>${n}</b><small>${d}</small></div>`).join('')}</div></section>
  </div>`;
}

/* ---------- me ---------- */
function me() {
  const tot = Object.values(S.stat).reduce((a, v) => [a[0] + v.c, a[1] + v.c + v.w], [0, 0]);
  V.innerHTML = `<div class="wrap sec">
    <div class="card row" style="gap:16px"><div style="width:120px">${ART.critter(S.pet, { mood: 'joy', acc: S.care.wear })}</div>
      <div style="flex:1;min-width:200px"><h1>${esc(S.name || 'นักผจญภัย')}</h1><p class="mute">${GN(S.grade)} · เพื่อนคู่ใจ: ${ART.PETS[S.pet].name} · เรียนติดกัน ${streak()} วัน</p>
      <div class="tally" style="justify-content:flex-start;margin-top:10px"><div><b>${tot[0]}</b>ตอบถูก</div><div><b>${tot[1] ? Math.round(tot[0] / tot[1] * 100) : 0}%</b>ความแม่นยำ</div><div><b>${Object.keys(S.lv).length}</b>ด่านที่ผ่าน</div></div></div></div>
    <section class="sec"><h2>แก้ไขโปรไฟล์</h2><div class="card" style="display:grid;gap:14px">
      <label>ชื่อเล่น<input type="text" id="me-name" maxlength="16" value="${esc(S.name)}"></label>
      <div><b>ชั้นเรียน</b><div class="gsel" id="mg">${gradePicker(S.grade)}</div></div>
      <div><b>เพื่อนคู่ใจ</b><div class="pets" id="mp">${petPicker(S.pet)}</div></div>
      <div class="switch"><span class="row">${ic('music')} เสียงเอฟเฟกต์</span><button class="btn sm ${S.sound ? '' : 'alt'}" id="snd">${S.sound ? 'เปิดอยู่' : 'ปิดอยู่'}</button></div>
    </div></section>
    ${canSay ? `<section class="sec"><h2>${ic('speaker')} เสียงอ่าน</h2><div class="card" style="display:grid;gap:14px" id="vset">
      <div><b>แบบเสียง</b><div class="seg" id="vstyle">${Object.entries(VSTYLE).map(([k, v]) => `<button class="${S.voice.style === k ? 'on' : ''}" data-v="${k}">${v.n}</button>`).join('')}</div></div>
      <div><b>ความเร็ว</b><div class="seg" id="vspeed"><button class="${S.voice.slow ? 'on' : ''}" data-s="1">${ic('turtle')} ช้าๆ</button><button class="${S.voice.slow ? '' : 'on'}" data-s="0">ปกติ</button></div></div>
      ${[['th', 'เสียงภาษาไทย'], ['en', 'เสียงภาษาอังกฤษ']].map(([lg, n]) => { const vs = voicesFor(lg), cur = pickVoice(lg); return vs.length ? `<label>${n}<select data-lg="${lg}">${vs.map(v => `<option ${cur && cur.name === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>` : `<p class="mute">${n}: เครื่องนี้ยังไม่มีเสียงนี้ (ลองติดตั้งเสียงอ่านในการตั้งค่าเครื่อง)</p>`; }).join('')}
      <div class="switch"><span class="row">${ic('book')} อ่านโจทย์ให้ฟังอัตโนมัติ</span><button class="btn sm ${autoRead() ? '' : 'alt'}" id="vauto">${autoRead() ? 'เปิดอยู่' : 'ปิดอยู่'}</button></div>
      <div class="switch"><span class="row">${ic('heart')} พูดชมเมื่อตอบ</span><button class="btn sm ${S.voice.cheer ? '' : 'alt'}" id="vcheer">${S.voice.cheer ? 'เปิดอยู่' : 'ปิดอยู่'}</button></div>
      <div class="row"><button class="btn" id="vtest">${ic('speaker')} ลองฟัง</button></div>
    </div></section>` : ''}
    <section class="sec"><h2>ผลงานศิลปะของฉัน</h2>${S.gallery.length ? `<div class="gal">${S.gallery.map((g, i) => `<figure><img src="${g.img}" alt="ภาพวาดที่ ${i + 1}"></figure>`).join('')}</div>` : `<p class="mute">ยังไม่มีภาพวาด ไปที่ <a href="#art">ห้องศิลปะ</a> เพื่อวาดภาพแรกกัน!</p>`}</section>
    <section class="sec"><a class="btn alt" href="#parent">${ic('family')} มุมผู้ปกครอง</a></section>
  </div>`;
  $('#me-name').onchange = e => { S.name = e.target.value.trim() || 'นักผจญภัย'; save(); };
  $('#mg').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; S.grade = +b.dataset.g; save(); stats(); me(); };
  $('#mp').onclick = e => { const b = e.target.closest('[data-pet]'); if (!b) return; S.pet = b.dataset.pet; save(); stats(); me(); };
  $('#snd').onclick = () => { S.sound = !S.sound; save(); me(); };
  if (!canSay) return;
  const test = () => { say(`สวัสดีจ้า ${S.name || ''} มาเรียนสนุกๆ ด้วยกันนะ`, 'th-TH'); say('Hello! Let\'s learn together!', 'en-US', { queue: 1 }); };
  $('#vstyle').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; S.voice.style = b.dataset.v; save(); me(); test(); };
  $('#vspeed').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; S.voice.slow = b.dataset.s === '1'; save(); me(); test(); };
  $('#vset').querySelectorAll('select').forEach(el => el.onchange = () => { S.voice[el.dataset.lg] = el.value; save(); el.dataset.lg === 'th' ? say('สวัสดีจ้า หนูชื่อ' + ART.PETS[S.pet].name, 'th-TH') : say('Hi! Nice to meet you!', 'en-US'); });
  $('#vauto').onclick = () => { S.voice.auto = !autoRead(); save(); me(); };
  $('#vcheer').onclick = () => { S.voice.cheer = !S.voice.cheer; save(); me(); };
  $('#vtest').onclick = test;
}
if (canSay) try { speechSynthesis.addEventListener('voiceschanged', () => { if (location.hash === '#me' && !document.activeElement?.closest?.('#vset')) me(); }); } catch (e) {}

/* ---------- art room ---------- */
function art() {
  /* paint mixing on the painter's colour wheel (red-yellow-blue), so blue + yellow = green like real paint */
  const hex2 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const HUE = [[0, 0], [30, 60], [60, 120], [120, 180], [240, 240], [300, 300], [360, 360]];
  const remap = (h, a, b) => { for (let i = 1; i < HUE.length; i++) if (h <= HUE[i][a]) { const [p, q] = [HUE[i - 1], HUE[i]]; return p[b] + (h - p[a]) / (q[a] - p[a] || 1) * (q[b] - p[b]); } return h; };
  function hsl(hx) { const [r, g, b] = hex2(hx), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (!d) return [0, 0, l]; const s2 = d / (1 - Math.abs(2 * l - 1));
    let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; return [h, s2, l]; }
  function fromHsl(h, s2, l) { const c = (1 - Math.abs(2 * l - 1)) * s2, X = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
    const [r, g, b] = h < 60 ? [c, X, 0] : h < 120 ? [X, c, 0] : h < 180 ? [0, c, X] : h < 240 ? [0, X, c] : h < 300 ? [X, 0, c] : [c, 0, X];
    return '#' + [r, g, b].map(v => Math.round(Math.max(0, Math.min(1, v + m)) * 255).toString(16).padStart(2, '0')).join(''); }
  const mix = drops => {
    if (!drops.length) return null;
    let vx = 0, vy = 0, S2 = 0, L = 0, k = 0;
    for (const d of drops) { const [h, s2, l] = hsl(d); L += l; if (s2 < .08) continue; k++; const a = remap(h, 0, 1) * Math.PI / 180; vx += Math.cos(a) * s2; vy += Math.sin(a) * s2; S2 += s2; }
    const n = drops.length; if (!k) return fromHsl(0, 0, L / n);
    const avgS = S2 / k, r = Math.hypot(vx, vy) / k / avgS;
    const h = remap(((Math.atan2(vy, vx) * 180 / Math.PI) + 360) % 360, 1, 0);
    let out = hex2(fromHsl(h, Math.min(1, avgS * Math.sqrt(r) * Math.pow(k / n, .35)), L / n));
    const mud = Math.max(0, 1 - r * 1.7) ** 2, brown = hex2('#8a6a4a').map(v => v * (.6 + L / n * .6));
    out = out.map((v, i) => v * (1 - mud) + brown[i] * mud);
    return '#' + out.map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('');
  };
  const COLS = ['#e5484d', '#ff6b6b', '#ff8fa3', '#ffc2d1', '#ff7a1a', '#ffa94d', '#ffd8a8', '#ffb800',
    '#ffe14d', '#fff3a3', '#b5e550', '#6cc97a', '#2fa866', '#1b7a4b', '#b6f0e6', '#33c3c3',
    '#7cc4ff', '#2f8fe0', '#2f4fd1', '#1d2f7a', '#c8b6ff', '#9b7be8', '#7a3fd1', '#e07ad8',
    '#f6d3a8', '#d9a066', '#a0663a', '#6b4226', '#ffffff', '#c9c4d3', '#8a8394', '#2b2233'];
  const STAMPS = ['⭐', '🌸', '❤️', '🌈', '🐱', '🦋', '🍓', '☁️'];
  const PAGES = [['chick', 'ลูกเจี๊ยบ'], ['cat', 'แมวน้อย'], ['bear', 'หมีอ่านหนังสือ'], ['bunny', 'กระต่าย'], ['fox', 'จิ้งจอก']];
  const BR = { water: ['สีน้ำ', 'drop'], crayon: ['สีเทียน', 'pencil'], pencil: ['ดินสอสี', 'pencil'], marker: ['เมจิก', 'brush'], erase: ['ยางลบ', 'eraser'], stamp: ['ตัวปั๊ม', 'stamp'] };
  S.mixes = S.mixes || [];
  let tool = 'water', col = COLS[17], size = 26, flow = 4, stamp = STAMPS[0], page = '', inside = true, mixOn = false, drops = [];
  const W = 1000, H = 750;
  V.innerHTML = `<div class="wrap sec"><img class="banner" src="img/scene-art.webp" alt="เพื่อนๆ ช่วยกันวาดรูประบายสีในห้องศิลปะ" width="1280" height="960">
    <div class="row" style="margin-bottom:12px"><h1 style="flex:1">ห้องศิลปะ</h1><button class="btn sm" id="asave">${ic('save')} เก็บภาพ</button></div>
    <div class="pages" id="tpl"><button data-t="" class="on"><span class="blank">${ic('paper')}</span>กระดาษเปล่า</button>${PAGES.map(([k, n]) => `<button data-t="${k}"><img src="img/color-${k}.png" alt="" loading="lazy">${n}</button>`).join('')}${Object.keys(ART.TEMPLATES).map(k => `<button data-t="svg:${k}">${ART.TEMPLATES[k]()}ภาพง่ายๆ</button>`).join('')}</div>
    <div class="art"><div class="canvas" id="cvw"><canvas id="cv" width="${W}" height="${H}" aria-label="กระดานระบายสี"></canvas><canvas id="lines" width="${W}" height="${H}" aria-hidden="true"></canvas></div>
    <div class="panel card">
      <div><b>พู่กัน</b><div class="brushes" id="tools">${Object.entries(BR).map(([k, [n, i]]) => `<button data-tool="${k}" class="${k === tool ? 'on' : ''}">${ic(i)}<small>${n}</small></button>`).join('')}</div></div>
      <label class="row" style="gap:8px"><input type="checkbox" id="inside" checked> ระบายไม่เลอะขอบ</label>
      <label>ขนาดพู่กัน<input type="range" id="size" min="4" max="80" value="${size}"></label>
      <label>ความเข้มสี (ระบายซ้ำ = สีเข้มขึ้น)<input type="range" id="flow" min="1" max="10" value="4"></label>
      <div><div class="row"><b style="flex:1">จานสี</b><span class="now" id="now" style="--c:${col}"></span></div><div class="colors" id="cols">${COLS.map(c => `<button style="--c:${c}" data-c="${c}" class="${c === col ? 'on' : ''}" aria-label="สี ${c}"></button>`).join('')}</div></div>
      <div class="mixer"><div class="row"><b style="flex:1">${ic('palette')} ผสมสีเอง</b><button class="btn sm ${mixOn ? '' : 'alt'}" id="mixon">หยดสี</button></div>
        <p class="mute" id="mixhelp" style="font-size:14px">กด “หยดสี” แล้วแตะสีในจานสีเพื่อหยดลงถ้วย</p>
        <div class="bowl" id="bowl"><span class="paint" id="paint"></span><span class="drops" id="drops"></span></div>
        <div class="row"><button class="btn sm" id="useMix" style="flex:1">ใช้สีนี้</button><button class="btn sm alt" id="emptyMix">เทออก</button></div>
        <div><b style="font-size:15px">สีที่ผสมไว้</b><div class="colors" id="mine"></div></div></div>
      <div class="toolset" id="stamps" style="grid-template-columns:repeat(4,1fr)">${STAMPS.map((s, i) => `<button data-st="${s}" class="${i ? '' : 'on'}">${s}</button>`).join('')}</div>
      <div class="row"><button class="btn alt sm" id="undo" style="flex:1">${ic('undo')} ย้อน</button><button class="btn alt sm" id="clr" style="flex:1">${ic('trash')} ล้าง</button></div>
    </div></div>
    <section class="sec"><h2>แกลเลอรี</h2><div class="gal" id="gal"></div></section></div>`;
  const cv = $('#cv'), x = cv.getContext('2d', { willReadFrequently: true }), lc = $('#lines'), lx = lc.getContext('2d', { willReadFrequently: true });
  const blank = () => { x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); };
  blank();
  const hist = [];
  const snap = () => { hist.push(x.getImageData(0, 0, W, H)); if (hist.length > 12) hist.shift(); };
  let walls = null;
  const loadImg = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  async function setPage(k) {
    page = k; lx.clearRect(0, 0, W, H); walls = null;
    if (k.startsWith('svg:')) {
      const svg = ART.TEMPLATES[k.slice(4)]().replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="700" height="700"').replace(/stroke-width="3"/g, 'stroke-width="3.5"').replace(/fill="#fff"/g, 'fill="none"');
      const im = await loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)); if (im && page === k) lx.drawImage(im, 150, 25, 700, 700);
    } else if (k) { const im = await loadImg(`img/color-${k}.png`); if (im && page === k) lx.drawImage(im, 0, 0, W, H); }
    if (k && page === k) { const d = lx.getImageData(0, 0, W, H).data; walls = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) walls[i] = d[i * 4 + 3] > 90 ? 1 : 0; }
  }
  /* the area a stroke may paint: the shape under the first touch, grown a little to tuck under its outline */
  const mcv = document.createElement('canvas'); mcv.width = W; mcv.height = H; const mx = mcv.getContext('2d');
  let mask = false;
  function region(px, py) {
    mask = false; if (!inside || !walls) return;
    px = Math.round(px); py = Math.round(py); if (px < 0 || py < 0 || px >= W || py >= H || walls[py * W + px]) return;
    const seen = new Uint8Array(W * H), st = [py * W + px]; seen[st[0]] = 1; let n = 0;
    while (st.length) { const i = st.pop(); n++; const cx = i % W;
      if (cx > 0 && !seen[i - 1] && !walls[i - 1]) { seen[i - 1] = 1; st.push(i - 1); }
      if (cx < W - 1 && !seen[i + 1] && !walls[i + 1]) { seen[i + 1] = 1; st.push(i + 1); }
      if (i >= W && !seen[i - W] && !walls[i - W]) { seen[i - W] = 1; st.push(i - W); }
      if (i < W * (H - 1) && !seen[i + W] && !walls[i + W]) { seen[i + W] = 1; st.push(i + W); } }
    if (n > W * H * .9) return;
    const im = mx.createImageData(W, H), d = im.data;
    for (let i = 0; i < W * H; i++) if (seen[i]) { d[i * 4 + 3] = 255; }
    mx.putImageData(im, 0, 0);
    mx.globalCompositeOperation = 'source-over';
    for (const [dx, dy] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) mx.drawImage(mcv, dx, dy);
    mask = true;
  }
  /* paper grain for crayon and pencil */
  const grain = document.createElement('canvas'); grain.width = grain.height = 96;
  { const g = grain.getContext('2d'), id = g.createImageData(96, 96); for (let i = 0; i < id.data.length; i += 4) { id.data[i + 3] = Math.random() < .62 ? 255 : Math.random() * 90; } g.putImageData(id, 0, 0); }
  const dc = document.createElement('canvas'), dx = dc.getContext('2d');
  function dab(px, py) {
    const r = tool === 'pencil' ? Math.max(2, size * .35) : size / 2, D = Math.ceil(r * 2 + 4), ox = px - D / 2, oy = py - D / 2;
    if (dc.width !== D) { dc.width = dc.height = D; } else dx.clearRect(0, 0, D, D);
    dx.globalCompositeOperation = 'source-over'; dx.globalAlpha = 1;
    const c = tool === 'erase' ? '#ffffff' : col;
    if (tool === 'water' || tool === 'erase') {
      const g = dx.createRadialGradient(D / 2, D / 2, 0, D / 2, D / 2, r); g.addColorStop(0, c); g.addColorStop(.55, c); g.addColorStop(1, c + '00');
      dx.fillStyle = g; dx.fillRect(0, 0, D, D);
    } else {
      dx.fillStyle = c; dx.beginPath(); dx.arc(D / 2, D / 2, r, 0, 7); dx.fill();
      if (tool !== 'marker') { dx.globalCompositeOperation = 'destination-in'; dx.fillStyle = dx.createPattern(grain, 'repeat'); dx.save(); dx.translate(-ox % 96, -oy % 96); dx.fillRect(-96, -96, D + 192, D + 192); dx.restore(); }
    }
    if (mask) { dx.globalCompositeOperation = 'destination-in'; dx.drawImage(mcv, ox, oy, D, D, 0, 0, D, D); }
    const f = flow / 4;
    x.globalAlpha = Math.min(1, { water: .09, crayon: .3, pencil: .4, marker: .55, erase: .35 }[tool] * f);
    x.globalCompositeOperation = tool === 'water' || tool === 'marker' ? 'multiply' : 'source-over';
    x.drawImage(dc, ox, oy);
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  let down = false, lp = null, carry = 0;
  cv.onpointerdown = e => {
    e.preventDefault(); cv.setPointerCapture(e.pointerId); const [px, py] = pos(e); snap();
    if (tool === 'stamp') { x.font = `${size * 2 + 40}px "Noto Color Emoji",serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(stamp, px, py); SFX.pop(); return; }
    region(px, py); down = true; lp = [px, py]; carry = 0; dab(px, py);
  };
  cv.onpointermove = e => {
    if (!down) return;
    for (const ev of e.getCoalescedEvents ? e.getCoalescedEvents() : [e]) {
      const [px, py] = pos(ev), dxp = px - lp[0], dyp = py - lp[1], dist = Math.hypot(dxp, dyp), step = Math.max(1.5, (tool === 'pencil' ? size * .35 : size / 2) * .3);
      let t = step - carry;
      while (t <= dist) { dab(lp[0] + dxp * t / dist, lp[1] + dyp * t / dist); t += step; }
      carry = dist - (t - step); lp = [px, py];
    }
  };
  cv.onpointerup = cv.onpointercancel = () => { down = false; mask = false; };
  const setTool = v => { tool = v; $('#tools').querySelectorAll('button').forEach(z => z.classList.toggle('on', z.dataset.tool === v)); };
  $('#tools').onclick = e => { const b = e.target.closest('[data-tool]'); if (b) { setTool(b.dataset.tool); SFX.tap(); } };
  $('#inside').onchange = e => inside = e.target.checked;
  $('#size').oninput = e => size = +e.target.value;
  $('#flow').oninput = e => flow = +e.target.value;
  const setCol = c => { col = c; $('#now').style.setProperty('--c', c); document.querySelectorAll('#cols button,#mine button').forEach(z => z.classList.toggle('on', z.dataset.c === c)); if (tool === 'erase' || tool === 'stamp') setTool('water'); };
  const bowl = () => { const m = mix(drops); $('#paint').style.background = m || 'transparent'; $('#drops').innerHTML = drops.map(d => `<i style="background:${d}"></i>`).join(''); $('#useMix').disabled = !m; };
  const mine = () => { $('#mine').innerHTML = S.mixes.length ? S.mixes.map(c => `<button style="--c:${c}" data-c="${c}" class="${c === col ? 'on' : ''}" aria-label="สีผสม ${c}"></button>`).join('') : '<span class="mute" style="grid-column:1/-1;font-size:14px">ยังไม่มี ลองผสมดูนะ</span>'; };
  bowl(); mine();
  $('#cols').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; SFX.tap();
    if (mixOn) { if (drops.length < 12) drops.push(b.dataset.c); bowl(); SFX.pop(); } else setCol(b.dataset.c); };
  $('#mine').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { setCol(b.dataset.c); SFX.tap(); } };
  $('#mixon').onclick = () => { mixOn = !mixOn; $('#mixon').classList.toggle('alt', !mixOn); $('#mixhelp').textContent = mixOn ? 'แตะสีในจานสีเพื่อหยดลงถ้วย หยดสีเดิมหลายครั้ง = สีนั้นเยอะขึ้น' : 'กด “หยดสี” แล้วแตะสีในจานสีเพื่อหยดลงถ้วย'; };
  $('#useMix').onclick = () => { const m = mix(drops); if (!m) return; S.mixes = [m, ...S.mixes.filter(c => c !== m)].slice(0, 12); save(); mine(); setCol(m); mixOn = false; $('#mixon').classList.add('alt'); SFX.ok(); toast('ได้สีใหม่แล้ว!', 'palette'); };
  $('#emptyMix').onclick = () => { drops = []; bowl(); };
  $('#stamps').onclick = e => { const b = e.target.closest('[data-st]'); if (!b) return; stamp = b.dataset.st; $('#stamps').querySelectorAll('button').forEach(z => z.classList.toggle('on', z === b)); setTool('stamp'); SFX.tap(); };
  $('#tpl').onclick = async e => { const b = e.target.closest('[data-t]'); if (!b) return; SFX.tap(); $('#tpl').querySelectorAll('button').forEach(z => z.classList.toggle('on', z === b)); snap(); blank(); await setPage(b.dataset.t); };
  $('#undo').onclick = () => { const h = hist.pop(); if (h) x.putImageData(h, 0, 0); };
  $('#clr').onclick = () => { snap(); blank(); };
  const gal = () => { $('#gal').innerHTML = S.gallery.length ? S.gallery.map((g, i) => `<figure><img src="${g.img}" alt="ภาพวาดที่ ${i + 1}"><button data-del="${i}" aria-label="ลบภาพ">✕</button></figure>`).join('') : '<p class="mute">กด “เก็บภาพ” เพื่อเก็บผลงานไว้ที่นี่ (เก็บได้ 12 ภาพ)</p>'; };
  gal();
  $('#gal').onclick = e => { const b = e.target.closest('[data-del]'); if (!b) return; S.gallery.splice(+b.dataset.del, 1); save(); gal(); };
  $('#asave').onclick = () => {
    const t = document.createElement('canvas'); t.width = 400; t.height = 300; const tx = t.getContext('2d'); tx.drawImage(cv, 0, 0, 400, 300); tx.drawImage(lc, 0, 0, 400, 300);
    S.gallery.unshift({ img: t.toDataURL('image/jpeg', .75), d: dkey() }); S.gallery = S.gallery.slice(0, 12); save(); gal(); SFX.win(); confetti(30); toast('เก็บภาพลงแกลเลอรีแล้ว!', 'palette'); checkBadges();
  };
}

/* ---------- mock exam ---------- */
function exam() {
  V.innerHTML = `<section class="wband" style="background:var(--eng)"><div class="wrap"><h1 style="color:var(--eng-i)">ห้องสอบจำลอง</h1><p>ข้อสอบรวม 5 วิชา 20 ข้อ (วิชาละ 4 ข้อ) แยกตามชั้น ไม่มีเฉลยระหว่างทำ ดูเฉลยละเอียดตอนจบ</p>
    <div class="gsel" id="eg">${gradePicker(S.grade)}</div></div></section>
  <div class="wrap sec"><div class="grid">
    <div class="card" style="display:grid;gap:10px"><h3 class="row">${ic('turtle', 'ico big')} โหมดฝึก (ไม่จับเวลา)</h3><p class="mute">ค่อยๆ คิด เหมาะกับเด็กที่ยังไม่มั่นใจ</p><button class="btn" id="e1">เริ่มทำข้อสอบ</button></div>
    <div class="card" style="display:grid;gap:10px"><h3 class="row">${ic('timer', 'ico big')} โหมดจับเวลา 20 นาที</h3><p class="mute">ฝึกบริหารเวลาเหมือนสอบจริง${S.grade === 6 ? ' เตรียมสอบเข้า ม.1' : ''}</p><button class="btn" id="e2">เริ่มจับเวลา</button></div>
  </div>
  ${S.exams.length ? `<section class="sec"><h2>ประวัติการสอบ</h2><div class="card scroll"><table><thead><tr><th>วันที่</th><th>ชั้น</th><th>คะแนน</th><th>โหมด</th></tr></thead><tbody>${S.exams.slice(-8).reverse().map(e => `<tr><td>${e.d}</td><td>${GN(e.g)}</td><td><b>${e.s}/${e.n}</b></td><td>${e.timed ? 'จับเวลา' : 'ฝึก'}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
</div>`;
  $('#eg').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; S.grade = +b.dataset.g; save(); stats(); exam(); };
  const go2 = timed => {
    const order = SUBJ.flatMap(s => Array(4).fill(s.id));
    startPlay({ mode: 'exam', topics: [], d: 2, n: 20, timed, order });
  };
  $('#e1').onclick = () => go2(false); $('#e2').onclick = () => go2(true);
}
function examResult() {
  const n = P.n, c = P.log.filter(l => l.ok).length, bySub = {};
  P.log.forEach(l => { const s = TOPICS[l.q.tid]?.subj; if (!s) return; bySub[s] = bySub[s] || [0, 0]; bySub[s][1]++; if (l.ok) bySub[s][0]++; });
  S.exams.push({ d: dkey(), g: P.g, s: c, n, timed: !!P.timed }); S.coins += c * 2; save();
  c >= n * .6 ? (SFX.win(), confetti(80)) : SFX.no();
  const pct = Math.round(c / n * 100);
  PLAY.innerHTML = `<div class="ptop"><button class="x" id="px" aria-label="ปิด">✕</button></div><div class="pbody"><div class="result">
    ${ART.critter(S.pet, { mood: pct >= 60 ? 'joy' : 'happy', acc: S.care.wear })}
    <h2>${pct >= 80 ? 'ยอดเยี่ยม! พร้อมสอบแล้ว' : pct >= 60 ? 'ทำได้ดีมาก!' : 'ฝึกอีกนิด เก่งขึ้นแน่นอน!'}</h2>
    <div class="tally"><div><b>${c}/${n}</b>คะแนน</div><div><b>${pct}%</b>ถูกต้อง</div><div><b>+${c * 2}</b>${ic('coin')} เหรียญ</div></div>
    <div class="card" style="width:100%;text-align:left">${SUBJ.map(s => { const [a, b] = bySub[s.id] || [0, 0]; return `<div class="prow"><span>${s.short}</span><div class="mbar"><i class="s-${s.id}" style="width:${b ? a / b * 100 : 0}%"></i></div><b>${a}/${b}</b></div>`; }).join('')}</div>
    <details class="card" style="width:100%;text-align:left" open><summary><b>เฉลยทุกข้อ</b></summary>${P.log.map((l, i) => `<p style="margin-top:10px">${l.ok ? '✅' : '❌'} ${i + 1}. ${strip(l.q.p)}${l.q.v && /passage|eq|word/.test(l.q.v) ? ` <span class="mute">(${strip(l.q.v).slice(0, 90)})</span>` : ''}<br><span class="mute">ตอบ: ${esc(l.given)} · เฉลย: ${l.q.k === 'input' ? l.q.a + (l.q.u ? ' ' + l.q.u : '') : strip(l.q.a)}</span>${l.q.ex && !l.ok ? `<br><span class="mute">💡 ${strip(l.q.ex)}</span>` : ''}</p>`).join('')}</details>
    <button class="btn" id="back">กลับ</button></div></div>`;
  $('#px').onclick = $('#back').onclick = () => closePlay();
  checkBadges(); stats();
}

/* ---------- parent ---------- */
let parentOK = false;
function parent() {
  if (!parentOK) {
    const a = R(12, 19), b = R(3, 9);
    V.innerHTML = `<div class="wrap sec"><div class="card" style="max-width:520px;margin:0 auto;display:grid;gap:14px"><h2 class="row">${ic('family', 'ico big')} มุมผู้ปกครอง</h2><p class="mute">ตอบคำถามนี้เพื่อเข้าสู่หน้าผู้ปกครอง</p>
      <div class="eq">${a} × ${b} = ?</div><input type="number" id="pg" inputmode="numeric" aria-label="คำตอบ"><button class="btn" id="pgo">เข้าสู่หน้าผู้ปกครอง</button><p id="perr" class="mute"></p></div></div>`;
    const chk = () => { if (+$('#pg').value === a * b) { parentOK = true; parent(); } else { $('#perr').textContent = 'ยังไม่ถูกต้อง ลองอีกครั้ง'; } };
    $('#pgo').onclick = chk; $('#pg').onkeydown = e => { if (e.key === 'Enter') chk(); };
    return;
  }
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [d, S.days[dkey(d)] || { q: 0, c: 0 }]; });
  const mx = Math.max(10, ...days.map(d => d[1].q));
  const sub = SUBJ.map(s => { let c = 0, t = 0; for (const [id, v] of Object.entries(S.stat)) if (TOPICS[id]?.subj === s.id) { c += v.c; t += v.c + v.w; } return [s, c, t]; });
  const weak = Object.entries(S.stat).filter(([id, v]) => TOPICS[id] && v.c + v.w >= 4 && v.c / (v.c + v.w) < .7).sort((a, b) => a[1].c / (a[1].c + a[1].w) - b[1].c / (b[1].c + b[1].w)).slice(0, 6);
  const wk = days.reduce((a, d) => [a[0] + d[1].q, a[1] + d[1].c], [0, 0]);
  const TH_D = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
  V.innerHTML = `<section class="wband" style="background:var(--soc)"><div class="wrap"><h1 style="color:var(--soc-i)">พัฒนาการของ${esc(S.name)}</h1>
    <p>สัปดาห์นี้ทำแบบฝึก ${wk[0]} ข้อ ถูก ${wk[0] ? Math.round(wk[1] / wk[0] * 100) : 0}% · เรียนติดกัน ${streak()} วัน · ${GN(S.grade)}</p></div></section>
  <div class="wrap">
    <section class="sec"><h2>จำนวนข้อที่ทำใน 7 วัน</h2><div class="card"><div class="week">${days.map(([d, v]) => `<div><b>${v.q || ''}</b><i style="height:${v.q / mx * 100}%" title="ถูก ${v.c} จาก ${v.q}"></i>${TH_D[d.getDay()]}</div>`).join('')}</div></div></section>
    <section class="sec"><h2>ความแม่นยำแต่ละวิชา</h2><div class="card">${sub.map(([s, c, t]) => `<div class="prow"><span>${s.short}</span><div class="mbar"><i class="s-${s.id}" style="width:${t ? c / t * 100 : 0}%"></i></div><b>${t ? Math.round(c / t * 100) + '%' : '–'}</b></div>`).join('')}<p class="mute" style="margin-top:8px">จำนวนข้อที่ทำ: ${sub.map(([s, , t]) => `${s.short} ${t}`).join(' · ')}</p></div></section>
    <section class="sec"><h2>บทที่ลูกยังไม่เข้าใจ</h2><div class="card weak">${weak.length ? weak.map(([id, v]) => `<div><span><b>${TOPICS[id].name}</b> <span class="mute">(${SUB[TOPICS[id].subj].short}) ถูก ${Math.round(v.c / (v.c + v.w) * 100)}% จาก ${v.c + v.w} ข้อ</span></span><button class="btn sm" data-t="${id}">ฝึกบทนี้</button></div>`).join('') : '<p class="mute">ยังไม่พบบทที่ตอบถูกต่ำกว่า 70% (ต้องทำอย่างน้อย 4 ข้อต่อบท)</p>'}</div></section>
    ${S.exams.length ? `<section class="sec"><h2>ผลสอบจำลองล่าสุด</h2><div class="card">${S.exams.slice(-5).reverse().map(e => `<div class="prow"><span>${e.d.slice(5)} ${GN(e.g)}</span><div class="mbar"><i style="width:${e.s / e.n * 100}%;background:var(--ok)"></i></div><b>${e.s}/${e.n}</b></div>`).join('')}</div></section>` : ''}
    <section class="sec"><h2>ตั้งค่า</h2><div class="card" style="display:grid;gap:12px">
      <div class="switch"><span>เป้าหมายตอบถูกต่อวัน (ภารกิจ)</span><div class="gsel" id="goal" style="margin:0">${[10, 20, 30, 50].map(n => `<button data-n="${n}" class="${S.goal === n ? 'on' : ''}">${n}</button>`).join('')}</div></div>
      <div class="switch"><span>ชั้นเรียน</span><div class="gsel" id="pgr" style="margin:0">${gradePicker(S.grade)}</div></div>
      <div class="switch"><span>ล้างความก้าวหน้าทั้งหมด</span><button class="btn alt sm" id="reset">ล้างข้อมูล</button></div>
      <p class="mute">ข้อมูลเก็บไว้ในเบราว์เซอร์นี้เท่านั้น ไม่มีโฆษณา ไม่มีการซื้อในแอป</p>
    </div></section>
  </div>`;
  V.querySelector('.weak').onclick = e => { const b = e.target.closest('[data-t]'); if (b) startPlay({ mode: 'level', topics: [b.dataset.t], d: 1, n: 8, sid: TOPICS[b.dataset.t].subj }); };
  $('#goal').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; S.goal = +b.dataset.n; save(); parent(); };
  $('#pgr').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; S.grade = +b.dataset.g; save(); stats(); parent(); };
  $('#reset').onclick = () => {
    const m = document.createElement('div'); m.className = 'modal';
    m.innerHTML = `<div class="card"><h3>ล้างความก้าวหน้าทั้งหมด?</h3><p class="mute">ดาว เหรียญ สติกเกอร์ สัตว์เลี้ยง และภาพวาดจะหายทั้งหมด ย้อนกลับไม่ได้</p><div class="row"><button class="btn alt" id="r-no">ยกเลิก</button><button class="btn" id="r-yes" style="background:var(--bad)">ล้างข้อมูล</button></div></div>`;
    document.body.append(m);
    m.querySelector('#r-no').onclick = () => m.remove();
    m.querySelector('#r-yes').onclick = () => { m.remove(); S = fresh(); haveBadge.clear(); save(); parentOK = false; go('home'); };
  };
}

/* ---------- boot ---------- */
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S }));
const start = d => { if (d && d.S && !S.setup) load(d.S); route(); };
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
