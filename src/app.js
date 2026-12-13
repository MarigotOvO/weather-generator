/* ============================================================
   Weather Generator · 天气生成器 · 核心逻辑
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- 天气图标（内联 SVG） ---------- */
const S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">';
const E = '</svg>';
const ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  clear: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  cloud: '<path d="M6.5 18h11a3.5 3.5 0 0 0 .3-7 5.5 5.5 0 0 0-10.5-1.2A3.9 3.9 0 0 0 6.5 18Z"/>',
  spot: '<circle cx="12" cy="12" r="8"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/><circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/>',
  flare: '<circle cx="12" cy="12" r="3.4"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4M4.6 4.6l2.8 2.8M16.6 16.6l2.8 2.8M19.4 4.6l-2.8 2.8M7.4 16.6l-2.8 2.8"/>',
  partly: '<circle cx="8" cy="8" r="3"/><path d="M8 2v1.5M3.5 8H2M3.9 3.9l1 1M12 8h1.5"/><path d="M8 19h9.5a3 3 0 0 0 .2-6 4.6 4.6 0 0 0-8.8-1A3.4 3.4 0 0 0 8 19Z"/>',
  rain: '<path d="M6.5 15h11a3.3 3.3 0 0 0 .3-6.6 5.3 5.3 0 0 0-10.2-1.1A3.7 3.7 0 0 0 6.5 15Z"/><path d="M8.5 18l-1 2.5M12.5 18l-1 2.5M16.5 18l-1 2.5"/>',
  acid: '<path d="M6.5 15h11a3.3 3.3 0 0 0 .3-6.6 5.3 5.3 0 0 0-10.2-1.1A3.7 3.7 0 0 0 6.5 15Z"/><path d="M9 18.2l-.8 2.3M13 18.2l-.8 2.3M17 18.2l-.8 2.3"/><circle cx="4.5" cy="19" r="1"/><circle cx="20" cy="19" r="1"/>',
  dots: '<g fill="currentColor" stroke="none"><circle cx="6" cy="7" r="1.2"/><circle cx="12" cy="7" r="1.2"/><circle cx="18" cy="7" r="1.2"/><circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/><circle cx="6" cy="17" r="1.2"/><circle cx="12" cy="17" r="1.2"/><circle cx="18" cy="17" r="1.2"/></g>',
  storm: '<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M21 13H9a3 3 0 1 0 3 3"/><path d="M3 12h8M15 17h6"/>',
  wind: '<path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5"/><path d="M3 12.5h15a2.5 2.5 0 1 1-2.5 2.5"/><path d="M3 17h7"/>',
  dust: '<path d="M3 8h10a2.3 2.3 0 1 0-2.3-2.3"/><path d="M3 13h13a2.3 2.3 0 1 1-2.3 2.3"/><g fill="currentColor" stroke="none"><circle cx="6" cy="18" r="1"/><circle cx="12" cy="19" r="1"/><circle cx="19" cy="7" r="1"/><circle cx="9" cy="4" r=".8"/></g>',
  bolt: '<path d="M6.5 15h11a3.3 3.3 0 0 0 .3-6.6 5.3 5.3 0 0 0-10.2-1.1A3.7 3.7 0 0 0 6.5 15Z"/><path d="M13 15l-2.5 4h3l-1.5 4"/>',
  haze: '<path d="M3 7h18M5 11h14M3 15h18M6 19h12"/>',
  frost: '<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/><path d="M12 5l-2 2M12 5l2 2M12 19l-2-2M12 19l2-2"/>',
  snow: '<path d="M6.5 15h11a3.3 3.3 0 0 0 .3-6.6 5.3 5.3 0 0 0-10.2-1.1A3.7 3.7 0 0 0 6.5 15Z"/><path d="M9 19v3M7.5 19.8l3 1.4M10.5 19.8l-3 1.4M16 19v3M14.5 19.8l3 1.4M17.5 19.8l-3 1.4"/>',
  volcano: '<path d="M2 20h20L15 7l-2 4-2-6-9 15Z"/><path d="M12 3c1-1 2-1 2 0M15 2c1-1 2 0 2 1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  drop: '<path d="M12 3s6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 6-10 6-10Z"/>',
  gauge: '<circle cx="12" cy="12" r="9"/><path d="M12 12l4-4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  gravity: '<path d="M12 3v15M8 14l4 4 4-4"/><path d="M4 21h16"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.4"/>',
  warn: '<path d="M12 3.3 2.9 19.5a1.15 1.15 0 0 0 1 1.75h16.2a1.15 1.15 0 0 0 1-1.75L12 3.3Z"/><path d="M12 9.6v4.9"/><circle cx="12" cy="17.7" r="1.05" fill="currentColor" stroke="none"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6ZM9 3v15M15 6v15"/>'
};
function icon(n, extra = '') { return S + (ICONS[n] || ICONS.clear) + E; }

/* ---------- 工具 ---------- */
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function weighted(pool, r) {
  const total = pool.reduce((a, b) => a + b.w, 0);
  let x = r() * total;
  for (const p of pool) { x -= p.w; if (x <= 0) return p; }
  return pool[0];
}
/* ---------- 环境分类：用于判定是否适用"天气/降水/昼夜天气变化"语义 ----------
   star    恒星（太阳光球/日冕）：恒星活动，无云雨、无地表降水
   craft   人造航天器：真空，无天气变化（轨道昼夜/辐射为环境状态而非天气）
   airless 近真空 / 外逸层天体：无实质大气，无降水
   gas     气态与冰巨星：有大气风暴，但无地表液态降水概念
   weather 有实质大气或显著冰/挥发物的天体：可出现降水/霜雪（金星、火星、土卫六、冥王星等） */
function envKind(loc) {
  if (loc.group === '人造航天器') return 'craft';
  if (loc.planet === '太阳') return 'star';
  if (loc.group === '气态与冰巨星') return 'gas';
  if (loc.pressBar < 1e-6) return 'airless';
  return 'weather';
}
/* 是否存在"降水概率"概念：仅 weather 类天体适用；恒星/航天器/真空/气态巨星一律不适用 */
function hasPrecip(loc) { return envKind(loc) === 'weather'; }
/* 是否适用地球式"晴/多云/雨"逐时天气变化：weather 与 gas 才有天气现象变化 */
function hasWeatherCycle(loc) { const k = envKind(loc); return k === 'weather' || k === 'gas'; }
/* 判定一条天气文案是否属于"降水"现象（用于提示条文案），仅在 hasPrecip 环境才应触发 */
const WET_RE = /雨|雪|霜|喷|羽|酸/;
function isWet(cond) { return WET_RE.test(cond); }
/* 环境感知图标矫正：确保天气符号与地点性质一致。
   恒星不出现云雨、航天器/真空天体不出现地表降水、气态巨星不出现降雨。 */
function safeIcon(loc, ic) {
  const k = envKind(loc);
  if (k === 'star') { // 恒星：一律用太阳活动符号，绝无云雨点阵（点阵易被误读为雨点）
    if (ic === 'storm' || ic === 'bolt') return 'flare';
    if (/rain|acid|snow|frost|cloud|partly|dots/.test(ic)) return 'sun';
    return /^(sun|spot|flare|wind)$/.test(ic) ? ic : 'sun';
  }
  if (k === 'craft') { // 航天器：真空，无地表降水；地影/霜→晴，风暴→辐射
    if (/frost|rain|acid|snow|cloud|partly/.test(ic)) return 'clear';
    if (ic === 'storm') return 'bolt';
    return /^(clear|sun|bolt|dust|haze|wind|dots)$/.test(ic) ? ic : 'clear';
  }
  if (k === 'airless') { // 近真空天体：无降水云雨；喷流/抛射→尘，云→晴，雪→霜晶（无云可附着）
    if (/rain|acid|storm/.test(ic)) return 'dust';
    if (/cloud|partly/.test(ic)) return 'clear';
    if (ic === 'snow') return 'frost';
    return /^(clear|sun|dust|haze|wind|frost|dots|volcano)$/.test(ic) ? ic : 'clear';
  }
  if (k === 'gas') { // 气态巨星：有大气风暴但无地表降水
    if (/rain|acid/.test(ic)) return 'wind';
    return ic;
  }
  return ic; // 有实质大气天体：正常显示
}
function T(v, c) {
  const n = Math.round(v), a = Math.abs(n);
  let s;
  if (a >= 1e8) s = Math.round(n / 1e8) + '亿';
  else if (a >= 1e4) s = Math.round(n / 1e4) + '万';
  else s = String(n);
  return s + '°' + (c ? 'C' : '');
}
// 大温度里的中文数量单位（万 / 亿）为全角字形，缩小后与极细数字视觉统一
function bigTemp(v) {
  return T(v).replace(/([万亿])/g, '<span class="t-cjk">$1</span>');
}
const TEMP_BASE = { iphone: 72, ipad: 92, xiaomi: 82, honor: 78, vivo: 76, oppo: 78, samsung: 80 };
const TEMP_AVAIL = { iphone: 320, ipad: 380, xiaomi: 316, honor: 318, vivo: 322, oppo: 320, samsung: 322 };
const TEMP_LS = { iphone: -2.5, ipad: -4, xiaomi: -3.5, honor: -3, vivo: -3, oppo: -3, samsung: -3 };
function tempStyle(c, v) {
  const a = Math.abs(Math.round(v));
  let k;
  if (a >= 1e4) {
    // 缩写为「万 / 亿」后，按估算字宽把大温度压进内容区，避免出界面
    let u = 0;
    for (const ch of T(v)) u += /[\u4e00-\u9fff]/.test(ch) ? 1 : (ch === '-' ? .38 : ch === '°' ? .42 : .56);
    k = Math.min(.92, (TEMP_AVAIL[c.skin] || 320) / (u * TEMP_BASE[c.skin]));
  } else {
    const d = String(Math.abs(Math.round(v))).length;
    k = d <= 3 ? 1 : d === 4 ? .78 : d === 5 ? .62 : d === 6 ? .5 : .42;
  }
  return `style="font-size:${(TEMP_BASE[c.skin] * k).toFixed(0)}px;letter-spacing:${((TEMP_LS[c.skin] || -3) * k).toFixed(1)}px"`;
}
function esc(s) { return String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m])); }

const CYCLE = {
  'titan-kraken': ['甲烷循环活跃', '克拉肯海地区可能出现甲烷云、薄雾与甲烷降雨。'],
  'venus-maxwell': ['硫酸云循环活跃', '云顶超级旋转约 4 地球日一周，硫酸雨滴在落地前即蒸发。'],
  'venus-aphrodite': ['火山-大气耦合', '硫酸气溶胶覆盖全球，地表热辐射被浓密 CO₂ 大气完全俘获。'],
  'mars-jezero': ['尘循环活跃', '稀薄 CO₂ 大气中悬浮尘埃控制着昼夜温差与天空颜色。'],
  'mars-gale': ['季节性 CO₂ 循环', '极冠凝华与升华使全球气压呈约 20–30% 的年周期变化。'],
  'jupiter-grs': ['带状急流活跃', '大红斑为持续百年的反气旋，外围风速可达 150 m/s。'],
  'saturn-hexagon': ['极区急流稳定', '六边形极涡由纬向急流与涡旋相互作用维持。'],
  'neptune-darkspot': ['内源热驱动', '极弱日照下仍存在太阳系最快的风暴系统。'],
  'pluto-sputnik': ['氮冰升华循环', '氮冰平原与稀薄大气之间存在季节性挥发-凝华交换。']
};

