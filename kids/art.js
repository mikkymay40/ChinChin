/* Little Wonder World — drawings (all SVG made in code) */
const ART = (() => {
  const PETS = {
    fox:   { name: 'ฟ็อกซ์', body: '#f08a3c', dark: '#c9651f', belly: '#fff3e6', inner: '#ffd2b0', ear: 'point', muzzle: '#fff3e6' },
    bunny: { name: 'บันนี่', body: '#f6f1fb', dark: '#d9cfe6', belly: '#ffffff', inner: '#ffc2d4', ear: 'long', muzzle: '#ffffff' },
    panda: { name: 'แพนแพน', body: '#ffffff', dark: '#d8d8de', belly: '#ffffff', inner: '#33313b', ear: 'round', muzzle: '#ffffff', patch: '#33313b', earCol: '#33313b' },
    cat:   { name: 'เหมียวมิว', body: '#c9bedb', dark: '#a597bd', belly: '#f3eefa', inner: '#ffc2d4', ear: 'point', muzzle: '#f3eefa', whisk: 1 },
    bear:  { name: 'หมีโกโก้', body: '#b67d52', dark: '#8f5c37', belly: '#ecd2b3', inner: '#ecd2b3', ear: 'round', muzzle: '#ecd2b3' },
    chick: { name: 'ลูกเจี๊ยบปุย', body: '#ffd84a', dark: '#e8b820', belly: '#fff0a8', inner: '#ffd84a', ear: 'none', muzzle: null, beak: 1 }
  };

  function ears(p, line) {
    const f = line ? '#fff' : (p.earCol || p.body), s = line ? 'stroke="#3a3346" stroke-width="3"' : '';
    const fi = line ? '#fff' : p.inner;
    if (p.ear === 'point') return `<path d="M30 52 L26 14 L56 36Z" fill="${f}" ${s}/><path d="M34 44 L32 24 L48 37Z" fill="${fi}" ${line ? '' : ''}/>
      <path d="M90 52 L94 14 L64 36Z" fill="${f}" ${s}/><path d="M86 44 L88 24 L72 37Z" fill="${fi}"/>`;
    if (p.ear === 'long') return `<ellipse cx="44" cy="20" rx="10" ry="26" transform="rotate(-10 44 20)" fill="${f}" ${s}/><ellipse cx="44" cy="22" rx="5" ry="18" transform="rotate(-10 44 22)" fill="${fi}"/>
      <ellipse cx="76" cy="20" rx="10" ry="26" transform="rotate(10 76 20)" fill="${f}" ${s}/><ellipse cx="76" cy="22" rx="5" ry="18" transform="rotate(10 76 22)" fill="${fi}"/>`;
    if (p.ear === 'round') return `<circle cx="32" cy="36" r="13" fill="${f}" ${s}/><circle cx="88" cy="36" r="13" fill="${f}" ${s}/>
      ${p.patch ? '' : `<circle cx="32" cy="36" r="6" fill="${fi}"/><circle cx="88" cy="36" r="6" fill="${fi}"/>`}`;
    return `<path d="M58 30 q-6 -12 4 -14 q-2 8 4 12" fill="${f}" ${s}/>`;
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
    const nose = p.beak ? `<path d="M52 74 L68 74 L60 84Z" fill="#ff9a3c" ${line ? 'stroke="#3a3346" stroke-width="2.5"' : ''}/>` : `<ellipse cx="60" cy="74" rx="4.5" ry="3.2" fill="${ink0}"/>`;
    const cheeks = line ? '' : `<ellipse cx="36" cy="77" rx="6" ry="4" fill="#ff8fa3" opacity=".55"/><ellipse cx="84" cy="77" rx="6" ry="4" fill="#ff8fa3" opacity=".55"/>`;
    const wh = p.whisk ? `<path d="M30 76 h-12 M30 81 l-11 4 M90 76 h12 M90 81 l11 4" stroke="${ink0}" stroke-width="1.6" stroke-linecap="round"/>` : '';
    return patch + muz + eyesP + nose + (p.beak ? '' : mouth) + cheeks + wh;
  }

  function acc(list) {
    let s = '';
    if (list.includes('scarf')) s += `<path d="M34 98 q26 12 52 0 l0 8 q-26 12 -52 0Z" fill="#e5484d"/><path d="M74 104 l6 16 l8 -3 l-5 -14Z" fill="#c9343a"/>`;
    if (list.includes('glasses')) s += `<g fill="none" stroke="#3a3346" stroke-width="3"><circle cx="46" cy="64" r="10"/><circle cx="74" cy="64" r="10"/><path d="M56 63 h8"/></g><circle cx="46" cy="64" r="9" fill="#bfe6ff" opacity=".35"/><circle cx="74" cy="64" r="9" fill="#bfe6ff" opacity=".35"/>`;
    if (list.includes('bow')) s += `<g transform="translate(84 30) rotate(18)"><path d="M0 0 L-14 -9 L-14 9Z" fill="#ff6f9c"/><path d="M0 0 L14 -9 L14 9Z" fill="#ff6f9c"/><circle r="4.5" fill="#e04a7d"/></g>`;
    if (list.includes('hat')) s += `<path d="M44 34 L60 0 L76 34Z" fill="#7cc4ff"/><path d="M50 22 L70 22 L72 28 L48 28Z" fill="#ffd84a"/><circle cx="60" cy="1" r="5" fill="#ff6f9c"/>`;
    if (list.includes('crown')) s += `<path d="M40 34 L42 12 L51 24 L60 8 L69 24 L78 12 L80 34Z" fill="#ffc83d" stroke="#e0a100" stroke-width="2"/><circle cx="60" cy="22" r="3.5" fill="#e5484d"/><circle cx="47" cy="27" r="2.5" fill="#4aa3ff"/><circle cx="73" cy="27" r="2.5" fill="#4aa3ff"/>`;
    return s;
  }

  /* kind: pet key; o: {mood, acc:[], line:bool} */
  function critter(kind, o = {}) {
    const p = PETS[kind] || PETS.fox, line = !!o.line, mood = o.mood || 'happy';
    const st = line ? 'stroke="#3a3346" stroke-width="3"' : '';
    const fb = line ? '#fff' : p.body, fl = line ? '#fff' : p.belly;
    const tail = kind === 'fox' && !line ? `<path d="M86 104 q30 -4 26 -30 q-12 10 -28 14Z" fill="${p.body}"/><path d="M106 82 q6 -4 6 -8 q-6 6 -12 6Z" fill="#fff3e6"/>` : '';
    return `<svg viewBox="0 0 120 124" class="critter" role="img" aria-label="${p.name}">
      ${line ? '' : `<ellipse cx="60" cy="118" rx="34" ry="5" fill="#000" opacity=".12"/>`}
      ${tail}
      <ellipse cx="60" cy="104" rx="30" ry="18" fill="${fb}" ${st}/>
      <ellipse cx="60" cy="108" rx="17" ry="11" fill="${fl}" ${line ? 'stroke="#3a3346" stroke-width="2"' : ''}/>
      ${ears(p, line)}
      <ellipse cx="60" cy="66" rx="38" ry="34" fill="${fb}" ${st}/>
      ${line ? '' : `<path d="M24 74 a38 34 0 0 0 72 0 a38 30 0 0 1 -72 0Z" fill="${p.dark}" opacity=".25"/><ellipse cx="44" cy="44" rx="12" ry="7" fill="#fff" opacity=".35"/>`}
      ${face(p, mood, line)}
      ${line ? '' : acc(o.acc || [])}
    </svg>`;
  }

  function island(x, y, s, top, label, lc) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-60 0 Q-50 50 -10 70 Q0 90 10 70 Q50 50 60 0Z" fill="#b98a5e"/>
      <path d="M-60 0 Q-50 50 -10 70 L0 40 Z" fill="#9c6f47"/>
      <ellipse cx="0" cy="0" rx="62" ry="16" fill="${top}"/>
      <ellipse cx="-10" cy="-4" rx="40" ry="8" fill="#fff" opacity=".25"/>
      <circle cx="-38" cy="-16" r="14" fill="#5cbf6a"/><circle cx="-28" cy="-22" r="11" fill="#79d486"/><rect x="-36" y="-6" width="4" height="8" fill="#8a5a36"/>
      <rect x="-8" y="-46" width="36" height="40" rx="8" fill="#fff" stroke="${lc}" stroke-width="4"/>
      <text x="10" y="-18" text-anchor="middle" font-size="22" font-weight="700" fill="${lc}" font-family="Mali, sans-serif">${label}</text>
    </g>`;
  }

  function cloud(x, y, s, o = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><ellipse cx="0" cy="10" rx="44" ry="14" fill="#fff"/><circle cx="-16" cy="2" r="16" fill="#fff"/><circle cx="8" cy="-4" r="20" fill="#fff"/><circle cx="28" cy="6" r="12" fill="#fff"/></g>`;
  }

  function hero(pet, accs) {
    return `<svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMid slice" class="hero-svg" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#fff1d9"/></linearGradient>
        <linearGradient id="rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff8fa3"/><stop offset=".25" stop-color="#ffc56b"/><stop offset=".5" stop-color="#fff07a"/><stop offset=".75" stop-color="#8fe39a"/><stop offset="1" stop-color="#8fc8ff"/></linearGradient>
      </defs>
      <rect width="800" height="380" fill="url(#sky)"/>
      <circle cx="700" cy="70" r="46" fill="#ffe58a"/><circle cx="700" cy="70" r="34" fill="#ffd23f"/>
      ${cloud(110, 60, 1.1, .9)}${cloud(420, 40, .8, .8)}${cloud(610, 150, .7, .7)}
      <path d="M0 330 Q200 270 400 300 T800 290 V380 H0Z" fill="#cdeccf"/>
      <path d="M0 350 Q220 310 430 340 T800 330 V380 H0Z" fill="#a8dfae"/>
      <path d="M120 380 Q260 250 520 230 Q640 222 760 160" stroke="url(#rb)" stroke-width="34" fill="none" stroke-linecap="round" opacity=".85"/>
      ${island(130, 170, .9, '#8fd694', 'ก', '#2f7fc1')}
      ${island(320, 120, .75, '#8fd694', '123', '#c98a00')}
      ${island(500, 110, .8, '#8fd694', 'ABC', '#4f8a2f')}
      ${island(660, 215, .85, '#8fd694', '⚗', '#c94f7c')}
      ${island(420, 245, .6, '#8fd694', '🌏', '#7a56c2')}
      <g transform="translate(250 196) scale(1.45)">${critter(pet, { mood: 'joy', acc: accs }).replace('<svg viewBox="0 0 120 124" class="critter"', '<svg width="120" height="124" viewBox="0 0 120 124"')}</g>
      ${cloud(40, 330, .9)}${cloud(760, 350, 1)}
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
    return `<svg viewBox="0 0 80 96" class="medal ${on ? '' : 'off'}"><path d="M22 0 L40 30 L58 0Z" fill="${on ? '#e5484d' : '#ccc'}"/><path d="M30 0 L40 18 L50 0Z" fill="${on ? '#4aa3ff' : '#bbb'}"/>
      <circle cx="40" cy="58" r="32" fill="${on ? col : '#e3e0ea'}"/><circle cx="40" cy="58" r="25" fill="${on ? '#fff8e1' : '#f2f0f5'}"/>
      <text x="40" y="68" text-anchor="middle" font-size="26">${sym}</text></svg>`;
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

  return { PETS, critter, hero, clock, pie, bar, shape, SHAPES, SHAPE_SIDES, rect, compass, DIRS, money, medal, TEMPLATES, cloud };
})();
