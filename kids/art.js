/* Little Wonder World — drawings (all SVG made in code) */
const ART = (() => {
  const OL = '#4b3b5c';
  let tileG, ICN;
  const PETS = {
    bunny: { name: 'บันนี่', body: '#fff1dc', dark: '#f0d3b4', belly: '#fffaf2', inner: '#ffb3c7', ear: 'long', muzzle: '#fffaf2', cheek: .85 },
    bear:  { name: 'หมีโกโก้', body: '#c08a5e', dark: '#9a6640', belly: '#f2dcc0', inner: '#f2dcc0', ear: 'round', muzzle: '#f2dcc0' },
    cat:   { name: 'เหมียวมิว', body: '#ffffff', dark: '#e3dcef', belly: '#ffffff', inner: '#ffc2d4', ear: 'point', muzzle: '#ffffff', whisk: 1, bow: '#a77ce8' },
    chick: { name: 'ลูกเจี๊ยบปุย', body: '#ffd84a', dark: '#f0b92a', belly: '#fff2a8', inner: '#ffd84a', ear: 'none', muzzle: null, beak: 1 },
    fox:   { name: 'ฟ็อกซ์', body: '#ff9a52', dark: '#e57532', belly: '#fff3e6', inner: '#ffd2b0', ear: 'point', muzzle: '#fff3e6' },
    panda: { name: 'แพนแพน', body: '#ffffff', dark: '#dcdae6', belly: '#ffffff', inner: '#3d3550', ear: 'round', muzzle: '#ffffff', patch: '#3d3550', earCol: '#3d3550' }
  };

  function ears(p, line) {
    const f = line ? '#fff' : (p.earCol || p.body), s = `stroke="${OL}" stroke-width="3" stroke-linejoin="round"`;
    const fi = line ? '#fff' : p.inner;
    if (p.ear === 'point') return `<path d="M27 56 Q20 24 30 12 Q44 20 58 36Z" fill="${f}" ${s}/><path d="M33 46 Q30 30 33 22 Q42 28 49 36Z" fill="${fi}"/>
      <path d="M93 56 Q100 24 90 12 Q76 20 62 36Z" fill="${f}" ${s}/><path d="M87 46 Q90 30 87 22 Q78 28 71 36Z" fill="${fi}"/>`;
    if (p.ear === 'long') return `<ellipse cx="44" cy="20" rx="11" ry="26" transform="rotate(-10 44 20)" fill="${f}" ${s}/><ellipse cx="44" cy="22" rx="5.5" ry="17" transform="rotate(-10 44 22)" fill="${fi}"/>
      <ellipse cx="76" cy="20" rx="11" ry="26" transform="rotate(10 76 20)" fill="${f}" ${s}/><ellipse cx="76" cy="22" rx="5.5" ry="17" transform="rotate(10 76 22)" fill="${fi}"/>`;
    if (p.ear === 'round') return `<circle cx="32" cy="36" r="13" fill="${f}" ${s}/><circle cx="88" cy="36" r="13" fill="${f}" ${s}/>
      ${p.patch ? '' : `<circle cx="32" cy="37" r="6.5" fill="${fi}"/><circle cx="88" cy="37" r="6.5" fill="${fi}"/>`}`;
    return `<path d="M57 34 q-8 -14 3 -18 q-1 9 6 14" fill="${f}" ${s}/>`;
  }

  function face(p, mood, line) {
    const ink0 = '#2e2738', pz = p.patch && !line;
    const ink = pz ? '#ffffff' : ink0, gl = pz ? '#33313b' : '#fff';
    let eyes, mouth;
    if (mood === 'sad') {
      eyes = `<path d="M40 64 q6 -5 12 0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M68 64 q6 -5 12 0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M54 84 q6 -5 12 0" stroke="${ink0}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    } else if (mood === 'joy') {
      eyes = `<path d="M40 66 q6 -8 12 0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M68 66 q6 -8 12 0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M52 79 q8 12 16 0Z" fill="#c2415b"/><path d="M55 83 q5 4 10 0" fill="#ff8fa3"/>`;
    } else if (mood === 'eat') {
      eyes = `<path d="M40 64 q6 6 12 0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M68 64 q6 6 12 0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="60" cy="83" rx="6" ry="5" fill="#c2415b"/>`;
    } else {
      eyes = `<ellipse cx="46" cy="64" rx="5.5" ry="7" fill="${ink}"/><ellipse cx="74" cy="64" rx="5.5" ry="7" fill="${ink}"/>
        <circle cx="48" cy="61" r="2.2" fill="${gl}"/><circle cx="76" cy="61" r="2.2" fill="${gl}"/>`;
      mouth = `<path d="M53 80 q3.5 4 7 0 q3.5 4 7 0" stroke="${ink0}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    }
    const patch = p.patch && !line ? `<ellipse cx="45" cy="65" rx="10" ry="12" transform="rotate(20 45 65)" fill="${p.patch}"/><ellipse cx="75" cy="65" rx="10" ry="12" transform="rotate(-20 75 65)" fill="${p.patch}"/>` : '';
    const eyesP = eyes;
    const muz = p.muzzle && !line ? `<ellipse cx="60" cy="80" rx="15" ry="11" fill="${p.muzzle}"/>` : '';
    const nose = p.beak ? `<path d="M52 74 L68 74 L60 84Z" fill="#ff9a3c" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>` : `<ellipse cx="60" cy="74" rx="4.5" ry="3.2" fill="${ink0}"/>`;
    const cheeks = line ? '' : `<ellipse cx="36" cy="77" rx="6" ry="4" fill="#ff8fa3" opacity="${p.cheek || .6}"/><ellipse cx="84" cy="77" rx="6" ry="4" fill="#ff8fa3" opacity="${p.cheek || .6}"/>`;
    const wh = p.whisk ? `<path d="M30 76 h-12 M30 81 l-11 4 M90 76 h12 M90 81 l11 4" stroke="${ink0}" stroke-width="1.6" stroke-linecap="round"/>` : '';
    return patch + muz + eyesP + nose + (p.beak ? '' : mouth) + cheeks + wh;
  }

  function acc(list) {
    let s = '';
    if (list.includes('scarf')) s += `<path d="M34 98 q26 12 52 0 l0 8 q-26 12 -52 0Z" fill="#ff7b86" stroke="${OL}" stroke-width="2.5"/><path d="M74 104 l6 16 l8 -3 l-5 -14Z" fill="#c9343a"/>`;
    if (list.includes('glasses')) s += `<g fill="none" stroke="#3a3346" stroke-width="3"><circle cx="46" cy="64" r="10"/><circle cx="74" cy="64" r="10"/><path d="M56 63 h8"/></g><circle cx="46" cy="64" r="9" fill="#bfe6ff" opacity=".35"/><circle cx="74" cy="64" r="9" fill="#bfe6ff" opacity=".35"/>`;
    if (list.includes('bow')) s += `<g transform="translate(84 30) rotate(18)" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"><path d="M0 0 L-14 -9 L-14 9Z" fill="#ff6f9c"/><path d="M0 0 L14 -9 L14 9Z" fill="#ff6f9c"/><circle r="4.5" fill="#e04a7d"/></g>`;
    if (list.includes('pbow')) s += `<g transform="translate(86 30) rotate(18)" stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"><path d="M0 0 L-14 -9 L-14 9Z" fill="#b48cf0"/><path d="M0 0 L14 -9 L14 9Z" fill="#b48cf0"/><circle r="4.5" fill="#8f62dc"/></g>`;
    if (list.includes('hat')) s += `<path d="M44 34 L60 0 L76 34Z" fill="#7cc4ff" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 22 L70 22 L72 28 L48 28Z" fill="#ffd84a"/><circle cx="60" cy="1" r="5" fill="#ff6f9c"/>`;
    if (list.includes('crown')) s += `<path d="M40 34 L42 12 L51 24 L60 8 L69 24 L78 12 L80 34Z" fill="#ffc83d" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="60" cy="22" r="3.5" fill="#e5484d"/><circle cx="47" cy="27" r="2.5" fill="#4aa3ff"/><circle cx="73" cy="27" r="2.5" fill="#4aa3ff"/>`;
    return s;
  }

  /* kind: pet key; o: {mood, acc:[], line:bool} */
  /* painted mascots (img/<kind>.webp); head anchors in fractions of the picture so accessories sit on the head */
  const PIC = { bunny: { w: 207, h: 360, cx: .57, ey: .43, hw: .74 }, bear: { w: 228, h: 360, cx: .51, ey: .30, hw: .86 },
    cat: { w: 214, h: 360, cx: .51, ey: .37, hw: .9 }, chick: { w: 260, h: 297, cx: .50, ey: .40, hw: .66 }, fox: { w: 251, h: 360, cx: .41, ey: .37, hw: .74 } };
  function picCritter(kind, o) {
    const m = PIC[kind], p = PETS[kind], mood = o.mood || 'happy', w = m.w * 132 / m.h, x0 = -2 + (124 - w) / 2;
    const X = x0 + m.cx * w, Y = -4 + m.ey * 132, k = m.hw * w / 76;
    const accs = (o.acc || []).filter(a => a !== 'pbow');
    const f = n => +n.toFixed(2);
    const extra = mood === 'sad' ? `<path d="M${f(X + 22 * k)} ${f(Y + 6)} q4 7 0 10 q-4 -3 0 -10Z" fill="#7cc4ff" stroke="${OL}" stroke-width="1.5"/>`
      : mood === 'joy' ? sparkle(f(X - 44 * k), f(Y - 30 * k), 5, '#ffd84d') + sparkle(f(X + 46 * k), f(Y - 36 * k), 4, '#ff9cc0') : '';
    return `<svg viewBox="-2 -4 124 132" class="critter cimg m-${mood}" role="img" aria-label="${p.name}">
      <image href="img/${kind}.webp" x="${f(x0)}" y="-4" width="${f(w)}" height="132"/>
      ${accs.length ? `<g transform="translate(${f(X - 60 * k)} ${f(Y - 64 * k)}) scale(${f(k)})">${acc(accs)}</g>` : ''}${extra}</svg>`;
  }
  function critter(kind, o = {}) {
    if (PIC[kind] && !o.line && !o.svg) return picCritter(kind, o);
    const p = PETS[kind] || PETS.fox, line = !!o.line, mood = o.mood || 'happy';
    const st = `stroke="${OL}" stroke-width="3" stroke-linejoin="round"`;
    const fb = line ? '#fff' : p.body, fl = line ? '#fff' : p.belly;
    const tail = kind === 'fox' ? `<path d="M84 106 q34 -2 28 -34 q-14 12 -30 16Z" fill="${fb}" ${st}/>${line ? '' : `<path d="M108 80 q5 -5 4 -9 q-6 7 -13 7Z" fill="#fff3e6"/>`}`
      : kind === 'cat' ? `<path d="M86 108 q24 4 22 -18" fill="none" stroke="${OL}" stroke-width="9" stroke-linecap="round"/><path d="M86 108 q24 4 22 -18" fill="none" stroke="${fb}" stroke-width="4" stroke-linecap="round"/>`
      : kind === 'bunny' ? `<circle cx="88" cy="110" r="8" fill="${fl}" ${st}/>` : '';
    const feet = `<ellipse cx="46" cy="118" rx="10" ry="5" fill="${fb}" ${st}/><ellipse cx="74" cy="118" rx="10" ry="5" fill="${fb}" ${st}/>`;
    const arms = kind === 'chick' ? `<path d="M31 98 q-10 4 -8 12 q6 -2 10 -6Z" fill="${fb}" ${st}/><path d="M89 98 q10 4 8 12 q-6 -2 -10 -6Z" fill="${fb}" ${st}/>`
      : `<ellipse cx="33" cy="102" rx="6" ry="9" transform="rotate(25 33 102)" fill="${fb}" ${st}/><ellipse cx="87" cy="102" rx="6" ry="9" transform="rotate(-25 87 102)" fill="${fb}" ${st}/>`;
    const accs = [...(o.acc || [])];
    if (p.bow && !accs.includes('bow')) accs.push('pbow');
    return `<svg viewBox="-2 -4 124 132" class="critter" role="img" aria-label="${p.name}">
      ${line ? '' : `<ellipse cx="60" cy="123" rx="36" ry="4.5" fill="#4b3b5c" opacity=".14"/>`}
      ${tail}${feet}
      <ellipse cx="60" cy="104" rx="29" ry="18" fill="${fb}" ${st}/>
      <ellipse cx="60" cy="108" rx="16" ry="10.5" fill="${fl}"/>
      ${arms}
      ${ears(p, line)}
      <ellipse cx="60" cy="66" rx="38" ry="34" fill="${fb}" ${st}/>
      ${line ? '' : `<path d="M25.5 74 a38 34 0 0 0 69 0 a38 28 0 0 1 -69 0Z" fill="${p.dark}" opacity=".45"/><ellipse cx="42" cy="44" rx="11" ry="6" fill="#fff" opacity=".55"/>`}
      ${face(p, mood, line)}
      ${line ? '' : acc(accs)}
    </svg>`;
  }

  const OLs = `stroke="${OL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  function cloud(x, y, sc, op = 1) {
    return `<g transform="translate(${x} ${y}) scale(${sc})" opacity="${op}"><path d="M-40 14 a14 14 0 0 1 4 -26 a20 20 0 0 1 36 -8 a18 18 0 0 1 32 8 a14 14 0 0 1 8 26Z" fill="#fff" ${OLs}/><path d="M-36 10 h64" stroke="#e8ddf8" stroke-width="4" stroke-linecap="round"/></g>`;
  }
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-4" width="6" height="12" rx="2" fill="#a8744c" ${OLs}/><circle cx="0" cy="-14" r="13" fill="#79d486" ${OLs}/><circle cx="-4" cy="-18" r="4" fill="#fff" opacity=".45"/></g>`;
  const shroom = (x, y, s = 1, c = '#ff7b86') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-6" width="8" height="10" rx="3" fill="#fff1dc" ${OLs}/><path d="M-12 -4 q0 -14 12 -14 q12 0 12 14Z" fill="${c}" ${OLs}/><circle cx="-4" cy="-11" r="2.2" fill="#fff"/><circle cx="5" cy="-9" r="1.8" fill="#fff"/></g>`;
  const flowerS = (x, y, c = '#ff9cc0') => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle cx="0" cy="-5" r="3.6" fill="${c}" stroke="${OL}" stroke-width="1.6" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#ffd84a" stroke="${OL}" stroke-width="1.6"/></g>`;
  const hut = (x, y, s = 1, roof = '#a77ce8') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-20" width="28" height="22" rx="3" fill="#fff1dc" ${OLs}/><path d="M-19 -18 L0 -36 L19 -18Z" fill="${roof}" ${OLs}/><rect x="-4" y="-10" width="8" height="12" rx="3" fill="#ff9cc0" ${OLs}/></g>`;
  const castleS = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-40" width="60" height="40" fill="#e8ddf8" ${OLs}/><rect x="-42" y="-56" width="18" height="56" fill="#fff1dc" ${OLs}/><rect x="24" y="-56" width="18" height="56" fill="#fff1dc" ${OLs}/><path d="M-46 -56 L-33 -80 L-20 -56Z M20 -56 L33 -80 L46 -56Z" fill="#ff9cc0" ${OLs}/><rect x="-11" y="-66" width="22" height="30" fill="#fff1dc" ${OLs}/><path d="M-15 -66 L0 -92 L15 -66Z" fill="#a77ce8" ${OLs}/><path d="M-8 0 v-14 a8 8 0 0 1 16 0 v14" fill="#c08a5e" ${OLs}/><circle cx="-33" cy="-40" r="4" fill="#9fd8ff" ${OLs}/><circle cx="33" cy="-40" r="4" fill="#9fd8ff" ${OLs}/><path d="M0 -92 v-8 l10 3 l-10 3" fill="#ffd84a" stroke="${OL}" stroke-width="2"/></g>`;
  function island(x, y, s, label, lc, deco = '') {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-62 0 Q-54 46 -14 66 Q0 92 14 66 Q54 46 62 0Z" fill="#d9a06c" ${OLs}/>
      <path d="M-62 0 Q-54 46 -14 66 L0 36 Z" fill="#b97f4f" opacity=".7"/>
      <path d="M-30 30 q6 4 12 0 M14 40 q6 4 12 0" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round" opacity=".5"/>
      <path d="M-66 0 a66 17 0 0 0 132 0 a66 17 0 0 0 -132 0Z" fill="#8fdc8f" ${OLs}/>
      <path d="M-50 4 q10 10 24 4 q8 8 20 2 q10 8 22 0 q12 8 26 -2" fill="none" stroke="#5fbf6c" stroke-width="3" stroke-linecap="round"/>
      ${deco}
      <g transform="translate(14 -10)"><rect x="-20" y="-40" width="40" height="38" rx="11" fill="#fffaf2" stroke="${lc}" stroke-width="4"/><rect x="-20" y="-40" width="40" height="38" rx="11" fill="none" stroke="${OL}" stroke-width="1.5" opacity=".4"/>
      <text x="0" y="-13" text-anchor="middle" font-size="${label.length > 2 ? 17 : 22}" font-weight="700" fill="${lc}" font-family="Mali, sans-serif">${label}</text></g>
    </g>`;
  }
  const sparkle = (x, y, r = 6, c = '#fff') => `<path d="M${x} ${y - r} Q${x + r * .2} ${y - r * .2} ${x + r} ${y} Q${x + r * .2} ${y + r * .2} ${x} ${y + r} Q${x - r * .2} ${y + r * .2} ${x - r} ${y} Q${x - r * .2} ${y - r * .2} ${x} ${y - r}Z" fill="${c}"/>`;

  function hero(pet, accs) {
    return `<svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMid slice" class="hero-svg" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stroke="none" stop-color="#ffe9f0"/></linearGradient>
      </defs>
      <rect width="800" height="380" fill="url(#sky)"/>
      ${sparkle(60, 40, 7)}${sparkle(300, 70, 5)}${sparkle(560, 30, 6)}${sparkle(760, 150, 5)}${sparkle(470, 190, 4)}
      <g><circle cx="700" cy="70" r="46" fill="#fff07a" opacity=".55"/><circle cx="700" cy="70" r="34" fill="#ffd84a" ${OLs}/><circle cx="690" cy="66" r="3" fill="${OL}"/><circle cx="710" cy="66" r="3" fill="${OL}"/><path d="M692 77 q8 7 16 0" fill="none" ${OLs}/><ellipse cx="683" cy="76" rx="5" ry="3" fill="#ff8fa3" opacity=".7"/><ellipse cx="717" cy="76" rx="5" ry="3" fill="#ff8fa3" opacity=".7"/></g>
      <path d="M598 40 a16 16 0 1 0 12 26 a13 13 0 1 1 -12 -26Z" fill="#fffbd1" ${OLs} opacity=".9"/>
      ${cloud(110, 66, 1)}${cloud(430, 44, .75, .95)}${cloud(620, 160, .65, .95)}
      <path d="M0 322 Q200 262 400 292 T800 282 V380 H0Z" fill="#c6efc9" ${OLs}/>
      <path d="M0 346 Q220 306 430 336 T800 326 V380 H0Z" fill="#9fe0a6" ${OLs}/>
      ${flowerS(60, 352, '#ff9cc0')}${flowerS(150, 340, '#c8b6ff')}${flowerS(560, 350, '#ffd84a')}${flowerS(720, 345, '#ff9cc0')}${shroom(110, 352, 1.2)}${shroom(650, 352, 1, '#a77ce8')}${hut(760, 330, .9, '#ff9cc0')}
      <path d="M120 380 Q260 250 520 230 Q640 222 760 160" stroke="${OL}" stroke-width="44" fill="none" stroke-linecap="round"/>
      <path d="M120 380 Q260 250 520 230 Q640 222 760 160" stroke="#ff9cc0" stroke-width="38" fill="none" stroke-linecap="round"/>
      <path d="M120 380 Q260 250 520 230 Q640 222 760 160" stroke="#ffd84a" stroke-width="26" fill="none" stroke-linecap="round"/>
      <path d="M120 380 Q260 250 520 230 Q640 222 760 160" stroke="#8fdc8f" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M120 380 Q260 250 520 230 Q640 222 760 160" stroke="#9fd8ff" stroke-width="5" fill="none" stroke-linecap="round"/>
      ${island(130, 170, .9, 'ก', '#2f7fc1', tree(-40, -4) + shroom(-18, 2, .9))}
      ${island(325, 118, .75, '123', '#b07800', tree(-44, -2, .9) + flowerS(40, 4))}
      ${island(505, 108, .8, 'ABC', '#4b8a2a', castleS(-34, 0, .48))}
      ${island(665, 218, .85, '⚗', '#c2456f', shroom(-40, 2, 1.1, '#a77ce8') + flowerS(-22, 8, '#ffd84a'))}
      ${island(420, 248, .6, '🌏', '#7650bd', hut(-36, 2, .9))}
      <g transform="translate(250 190) scale(1.45)">${critter(pet, { mood: 'joy', acc: accs }).replace('class="critter"', 'width="124" height="132"')}</g>
    </svg>`;
  }

  function clock(h, m) {
    let nums = '';
    for (let i = 1; i <= 12; i++) {
      const a = i * Math.PI / 6;
      nums += `<text x="${100 + 72 * Math.sin(a)}" y="${100 - 72 * Math.cos(a) + 7}" text-anchor="middle" font-size="19" font-weight="700" fill="#3a3346" font-family="Mali,sans-serif">${i}</text>`;
    }
    let ticks = '';
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30, r1 = i % 5 ? 86 : 82;
      ticks += `<line x1="${100 + r1 * Math.sin(a)}" y1="${100 - r1 * Math.cos(a)}" x2="${100 + 90 * Math.sin(a)}" y2="${100 - 90 * Math.cos(a)}" stroke="#3a3346" stroke-width="${i % 5 ? 1 : 2.5}"/>`;
    }
    const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
    return `<svg viewBox="0 0 200 200" class="qsvg" role="img" aria-label="นาฬิกา">
      <circle cx="100" cy="100" r="98" fill="#ffb86b"/><circle cx="100" cy="100" r="92" fill="#fffdf6"/>${ticks}${nums}
      <line x1="100" y1="100" x2="${100 + 48 * Math.sin(ha)}" y2="${100 - 48 * Math.cos(ha)}" stroke="#2f7fc1" stroke-width="7" stroke-linecap="round"/>
      <line x1="100" y1="100" x2="${100 + 72 * Math.sin(ma)}" y2="${100 - 72 * Math.cos(ma)}" stroke="#e5484d" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="100" cy="100" r="6" fill="#3a3346"/></svg>`;
  }

  function pie(k, n, col = '#ff8fa3') {
    if (n === 1) return `<svg viewBox="0 0 200 200" class="qsvg"><circle cx="100" cy="100" r="90" fill="${k ? col : '#fff'}" stroke="#3a3346" stroke-width="3"/></svg>`;
    let s = '';
    for (let i = 0; i < n; i++) {
      const a1 = i / n * 2 * Math.PI, a2 = (i + 1) / n * 2 * Math.PI;
      const x1 = 100 + 90 * Math.sin(a1), y1 = 100 - 90 * Math.cos(a1), x2 = 100 + 90 * Math.sin(a2), y2 = 100 - 90 * Math.cos(a2);
      s += `<path d="M100 100 L${x1} ${y1} A90 90 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${x2} ${y2}Z" fill="${i < k ? col : '#fff'}" stroke="#3a3346" stroke-width="3" stroke-linejoin="round"/>`;
    }
    return `<svg viewBox="0 0 200 200" class="qsvg" role="img" aria-label="วงกลมแบ่งส่วน">${s}</svg>`;
  }

  function bar(k, n, col = '#7cc4ff') {
    const w = 260 / n;
    let s = '';
    for (let i = 0; i < n; i++) s += `<rect x="${10 + i * w}" y="20" width="${w}" height="60" fill="${i < k ? col : '#fff'}" stroke="#3a3346" stroke-width="3"/>`;
    return `<svg viewBox="0 0 280 100" class="qsvg wide">${s}</svg>`;
  }

  const SHAPES = {
    'วงกลม': '<circle cx="100" cy="100" r="70"/>',
    'สามเหลี่ยม': '<path d="M100 26 L176 160 L24 160Z"/>',
    'สี่เหลี่ยมจัตุรัส': '<rect x="36" y="36" width="128" height="128"/>',
    'สี่เหลี่ยมผืนผ้า': '<rect x="16" y="56" width="168" height="88"/>',
    'วงรี': '<ellipse cx="100" cy="100" rx="84" ry="52"/>',
    'ห้าเหลี่ยม': '<path d="M100 24 L176 80 L147 168 L53 168 L24 80Z"/>',
    'หกเหลี่ยม': '<path d="M60 30 L140 30 L180 100 L140 170 L60 170 L20 100Z"/>',
    'สี่เหลี่ยมขนมเปียกปูน': '<path d="M100 20 L170 100 L100 180 L30 100Z"/>'
  };
  const SHAPE_SIDES = { 'สามเหลี่ยม': 3, 'สี่เหลี่ยมจัตุรัส': 4, 'สี่เหลี่ยมผืนผ้า': 4, 'ห้าเหลี่ยม': 5, 'หกเหลี่ยม': 6, 'สี่เหลี่ยมขนมเปียกปูน': 4 };
  function shape(n, col = '#8fd694') {
    return `<svg viewBox="0 0 200 200" class="qsvg" role="img" aria-label="รูปทรง"><g fill="${col}" stroke="#3a3346" stroke-width="4" stroke-linejoin="round">${SHAPES[n]}</g></svg>`;
  }

  function rect(w, h, unit = 'ซม.', tri) {
    const sc = 200 / Math.max(w, h), W = Math.max(40, w * sc), H = Math.max(40, h * sc);
    const x = (260 - W) / 2, y = (240 - H) / 2;
    const body = tri ? `<path d="M${x} ${y + H} L${x + W} ${y + H} L${x + W * .3} ${y}Z" fill="#c8b6ff" stroke="#3a3346" stroke-width="3"/><line x1="${x + W * .3}" y1="${y}" x2="${x + W * .3}" y2="${y + H}" stroke="#3a3346" stroke-dasharray="6 5" stroke-width="2"/>
      <text x="${x + W * .3 + 6}" y="${y + H / 2}" font-size="15" fill="#3a3346" font-family="Mali,sans-serif">สูง ${h} ${unit}</text>`
      : `<rect x="${x}" y="${y}" width="${W}" height="${H}" fill="#c8b6ff" stroke="#3a3346" stroke-width="3"/><text x="${x + W + 6}" y="${y + H / 2 + 5}" font-size="15" fill="#3a3346" font-family="Mali,sans-serif">${h} ${unit}</text>`;
    return `<svg viewBox="-10 -10 330 270" class="qsvg wide">${body}<text x="${x + W / 2}" y="${y + H + 22}" text-anchor="middle" font-size="15" fill="#3a3346" font-family="Mali,sans-serif">${w} ${unit}</text></svg>`;
  }

  const DIRS = ['เหนือ', 'ตะวันออกเฉียงเหนือ', 'ตะวันออก', 'ตะวันออกเฉียงใต้', 'ใต้', 'ตะวันตกเฉียงใต้', 'ตะวันตก', 'ตะวันตกเฉียงเหนือ'];
  function compass(i) {
    const a = i * 45;
    return `<svg viewBox="0 0 200 200" class="qsvg" role="img" aria-label="เข็มทิศ">
      <circle cx="100" cy="100" r="94" fill="#fffdf6" stroke="#7a56c2" stroke-width="5"/>
      <text x="100" y="26" text-anchor="middle" font-size="18" font-weight="700" fill="#e5484d" font-family="Mali,sans-serif">N</text>
      <path d="M100 40 L108 100 L100 160 L92 100Z" fill="#e8ddf8"/><path d="M40 100 L100 92 L160 100 L100 108Z" fill="#e8ddf8"/>
      <g transform="rotate(${a} 100 100)"><path d="M100 28 L114 104 L86 104Z" fill="#ff7a59"/><rect x="96" y="100" width="8" height="40" rx="4" fill="#ff7a59"/></g>
      <circle cx="100" cy="100" r="6" fill="#3a3346"/></svg>`;
  }

  const MONEY = { 1: ['#cfd3da', 'coin s'], 2: ['#e7c35a', 'coin s'], 5: ['#cfd3da', 'coin m'], 10: ['#e7c35a', 'coin l'], 20: ['#7fcf8a', 'note'], 50: ['#7cc4ff', 'note'], 100: ['#ff8f8f', 'note'], 500: ['#c8a2ff', 'note'], 1000: ['#d9b48a', 'note'] };
  function money(list) {
    return `<div class="money">${list.map(v => `<span class="${MONEY[v][1]}" style="--c:${MONEY[v][0]}">${v}<small>บาท</small></span>`).join('')}</div>`;
  }

  function medal(sym, col, on) {
    const inner = sym.startsWith('t:') ? tileG(sym.slice(2)) : (ICN()[sym] || '');
    return `<svg viewBox="0 0 80 96" class="medal ${on ? '' : 'off'}"><path d="M22 0 L40 30 L58 0Z" fill="${on ? '#ff7b86' : '#ccc'}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 0 L40 18 L50 0Z" fill="${on ? '#7cc4ff' : '#bbb'}"/>
      <circle cx="40" cy="58" r="32" fill="${on ? col : '#e3e0ea'}" stroke="${OL}" stroke-width="3"/><circle cx="40" cy="58" r="25" fill="${on ? '#fff8e1' : '#f2f0f5'}" stroke="${OL}" stroke-width="2"/>
      <g transform="translate(23 41) scale(.53)" ${on ? '' : 'opacity=".35"'}>${inner}</g></svg>`;
  }
  /* line-art colouring templates */
  const TEMPLATES = {
    fox: () => critter('fox', { line: true }),
    chick: () => critter('chick', { line: true }),
    house: () => `<svg viewBox="0 0 200 200" fill="#fff" stroke="#3a3346" stroke-width="3" stroke-linejoin="round"><path d="M30 95 L100 35 L170 95Z"/><rect x="45" y="95" width="110" height="80"/><rect x="88" y="125" width="26" height="50"/><rect x="56" y="108" width="24" height="22"/><rect x="122" y="108" width="24" height="22"/><circle cx="160" cy="35" r="16"/><path d="M10 175 H190"/><path d="M20 60 q10 -14 24 -4 q10 -12 22 2 q-12 10 -46 2Z"/></svg>`,
    fish: () => `<svg viewBox="0 0 200 200" fill="#fff" stroke="#3a3346" stroke-width="3" stroke-linejoin="round"><path d="M30 100 Q90 40 150 100 Q90 160 30 100Z"/><path d="M150 100 L185 70 L178 100 L185 130Z"/><circle cx="60" cy="92" r="7"/><path d="M80 70 q10 30 0 60"/><path d="M105 72 q10 28 0 56"/><circle cx="40" cy="40" r="8"/><circle cx="60" cy="25" r="5"/><path d="M20 180 q15 -20 30 0 q15 -20 30 0 q15 -20 30 0 q15 -20 30 0 q15 -20 30 0"/></svg>`,
    flower: () => `<svg viewBox="0 0 200 200" fill="#fff" stroke="#3a3346" stroke-width="3"><path d="M100 110 V190"/><path d="M100 160 q-30 -20 -40 0 q20 14 40 0Z"/><path d="M100 150 q30 -24 44 -4 q-22 14 -44 4Z"/>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="100" cy="58" rx="16" ry="28" transform="rotate(${a} 100 82)"/>`).join('')}<circle cx="100" cy="82" r="16"/></svg>`,
    rocket: () => `<svg viewBox="0 0 200 200" fill="#fff" stroke="#3a3346" stroke-width="3" stroke-linejoin="round"><path d="M100 14 Q140 50 136 130 H64 Q60 50 100 14Z"/><circle cx="100" cy="70" r="16"/><path d="M64 100 L40 140 L66 132Z"/><path d="M136 100 L160 140 L134 132Z"/><path d="M78 130 L86 170 L100 150 L114 170 L122 130Z"/><circle cx="30" cy="40" r="5"/><circle cx="170" cy="30" r="4"/><path d="M160 70 l4 8 l8 4 l-8 4 l-4 8 l-4 -8 l-8 -4 l8 -4Z"/></svg>`
  };


  /* ---- 2D cartoon icon set (same outline + soft shade everywhere) ---- */
  const o = `stroke="${OL}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const sh = (d, c = '#000', op = .12) => `<path d="${d}" fill="${c}" opacity="${op}"/>`;
  const star5 = (cx, cy, r, fill, extra = '') => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .48 : r; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${fill}" ${o} ${extra}/>`; };
  const I = {
    home: `<path d="M10 30 L32 11 L54 30 V54 H10Z" fill="#ffd2b0" ${o}/><path d="M6 32 L32 9 L58 32" fill="none" stroke="#ff7b86" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 32 L32 9 L58 32" fill="none" ${o}/><rect x="26" y="37" width="12" height="17" rx="5" fill="#a77ce8" ${o}/><circle cx="18" cy="38" r="4" fill="#9fd8ff" ${o}/>`,
    game: `<path d="M12 22 h40 a10 10 0 0 1 10 12 l-3 12 a7 7 0 0 1 -12 3 l-5 -6 h-20 l-5 6 a7 7 0 0 1 -12 -3 l-3 -12 a10 10 0 0 1 10 -12Z" fill="#a77ce8" ${o}/><path d="M18 30 v10 M13 35 h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="31" r="3.5" fill="#ffd84a" ${o}/><circle cx="50" cy="38" r="3.5" fill="#ff7b86" ${o}/>`,
    paw: `<ellipse cx="32" cy="42" rx="14" ry="12" fill="#ff9cc0" ${o}/><circle cx="14" cy="28" r="6" fill="#ff9cc0" ${o}/><circle cx="24" cy="16" r="6" fill="#ff9cc0" ${o}/><circle cx="40" cy="16" r="6" fill="#ff9cc0" ${o}/><circle cx="50" cy="28" r="6" fill="#ff9cc0" ${o}/>`,
    trophy: `<path d="M18 10 h28 v14 a14 14 0 0 1 -28 0Z" fill="#ffc83d" ${o}/><path d="M18 14 h-8 a8 10 0 0 0 10 14 M46 14 h8 a8 10 0 0 1 -10 14" fill="none" ${o}/><rect x="28" y="38" width="8" height="8" fill="#ffc83d" ${o}/><rect x="19" y="46" width="26" height="9" rx="3" fill="#a77ce8" ${o}/>${sh('M32 10 h14 v14 a14 14 0 0 1 -14 14Z')}`,
    kid: `<circle cx="32" cy="26" r="15" fill="#ffd9b8" ${o}/><path d="M17 24 q4 -14 15 -13 q11 -1 15 13 q-8 -6 -15 -4 q-8 -2 -15 4Z" fill="#6b4a3a" ${o}/><circle cx="27" cy="28" r="2" fill="${OL}"/><circle cx="37" cy="28" r="2" fill="${OL}"/><path d="M28 33 q4 3 8 0" fill="none" ${o}/><path d="M12 56 q2 -14 20 -14 q18 0 20 14Z" fill="#7cc4ff" ${o}/>`,
    star: star5(32, 34, 24, '#ffd84a'),
    coin: `<circle cx="32" cy="32" r="22" fill="#ffc83d" ${o}/><circle cx="32" cy="32" r="14" fill="none" stroke="#e59f00" stroke-width="3"/><path d="M32 24 v16 M27 28 h8 M27 36 h8" stroke="#e59f00" stroke-width="3" stroke-linecap="round"/>${sh('M32 10 a22 22 0 0 1 0 44Z', '#000', .08)}`,
    fire: `<path d="M32 6 q16 16 14 32 a14 14 0 0 1 -28 0 q0 -10 8 -16 q0 8 6 10 q-6 -14 0 -26Z" fill="#ff8a4c" ${o}/><path d="M32 30 q8 8 6 16 a6 6 0 0 1 -12 0 q0 -8 6 -16Z" fill="#ffd84a"/>`,
    book: `<path d="M8 14 q12 -4 24 4 v36 q-12 -8 -24 -4Z" fill="#7cc4ff" ${o}/><path d="M56 14 q-12 -4 -24 4 v36 q12 -8 24 -4Z" fill="#ff9cc0" ${o}/><path d="M14 24 q8 -2 13 2 M14 32 q8 -2 13 2 M37 26 q5 -4 13 -2 M37 34 q5 -4 13 -2" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    pencil: `<path d="M14 50 L44 10 L54 18 L24 58 L12 60Z" fill="#ffd84a" ${o}/><path d="M44 10 L54 18 L58 13 a5 5 0 0 0 -8 -7Z" fill="#ff9cc0" ${o}/><path d="M14 50 L24 58 L12 60Z" fill="#ffd2b0" ${o}/><path d="M18 52 L46 14" stroke="#f0b92a" stroke-width="3"/>`,
    bag: `<path d="M20 18 a12 10 0 0 1 24 0" fill="none" ${o}/><rect x="10" y="18" width="44" height="38" rx="12" fill="#ff7b86" ${o}/><rect x="18" y="32" width="28" height="16" rx="6" fill="#ffd2b0" ${o}/><path d="M18 26 h28" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`,
    gift: `<rect x="10" y="26" width="44" height="30" rx="5" fill="#a77ce8" ${o}/><rect x="7" y="18" width="50" height="11" rx="4" fill="#c8b6ff" ${o}/><path d="M32 18 v38" stroke="#ffd84a" stroke-width="7"/><path d="M32 18 v38" fill="none" ${o} stroke-width="1.5"/><path d="M32 18 q-14 -14 -16 -4 q0 6 16 4 q14 2 16 -4 q-2 -10 -16 4Z" fill="#ffd84a" ${o}/>`,
    chest: `<path d="M8 28 q0 -16 24 -16 q24 0 24 16Z" fill="#c08a5e" ${o}/><rect x="8" y="28" width="48" height="26" rx="4" fill="#d9a06c" ${o}/><path d="M8 28 h48" ${o}/><rect x="27" y="24" width="10" height="12" rx="3" fill="#ffc83d" ${o}/><path d="M18 12 v42 M46 12 v42" stroke="#ffc83d" stroke-width="4"/>${star5(52, 10, 6, '#ffd84a', 'stroke-width="2"')}`,
    rainbow: `<path d="M6 50 a26 26 0 0 1 52 0" fill="none" stroke="#ff8fa3" stroke-width="8"/><path d="M14 50 a18 18 0 0 1 36 0" fill="none" stroke="#ffd84a" stroke-width="8"/><path d="M22 50 a10 10 0 0 1 20 0" fill="none" stroke="#7cc4ff" stroke-width="8"/><circle cx="10" cy="52" r="7" fill="#fff" ${o}/><circle cx="54" cy="52" r="7" fill="#fff" ${o}/>`,
    check: `<circle cx="32" cy="32" r="24" fill="#7ed99a" ${o}/><path d="M20 33 l8 8 l16 -17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    apple: `<path d="M32 18 q-6 -6 -14 -4 q-12 4 -10 20 q2 18 14 22 q6 2 10 -1 q4 3 10 1 q12 -4 14 -22 q2 -16 -10 -20 q-8 -2 -14 4Z" fill="#ff6f6f" ${o}/><path d="M32 18 q0 -8 4 -12" fill="none" ${o}/><path d="M36 12 q8 -6 14 -2 q-6 8 -14 2Z" fill="#7ed99a" ${o}/><ellipse cx="20" cy="28" rx="3" ry="6" fill="#fff" opacity=".6"/>`,
    balloon: `<ellipse cx="32" cy="26" rx="17" ry="20" fill="#ff8fa3" ${o}/><path d="M29 46 l3 4 l3 -4Z" fill="#ff8fa3" ${o}/><path d="M32 50 q-6 6 0 12" fill="none" ${o}/><ellipse cx="25" cy="18" rx="4" ry="7" fill="#fff" opacity=".6"/>`,
    palette: `<path d="M32 8 q24 0 26 20 q2 12 -10 12 q-8 0 -6 8 q2 8 -10 8 q-26 0 -26 -24 q0 -24 26 -24Z" fill="#ffe3c4" ${o}/><circle cx="20" cy="22" r="5" fill="#ff6f6f" ${o}/><circle cx="32" cy="17" r="5" fill="#ffd84a" ${o}/><circle cx="44" cy="22" r="5" fill="#7cc4ff" ${o}/><circle cx="19" cy="36" r="5" fill="#7ed99a" ${o}/>`,
    paper: `<path d="M14 6 h26 l12 12 v40 h-38Z" fill="#fffaf2" ${o}/><path d="M40 6 v12 h12" fill="#e8ddf8" ${o}/><path d="M21 28 h20 M21 36 h20 M21 44 h12" stroke="#b9afd2" stroke-width="3" stroke-linecap="round"/><path d="M38 44 l4 4 l8 -10" fill="none" stroke="#2fa866" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    family: `<circle cx="22" cy="20" r="9" fill="#ffd9b8" ${o}/><circle cx="44" cy="24" r="7" fill="#ffd9b8" ${o}/><path d="M8 54 q0 -22 14 -22 q14 0 14 22Z" fill="#a77ce8" ${o}/><path d="M32 54 q0 -18 12 -18 q12 0 12 18Z" fill="#7ed99a" ${o}/><path d="M32 10 q4 -6 8 0 q4 -6 8 0 q0 6 -8 10 q-8 -4 -8 -10Z" fill="#ff7b86" ${o} transform="translate(8 -4) scale(.8)"/>`,
    heart: `<path d="M32 54 q-24 -14 -24 -30 q0 -12 12 -12 q8 0 12 8 q4 -8 12 -8 q12 0 12 12 q0 16 -24 30Z" fill="#ff7b9c" ${o}/><ellipse cx="20" cy="22" rx="4" ry="3" fill="#fff" opacity=".6"/>`,
    castle: `<rect x="12" y="26" width="40" height="30" fill="#e8ddf8" ${o}/><path d="M8 26 L18 10 L28 26Z M36 26 L46 10 L56 26Z" fill="#ff9cc0" ${o}/><rect x="26" y="18" width="12" height="38" fill="#fff1dc" ${o}/><path d="M24 18 L32 4 L40 18Z" fill="#a77ce8" ${o}/><path d="M27 56 v-10 a5 5 0 0 1 10 0 v10" fill="#c08a5e" ${o}/><path d="M32 4 v-2 l6 2 l-6 2" fill="#ffd84a" stroke="${OL}" stroke-width="1.5"/>`,
    cloud: `<path d="M16 46 a10 10 0 0 1 2 -20 a14 14 0 0 1 26 -4 a11 11 0 0 1 6 24Z" fill="#fff" ${o}/>`,
    moon: `<path d="M40 8 a24 24 0 1 0 16 38 a20 20 0 1 1 -16 -38Z" fill="#fff07a" ${o}/><circle cx="30" cy="40" r="3" fill="#f0d24a"/>`,
    sun: `<circle cx="32" cy="32" r="14" fill="#ffd84a" ${o}/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M32 6 v6" transform="rotate(${a} 32 32)" ${o} stroke="#ffb800"/>`).join('')}`,
    clock: `<circle cx="32" cy="34" r="22" fill="#fffaf2" ${o}/><circle cx="32" cy="34" r="22" fill="none" stroke="#7cc4ff" stroke-width="5"/><path d="M32 34 V22 M32 34 L41 39" ${o}/><circle cx="14" cy="12" r="6" fill="#ff7b86" ${o}/><circle cx="50" cy="12" r="6" fill="#ff7b86" ${o}/>`,
    bulb: `<path d="M32 6 a17 17 0 0 1 10 31 v7 h-20 v-7 a17 17 0 0 1 10 -31Z" fill="#ffe14d" ${o}/><rect x="22" y="44" width="20" height="10" rx="3" fill="#c8b6ff" ${o}/><path d="M26 58 h12" ${o}/><ellipse cx="25" cy="20" rx="3" ry="6" fill="#fff" opacity=".7"/>`,
    speaker: `<path d="M10 24 h10 l14 -12 v40 l-14 -12 h-10Z" fill="#7cc4ff" ${o}/><path d="M42 22 q6 10 0 20 M48 16 q11 16 0 32" fill="none" ${o}/>`,
    lock: `<path d="M20 28 v-8 a12 12 0 0 1 24 0 v8" fill="none" ${o}/><rect x="12" y="28" width="40" height="28" rx="8" fill="#ffc83d" ${o}/><circle cx="32" cy="40" r="4" fill="${OL}"/><path d="M32 42 v6" ${o}/>`,
    flask: `<path d="M24 8 h16 M27 8 v16 l-15 26 a5 5 0 0 0 4 8 h32 a5 5 0 0 0 4 -8 l-15 -26 v-16" fill="#fffaf2" ${o}/><path d="M18 42 h28 l5 9 a3 3 0 0 1 -3 4 h-32 a3 3 0 0 1 -3 -4Z" fill="#ff9cc0"/><circle cx="28" cy="48" r="2.5" fill="#fff"/><circle cx="36" cy="44" r="2" fill="#fff"/>`,
    globe: `<circle cx="32" cy="30" r="22" fill="#7cc4ff" ${o}/><path d="M18 18 q8 -2 10 6 q-2 8 6 10 q4 6 -2 12 q-8 -2 -10 -10 q-8 -4 -4 -18Z M40 12 q8 4 10 12 q-6 2 -10 -2 q-4 -6 0 -10Z" fill="#7ed99a" stroke="${OL}" stroke-width="2"/><path d="M22 56 h20 M32 52 v4" ${o}/>`,
    flower: `${[0, 72, 144, 216, 288].map(a => `<ellipse cx="32" cy="16" rx="8" ry="11" fill="#ff9cc0" ${o} transform="rotate(${a} 32 28)"/>`).join('')}<circle cx="32" cy="28" r="8" fill="#ffd84a" ${o}/><path d="M32 40 v20" ${o}/>`,
    mushroom: `<path d="M8 32 q0 -22 24 -22 q24 0 24 22Z" fill="#ff7b86" ${o}/><circle cx="22" cy="22" r="4" fill="#fff"/><circle cx="38" cy="18" r="3" fill="#fff"/><circle cx="46" cy="26" r="3" fill="#fff"/><path d="M22 32 h20 v18 a6 6 0 0 1 -6 6 h-8 a6 6 0 0 1 -6 -6Z" fill="#fff1dc" ${o}/>`,
    house: `<rect x="12" y="28" width="40" height="28" rx="3" fill="#fff1dc" ${o}/><path d="M6 30 L32 8 L58 30Z" fill="#a77ce8" ${o}/><rect x="27" y="38" width="10" height="18" rx="4" fill="#ff9cc0" ${o}/><rect x="16" y="35" width="8" height="8" rx="2" fill="#9fd8ff" ${o}/><rect x="40" y="35" width="8" height="8" rx="2" fill="#9fd8ff" ${o}/>`,
    crown: `<path d="M8 50 L10 18 L22 32 L32 12 L42 32 L54 18 L56 50Z" fill="#ffc83d" ${o}/><circle cx="32" cy="38" r="4" fill="#ff7b86" ${o}/><circle cx="18" cy="42" r="3" fill="#7cc4ff" ${o}/><circle cx="46" cy="42" r="3" fill="#7cc4ff" ${o}/>`,
    leaf: `<path d="M10 54 q0 -40 44 -44 q-2 44 -44 44Z" fill="#7ed99a" ${o}/><path d="M12 52 q14 -20 32 -32" fill="none" ${o}/>`,
    planet: `<circle cx="32" cy="32" r="16" fill="#ffb86b" ${o}/><ellipse cx="32" cy="34" rx="28" ry="8" fill="none" stroke="${OL}" stroke-width="7" transform="rotate(-15 32 34)"/><ellipse cx="32" cy="34" rx="28" ry="8" fill="none" stroke="#c8b6ff" stroke-width="3.5" transform="rotate(-15 32 34)"/><path d="M18 26 a16 16 0 0 1 28 0" fill="#ffb86b" ${o}/>`,
    compass: `<circle cx="32" cy="32" r="24" fill="#fffaf2" ${o}/><path d="M32 12 L38 32 L32 52 L26 32Z" fill="#c8b6ff" ${o}/><path d="M32 12 L38 32 L26 32Z" fill="#ff7b86" ${o}/><circle cx="32" cy="32" r="3" fill="${OL}"/>`,
    piggy: `<ellipse cx="32" cy="36" rx="22" ry="17" fill="#ffb3c7" ${o}/><path d="M18 24 l-4 -10 l10 6Z" fill="#ffb3c7" ${o}/><ellipse cx="52" cy="36" rx="5" ry="6" fill="#ff8fa3" ${o}/><circle cx="40" cy="30" r="2.5" fill="${OL}"/><rect x="26" y="20" width="12" height="4" rx="2" fill="${OL}"/><path d="M18 50 v6 M42 50 v6" ${o}/>${`<circle cx="32" cy="10" r="7" fill="#ffc83d" ${o}/>`}`,
    chat: `<path d="M8 14 a8 8 0 0 1 8 -8 h32 a8 8 0 0 1 8 8 v20 a8 8 0 0 1 -8 8 h-20 l-12 10 v-10 h0 a8 8 0 0 1 -8 -8Z" fill="#c8b6ff" ${o}/><circle cx="22" cy="24" r="3" fill="#fff"/><circle cx="32" cy="24" r="3" fill="#fff"/><circle cx="42" cy="24" r="3" fill="#fff"/>`,
    puzzle: `<path d="M10 18 h14 a6 6 0 1 1 12 0 h14 v14 a6 6 0 1 0 0 12 v12 h-40Z" fill="#7ed99a" ${o}/>`,
    pie: `<circle cx="32" cy="32" r="24" fill="#ffe3c4" ${o}/><path d="M32 32 L32 8 A24 24 0 0 1 56 32Z" fill="#ff8fa3" ${o}/><path d="M32 32 L56 32 A24 24 0 0 1 32 56Z" fill="#ffd84a" ${o}/>`,
    ruler: `<rect x="6" y="22" width="52" height="20" rx="4" fill="#ffd84a" ${o}/><path d="M14 22 v8 M22 22 v5 M30 22 v8 M38 22 v5 M46 22 v8" stroke="${OL}" stroke-width="2.5" stroke-linecap="round"/>`,
    music: `<path d="M24 46 V14 L50 8 V40" fill="none" ${o}/><ellipse cx="18" cy="46" rx="8" ry="6" fill="#a77ce8" ${o}/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#a77ce8" ${o}/><path d="M24 20 L50 14" ${o}/>`,
    tag: `<path d="M8 30 L30 8 h22 v22 L30 52Z" fill="#ffb86b" ${o}/><circle cx="44" cy="17" r="4" fill="#fff" ${o}/>`,
    blocks: `<rect x="6" y="32" width="24" height="24" rx="5" fill="#7cc4ff" ${o}/><rect x="34" y="32" width="24" height="24" rx="5" fill="#ff9cc0" ${o}/><rect x="20" y="8" width="24" height="24" rx="5" fill="#ffd84a" ${o}/><text x="18" y="50" font-size="15" font-weight="700" text-anchor="middle" fill="#fff" font-family="Mali,sans-serif">A</text><text x="46" y="50" font-size="15" font-weight="700" text-anchor="middle" fill="#fff" font-family="Mali,sans-serif">B</text><text x="32" y="26" font-size="15" font-weight="700" text-anchor="middle" fill="${OL}" font-family="Mali,sans-serif">C</text>`,
    scale: `<path d="M32 10 v40 M20 56 h24 M10 18 h44" ${o}/><path d="M10 18 l-6 16 h12Z M54 18 l-6 16 h12Z" fill="none" ${o}/><path d="M4 34 a6 4 0 0 0 12 0Z M48 34 a6 4 0 0 0 12 0Z" fill="#ffd84a" ${o}/><circle cx="32" cy="10" r="4" fill="#ff7b86" ${o}/>`,
    shapes: `<circle cx="20" cy="20" r="12" fill="#ff8fa3" ${o}/><rect x="34" y="10" width="22" height="22" rx="4" fill="#7cc4ff" ${o}/><path d="M32 36 L46 58 H18Z" fill="#7ed99a" ${o}/>`,
    eye: `<path d="M4 32 q28 -30 56 0 q-28 30 -56 0Z" fill="#fff" ${o}/><circle cx="32" cy="32" r="11" fill="#7cc4ff" ${o}/><circle cx="32" cy="32" r="5" fill="${OL}"/><circle cx="35" cy="29" r="2" fill="#fff"/>`,
    drop: `<path d="M32 6 q20 26 20 36 a20 20 0 0 1 -40 0 q0 -10 20 -36Z" fill="#7cc4ff" ${o}/><ellipse cx="24" cy="40" rx="4" ry="7" fill="#fff" opacity=".6"/>`,
    flag: `<path d="M12 8 v50" ${o}/><rect x="14" y="10" width="40" height="28" rx="2" fill="#fff" ${o}/><rect x="15.5" y="11.5" width="37" height="4.5" fill="#ff6f6f"/><rect x="15.5" y="20" width="37" height="8" fill="#4b6fd8"/><rect x="15.5" y="32" width="37" height="4.5" fill="#ff6f6f"/>`,
    calendar: `<rect x="8" y="12" width="48" height="44" rx="8" fill="#fffaf2" ${o}/><path d="M8 20 a8 8 0 0 1 8 -8 h32 a8 8 0 0 1 8 8 v6 h-48Z" fill="#ff7b86" ${o}/><path d="M20 6 v10 M44 6 v10" ${o}/>${star5(32, 42, 9, '#ffd84a', 'stroke-width="2.4"')}`,
    map: `<path d="M6 14 l16 -6 l20 6 l16 -6 v42 l-16 6 l-20 -6 l-16 6Z" fill="#c9ecd0" ${o}/><path d="M22 8 v42 M42 14 v42" ${o}/><path d="M14 40 q10 -14 20 -6 t18 -10" fill="none" stroke="#ff7b86" stroke-width="3" stroke-dasharray="4 4"/>`,
    milk: `<path d="M20 20 l6 -10 h12 l6 10 v34 a4 4 0 0 1 -4 4 h-16 a4 4 0 0 1 -4 -4Z" fill="#fff" ${o}/><rect x="20" y="30" width="24" height="14" fill="#9fd8ff" ${o}/>`,
    fish: `<path d="M6 32 q20 -22 40 0 q-20 22 -40 0Z" fill="#7cc4ff" ${o}/><path d="M44 32 l14 -12 v24Z" fill="#7cc4ff" ${o}/><circle cx="18" cy="29" r="3" fill="${OL}"/><path d="M28 22 q4 10 0 20" fill="none" stroke="${OL}" stroke-width="2"/>`,
    cake: `<rect x="10" y="30" width="44" height="24" rx="5" fill="#ffd2b0" ${o}/><path d="M10 36 q6 6 11 0 q5 6 11 0 q5 6 11 0 q6 6 11 0 v-6 a5 5 0 0 0 -5 -5 h-34 a5 5 0 0 0 -5 5Z" fill="#ff9cc0" ${o}/><rect x="29" y="12" width="6" height="13" rx="2" fill="#c8b6ff" ${o}/><path d="M32 4 q4 4 0 7 q-4 -3 0 -7Z" fill="#ffb800"/>`,
    ball: `<circle cx="32" cy="32" r="22" fill="#fff" ${o}/><path d="M32 22 l9 7 l-3 11 h-12 l-3 -11Z" fill="${OL}"/><path d="M32 10 v12 M41 29 l12 -4 M38 40 l7 10 M26 40 l-7 10 M23 29 l-12 -4" stroke="${OL}" stroke-width="2.5"/>`,
    brush: `<path d="M40 8 l16 16 l-20 18 l-14 -14Z" fill="#c8b6ff" ${o}/><path d="M22 28 l14 14 l-8 8 q-10 10 -20 6 q4 -10 4 -18Z" fill="#ff7b86" ${o}/>`,
    bucket: `<path d="M12 22 h40 l-6 34 h-28Z" fill="#7cc4ff" ${o}/><ellipse cx="32" cy="22" rx="20" ry="6" fill="#ff8fa3" ${o}/><path d="M14 20 q18 -22 36 0" fill="none" ${o}/>`,
    stamp: `${star5(32, 30, 22, '#ffd84a')}<circle cx="27" cy="28" r="2" fill="${OL}"/><circle cx="37" cy="28" r="2" fill="${OL}"/><path d="M28 34 q4 3 8 0" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>`,
    eraser: `<path d="M8 40 L32 16 L52 36 L34 54 H20Z" fill="#ffb3c7" ${o}/><path d="M8 40 L20 54 H34 L22 40Z" fill="#fff" ${o}/><path d="M12 58 h40" ${o}/>`,
    undo: `<path d="M20 22 h20 a14 14 0 0 1 0 28 h-16" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/><path d="M24 12 L12 22 L24 32" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    trash: `<path d="M14 20 h36 l-4 36 h-28Z" fill="#c8b6ff" ${o}/><path d="M10 20 h44 M26 12 h12 v8" fill="none" ${o}/><path d="M26 28 v20 M38 28 v20" ${o}/>`,
    save: `<path d="M32 8 v30 M20 28 l12 12 l12 -12" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 40 v12 a4 4 0 0 0 4 4 h36 a4 4 0 0 0 4 -4 v-12" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>`,
    turtle: `<ellipse cx="32" cy="36" rx="20" ry="14" fill="#7ed99a" ${o}/><path d="M18 36 h28 M32 22 v28 M24 26 l16 20 M40 26 l-16 20" stroke="#4fb36d" stroke-width="2"/><circle cx="54" cy="34" r="7" fill="#b8f0c6" ${o}/><circle cx="56" cy="32" r="1.6" fill="${OL}"/><ellipse cx="20" cy="50" rx="5" ry="4" fill="#b8f0c6" ${o}/><ellipse cx="44" cy="50" rx="5" ry="4" fill="#b8f0c6" ${o}/>`,
    rocket: `<path d="M32 4 q16 14 14 38 h-28 q-2 -24 14 -38Z" fill="#fff" ${o}/><circle cx="32" cy="22" r="6" fill="#7cc4ff" ${o}/><path d="M18 34 l-8 14 l10 -2Z M46 34 l8 14 l-10 -2Z" fill="#ff7b86" ${o}/><path d="M26 42 l6 16 l6 -16Z" fill="#ffb800" ${o}/>`,
    timer: `<circle cx="32" cy="36" r="20" fill="#fffaf2" ${o}/><path d="M32 36 V24 M28 8 h8 M32 8 v8" ${o}/><path d="M32 16 a20 20 0 0 1 20 20 h-20Z" fill="#ff9cc0" opacity=".7"/>`
  };
  /* tile with a glyph, same cartoon outline */
  const tile = (t, bg = '#fff', fg = OL) => `<rect x="6" y="6" width="52" height="52" rx="14" fill="${bg}" ${o}/><rect x="10" y="10" width="44" height="12" rx="6" fill="#fff" opacity=".45"/><text x="32" y="${t.length > 3 ? 40 : 43}" text-anchor="middle" font-size="${t.length > 3 ? 15 : t.length > 2 ? 19 : 26}" font-weight="700" fill="${fg}" font-family="Mali,sans-serif">${t}</text>`;
  tileG = tile; ICN = () => I;
  function icon(name, cls = 'ico', bg, fg) {
    const body = name.startsWith('t:') ? tile(name.slice(2), bg, fg) : (I[name] || I.star);
    return `<svg viewBox="0 0 64 64" class="${cls}" aria-hidden="true">${body}</svg>`;
  }
  return { icon, ICONS: I, star5, OL, sparkle, castleS, shroom, flowerS, hut, tree, PETS, critter, hero, clock, pie, bar, shape, SHAPES, SHAPE_SIDES, rect, compass, DIRS, money, medal, TEMPLATES, cloud };
})();