/* ---------- 预报推演（含季节 / 当地太阳时） ---------- */
function adjustPool(loc, tc) {
  const s = tc.season;
  return loc.conditions.map(x => {
    let w = x.w;
    if (loc.planet === '火星') {
      if (s > .25) { if (/尘暴|沙暴|尘卷/.test(x.n)) w *= 2.2; if (/霜冻/.test(x.n)) w *= .45; }
      if (s < -.25) { if (/霜冻|卷云/.test(x.n)) w *= 1.8; if (/沙暴|尘暴/.test(x.n)) w *= .5; }
    }
    if (loc.id === 'titan-kraken') {
      if (s > .3) { if (/甲烷降雨|甲烷云|多云/.test(x.n)) w *= 1.8; }
      if (s < -.3 && /薄雾/.test(x.n)) w *= 1.5;
    }
    if ((loc.planet === '天王星' || loc.planet === '海王星') && /风暴|急流/.test(x.n)) w *= 1 + Math.abs(s) * .6;
    return { n: x.n, i: x.i, w };
  });
}
function genForecast(loc, seed, days, tc) {
  tc = tc || timeContext(loc, new Date());
  const r = rng(hash(loc.id + '#' + seed + '#' + Math.round(tc.deg) + '#' + Math.round(tc.localHour)));
  const pool = adjustPool(loc, tc);
  const baseDow = tc.earth.getDay();
  const sAdj = tc.season * loc.astro.seasonAmp;                 // 季节引起的温度平移
  const bHi = loc.hi + sAdj, bLo = loc.lo + sAdj;
  const mid = (bHi + bLo) / 2, amp = (bHi - bLo) / 2;
  const diurnal = Math.cos((tc.localHour - 14) / 24 * Math.PI * 2);
  const curTemp = Math.round(mid + amp * diurnal * .85 + (loc.temp - (loc.hi + loc.lo) / 2) * .3);
  const list = [];
  // 恒星/航天器/真空天体无地球式逐日天气循环：未来几天固定当前现象与图标，仅温度起伏
  const cycling = hasWeatherCycle(loc);
  const headCond = loc.headline;
  const headIc = safeIcon(loc, (loc.conditions.find(x => x.n === loc.headline) || loc.conditions[0]).i);
  for (let i = 0; i < days; i++) {
    const c = weighted(pool, r);
    if (i === 0) {
      list.push({ day: dayLabel(i, baseDow), cond: headCond, ic: headIc, temp: curTemp, hi: Math.round(bHi), lo: Math.round(bLo) });
      continue;
    }
    const n1 = (r() - .5) * 2, n2 = (r() - .5) * 2, n3 = (r() - .5) * 2;
    const wave = Math.sin(i * .82 + seed * .7) * loc.swing * .45;
    const hi = Math.round(bHi + wave + n1 * loc.swing * .9);
    const lo = Math.round(bLo + wave * .7 + n2 * loc.swing * .9);
    const temp = Math.round(mid + wave + n3 * loc.swing * .8);
    list.push({ day: dayLabel(i, baseDow), cond: cycling ? c.n : headCond, ic: cycling ? safeIcon(loc, c.i) : headIc, temp, hi, lo: Math.min(lo, hi - 1) });
  }
  const allLo = Math.min(...list.map(d => d.lo)), allHi = Math.max(...list.map(d => d.hi));
  const span = Math.max(4, allHi - allLo);
  list.forEach(d => {
    d.left = ((d.lo - allLo) / span) * 100;
    d.width = Math.max(7, ((d.hi - d.lo) / span) * 100);
    // 只有具备实质大气/降水的天体才有降水概率；恒星、航天器、真空天体、气态巨星一律不适用。
    if (!hasPrecip(loc)) { d.pop = null; return; }
    const wet = isWet(d.cond);
    d.pop = Math.max(0, Math.min(100, Math.round(wet ? 28 + r() * 65 : r() * 16)));
  });
  return { list, allLo, allHi, seasonShift: sAdj };
}
function hourly(loc, cur, seed, tc) {
  const r = rng(hash(loc.id + 'h' + seed + Math.round(tc.localHour)));
  const mid = (cur.hi + cur.lo) / 2, amp = (cur.hi - cur.lo) / 2;
  const items = [];
  const cycle = hasWeatherCycle(loc) && loc.conditions.length > 1;
  // 相邻天气图标：取与当前不同的另一个本地天气现象（先经环境矫正，避免真空/恒星出现降水符号）
  const alt = loc.conditions.map(x => safeIcon(loc, x.i)).find(i2 => i2 !== cur.ic) || cur.ic;
  for (let i = 0; i < 7; i++) {
    const dh = (tc.localHour + i * 2) % 24;
    const t = Math.round(mid + amp * Math.cos((dh - 14) / 24 * Math.PI * 2) * .85 + (r() - .5) * loc.swing * .4);
    // 恒星/航天器/真空天体无地球式逐时天气变化，全程保持当前环境图标
    const ic = cycle && i > 0 && i % 3 === 1 ? alt : cur.ic;
    items.push({ t: i === 0 ? '现在' : String(Math.floor(dh)).padStart(2, '0') + '时', temp: t, ic });
  }
  return items;
}

/* ---------- 背景场景 ---------- */
const RIDGE = {
  mountain: '<svg viewBox="0 0 400 160" preserveAspectRatio="none"><path d="M0 160V112l36-22 34 25 44-58 38 40 42-56 40 51 48-27 42 48 36-30 40 33v84Z" fill="var(--ridge2)" opacity=".8"/><path d="M0 160v-24l58-16 46 20 60-34 52 38 62-24 48 28 74-16v28Z" fill="var(--ridge)"/></svg>',
  dune: '<svg viewBox="0 0 400 160" preserveAspectRatio="none"><path d="M0 160V96c48-22 82 12 130-4s72-34 120-18 96 30 150 8v78Z" fill="var(--ridge2)" opacity=".85"/><path d="M0 160v-34c60-16 96 14 152 2s86-20 138-6 76 16 110 6v32Z" fill="var(--ridge)"/></svg>',
  crater: '<svg viewBox="0 0 400 160" preserveAspectRatio="none"><path d="M0 160v-46c40-18 70-6 108-22 34-14 62-14 96 0 38 16 66 4 106 22 26 12 56 6 90-4v50Z" fill="var(--ridge2)" opacity=".85"/><path d="M0 160v-20c58 10 96-12 152-10 58 2 92 20 148 10 38-6 68 4 100 10v10Z" fill="var(--ridge)"/><path d="M60 118c40-22 76-22 116-8" stroke="var(--cloud)" stroke-width="2" fill="none" opacity=".25"/></svg>',
  sea: '<svg viewBox="0 0 400 160" preserveAspectRatio="none"><path d="M0 160V78c46-8 78 8 122 2s72-16 118-8 96 12 160 2v86Z" fill="var(--ridge2)" opacity=".55"/><path d="M0 160V96h400v64Z" fill="var(--ridge)" opacity=".9"/><g stroke="var(--glow)" stroke-width="1.5" opacity=".3"><path d="M120 116h90M170 128h130M60 140h90M230 148h120"/></g></svg>',
  bands: '<svg viewBox="0 0 400 160" preserveAspectRatio="none"><path d="M0 160V120c120-14 260 14 400-4v44Z" fill="var(--ridge)" opacity=".55"/></svg>',
  orbit: '<svg viewBox="0 0 400 160" preserveAspectRatio="none"><defs><linearGradient id="atmG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ff" stop-opacity=".95"/><stop offset="1" stop-color="#2b65b8" stop-opacity="0"/></linearGradient></defs><path d="M-30 170C40 46 360 46 430 170Z" fill="var(--ridge2)"/><path d="M-30 170C40 46 360 46 430 170" stroke="url(#atmG)" stroke-width="14" fill="none" opacity=".85"/><path d="M-30 170C40 60 360 60 430 170Z" fill="var(--ridge)" opacity=".82"/><g stroke="var(--cloud)" stroke-width="1" fill="none" opacity=".18"><path d="M-30 159C50 72 350 72 430 159"/><path d="M-30 150C60 84 340 84 430 150"/></g></svg>',
  deep: '<svg viewBox="0 0 400 160" preserveAspectRatio="none"><path d="M0 160V132c120-10 260 10 400-2v30Z" fill="var(--ridge)" opacity=".5"/><g stroke="var(--cloud)" stroke-width="1.3" fill="none" opacity=".16"><path d="M-20 128 L180 96 L420 128"/><path d="M-20 138 L180 108 L420 138"/><path d="M-20 148 L180 120 L420 148"/></g><path d="M0 160V148c140-8 260 6 400-2v14Z" fill="var(--ridge2)" opacity=".7"/></svg>'
};
function sceneHTML(loc) {
  const s = loc.scene;
  const r = rng(hash(loc.id + 'bg'));
  let h = '<div class="w-bg">';
  if (s.stars) h += '<div class="bg-stars"></div>';
  if (s.glow) h += `<div class="bg-glow" style="opacity:${(.38 + r() * .22).toFixed(2)}"></div>`;
  if (s.ridge === 'bands') h += '<div class="bg-bands"></div>';
  const N = [0, 2, 4, 5][s.clouds] || 0;
  const pos = [[-10, 4, 62, 46], [42, -6, 78, 62], [8, 24, 88, 52], [58, 40, 70, 54], [-18, 48, 62, 46], [30, 62, 84, 44]];
  for (let i = 0; i < N; i++) {
    const q = pos[i], op = (.42 + r() * .38).toFixed(2);
    h += `<div class="bg-cloud" style="left:${q[0] + r() * 8}%;top:${q[1] + r() * 8}%;width:${q[2]}%;height:${q[3]}%;opacity:${op}"></div>`;
  }
  // 真实地形：岩石天体用 NASA 实拍地形剪影替换简笔山脊；气态巨行星保留云带
  const TERRAIN = { crater: 'terrain_crater', mountain: 'terrain_mountain', dune: 'terrain_delta', sea: 'terrain_ice' };
  if (TERRAIN[s.ridge] && ASSETS[TERRAIN[s.ridge]]) {
    h += `<img class="bg-terrain" src="${ASSETS[TERRAIN[s.ridge]]}" alt="">`;
  } else if (s.ridge === 'bands') {
    h += '<div class="bg-ridge">' + RIDGE.bands + '</div>';
  }
  // 航天器实物剪影（NASA / CMSA 实拍）
  const CRAFT = { 'iss-orbit': 'craft_iss', 'tiangong-orbit': 'craft_tiangong', 'hubble-orbit': 'craft_hubble', 'webb-l2': 'craft_webb' };
  if (CRAFT[loc.id] && ASSETS[CRAFT[loc.id]]) {
    h += `<img class="bg-craft" src="${ASSETS[CRAFT[loc.id]]}" alt="">`;
  }
  if (s.lava) h += '<div class="bg-lava"></div>';
  if (s.particles === 'dust') h += '<div class="bg-particles dust"></div>';
  else if (s.particles === 'rain') h += '<div class="bg-particles"></div>';
  h += '<div class="bg-veil"></div></div>';
  return h;
}
function cssVars(loc) {
  const p = loc.palette;
  return Object.entries(p).map(([k, v]) => `--${k}:${v}`).join(';');
}

/* ---------- 通用片段 ---------- */
function statusHTML(c, ios) {
  const now = c.now, t = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const sig = '<svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx=".6"/><rect x="4.5" y="6" width="3" height="6" rx=".6"/><rect x="9" y="3" width="3" height="9" rx=".6"/><rect x="13.5" y="0" width="3" height="12" rx=".6"/></svg>';
  const wifi = '<svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M1 4.2a10 10 0 0 1 13 0M3.5 7a6.5 6.5 0 0 1 8 0"/><circle cx="7.5" cy="10" r="1" fill="currentColor" stroke="none"/></svg>';
  const battPct = 72 + (hash(c.loc.id + c.seed) % 24);
  if (ios) return `<div class="w-status"><span>${t}</span><span class="st-r">${sig}${wifi}<span class="batt-ios"><i style="width:${battPct}%"></i></span></span></div>`;
  // Android 状态栏统一为 Wi-Fi / 信号 / 5G / 电量，去掉重复的带框徽标与多余符号
  return `<div class="w-status"><span>${t}</span><span class="st-r">${wifi}${sig}<span class="net">5G</span><span class="batt">${battPct}</span></span></div>`;
}
function actionsHTML() { return '<div class="w-actions"><span>+</span><span>⋮</span></div>'; }
function cityHTML(c) {
  const len = (c.loc.planet + c.loc.name).length;
  const st = (c.skin === 'iphone' && len > 7) ? ' style="font-size:26px"' : (c.skin === 'ipad' && len > 10 ? ' style="font-size:27px"' : '');
  return `<div class="w-city"${st}>${esc(c.loc.planet)} · ${esc(c.loc.name)}</div><div class="w-city-en">${esc(c.loc.en)}</div>`;
}
function chipsHTML(c, keys) {
  const map = {
    press: [icon('gauge'), '气压', c.loc.press],
    wind: [icon('wind'), '风速', c.loc.wind.split('（')[0]],
    humidity: [icon('drop'), '湿度', c.loc.humidity.split('（')[0]],
    gravity: [icon('gravity'), '重力', c.loc.gravity],
    day: [icon('clock'), '太阳日', c.loc.solarDay]
  };
  return '<div class="w-chips">' + keys.map(k => `<span class="chip">${map[k][0]}${map[k][1]} ${esc(map[k][2])}</span>`).join('') + '</div>';
}
function metricsHTML(c, keys) {
  const map = {
    wind: [icon('wind'), '风速', c.loc.wind.split('（')[0], c.loc.wind.includes('（') ? c.loc.wind.split('（')[1].replace('）', '') : '近地表'],
    press: [icon('gauge'), '气压', c.loc.press, c.loc.pressBar >= 1 ? c.loc.pressBar + ' bar' : '近真空外逸层'],
    humidity: [icon('drop'), '湿度', c.loc.humidity.split('（')[0], c.loc.humidity.includes('（') ? c.loc.humidity.split('（')[1].replace('）', '') : '相对'],
    gravity: [icon('gravity'), '表面重力', c.loc.gravity, '地球 = 9.81 m/s²'],
    day: [icon('clock'), '太阳日', c.loc.solarDay, '昼夜循环'],
    range: [icon('sun'), '温度范围', T(c.fc.allLo) + ' ~ ' + T(c.fc.allHi), '观测极值/平均态'],
    atmos: [icon('globe'), '主要大气', c.loc.atmos[0][0], c.loc.atmos[0][1]]
  };
  return '<div class="w-metrics">' + keys.map(k => `<div class="metric"><div class="mk">${map[k][0]}${map[k][1]}</div><div class="mv">${esc(map[k][2])}</div><div class="ms">${esc(map[k][3])}</div></div>`).join('') + '</div>';
}
function frowHTML(d, c, withCond, dot) {
  const dotP = dot ? Math.max(0, Math.min(100, ((c.fc.list[0].temp - d.lo) / Math.max(1, d.hi - d.lo)) * 100)) : 0;
  return `<div class="w-frow"><span class="f-day">${d.day}</span>${withCond ? `<span class="f-cond">${esc(d.cond)}</span>` : ''}<span class="f-icon">${wxFor(c, d.ic)}</span><span class="f-pop">${d.pop === null ? '—' : d.pop + '%'}</span><span class="f-hi">${T(d.hi)}</span><span class="w-bar"><i style="left:${d.left.toFixed(1)}%;width:${Math.max(1.5, Math.min(d.width, 100 - d.left)).toFixed(1)}%">${dot ? `<b style="left:${dotP.toFixed(1)}%"></b>` : ''}</i></span><span class="f-lo">${T(d.lo)}</span></div>`;
}
function forecastCard(c, n, title, withCond, extraClass = '') {
  return `<div class="w-card ${extraClass}"><div class="w-ctitle">${icon('list')}${title}</div>${c.fc.list.slice(0, n).map(d => frowHTML(d, c, withCond)).join('')}</div>`;
}
function hourlyCard(c, title) {
  // 交叉核对 HyperOS 3 / MagicOS 10 / ColorOS 16 / One UI 8.5 逐时预报：
  // 时间 → 天气符号 → 降水概率（蓝色小字）→ 温度，真空天体不显示概率。
  const items = hourly(c.loc, c.fc.list[0], c.seed, c.tc);
  const canPrecip = hasPrecip(c.loc);
  const wet = canPrecip && isWet(c.fc.list[0].cond);
  const r = rng(hash(c.loc.id + 'hpop' + c.seed));
  return `<div class="w-card w-hourly-card"><div class="w-ctitle">${icon('clock')}${title}</div><div class="w-hourly">${items.map(x => {
    const pop = Math.max(0, Math.min(100, Math.round((wet ? 48 : 3) + r() * (wet ? 48 : 20))));
    return `<div class="hour"><span class="ht">${x.t}</span>${wxFor(c, x.ic)}<span class="hp">${canPrecip ? pop + '%' : '—'}</span><span class="hv">${T(x.temp)}</span></div>`;
  }).join('')}</div></div>`;
}
/* 科学详情模式下的预警区块：统一走「预警详情卡」，不再使用旧的 ⚠ 提示块（与首屏横幅样式冲突） */
function alertCard(c) { return warnDetailCard(c); }
/* ---------- 极端天气预警：按当前环境数据动态判定，科学分级 ----------
   等级 red > orange > yellow > blue。严格遵守环境分类：
   恒星只报太阳活动、航天器只报舱外环境、真空/气态巨星不出现地表降水预警。 */
function extremeWarn(c) {
  const l = c.loc, cur = c.fc.list[0], k = envKind(l), t = cur.temp, cond = cur.cond;
  const W = [];
  // 1. 恒星活动（太阳光球 / 日冕）
  if (k === 'star') W.push({ lv: 'red', ic: 'flare', t: '太阳活动红色预警', d: '耀斑与日冕物质抛射可扰乱空间天气、通信与电网，须关注辐射防护。' });
  // 2. 航天器舱外环境
  if (k === 'craft') W.push({ lv: 'orange', ic: 'globe', t: '舱外环境橙色预警', d: '高真空、高能粒子辐射与剧烈昼夜温差，出舱活动须严格防护。' });
  // 3. 火山 / 升华喷发 / 颗粒羽流
  if (/火山|喷发|羽流|喷流|颗粒|逸流/.test(cond)) W.push({ lv: 'orange', ic: 'volcano', t: '喷发活动橙色预警', d: '喷发羽流携带高温颗粒与挥发物，注意设备表面沉积与热害。' });
  // 4. 强风暴 / 急流（气态巨星与有大气天体）
  if ((k === 'gas' || k === 'weather') && /风暴|急流|涡|超级旋转|超音速|台风/.test(cond)) W.push({ lv: 'orange', ic: 'storm', t: '强风暴橙色预警', d: '高速急流与涡旋可产生强风切变，观测平台须避开强风区。' });
  // 5. 降水类（仅具备实质大气/降水的天体）
  if (hasPrecip(l)) {
    if (/硫酸|酸/.test(cond)) W.push({ lv: 'orange', ic: 'acid', t: '腐蚀性降水橙色预警', d: '硫酸雨具强腐蚀性，落地前即蒸发，设施需耐酸防护。' });
    else if (/甲烷.*雨|降雨/.test(cond)) W.push({ lv: 'yellow', ic: 'rain', t: '降水黄色预警', d: '甲烷降雨使地表湿滑、能见度下降，注意设备防水保温。' });
    if (/雪|霜|冰/.test(cond)) W.push({ lv: 'yellow', ic: 'snow', t: '冰冻黄色预警', d: '冰冻与霜沉积影响行进与设备活动部件。' });
    if (/沙暴|尘暴|沙尘/.test(cond)) W.push({ lv: 'orange', ic: 'dust', t: '沙尘暴橙色预警', d: '大范围沙尘显著降低能见度并覆盖设备表面，注意防尘。' });
  }
  // 6. 温度极端（恒星温度本就数千度至上百万度、航天器已有舱外环境预警，均不重复温度提示）
  if (k !== 'star' && k !== 'craft') {
    if (t >= 400) W.push({ lv: 'red', ic: 'sun', t: '极端高温红色预警', d: `当前温度约 ${T(t)}，须重型辐射屏蔽与主动冷却，设备无法直接暴露。` });
    else if (t >= 120) W.push({ lv: 'orange', ic: 'sun', t: '高温橙色预警', d: `高温约 ${T(t)}，设备须散热与温控防护。` });
    else if (t >= 60) W.push({ lv: 'yellow', ic: 'sun', t: '高温黄色预警', d: `温度约 ${T(t)}，注意散热与能源管理。` });
    if (t <= -180) W.push({ lv: 'red', ic: 'frost', t: '极寒红色预警', d: `低温约 ${T(t)}，须保温与能源管理，材料存在脆化风险。` });
    else if (t <= -80) W.push({ lv: 'orange', ic: 'frost', t: '寒冷橙色预警', d: `低温约 ${T(t)}，注意保温与电池性能。` });
  }
  // 7. 真空环境兜底提示
  if (k === 'airless') W.push({ lv: 'blue', ic: 'globe', t: '真空环境提示', d: '近真空外逸层，无大气压与可呼吸气体，须舱外防护。' });
  if (!W.length) return null;
  const rank = { red: 4, orange: 3, yellow: 2, blue: 1 };
  W.sort((a, b) => rank[b.lv] - rank[a.lv]);
  return W;
}
const WARN_LV = { red: '红', orange: '橙', yellow: '黄', blue: '蓝' };
/* 预警「多久前发布」：由地点与当前天气确定性推导，避免每次重渲染跳动 */
function warnAgo(c) { return 1 + (hash(c.loc.id + '#warn#' + (c.fc.list[0].cond || '')) % 5); }
/* 极端天气预警卡：保留各家真实结构；横幅配色取实际最高等级，文案取最相关的一条，
   多余预警收为右侧「+N」角标，避免副行被截断。 */
function extremeWarnCard(c) {
  const W = extremeWarn(c);
  if (!W) return '';
  const RANK = { red: 4, orange: 3, yellow: 2, blue: 1 };
  const w = W[0];
  const lv = W.reduce((a, b) => RANK[b.lv] > RANK[a.lv] ? b : a).lv;  // 颜色反映最高等级，不因排序而降级
  const ago = warnAgo(c), n = W.length - 1;
  const issuer = hasPrecip(c.loc) ? '中央气象台' : '深空环境监测中心';
  const more = n > 0 ? `<span class="wv-more">+${n}</span>` : '';
  const sk = c.skin;
  // Apple 天气：极端天气信息位于屏幕顶部，轻点阅读完整警报
  if (sk === 'iphone' || sk === 'ipad') {
    return `<div class="w-warn lv-${lv} aw"><span class="aw-ic">${icon('warn')}</span><div class="aw-tx"><b>${esc(w.t)}</b><span>${esc(issuer)} · ${ago} 小时前发布</span></div>${more}<span class="aw-go">›</span></div>`;
  }
  // 小米 HyperOS：卡片 + 圆形彩色图标 + 「x 小时前更新」+ 查看详情
  if (sk === 'xiaomi') {
    return `<div class="w-warn lv-${lv} mw"><span class="mw-ic">${icon(w.ic)}</span><div class="mw-tx"><b>${esc(w.t)}</b><span>${ago} 小时前更新</span></div>${more}<span class="mw-go">查看详情<i>›</i></span></div>`;
  }
  // 荣耀 MagicOS：卡片 + 圆角方形图标块 + 发布时间 / 影响区域
  if (sk === 'honor') {
    return `<div class="w-warn lv-${lv} hw"><span class="hw-ic">${icon(w.ic)}</span><div class="hw-tx"><b>${esc(w.t)}</b><span>发布时间 ${ago} 小时前 · 影响区域 全域</span></div>${more}<span class="hw-go">›</span></div>`;
  }
  // vivo OriginOS：大圆角弹出卡片 + 圆形图标 + 「详情」胶囊
  if (sk === 'vivo') {
    return `<div class="w-warn lv-${lv} vw"><span class="vw-ic">${icon(w.ic)}</span><div class="vw-tx"><b>${esc(w.t)}</b><span>${ago} 小时前发布 · 点击查看预警详情</span></div>${more}<span class="vw-go">详情</span></div>`;
  }
  // OPPO ColorOS：首页顶部彩色横幅，点击跳转详情页
  if (sk === 'oppo') {
    return `<div class="w-warn lv-${lv} ow"><span class="ow-ic">${icon('warn')}</span><b>${esc(w.t)}</b>${more}<span class="ow-go">›</span></div>`;
  }
  // Samsung One UI：模块卡按紧急度自动置顶，toned 圆图标 + 两行说明
  return `<div class="w-warn lv-${lv} sw"><span class="sw-ic">${icon(w.ic)}</span><div class="sw-tx"><b>${esc(w.t)}</b><p>${esc(w.d)}</p></div>${more}<span class="sw-go">›</span></div>`;
}
/* 预警详情卡（科学详情模式下追加）：全部预警条目按等级统一成列表，与首屏横幅互补而非重复旧样式 */
function warnDetailCard(c) {
  const W = extremeWarn(c);
  if (!W) return '';
  const LVC = { red: '#ef5a60', orange: '#f0902f', yellow: '#eec02c', blue: '#5ea9ea' };
  return `<div class="w-card warn-detail"><div class="w-ctitle">${icon('warn')}气象与环境预警 · 共 ${W.length} 项</div>${W.map(x => `<div class="wd-row"><i style="background:${LVC[x.lv]}"></i><div><b>${esc(x.t)}</b><small>${esc(x.d)}</small></div><span>${WARN_LV[x.lv]}</span></div>`).join('')}<div class="wd-note">按当前环境与实况数据判定 · 等级：红 &gt; 橙 &gt; 黄 &gt; 蓝</div></div>`;
}
/* 大气成分占比环：按每项体积分数文本解析百分比，多段环形与列表色点一一对应；
   ppm / bar / 文字描述不构成体积分数，不再伪造占比扇区。 */
const ATM_COLORS = ['var(--accent)', '#ffd473', '#7fc7ff', '#a6e0a8', '#d7a6ff', '#ff9db4'];
function atmosPct(text) {
  const t = String(text).replace(/[,，\s]/g, '');
  const m = t.match(/([\d.]+)(?:[–~～\-至]([\d.]+))?%/);
  if (!m) return null;
  const a = parseFloat(m[1]), b = m[2] ? parseFloat(m[2]) : a;
  if (!isFinite(a)) return null;
  return Math.min(100, Math.max(0, (a + b) / 2));
}
function atmosCard(c) {
  const cy = CYCLE[c.loc.id] || ['大气环流活跃', '依据探测任务反演的平均态与极值，逐日变化为示意性推演。'];
  const rows = c.loc.atmos.map((a, i) => ({ name: a[0], text: a[1], pct: atmosPct(a[1]), color: ATM_COLORS[i % ATM_COLORS.length] }));
  const known = rows.filter(r => r.pct !== null);
  const sum = known.reduce((s, r) => s + r.pct, 0);
  const scale = sum > 100 ? 100 / sum : 1;
  const segs = [];
  let acc = 0;
  known.forEach(r => {
    const from = acc;
    acc += r.pct * scale;
    segs.push(`${r.color} ${from.toFixed(2)}% ${Math.min(100, acc).toFixed(2)}%`);
  });
  if (acc < 100) segs.push(`rgba(255,255,255,.17) ${acc.toFixed(2)}% 100%`);
  const ring = known.length ? `conic-gradient(${segs.join(',')})` : 'conic-gradient(rgba(255,255,255,.17) 0 100%)';
  const main = known.length ? known.reduce((m, r) => r.pct > m.pct ? r : m, known[0]) : null;
  const hole = main
    ? `<div class="ring-hole"><b>${Number.isInteger(main.pct) ? main.pct : main.pct.toFixed(1)}%</b><small>主成分</small></div>`
    : '<div class="ring-hole"><b>—</b><small>无占比</small></div>';
  const note = known.length
    ? (acc < 99.9 ? '灰色扇区为其余未列明组分' : '按所列体积分数绘制，区间值取中值')
    : '该环境无体积分数占比数据（真空 / 外逸层 / 痕量组分）';
  return `<div class="w-card"><div class="w-ctitle">${icon('globe')}大气成分（体积分数）</div><div class="w-atmos"><div><div class="atmos-ring" style="background:${ring}">${hole}</div><div class="atmos-list">${rows.map(r => `<div><span><i class="dot" style="background:${r.pct === null ? 'rgba(255,255,255,.28)' : r.color}"></i>${esc(r.name)}</span><span>${esc(r.text)}</span></div>`).join('')}</div><div class="atmos-note">${note}</div></div><div class="side-note"><b><span class="play">▶</span>${esc(cy[0])}</b>${esc(cy[1])}</div></div></div>`;
}
function lifeCard(c) {
  const items = [['防辐射', c.loc.planet === '金星' || c.loc.planet === '木卫一' ? '极强' : '很强'], ['氧气自给', '需自备'], ['出行建议', '仅探测器']];
  return `<div class="w-card"><div class="w-ctitle">${icon('sun')}环境指数</div><div class="w-life">${items.map(x => `<div>${x[0]}<b>${x[1]}</b></div>`).join('')}</div></div>`;
}
/* 荣耀 / MagicOS 天气特色：右上角四点菜单、空气质量环境指数、生活指数四宫格、三页导航 */
function honorActions() { return '<div class="w-actions"><span class="honor-menu"><i></i><i></i><i></i><i></i></span></div>'; }
function honorAqiCard(c) {
  const l = c.loc, cur = c.fc.list[0], k = envKind(l), vac = k === 'airless' || k === 'craft' || k === 'star';
  const dusty = /尘|沙|雾|霾|云|羽|暴|酸/.test(cur.cond);
  const items = [
    ['悬浮颗粒', k === 'star' ? '等离子体' : vac ? '无大气' : (dusty ? '偏高' : '低')],
    ['能见度', vac ? '无遮挡' : (dusty ? '受影响' : '良好')],
    ['辐照强度', Math.abs(cur.temp) > 80 || k === 'star' ? '极端' : '偏强']
  ];
  return `<div class="w-card honor-aqi"><div class="w-ctitle">${icon('globe')}空气质量 / 环境指数</div><div class="ha-row">${items.map(x => `<div><span>${esc(x[0])}</span><b>${esc(x[1])}</b></div>`).join('')}</div></div>`;
}
function honorLifeCard(c) {
  const cur = c.fc.list[0], extreme = Math.abs(cur.temp) > 80 || c.loc.pressBar < 1e-6;
  const items = [['穿衣', extreme ? '舱内防护' : '按温差'], ['紫外线', extreme ? '需屏蔽' : '偏强'], ['运动', extreme ? '不建议' : '适度'], ['洗车', '不适用']];
  return `<div class="w-card"><div class="w-ctitle">${icon('sun')}生活指数</div><div class="honor-life">${items.map(x => `<div><span>${esc(x[0])}</span><b>${esc(x[1])}</b></div>`).join('')}</div></div>`;
}
function honorNav() { return '<div class="honor-nav"><span class="on">今天</span><span>15 天</span><span>空气质量</span></div>'; }
/* ---------- 品牌特色提示条（按 2026 各官方天气 App 交叉查证重做） ----------
   HyperOS 3：温度区下方「马上雨会变小」短时降水播报条；
   MagicOS 10：「预报有雨 / 当前正在下雨，持续 X」降水提示；
   ColorOS 16：顶部「宜穿短袖 / 降雨提醒」贴心提醒条；
   One UI 8.5：系统应用改为浮动 / 图标式底部标签栏。 */
function miNowcast(c) {
  const cur = c.fc.list[0], wet = hasPrecip(c.loc) && isWet(cur.cond);
  const noneText = hasPrecip(c.loc) ? '未来 2 小时无明显降水' : '该环境无降水概念 · 状态稳定';
  return `<div class="wx-notice mi-now"><span class="wn-ic">${wxSym(wet ? 'rain' : 'clear')}</span><span class="wn-tx"><b>${wet ? '短时降水 · 强度将变化' : noneText}</b><small>${wet ? '当前有降水，逐时强度与结束时间见下方' : '分钟级降水预报 · 当前天气稳定'}</small></span><span class="wn-go">›</span></div>`;
}
function honorNowcast(c) {
  const cur = c.fc.list[0], wet = hasPrecip(c.loc) && isWet(cur.cond);
  return `<div class="wx-notice"><b>${wet ? '预报有雨' : '天气平稳'}</b><span>${wet ? '当前正在出现降水，预计持续约 1 小时' : '未来数小时无明显天气变化'}</span></div>`;
}
function oppoTip(c) {
  const cur = c.fc.list[0];
  const tip = Math.abs(cur.temp) > 80 ? '极端温度，建议舱内防护与屏蔽材料' : (hasPrecip(c.loc) && /雨|酸/.test(cur.cond)) ? '降雨提醒 · 注意防护与能见度变化' : '天气稳定，可按计划开展观测';
  return `<div class="wx-notice oppo-tip"><b>${icon('sun')}贴心提醒</b><span>${tip}</span></div>`;
}
function samsungNav() {
  return `<div class="sm-nav"><span class="on">${icon('sun')}天气</span><span>${icon('clock')}每小时</span><span>${icon('map')}雷达</span><span>${icon('list')}设置</span></div>`;
}
function moreHTML(text) { return `<button class="w-more">${text}</button>`; }
function sourceHTML(c) {
  return `<div class="w-end">◈ 已显示全部 ${c.days} 日天气信息</div>
    <div class="w-source">数据来源：${esc(c.loc.source)}<br>逐日天气为在平均态与环流模型之上的示意性推演，非真实观测预报。</div>`;
}
function iosTiles(c, keys) {
  const map = {
    wind: [icon('wind'), '风速', c.loc.wind.split('（')[0], c.loc.wind.includes('（') ? c.loc.wind.split('（')[1].replace('）', '') : '近地表'],
    press: [icon('gauge'), '气压', c.loc.press, c.loc.pressBar >= 1 ? c.loc.pressBar + ' bar' : '近真空外逸层'],
    humidity: [icon('drop'), '湿度', c.loc.humidity.split('（')[0], c.loc.humidity.includes('（') ? c.loc.humidity.split('（')[1].replace('）', '') : '相对'],
    gravity: [icon('gravity'), '表面重力', c.loc.gravity, '地球 = 9.81 m/s²'],
    day: [icon('clock'), '太阳日', c.tc.dayLen, '公转 ' + c.tc.orbitText],
    range: [icon('sun'), '温度范围', T(c.fc.allLo) + ' ~ ' + T(c.fc.allHi), '季节平移 ' + (c.fc.seasonShift >= 0 ? '+' : '') + c.fc.seasonShift.toFixed(1) + '°C']
  };
  return '<div class="ios-grid">' + keys.map(k => `<div class="ios-tile"><div class="it-h">${map[k][0]}${map[k][1]}</div><div class="it-v">${esc(map[k][2])}</div><div class="it-s">${esc(map[k][3])}</div></div>`).join('') + '</div>';
}
function iosAlert(c) { return warnDetailCard(c); }
function iosAtmos(c) {
  return `<div class="w-card"><div class="w-ctitle">${icon('globe')}大气成分（体积分数）· 换算信息</div><div class="ios-rows">${c.loc.atmos.map(a => `<div><span>${esc(a[0])}</span><b>${esc(a[1])}</b></div>`).join('')}<div><span>季节相位 Ls</span><b>${Math.round(c.tc.hemiDeg)}°</b></div><div><span>当地太阳时</span><b>${c.tc.localText}</b></div><div><span>轴倾角</span><b>${c.tc.tilt}°</b></div></div></div>`;
}
function proCard(c, title) {
  const rows = Object.entries(c.loc.pro || {});
  if (!rows.length) return '';
  return `<div class="w-card"><div class="w-ctitle">${icon('globe')}${title || '专业观测参数'}（${rows.length} 项）</div><div class="pro-grid">${rows.map(([k, v]) => `<div class="pro-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div><div class="pro-note">取自 NASA 行星事实表 / 探测任务论文近似值，部分为模型估算，非精密星历数据</div></div>`;
}
/* One UI 8.5 特色：活动预报（Activity Forecast，每周预报卡下方）+ 带说明的详细天气信息 */
function activityCard(c) {
  const cur = c.fc.list[0], k = envKind(c.loc);
  const extreme = Math.abs(cur.temp) > 80 || k === 'airless' || k === 'craft' || k === 'star';
  const acts = [
    [icon('wind'), '跑步', extreme ? '不适宜 · 需舱内/防护' : '较适宜 · 未来 3 小时'],
    [icon('sun'), '骑行', extreme ? '暂停 · 环境极端' : '适宜 · 关注辐照'],
    [icon('clear'), '观星', (k === 'airless' || k === 'craft') ? '极佳 · 无大气散射' : '一般 · 云层影响']
  ];
  return `<div class="w-card"><div class="w-ctitle">${icon('sun')}活动预报 · 未来 3 小时</div><div class="w-activity">${acts.map(a => `<div class="act"><span class="act-i">${a[0]}</span><b>${a[1]}</b><small>${a[2]}</small></div>`).join('')}</div><div class="act-note">One UI 8.5「活动预报」：可自选跑步 / 骑行 / 园艺 / 网球 / 高尔夫 / 徒步 / 露营 / 观星等活动</div></div>`;
}
function samsungDetails(c) {
  const l = c.loc, cur = c.fc.list[0], k = envKind(l), vac = k === 'airless' || k === 'craft';
  const rows = [
    ['紫外线指数', k === 'star' ? '极端 · 全波段强辐射' : vac ? '未衰减 · 无大气吸收' : (l.pressBar >= 20 ? '弱 · 浓密云层强吸收' : l.pressBar >= 0.5 ? '中等 · 大气部分吸收' : '极强 · 稀薄大气几乎不衰减'), '依大气压与云层厚度折算'],
    ['湿度', l.humidity.split('（')[0], vac ? '真空环境，无大气水汽' : '依大气成分与温度换算'],
    ['风', l.wind.split('（')[0], vac ? '无大气，无常规风' : '环流 / 急流控制'],
    ['露点', vac ? '不适用' : T(cur.lo - 6), vac ? '无凝结条件' : '依最低温度近似估算'],
    ['气压', l.press, vac ? '近真空 / 外逸层' : '实测或模型基准值'],
    ['能见度', /尘|雾|云|霾|羽|暴/.test(cur.cond) ? '受悬浮颗粒影响' : (vac ? '理论无遮挡' : '受云层影响'), '依当前天气现象折算']
  ];
  return `<div class="w-card"><div class="w-ctitle">${icon('globe')}详细天气信息</div><div class="w-sdetail">${rows.map(r => `<div><b>${esc(r[0])}</b><span>${esc(r[1])}</span><small>${esc(r[2])}</small></div>`).join('')}</div></div>`;
}
function timeCard(c) {
  const t = c.tc;
  return `<div class="w-card"><div class="w-ctitle">${icon('clock')}地球时间 → 星球时间换算</div><div class="pro-grid"><div class="pro-row"><span>地球时刻</span><b>${t.earthText}</b></div><div class="pro-row"><span>季节相位 Ls</span><b>${Math.round(t.hemiDeg)}°</b></div><div class="pro-row"><span>当地季节</span><b>${esc(t.seasonName)}</b></div><div class="pro-row"><span>当地太阳时</span><b>${t.localText}</b></div><div class="pro-row"><span>1 当地日</span><b>${t.dayLen}</b></div><div class="pro-row"><span>公转周期</span><b>${t.orbitText}</b></div><div class="pro-row"><span>轴倾角</span><b>${t.tilt}°</b></div><div class="pro-row"><span>季节温度平移</span><b>${c.fc.seasonShift >= 0 ? '+' : ''}${c.fc.seasonShift.toFixed(1)}°C</b></div></div></div>`;
}

/* ---------- iOS 27 / iPadOS 27 天气 ----------
   以 iOS 27 正式版实机三张截图为准（天气状况 / 降水 / 风），不采用此前查到的文字资料：
   · 温度区下方是 AQI 空气质量卡：等级标题 + 彩虹刻度条（白点）+「当前 AQI (CN) 为 N。」
   · 逐时预报卡右上角三枚图标（云 / 水滴 / 风）切换三视图，激活项为圆角胶囊高亮，
     分隔线位置随激活项变化；切换后逐时卡与 10 日卡就地同时重绘。
   · 逐时列为固定宽度的横向滚动序列，每列约 60px，不把 9 列压进一屏。
   · 天气状况：白色实心天气图标 + 蓝色降水概率 + 温度；10 日为日期 / 图标与概率 /
     低温 / 短彩色温度条 / 高温。
   · 降水：蓝色圆角强度块 + 顶部虚线刻度 + 贯穿基线 + 水滴概率；10 日为灰蓝柱状
     强度图 + 毫米累积量 + 概率。
   · 风：每列「N 级」+ 竖向虚线分隔 + 底部青绿色带与白点；10 日为青绿折线带 +
     灰色区间块 +「N - M 级」范围。                                              */
let IOS_VIEW = 'conditions';
let IOS_CTX = null;

/* 蒲福风级：把 m/s 基准风速换算为截图里的「级」 */
function beaufort(ms) {
  const t = [0.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7];
  for (let i = 0; i < t.length; i++) if (ms < t[i]) return i;
  return 12;
}
/* AQI 示意值：无束缚大气的天体不适用；其余按基准风速与当日降水概率推演 */
function iosAqi(c) {
  const l = c.loc, k = envKind(l);
  // 无束缚大气的天体、航天器、恒星不适用地球式 AQI
  if (k === 'airless' || k === 'craft' || k === 'star') return null;
  const pop = c.fc.list[0].pop === null ? 0 : c.fc.list[0].pop;
  return Math.max(5, Math.min(280, Math.round(14 + (l.windNum || 0) * 1.5 + pop * .28)));
}
function aqiLevel(n) {
  return n <= 50 ? '优' : n <= 100 ? '良' : n <= 150 ? '轻度污染' : n <= 200 ? '中度污染' : '重度污染';
}
function iosAqiCard(c) {
  const n = iosAqi(c);
  const pos = n === null ? 0 : Math.min(98, n / 500 * 100);
  return `<div class="w-card ios-aqi"><div class="ia-h">${n === null ? 'AQI 不适用' : `${n} - ${aqiLevel(n)}`}</div>
    <div class="ia-scale">${n === null ? '' : `<i style="left:${pos.toFixed(1)}%"></i>`}</div>
    <div class="ia-sub">${n === null ? '该环境无束缚大气，无空气质量指数。' : `当前 AQI (CN) 为 ${n}。`}</div></div>`;
}
/* 白色实心天气图示：iOS 27 逐时与 10 日预报使用填充图标，不是细线图标 */
/* ---------- 品牌化天气符号（Android 五套界面共用） ----------
   交叉核对 2026 年各家官方天气 App 后统一改为「实心 / 双色」气象符号：
   HyperOS 3 生命感写实彩色、MagicOS 10 扁平双色、OriginOS 6 蓝调、
   ColorOS 16 绿白、One UI 8.5 扁平化，均以金色太阳 / 白色云 / 蓝色降水 /
   青色风为基调，取代早期所有品牌共用的细线描边图标。 */
/* 太阳：中心实心圆 + 8 条等长等宽光芒，用绕中心旋转保证严格对称（旧版手写 path 斜向光芒歪斜） */
const WX_RAYS = (color, width) => `<g stroke="${color}" stroke-width="${width}" stroke-linecap="round">`
  + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M12 2.6v3.1" transform="rotate(${a} 12 12)"/>`).join('') + '</g>';
const WX_SUN = WX_RAYS('#ffd35c', 2) + '<circle cx="12" cy="12" r="4.6" fill="#ffd35c"/>';
const WX_CLOUD = '<path fill="#eaf3ff" d="M6.9 17.4h10.4a3.55 3.55 0 0 0 .35-7.08 5.6 5.6 0 0 0-10.72-1.2A3.95 3.95 0 0 0 6.9 17.4Z"/><path fill="#9dbcda" opacity=".6" d="M6.9 16.1h10.4a3.55 3.55 0 0 0 3.3-3.1c.1.4.15.8.15 1.2a3.55 3.55 0 0 1-3.5 3.2H6.9a3.95 3.95 0 0 1-3.6-2.3 3.95 3.95 0 0 0 3.6 1Z"/>';
const WX_SOLID = {
  sun: WX_SUN, clear: WX_SUN,
  partly: '<circle cx="8.4" cy="8.2" r="4.1" fill="#ffd35c"/><path fill="#ffd35c" d="M8.4 1.6a.9.9 0 0 1 .9.9v1.3a.9.9 0 0 1-1.8 0V2.5a.9.9 0 0 1 .9-.9ZM1.8 8.2a.9.9 0 0 1 .9-.9h1.3a.9.9 0 0 1 0 1.8H2.7a.9.9 0 0 1-.9-.9ZM3.7 3.5a.9.9 0 0 1 1.3 0l1 1a.9.9 0 0 1-1.3 1.3l-1-1a.9.9 0 0 1 0-1.3Z"/>' + WX_CLOUD,
  cloud: WX_CLOUD,
  spot: WX_SUN.replace('r="4.6"', 'r="5.2"') + '<circle cx="12" cy="12" r="2.6" fill="#7a3b06"/>',
  flare: WX_RAYS('#ffd35c', 2.4) + '<circle cx="12" cy="12" r="4" fill="#ffb63e"/><circle cx="12" cy="12" r="2" fill="#fff3c4"/>',
  rain: WX_CLOUD + '<path fill="none" stroke="#4fc3f7" stroke-width="2" stroke-linecap="round" d="M8.8 18.5l-.9 2.7M12.3 18.5l-.9 2.7M15.8 18.5l-.9 2.7"/>',
  acid: WX_CLOUD + '<g fill="#7de3d0"><circle cx="8.7" cy="20" r="1.25"/><circle cx="12.3" cy="20.8" r="1.25"/><circle cx="15.9" cy="19.8" r="1.25"/></g>',
  snow: WX_CLOUD + '<g stroke="#bfe6ff" stroke-width="1.7" stroke-linecap="round"><path d="M8.6 19.2v3M7.2 19.9l2.8 1.6M10 19.9l-2.8 1.6M15.3 19.2v3M13.9 19.9l2.8 1.6M16.7 19.9l-2.8 1.6"/></g>',
  frost: '<g stroke="#bfe6ff" stroke-width="1.9" stroke-linecap="round"><path d="M12 2.6v18.8M3.6 7.3l16.8 9.4M20.4 7.3 3.6 16.7"/><path d="M12 5.6 9.8 7.8M12 5.6l2.2 2.2M12 18.4l-2.2-2.2M12 18.4l2.2-2.2"/></g>',
  storm: WX_CLOUD + '<path fill="#ffd35c" d="M13 17.6 8.9 22h3l-.5 2 4.8-5.1h-3l.3-1.3Z"/>',
  bolt: '<path fill="#ffd35c" d="M13.6 1.8 5.7 13.2h4.7l-1.1 9 8.6-12.1h-5L13.6 1.8Z"/>',
  wind: '<g fill="none" stroke="#7de3d0" stroke-width="2.1" stroke-linecap="round"><path d="M2.6 7.6h11.6a2.7 2.7 0 1 0-2.7-2.7"/><path d="M2.6 12.4h15a2.7 2.7 0 1 1-2.7 2.7"/><path d="M2.6 17.2h7.8"/></g>',
  haze: '<g stroke="#dce9f7" stroke-width="2" stroke-linecap="round" opacity=".9"><path d="M3 7.4h18M5.4 11.6h13.2M3 15.8h18M6.4 20h11.2"/></g>',
  dust: '<g fill="none" stroke="#7de3d0" stroke-width="2" stroke-linecap="round"><path d="M2.8 7.4h9.6a2.3 2.3 0 1 0-2.3-2.3"/><path d="M2.8 13h12.4a2.3 2.3 0 1 1-2.3 2.3"/></g><g fill="#ffb74d"><circle cx="6" cy="18.4" r="1.1"/><circle cx="11.6" cy="19.2" r="1.1"/><circle cx="18.4" cy="6.4" r="1.1"/><circle cx="9.4" cy="3.4" r=".9"/></g>',
  dots: '<g fill="#7fc7ff"><circle cx="6" cy="7" r="1.35"/><circle cx="12" cy="7" r="1.35"/><circle cx="18" cy="7" r="1.35"/><circle cx="6" cy="12" r="1.35"/><circle cx="12" cy="12" r="1.35"/><circle cx="18" cy="12" r="1.35"/><circle cx="6" cy="17" r="1.35"/><circle cx="12" cy="17" r="1.35"/><circle cx="18" cy="17" r="1.35"/></g>',
  volcano: '<path fill="#ff9a4a" d="M2 21h20L15.2 6l-2 4.4-2-6L2 21Z"/><path fill="#ffd35c" d="M12 2c1.1-1.1 2.2-.9 2.2.3M15.4 1.4c1.1-1 2.1.2 2.1 1.3"/>',
  drop: '<path fill="#4fc3f7" d="M12 2.5s6.3 7 6.3 10.7a6.3 6.3 0 0 1-12.6 0C5.7 9.5 12 2.5 12 2.5Z"/>'
};
function wxSym(ic) {
  return `<svg class="wx-sym" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${WX_SOLID[ic] || WX_SOLID.cloud}</svg>`;
}
/* 按皮肤选择天气符号：iOS / iPadOS 27 采用实机截图的白色实心符号，其余为彩色实心 */
function wxFor(c, ic) {
  const s = safeIcon(c.loc, ic);
  return (c.skin === 'iphone' || c.skin === 'ipad') ? wxIcon(s) : wxSym(s);
}
const FX = '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">';
const FE = '</svg>';
function wxIcon(ic) {
  const cloud = '<path fill="#fff" d="M7 17.2h10a3.45 3.45 0 0 0 .35-6.9 5.55 5.55 0 0 0-10.6-1.2A3.95 3.95 0 0 0 7 17.2Z"/>';
  const rain = '<path stroke="#4fc3f7" stroke-width="1.9" stroke-linecap="round" d="M9 18.7l-.8 2.3M12.4 18.7l-.8 2.3M15.8 18.7l-.8 2.3"/>';
  const moon = '<path fill="#fff" d="M18.6 3.8a4.7 4.7 0 1 0 3.2 7 5 5 0 0 1-3.2-7Z"/>';
  const specks = '<g fill="#4fc3f7"><circle cx="9" cy="19.6" r="1"/><circle cx="12.4" cy="20.3" r="1"/><circle cx="15.8" cy="19.4" r="1"/></g>';
  const dustSpecks = '<g fill="#e8c07a"><circle cx="9" cy="19.6" r="1"/><circle cx="12.4" cy="20.3" r="1"/><circle cx="15.8" cy="19.4" r="1"/></g>';
  const gust = '<path stroke="#4fc3f7" stroke-width="1.8" stroke-linecap="round" d="M8.6 19.2h4.2M13.4 19.2h2.4M9.8 21.4h5.6"/>';
  const flash = '<path fill="#4fc3f7" d="M12.6 18.2 9.8 21h2.2l-.6 2.4 3.2-3.3h-2.2l.2-1.9Z"/>';
  const snowF = '<g stroke="#fff" stroke-width="1.7" stroke-linecap="round"><path d="M12 3v7M12 14v7M4.2 7.5l6 3.5M13.8 13l6 3.5M19.8 7.5l-6 3.5M10.2 13l-6 3.5"/></g>';
  const frostF = '<g stroke="#fff" stroke-width="1.9" stroke-linecap="round"><path d="M12 2.8v18.4M3.8 7.4l16.4 9.2M20.2 7.4 3.8 16.6"/><path d="M12 5.6 10 7.8M12 5.6l2 2.2M12 18.4l-2-2.2M12 18.4l2-2.2"/></g>';
  /* iOS/iPadOS 27 实机为白色实心气象符号：太阳同样用绕中心旋转的 8 条等长光芒，避免歪斜 */
  const sun = WX_RAYS('#fff', 2) + '<circle cx="12" cy="12" r="4.6" fill="#fff"/>';
  let g;
  if (/^(sun|clear)$/.test(ic)) g = sun;
  else if (ic === 'spot') g = sun + '<circle cx="12" cy="12" r="2.2" fill="#000"/>';
  else if (ic === 'flare') g = WX_RAYS('#fff', 2.2) + '<circle cx="12" cy="12" r="4" fill="#fff"/>';
  else if (ic === 'partly') g = cloud + moon;
  else if (/^(rain|acid)$/.test(ic)) g = cloud + rain;   // 仅真正降水环境才出现云+雨滴
  else if (ic === 'snow') g = cloud + snowF;
  else if (ic === 'frost') g = frostF;                    // 霜：雪花结晶，不与雨滴混用
  else if (ic === 'storm') g = cloud + flash;
  else if (ic === 'bolt') g = flash;                      // 闪电/辐射：不带云
  else if (ic === 'wind') g = gust;                       // 风：不带云
  else if (ic === 'haze') g = '<g stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"><path d="M3 7.4h18M5.4 11.6h13.2M3 15.8h18M6.4 20h11.2"/></g>';
  else if (ic === 'dust') g = dustSpecks;                 // 尘：沙色点，避免与蓝色雨滴混淆
  else if (ic === 'volcano') g = '<path fill="#fff" d="M3 20h18l-5-14-2 4.4-2-6L3 20Z"/>';
  else if (ic === 'dots') g = specks;                     // 米粒/点阵：不带云
  else g = cloud;
  return FX + g + FE;
}
/* 三枚图标：云 / 水滴 / 风，仅以透明度区分激活项，不带背景条与分隔线 */
const ISW = {
  cloud: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#fff" d="M7.2 17.4h9.6a3.3 3.3 0 0 0 .3-6.6 5.3 5.3 0 0 0-10.1-1.1 3.8 3.8 0 0 0 .2 7.7Z"/><circle cx="16.8" cy="7.6" r="3.4" fill="#fff"/></svg>',
  drop: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#fff" d="M12 3s6.2 6.8 6.2 10.4A6.2 6.2 0 0 1 5.8 13.4C5.8 9.8 12 3 12 3Z"/></svg>',
  wind: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round"><path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5"/><path d="M3 12.5h15a2.5 2.5 0 1 1-2.5 2.5"/><path d="M3 17h7"/></svg>'
};
function iosSwitch() {
  const b = (v, label) => `<button type="button" data-v="${v}" title="${label}" aria-label="${label}" class="${IOS_VIEW === v ? 'on' : ''}">${ISW[v === 'conditions' ? 'cloud' : v === 'precip' ? 'drop' : 'wind']}</button>`;
  const parts = [b('conditions', '天气状况'), b('precip', '降水'), b('wind', '风')];
  return `<div class="ios-switch" role="tablist" data-v="${IOS_VIEW}">${parts.join('')}</div>`;
}
function iosHourlyData(c) {
  const l = c.loc, cur = c.fc.list[0], tc = c.tc;
  const r = rng(hash(l.id + 'ih' + c.seed + Math.round(tc.localHour)));
  const mid = (cur.hi + cur.lo) / 2, amp = Math.max(1, (cur.hi - cur.lo) / 2);
  const canPrecip = hasPrecip(l);
  const wet = canPrecip && isWet(cur.cond);
  const cycle = hasWeatherCycle(l) && l.conditions.length > 1;
  const alt = l.conditions.map(x => safeIcon(l, x.i)).find(i2 => i2 !== cur.ic) || cur.ic;
  const out = [];
  // 逐时列等分铺满卡片、不可横向拖动：iPhone 5 列 / iPad 6 列
  const n = c.skin === 'ipad' ? 6 : 5;
  for (let i = 0; i < n; i++) {
    const dh = (Math.floor(tc.localHour) + i) % 24;
    const temp = Math.round(mid + amp * Math.cos((dh - 14) / 24 * Math.PI * 2) * .85 + (r() - .5) * l.swing * .4);
    const pop = canPrecip ? Math.max(0, Math.min(100, Math.round((wet ? 55 : 3) + r() * (wet ? 40 : 18)))) : null;
    const gust = Math.max(1, Math.round((l.windNum || 0) * .8 + r() * Math.max(4, (l.windNum || 0) * .6) + 2));
    const inten = Math.max(6, Math.min(100, Math.round((pop === null ? 0 : pop) * .9 + r() * 22)));
    // 恒星/航天器/真空天体无逐时天气变化，保持当前图标；有天气循环者用本地相邻现象，不固定"局部多云"
    const ic = cycle && i > 0 && i % 4 === 3 ? alt : cur.ic;
    out.push({ t: i === 0 ? '现在' : (dh < 6 ? '凌晨' : dh < 12 ? '早上' : dh < 18 ? '下午' : '晚上') + (dh % 12 || 12) + '时',
      temp, pop, gust, inten, ic,
      level: beaufort(gust) });
  }
  return out;
}
/* 青绿折线带：风视图里贯穿 10 日行的风速示意 */
function iosWindLine(vals, h, cls, dot) {
  const mx = Math.max(...vals, 1), mn = Math.min(...vals, 0);
  const span = Math.max(1, mx - mn);
  const pts = vals.map((v, i) => [((i + .5) / vals.length * 100).toFixed(1), (h - 4 - ((v - mn) / span) * (h - 9)).toFixed(1)]);
  const line = pts.map(p => p.join(',')).join(' ');
  const band = pts.map(p => `${p[0]},${(+p[1] - 3.5).toFixed(1)}`).join(' ') + ' ' + pts.slice().reverse().map(p => `${p[0]},${(+p[1] + 3.5).toFixed(1)}`).join(' ');
  return `<svg class="${cls}" viewBox="0 0 100 ${h}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><polygon points="${band}" fill="#3fbf9a" opacity=".55"></polygon><polyline points="${line}" fill="none" stroke="#35d6d0" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"></polyline>${dot ? `<circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="2.4" fill="#fff"></circle>` : ''}</svg>`;
}
function iosHourlyCard(c) {
  const v = IOS_VIEW, k = envKind(c.loc);
  const precipVac = !hasPrecip(c.loc);
  const windVac = k === 'airless' || k === 'craft' || k === 'star';
  const head = { conditions: ['天气状况', '气温 (°C)'], precip: ['降水', '强度 · 降雨概率'], wind: ['风', '风速 (级) · 阵风'] }[v];
  const items = iosHourlyData(c);
  let body;
  if (v === 'conditions') {
    body = `<div class="ih-cols">${items.map(x => `<div class="ih-col"><span class="ih-t">${x.t}</span><span class="ih-ic">${wxFor(c, x.ic)}</span><span class="ih-pop">${x.pop === null ? '—' : x.pop + '%'}</span><span class="ih-v">${T(x.temp)}</span></div>`).join('')}</div>`;
  } else if (v === 'precip') {
    body = precipVac ? '<div class="ios-empty">该环境无地表降水强度与概率数据。</div>'
      : `<div class="ip-wrap"><div class="ih-cols">${items.map(x => `<div class="ih-col"><span class="ih-t">${x.t}</span><span class="ip-ticks"></span><span class="ip-blob" style="height:${Math.round(16 + x.inten * .34)}px"></span></div>`).join('')}</div><div class="ip-base"></div><div class="ih-cols ip-probs">${items.map(x => `<div class="ih-col"><span class="ip-p">${ISW.drop}${x.pop}%</span></div>`).join('')}</div></div>`;
  } else {
    body = windVac ? '<div class="ios-empty">该环境无常规大气风场与阵风数据。</div>'
      : `<div class="iw-wrap"><div class="ih-cols iw-cols">${items.map(x => `<div class="ih-col"><span class="ih-t">${x.t}</span><span class="iw-lv">${x.level}</span><span class="iw-lu">级</span></div>`).join('')}</div><div class="iw-band"><i style="left:${Math.min(92, 4 + items[0].level * 2)}%"></i></div><div class="iw-fill"></div></div>`;
  }
  return `<div class="w-card ios-hourly"><div class="ih-head"><div class="ih-title">${head[0]}</div><div class="ih-sub">${head[1]}</div></div>${iosSwitch()}<div class="ih-body">${body}</div></div>`;
}
function iosTenDayCard(c) {
  const v = IOS_VIEW, days = c.fc.list.slice(0, c.days), k = envKind(c.loc);
  const precipVac = !hasPrecip(c.loc);
  const windVac = k === 'airless' || k === 'craft' || k === 'star';
  if (v === 'conditions') return `<div class="w-card ios-ten">${days.map((d, i) => `<div class="w-frow id-cond"><span class="f-day">${d.day}</span><span class="f-icon">${wxFor(c, d.ic)}${d.pop === null ? '' : `<small>${d.pop}%</small>`}</span><span class="f-lo">${T(d.lo)}</span><span class="w-bar"><i style="left:${d.left.toFixed(1)}%;width:${Math.max(1.5, Math.min(d.width, 100 - d.left)).toFixed(1)}%">${i === 0 ? '<b></b>' : ''}</i></span><span class="f-hi">${T(d.hi)}</span></div>`).join('')}</div>`;
  if (v === 'precip') {
    return `<div class="w-card ios-ten">${days.map((d, i) => {
      const pop = d.pop === null ? 0 : d.pop;
      const r = rng(hash(c.loc.id + 'p' + d.day + c.seed));
      const marks = precipVac ? '<span class="id-none">不适用</span>' : Array.from({ length: 13 }, (_, k) => {
        const h = Math.round(30 + r() * 65);
        const on = r() * 100 < pop;
        return `<i class="${i === 0 && k === 0 ? 'cur' : ''}" style="height:${h}%"><b class="${on ? 'on' : ''}" style="height:${on ? Math.round(12 + r() * 38) : 0}%"></b></i>`;
      }).join('');
      const amt = d.pop === null ? '—' : Math.round(pop * .33) + '毫米';
      return `<div class="id-row"><span class="id-day">${d.day}</span><span class="id-marks">${marks}</span><span class="id-amt">${amt}</span><span class="id-pop">${ISW.drop}${d.pop === null ? '—' : pop + '%'}</span></div>`;
    }).join('')}<div class="id-note">柱状为强度示意，累积量与概率为推演值 · 非实测降水量</div></div>`;
  }
  const base = c.loc.windNum || 0;
  return `<div class="w-card ios-ten">${days.map((d, i) => {
    const r = rng(hash(c.loc.id + 'w' + d.day + c.seed));
    let walk = base * .8;
    const vals = Array.from({ length: 10 }, (_, k) => {
      walk += (r() - .5) * Math.max(2, base * .45) + Math.sin(k * .9) * base * .18;
      return Math.max(1, walk);
    });
    const lo = beaufort(Math.min(...vals)), hi = beaufort(Math.max(...vals));
    return `<div class="id-row iw-row"><span class="id-day">${d.day}</span><span class="id-line">${windVac ? '<span class="id-none">无风场</span>' : `<span class="iw-box"></span>${iosWindLine(vals, 22, 'id-svg', i === 0)}`}</span><span class="id-range">${windVac ? '无风场' : lo + ' - ' + hi + ' 级'}</span></div>`;
  }).join('')}<div class="id-note">折线为逐时风速示意，范围按基准风速推演 · 非实测风速</div></div>`;
}
/* 切换视图时只重绘两张预报卡，滚动位置与其余卡片保持不变 */
function iosZone(c) {
  IOS_CTX = c;
  return `<div class="ios-zone" id="iosZone">${iosHourlyCard(c)}${iosTenDayCard(c)}</div>`;
}
function updateIosView(v) {
  IOS_VIEW = v;
  const z = $('#iosZone');
  // 局部重绘：新按钮由 iosSwitch() 按 IOS_VIEW 渲染高亮，事件靠屏幕层委托，不会丢失
  if (z && IOS_CTX) z.innerHTML = iosHourlyCard(IOS_CTX) + iosTenDayCard(IOS_CTX);
}

/* ---------- 7 套界面模板 ---------- */
const TEMPLATES = {
  iphone(c) {
    const cur = c.fc.list[0];
    return `<div class="w-root" style="${cssVars(c.loc)}">${sceneHTML(c.loc)}${statusHTML(c, true)}
      <div class="w-scroll"><div class="w-body">
        <div class="w-hero">${cityHTML(c)}
          <div class="w-temp" ${tempStyle(c, cur.temp)}>${bigTemp(cur.temp)}</div>
          <div class="w-cond">${esc(cur.cond)}</div>
          <div class="w-hilo">最高 ${T(cur.hi)}　最低 ${T(cur.lo)}</div>
        </div>
        ${extremeWarnCard(c)}
        ${iosAqiCard(c)}
        ${iosZone(c)}
        <div class="w-card"><div class="w-ctitle">${icon('globe')}环境详情</div>${iosTiles(c, ['wind', 'press', 'humidity', 'gravity', 'day', 'range'])}</div>
        ${c.science ? iosAlert(c) : ''}
        ${c.science ? iosAtmos(c) : ''}
        ${c.science ? proCard(c, '详细气象与环境参数') : ''}
        ${c.science ? timeCard(c) : ''}
        ${sourceHTML(c)}
      </div></div>
      </div>`;
  },
  /* iPadOS 27：边到边一体化布局 + 毛玻璃顶栏，天气 App 同样提供 Conditions 三视图 */
  ipad(c) {
    const cur = c.fc.list[0];
    return `<div class="w-root" style="${cssVars(c.loc)}">${sceneHTML(c.loc)}${statusHTML(c, true)}
      <div class="ipad-bar"><span class="ib-title">天气</span><span class="ib-city">${esc(c.loc.planet)} · ${esc(c.loc.name)}</span><span class="ib-btns"><i>${icon('map')}</i><i>${icon('list')}</i></span></div>
      <div class="w-scroll"><div class="w-pad">
        <div class="w-left">${cityHTML(c)}<div class="w-loc">${icon('pin')}${esc(c.loc.tempNote)}</div>
          <div class="w-temp" ${tempStyle(c, cur.temp)}>${bigTemp(cur.temp)}<small>C</small></div>
          <div class="w-cond">${esc(cur.cond)}</div>
          <div class="w-hilo">最高 ${T(cur.hi)}　最低 ${T(cur.lo)}</div>
          ${chipsHTML(c, ['press', 'gravity', 'day'])}
          ${extremeWarnCard(c)}
          ${c.science ? `<div style="margin-top:18px">${alertCard(c)}</div>` : ''}
          ${c.science ? `<div style="margin-top:12px">${atmosCard(c)}</div>` : ''}
        </div>
        <div class="w-right">
          ${iosAqiCard(c)}
          ${iosZone(c)}
          <div class="w-card"><div class="w-ctitle">${icon('globe')}环境详情</div>${metricsHTML(c, ['wind', 'humidity', 'range', 'gravity', 'day', 'atmos'])}</div>
          ${c.science ? proCard(c) : ''}
          ${c.science ? timeCard(c) : ''}
        </div>
      </div>${sourceHTML(c)}</div></div>`;
  },
  xiaomi(c) {
    const cur = c.fc.list[0];
    return `<div class="w-root" style="${cssVars(c.loc)}">${sceneHTML(c.loc)}
      <div class="w-scroll"><div class="w-fill">
        ${statusHTML(c, false)}${actionsHTML()}
        <div class="w-body" style="display:flex;flex-direction:column;flex:1">
          ${cityHTML(c)}
          <div class="w-dots"><i class="on"></i><i></i><i></i><i></i><i></i></div>
          <div class="w-temp" ${tempStyle(c, cur.temp)}>${bigTemp(cur.temp)}</div>
          <div class="w-cond"><span class="hl">${esc(cur.cond)}</span><span class="w-hilo">最高${T(cur.hi)}　最低${T(cur.lo)}</span></div>
          ${chipsHTML(c, ['press'])}
          ${miNowcast(c)}
          ${extremeWarnCard(c)}
          ${hourlyCard(c, '24 小时预报')}
          <div class="w-card" style="margin-bottom:11px">
            <div class="w-ctitle">${icon('clock')}${c.forecastTitle}</div>
            ${c.fc.list.slice(0, 3).map((d, i) => frowHTML(d, c, true, i === 0)).join('')}
          </div>
          ${c.science ? `<div style="margin-bottom:11px">${atmosCard(c)}</div>` : ''}
          ${c.science ? `<div style="margin-bottom:11px">${alertCard(c)}</div>` : ''}
          <div class="w-card" style="margin-bottom:11px">
            <div class="w-ctitle">${icon('list')}${c.forecastTitle} · 完整列表</div>
            ${c.fc.list.map(d => frowHTML(d, c, true)).join('')}
          </div>
          ${c.science ? `<div style="margin-bottom:11px">${proCard(c)}</div>` : ''}
          ${c.science ? `<div style="margin-bottom:11px">${timeCard(c)}</div>` : ''}
          ${moreHTML(c.more)}
        </div>
        ${sourceHTML(c)}
      </div></div></div>`;
  },
  honor(c) {
    const cur = c.fc.list[0];
    const t = String(c.now.getHours()).padStart(2, '0') + ':' + String(c.now.getMinutes()).padStart(2, '0');
    return `<div class="w-root" style="${cssVars(c.loc)}">${sceneHTML(c.loc)}
      <div class="w-scroll">${statusHTML(c, false)}${honorActions()}<div class="w-body">
        ${cityHTML(c)}
        <div class="w-gps">${icon('clock')}更新于 ${t} · ${esc(c.loc.tempNote)}</div>
        <div class="w-temp" ${tempStyle(c, cur.temp)}>${bigTemp(cur.temp)}<small>C</small></div>
        <div class="w-cond"><span class="hl">${esc(cur.cond)}</span><span class="w-hilo">最高 ${T(cur.hi)} / 最低 ${T(cur.lo)}</span></div>
        ${chipsHTML(c, ['wind', 'humidity'])}
        ${honorNowcast(c)}
        ${extremeWarnCard(c)}
        ${honorAqiCard(c)}
        ${hourlyCard(c, '24 小时预报')}
        ${c.science ? alertCard(c) : ''}
        ${forecastCard(c, c.days, c.forecastTitle, false)}
        ${honorLifeCard(c)}
        ${c.science ? atmosCard(c) : ''}
        ${c.science ? proCard(c) : ''}
        ${c.science ? timeCard(c) : ''}
        ${moreHTML(c.more)}
        ${honorNav()}
      </div>${sourceHTML(c)}</div></div>`;
  },
  vivo(c) {
    const cur = c.fc.list[0];
    return `<div class="w-root" style="${cssVars(c.loc)}">${sceneHTML(c.loc)}
      <div class="w-scroll">${statusHTML(c, false)}${actionsHTML()}<div class="w-body">
        ${cityHTML(c)}
        <div class="w-gps">${icon('clock')}更新于 ${String(c.now.getHours()).padStart(2, '0')}:${String(c.now.getMinutes()).padStart(2, '0')} · ${esc(c.loc.tempNote)}</div>
        <div class="w-temp" ${tempStyle(c, cur.temp)}>${bigTemp(cur.temp)}<small>C</small></div>
        <div class="w-cond"><span class="hl">${esc(cur.cond)}</span><span class="w-hilo">最高 ${T(cur.hi)} / 最低 ${T(cur.lo)}</span></div>
        ${chipsHTML(c, ['wind', 'humidity'])}
        ${extremeWarnCard(c)}
        <div style="margin:16px 0 11px">${metricsHTML(c, ['wind', 'press', 'humidity', 'gravity', 'day', 'range'])}</div>
        ${hourlyCard(c, '24 小时逐时预报')}
        ${lifeCard(c)}
        ${c.science ? alertCard(c) : ''}
        ${c.science ? atmosCard(c) : ''}
        ${c.science ? proCard(c) : ''}
        ${c.science ? timeCard(c) : ''}
        ${forecastCard(c, c.days, c.forecastTitle, false)}
        ${moreHTML(c.more)}
      </div>${sourceHTML(c)}</div></div>`;
  },
  oppo(c) {
    const cur = c.fc.list[0];
    return `<div class="w-root" style="${cssVars(c.loc)}">${sceneHTML(c.loc)}
      <div class="w-scroll">${statusHTML(c, false)}${actionsHTML()}<div class="w-body">
        ${cityHTML(c)}
        <div class="w-gps">${icon('pin')}${esc(c.loc.en)} · ${esc(c.loc.tempNote)}</div>
        <div class="w-temp" ${tempStyle(c, cur.temp)}>${bigTemp(cur.temp)}<small>C</small></div>
        <div class="w-cond"><span class="hl">${esc(cur.cond)}</span><span class="w-hilo">最高 ${T(cur.hi)}　最低 ${T(cur.lo)}</span></div>
        ${extremeWarnCard(c)}
        ${oppoTip(c)}
        <div style="margin:16px 0 11px">${metricsHTML(c, ['wind', 'press', 'humidity', 'gravity'])}</div>
        ${hourlyCard(c, '24 小时逐时预报')}
        ${lifeCard(c)}
        ${c.science ? alertCard(c) : ''}
        ${c.science ? atmosCard(c) : ''}
        ${c.science ? proCard(c) : ''}
        ${c.science ? timeCard(c) : ''}
        ${forecastCard(c, c.days, c.forecastTitle, true)}
        ${moreHTML(c.more)}
      </div>${sourceHTML(c)}</div></div>`;
  },
  samsung(c) {
    const cur = c.fc.list[0];
    return `<div class="w-root" style="${cssVars(c.loc)}">${sceneHTML(c.loc)}
      <div class="w-scroll">${statusHTML(c, false)}${actionsHTML()}<div class="w-body">
        ${cityHTML(c)}
        <div class="w-gps">${icon('pin')}${esc(c.loc.auText || '')} · ${esc(c.loc.tempNote)}</div>
        <div class="w-temp" ${tempStyle(c, cur.temp)}>${bigTemp(cur.temp)}<small>C</small></div>
        <div class="w-cond"><span class="hl">${esc(cur.cond)}</span><span class="w-hilo">最高 ${T(cur.hi)} / 最低 ${T(cur.lo)}</span></div>
        ${chipsHTML(c, ['press', 'wind'])}
        ${extremeWarnCard(c)}
        ${hourlyCard(c, '每小时预报')}
        ${c.science ? alertCard(c) : ''}
        ${forecastCard(c, c.days, c.forecastTitle, false)}
        ${activityCard(c)}
        ${samsungDetails(c)}
        ${c.science ? atmosCard(c) : ''}
        ${c.science ? proCard(c) : ''}
        ${c.science ? timeCard(c) : ''}
        ${samsungNav()}
      </div>${sourceHTML(c)}</div></div>`;
  }
};

/* ---------- 状态与渲染 ---------- */
const state = { skin: 'iphone', locId: 'venus-maxwell', group: '全部', seed: 7, science: false, realtime: true, date: null };
(function fromURL() {
  const q = new URLSearchParams(location.search);
  if (SKINS.some(s => s.id === q.get('skin'))) state.skin = q.get('skin');
  if (LOCATIONS.some(l => l.id === q.get('loc'))) state.locId = q.get('loc');
  if (q.has('seed')) state.seed = +q.get('seed') || 7;
  if (q.get('science') === '1') state.science = true;
  if (q.get('time')) { const d = new Date(q.get('time')); if (!isNaN(d)) { state.date = d; state.realtime = false; } }
})();
function effectiveDate() { return state.realtime ? new Date() : new Date(state.date || Date.now()); }
function dtLocal(d) { const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; }
function loc() { return LOCATIONS.find(x => x.id === state.locId) || LOCATIONS[0]; }

/* ---------- 界面样式字母标记 ----------
   单字母 / 双字母缩写，仅作列表识别用；不含品牌 Logo、字标、标准色或商标性图形。
   iPhone 补 A、iPad 补 P，避免留空；底色与激活态由 .skin-ic 容器统一控制。 */
const SKIN_GLYPH = { apple: 'A', ipad: 'P', mi: 'M', honor: 'H', vivo: 'v', oppo: 'o', samsung: 'S' };
function styleMark(k) { return `<span class="sx">${SKIN_GLYPH[k] || '·'}</span>`; }
function buildPanel() {
  $('#locCount').textContent = LOCATIONS.length + ' 个地点 · ' + GROUP_ORDER.length + ' 类';
  $('#skinList').innerHTML = SKINS.map(s => `<button class="skin ${s.id === state.skin ? 'on' : ''}" data-skin="${s.id}"><span class="skin-ic">${styleMark(s.icon)}</span><span class="skin-tx"><b title="${s.name}">${s.name}</b><small title="${s.sub}">${s.sub}</small></span></button>`).join('');
  $$('.skin').forEach(b => b.onclick = () => { state.skin = b.dataset.skin; buildPanel(); render(); });
  const groups = ['全部', ...GROUP_ORDER.filter(g => LOCATIONS.some(l => l.group === g))];
  $('#groups').innerHTML = groups.map(g => `<button class="group ${g === state.group ? 'on' : ''}" data-g="${g}" title="${g === '全部' ? '全部地点' : (GROUP_HINT[g] || '')}">${g}<i>${g === '全部' ? LOCATIONS.length : LOCATIONS.filter(l => l.group === g).length}</i></button>`).join('');
  $$('.group').forEach(b => b.onclick = () => {
    state.group = b.dataset.g;
    const first = LOCATIONS.find(l => state.group === '全部' || l.group === state.group);
    if (first && state.group !== '全部') state.locId = first.id;
    buildPanel(); render();
  });
  const ls = LOCATIONS.filter(l => state.group === '全部' || l.group === state.group);
  const grad = l => `radial-gradient(circle at 32% 30%,${l.palette.sky3},${l.palette.sky2} 55%,${l.palette.sky1})`;
  $('#locList').innerHTML = ls.map(l => `<button class="loc ${l.id === state.locId ? 'on' : ''}" data-id="${l.id}" title="${esc(l.group)} · ${esc(l.auText || '')}"><span class="loc-dot" style="background:${grad(l)}"></span><span><b>${l.planet} · ${l.name}</b><small>${esc(l.auText || '')} · ${esc(l.en)}</small></span><span class="loc-t">${T(l.temp)}</span></button>`).join('');
  $$('.loc').forEach(b => b.onclick = () => { state.locId = b.dataset.id; buildPanel(); render(); });
  $('#scienceChk').checked = state.science;
  $('#monthChips').innerHTML = Array.from({ length: 12 }, (_, i) => `<button class="mchip" data-m="${i + 1}">${i + 1}月</button>`).join('');
  $$('.mchip').forEach(b => b.onclick = () => {
    state.date = new Date(new Date().getFullYear(), +b.dataset.m - 1, 15, 12, 0);
    state.realtime = false; render(); toast('已切换地球月份');
  });
}
function enableScroll(sc, hint, btn) {
  if (!sc) return;
  const sync = () => {
    if (hint) { hint.style.display = sc.scrollTop > 18 ? 'none' : ''; hint.style.opacity = sc.scrollTop > 18 ? 0 : (hint._faded ? 0 : .85); }
    if (btn) btn.textContent = sc.scrollTop > 60 ? '▲ 回到顶部' : '▼ 下滑查看完整天气';
  };
  const move = dy => {
    const max = sc.scrollHeight - sc.clientHeight;
    sc.scrollTop = Math.max(0, Math.min(max, sc.scrollTop + dy));
    sync();
  };
  sc.addEventListener('wheel', e => { e.preventDefault(); move(e.deltaY); }, { passive: false });
  const canvas = $('#canvas');
  if (canvas) canvas.addEventListener('wheel', e => {
    if (sc.contains(e.target)) return;                  // 屏幕内部已自行处理
    if (sc.scrollHeight - sc.clientHeight <= 0) return;
    e.preventDefault(); move(e.deltaY);
  }, { passive: false });
  let dragging = false, sy = 0, st = 0;
  sc.addEventListener('pointerdown', e => { dragging = true; sy = e.clientY; st = sc.scrollTop; });
  document.onpointermove = e => { if (dragging) { sc.scrollTop = st - (e.clientY - sy); } };
  document.onpointerup = document.onpointercancel = () => { dragging = false; };
}
function render() {
  const l = loc();
  const now = effectiveDate();
  const tc = timeContext(l, now);
  const sk = SKINS.find(s => s.id === state.skin);
  const days = sk.days;
  const fc = genForecast(l, state.seed, days, tc);
  const c = { loc: l, fc, tc, seed: state.seed, days, now, skin: state.skin, science: state.science, forecastTitle: sk.forecastTitle, more: sk.more, sk };
  const tpl = TEMPLATES[state.skin](c);
  const screenHTML = tpl;
  const holder = $('#deviceHolder');
  holder.className = 'device-holder';
  holder.innerHTML = `<div class="device-tag">${sk.brand} · ${sk.sub}</div>
    <div class="device skin-${state.skin}" id="device">
      ${state.skin === 'iphone' ? '<div class="notch"></div>' : (state.skin === 'ipad' ? '' : '<div class="punch"></div>')}
      <div class="screen" id="screen">${screenHTML}</div>
      <div class="home-bar"></div>
    </div>`;
  $('#crumb').textContent = `${l.planet} · ${l.name} / ${sk.name}`;
  $('#pill').textContent = T(fc.list[0].temp) + ' ' + fc.list[0].cond;
  $('#srcText').textContent = l.source;
  $('#srcNote').textContent = l.notes || '基准态为平均温度、极值、气压与大气成分；逐日波动按各天体已知环流尺度做小幅推演。';
  $('#dtInput').value = dtLocal(now);
  $('#realtimeBtn').classList.toggle('primary', state.realtime);
  $$('.mchip').forEach(b => b.classList.toggle('on', !state.realtime && now.getMonth() + 1 === +b.dataset.m));
  $('#timeCtx').innerHTML = `地球 ${esc(tc.earthText)} → Ls ${Math.round(tc.hemiDeg)}° · ${esc(tc.seasonName)} → 当地太阳时 ${tc.localText}（1 当地日 ${tc.dayLen}）<br>季节温度平移 ${fc.seasonShift >= 0 ? '+' : ''}${fc.seasonShift.toFixed(1)}°C · 公转 ${tc.orbitText}`;
  const sc = $('#screen .w-scroll'), hint = $('#screen .w-scrollhint');
  const btn = $('#expandBtn');
  if (hint) { hint.style.opacity = .85; hint._faded = false; clearTimeout(hint._fade); hint._fade = setTimeout(() => { hint.style.opacity = 0; hint._faded = true; }, 3200); }
  enableScroll(sc, hint, btn);
  const syncBtn = () => { if (btn) btn.textContent = sc && sc.scrollTop > 60 ? '▲ 回到顶部' : '▼ 下滑查看完整天气'; };
  if (sc) sc.addEventListener('scroll', () => { if (hint) { hint.style.display = sc.scrollTop > 18 ? 'none' : ''; hint.style.opacity = sc.scrollTop > 18 ? 0 : (hint._faded ? 0 : .85); } syncBtn(); }, { passive: true });
  if (btn) btn.onclick = () => {
    if (!sc) return;
    sc.scrollTo({ top: sc.scrollTop > 60 ? 0 : sc.scrollHeight, behavior: 'smooth' });
  };
  // iOS 27 云 / 水滴 / 风三枚图标：事件委托到屏幕层，局部重绘后依然可连续切换
  const screenEl = $('#screen');
  if (screenEl) screenEl.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('.ios-switch button') : null;
    if (b) updateIosView(b.dataset.v);
  });
  syncBtn();
  requestAnimationFrame(fit);
}
function fit() {
  const canvas = $('#canvas'), d = $('#device'), holder = $('#deviceHolder');
  if (!canvas || !d) return;
  const w = d.offsetWidth, h = d.offsetHeight;
  const z = Math.min(1.06, (canvas.clientWidth - 70) / w, (canvas.clientHeight - 54) / h);
  holder.style.setProperty('--zoom', Math.max(.28, z));
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(t._tm); t._tm = setTimeout(() => t.classList.remove('on'), 2200);
}
/* ---------- 图片输出（纯前端：SVG foreignObject → Canvas → JPG） ---------- */
function imageName(l, sk, kind) {
  return `${l.planet}-${l.name}-${sk.name.replace(/[\/ ]+/g, '-')}-${kind}.jpg`;
}
/* mode = 'current' 截取当前显示的一屏；'full'（默认）导出可下拉的完整长图 */
function exportShot(mode) {
  const full = mode !== 'current';
  const screen = $('#screen');
  if (!screen) { toast('未找到天气界面'); return; }
  const W = screen.offsetWidth, H = screen.offsetHeight;
  const sc = screen.querySelector('.w-scroll');
  const st = sc ? sc.scrollTop : 0;
  const l = loc(), sk = SKINS.find(s => s.id === state.skin);
  // 克隆整个设备：保留 .device.skin-* > .screen 的层级，所有 CSS 规则按与预览相同的条件生效
  const dev = $('#device').cloneNode(true);
  dev.removeAttribute('id');
  dev.style.cssText = `padding:0;border-radius:0;box-shadow:none;background:none;width:${W}px;height:${H}px`;
  const cs = dev.querySelector('.screen');
  cs.removeAttribute('id');
  cs.style.borderRadius = '0';
  dev.querySelectorAll('.notch,.punch,.home-bar').forEach(e => e.remove());
  const csc = cs.querySelector('.w-scroll');
  cs.querySelectorAll('.w-scrollhint').forEach(e => e.remove());
  // SVG foreignObject 渲染时 flex 状态栏不占文档流，导致后续内容整体上一移一个状态栏高度；
  // 这里把它绝对定位到原位置，并给滚动层补等高的 padding-top，使内容位置与预览严格一致。
  const cst = csc && csc.querySelector('.w-status');
  const ost = sc && sc.querySelector('.w-status');
  const GAP_FIX = { iphone: 42, ipad: 38, xiaomi: 44, honor: 44, vivo: 44, oppo: 42, samsung: 44 };
  let padTop = GAP_FIX[state.skin] || 44;
  if (cst && cst.style.position !== 'absolute') {
    // 状态栏原本在滚动层内：改用绝对定位后，只补它的真实高度。
    // 不能再叠加 GAP_FIX，否则顶部会凭空多出一截，看上去"状态栏和城市名之间被拉开"。
    padTop = ost ? ost.offsetHeight : padTop;
    cst.style.position = 'absolute'; cst.style.top = '0'; cst.style.left = '0'; cst.style.right = '0';
  } else if (!cst) {
    // 状态栏在滚动层之外（iPhone/iPad）：它本来就占流，滚动层不能再补任何顶部内边距，
    // 否则整块内容会整体下移，顶部两行的间距被拉长。
    padTop = 0;
  }
  if (csc) csc.style.paddingTop = padTop + 'px';
  if (full) {
    // 展开滚动层但保留 BFC（overflow:hidden 仍创建 BFC，避免内部 margin 折叠行为改变）
    if (csc) { csc.style.height = 'auto'; csc.style.overflow = 'hidden'; }
    // 背景层固定为预览的一屏高度，下方用渐变末端色延续，保证首屏与预览一致
    const cbg = cs.querySelector('.w-bg');
    if (cbg) { cbg.style.height = H + 'px'; cbg.style.bottom = 'auto'; }
    const cwr = cs.querySelector('.w-root');
    if (cwr) {
      // 首屏之后的延续色需与首屏渐变末端（叠加暗角/山脊后的实际观感）一致，否则长图出现水平分界线
      cwr.style.backgroundImage = 'linear-gradient(rgba(0,0,0,.82),rgba(0,0,0,.82))';
      cwr.style.backgroundColor = state.skin === 'samsung' ? '#7fa6d8' : 'var(--sky3)';
    }
    cs.querySelectorAll('.w-tabbar').forEach(e => e.remove());
  } else if (csc) {
    // 当前截图：保持滚动层原有的 height:100% 与 BFC，只把内容平移到当前滚动位置
    csc.style.overflowY = 'hidden';
    if (st > 0) [...csc.children].forEach(ch => { ch.style.transform = `translateY(${-st}px)`; });
  }
  let FH = H;
  if (full) {
    // 离屏测量展开后的真实内容底部（最后一个可见内容块的 bottom）。
    // 不能用 scrollHeight——它含 .w-fill/.w-scroll 的底部 padding（各皮肤 56~96px），
    // 会在导出图底部多出一大段纯色空余。
    const ghost = document.createElement('div');
    ghost.style.cssText = `position:absolute;left:-99999px;top:0;width:${W}px;visibility:hidden;pointer-events:none`;
    ghost.appendChild(dev);
    document.body.appendChild(ghost);
    dev.style.height = ((sc ? sc.scrollHeight : H) + 200) + 'px';
    let contentBottom = 0;
    if (csc) {
      const fill = csc.querySelector('.w-fill') || csc;
      const blocks = [...fill.children].filter(e => !e.matches('.w-bg,.w-veil'));
      const last = blocks[blocks.length - 1];
      if (last) {
        const sr = cs.getBoundingClientRect(), lr = last.getBoundingClientRect();
        contentBottom = Math.ceil(lr.bottom - sr.top);
      }
      if (!contentBottom) contentBottom = Math.ceil(csc.scrollHeight);
    }
    // 底部仅保留极小呼吸空间，不再叠加滚动容器 padding
    FH = Math.max(H, contentBottom + 10);
    ghost.remove();
  }
  dev.style.height = FH + 'px';
  const css = ($('style') || {}).textContent || '';
  const font = "-apple-system,BlinkMacSystemFont,'PingFang SC','Noto Sans CJK SC','Microsoft YaHei',sans-serif";
  // HTML 序列化 → 合法 XHTML（SVG 作为图片时按 XML 解析，<br> 等空元素必须自闭合）
  const body = dev.outerHTML
    .replace(/<(br|hr|img|input|meta|link)([^>]*?)\/?\s*>/g, '<$1$2/>')
    // 内联 SVG 在 XHTML 中需显式命名空间，否则图标不会渲染
    .replace(/<svg(?![^>]*\bxmlns=)/g, '<svg xmlns="http://www.w3.org/2000/svg"');
  const xhtml = `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${W}px;height:${FH}px;padding:0;overflow:hidden;position:relative;--font:${font};font-family:${font};color:#fff"><style><![CDATA[${css}]]></style>${body}</div>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${FH}" viewBox="0 0 ${W} ${FH}"><foreignObject x="0" y="0" width="${W}" height="${FH}">${xhtml}</foreignObject></svg>`;
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const img = new Image();
  img.onload = () => {
    const scale = 2;
    const cv = document.createElement('canvas');
    cv.width = W * scale; cv.height = FH * scale;
    const ctx = cv.getContext('2d');
    ctx.scale(scale, scale);
    // JPG 无透明通道，先铺底色避免边角出现黑块
    ctx.fillStyle = full ? (state.skin === 'samsung' ? '#7fa6d8' : '#0b1220') : '#000';
    ctx.fillRect(0, 0, W, FH);
    ctx.drawImage(img, 0, 0, W, FH);
    const name = imageName(l, sk, full ? '完整图片' : '截图');
    const okMsg = full ? '完整天气图片已导出' : '当前画面截图已保存';
    // 移动端兼容：用 Blob + ObjectURL 而非超长 data URL（iOS Safari / 微信对大 data URL + download 支持很差）。
    // toBlob 回调里拿到 blob，先尝试 <a download>；移动端若浏览器不支持下载，回退到图片浮层让用户长按保存。
    const deliver = (blob) => {
      const objectUrl = URL.createObjectURL(blob);
      const isMobile = /Android|iPhone|iPad|iPod|Mobile|MicroMessenger|MQQBrowser/i.test(navigator.userAgent);
      // iOS / 微信等：download 属性常被忽略，直接打开图片浮层更可靠
      const noDownload = /iPhone|iPad|iPod|MicroMessenger|WeChat/i.test(navigator.userAgent) || !('download' in document.createElement('a'));
      if (isMobile && noDownload) {
        openSaveSheet(objectUrl, name, okMsg);
      } else {
        const a = document.createElement('a');
        a.href = objectUrl; a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        toast(okMsg);
        setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
      }
    };
    try {
      if (cv.toBlob) cv.toBlob(b => { if (b) deliver(b); else fallbackDataUrl(); }, 'image/jpeg', 0.95);
      else fallbackDataUrl();
    } catch (e) { fallbackDataUrl(); }
    function fallbackDataUrl() {
      try {
        const a = document.createElement('a');
        a.href = cv.toDataURL('image/jpeg', 0.95);
        a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        toast(okMsg);
      } catch (err) { toast('图片生成失败：' + err.message); }
    }
  };
  img.onerror = () => { toast('图片生成失败，请重试'); };
  img.src = url;
}
/* 移动端图片保存浮层：显示图片供长按保存，另提供显式下载按钮 */
function openSaveSheet(objectUrl, name, okMsg) {
  const sheet = $('#saveSheet'), simg = $('#saveImg');
  if (!sheet || !simg) { toast(okMsg); return; }
  simg.src = objectUrl;
  sheet._url = objectUrl; sheet._name = name;
  sheet.classList.add('on');
  toast(okMsg);
}
function closeSaveSheet() {
  const sheet = $('#saveSheet');
  if (!sheet) return;
  sheet.classList.remove('on');
  if (sheet._url) { URL.revokeObjectURL(sheet._url); sheet._url = null; }
}
function download(name, content, type) {
  const blob = new Blob([content], { type: type || 'text/plain;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function bind() {
  $('#reroll').onclick = () => { state.seed += 1; render(); toast('已推演新一组逐日天气'); };
  $('#randomBtn').onclick = () => { state.locId = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)].id; state.seed += 1; state.group = '全部'; buildPanel(); render(); toast('随机抵达：' + loc().planet + ' · ' + loc().name); };
  $('#scienceChk').onchange = e => { state.science = e.target.checked; render(); };
  $('#snapBtn').onclick = () => exportShot('current');
  $('#shotBtn').onclick = () => exportShot('full');
  $('#saveClose').onclick = closeSaveSheet;
  $('#saveSheet').onclick = e => { if (e.target === $('#saveSheet')) closeSaveSheet(); };
  $('#saveDownload').onclick = () => {
    const sheet = $('#saveSheet');
    if (!sheet || !sheet._url) return;
    const a = document.createElement('a');
    a.href = sheet._url; a.download = sheet._name || 'weather.jpg';
    document.body.appendChild(a); a.click(); a.remove();
  };
  $('#jsonBtn').onclick = () => {
    const l = loc(), days = SKINS.find(s => s.id === state.skin).days, tc = timeContext(l, effectiveDate()), fc = genForecast(l, state.seed, days, tc);
    download(`${l.planet}-${l.name}-天气数据.json`, JSON.stringify({ location: { planet: l.planet, name: l.name, en: l.en }, earthTime: tc.earthText, timeConversion: { seasonPhaseLs: Math.round(tc.hemiDeg), season: tc.seasonName, localSolarTime: tc.localText, localDayLength: tc.dayLen, orbitalPeriod: tc.orbitText, axialTilt: tc.tilt, seasonalTempShift: +fc.seasonShift.toFixed(1) }, baseline: { temp: l.temp, hi: l.hi, lo: l.lo, press: l.press, wind: l.wind, humidity: l.humidity, gravity: l.gravity, solarDay: l.solarDay, atmosphere: l.atmos }, professional: l.pro, forecastDays: days, source: l.source, disclaimer: '逐日天气为示意性推演，非真实观测预报', forecast: fc.list }, null, 2), 'application/json');
    toast('JSON 数据已导出');
  };
  $('#dtInput').onchange = e => {
    const d = new Date(e.target.value);
    if (!isNaN(d)) { state.date = d; state.realtime = false; render(); toast('已按所选地球时间换算星球天气'); }
  };
  $('#realtimeBtn').onclick = () => { state.realtime = true; state.date = null; render(); toast('已跟随地球实时时间'); };
  window.addEventListener('resize', fit);
  // 窄屏：仅保留「返回天气预览」，滚回预览区
  const sp = $('#toPreview'), stageEl = $('.stage');
  if (sp && stageEl) sp.onclick = () => { fit(); stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
}
document.addEventListener('DOMContentLoaded', () => { buildPanel(); bind(); render(); });
