/* ============================================================
   太阳系环境基准数据
   取值依据：NASA Planetary Fact Sheet / NASA Solar System Exploration、
   ESA、Cassini-Huygens、Venera、Magellan、MESSENGER、Juno、
   Curiosity(REMS)、Perseverance(MEDA)、Voyager 2、New Horizons 等。
   逐日天气为在此平均态 / 极值 / 环流模型之上的示意性推演，
   并非真实观测预报。
   ============================================================ */
const LOCATIONS = [
  {
    id: 'mercury-caloris', planet: '水星', name: '卡洛里盆地', en: 'Caloris Basin', group: '类地行星',
    temp: 427, hi: 430, lo: 390, swing: 12, unit: '°C',
    press: '≈10⁻¹⁵ bar', pressBar: 0.000000000000001,
    atmos: [['氧 (O₂)', '42%'], ['钠 (Na)', '29%'], ['氢 (H₂)', '22%'], ['氦 (He)', '6%'], ['钾 (K)', '0.5%']],
    wind: '无大气，无风', windNum: 0, humidity: '0%', gravity: '3.70 m/s²', solarDay: '176 地球日（太阳日）',
    tempNote: '向阳面正午', headline: '极端辐照',
    conditions: [
      { n: '无大气晴空', i: 'clear', w: 3 }, { n: '强太阳辐照', i: 'sun', w: 3 },
      { n: '太阳风粒子', i: 'wind', w: 2 }, { n: '微陨石尘', i: 'dust', w: 2 },
      { n: '钠尾辉光', i: 'haze', w: 1 }
    ],
    alert: { title: '水星极热提示', text: '向阳面可达 430°C，背阳面可降至 -180°C，昼夜温差约 600°C。外逸层由太阳风与微陨石溅射维持，不存在云、降水与风。' },
    source: 'NASA Planetary Fact Sheet / MESSENGER（信使号）',
    palette: { sky1: '#12100e', sky2: '#3b3025', sky3: '#8a6a43', cloud: '#c9a877', ridge: '#241d17', ridge2: '#3b2f23', glow: '#fff3d0', accent: '#ffb45c', ink: '#fff6e8', grain: 'rgba(255,220,160,.35)' },
    scene: { clouds: 1, ridge: 'crater', glow: true, stars: true, particles: 'none' }
  },
  {
    id: 'venus-maxwell', planet: '金星', name: '麦克斯韦山脉', en: 'Maxwell Montes', group: '类地行星',
    temp: 462, hi: 480, lo: 452, swing: 5, unit: '°C',
    press: '92 bar', pressBar: 92,
    atmos: [['二氧化碳 (CO₂)', '96.5%'], ['氮气 (N₂)', '3.5%'], ['二氧化硫 (SO₂)', '~150 ppm'], ['硫酸云滴', '云层 45–70 km']],
    wind: '0.3–1 m/s（地表）', windNum: 1, humidity: '≈0%（硫酸云层）', gravity: '8.87 m/s²', solarDay: '117 地球日',
    tempNote: '地表平均', headline: '硫酸雨',
    conditions: [
      { n: '硫酸雨', i: 'acid', w: 3 }, { n: '浓酸云', i: 'dots', w: 3 }, { n: '超级风暴', i: 'storm', w: 2 },
      { n: '超级旋转', i: 'wind', w: 2 }, { n: '金星闪电', i: 'bolt', w: 1 }, { n: '高温霾', i: 'haze', w: 2 }
    ],
    alert: { title: '金星高温高压提示', text: '地表气压约 92 bar（相当于地球海下 900 m），CO₂ 与硫酸云造成失控温室效应。云顶风速可达 100 m/s，约 4 个地球日环绕行星一周。' },
    source: 'NASA Planetary Fact Sheet / Venera（金星号）、Magellan（麦哲伦号）、Akatsuki（拂晓号）',
    notes: '参考界面：462° / 最高480° 最低452° / 气压 92bar',
    palette: { sky1: '#5b3208', sky2: '#a8650d', sky3: '#f0b743', cloud: '#ffcf6b', ridge: '#3a1e08', ridge2: '#6b3a10', glow: '#ffe9a8', accent: '#ff9a3c', ink: '#fff8ec', grain: 'rgba(255,190,90,.28)' },
    scene: { clouds: 3, ridge: 'mountain', glow: true, stars: false, particles: 'dust' }
  },
  {
    id: 'venus-aphrodite', planet: '金星', name: '阿佛洛狄忒高地', en: 'Aphrodite Terra', group: '类地行星',
    temp: 470, hi: 482, lo: 455, swing: 6, unit: '°C',
    press: '≈90 bar', pressBar: 90,
    atmos: [['二氧化碳 (CO₂)', '96.5%'], ['氮气 (N₂)', '3.5%'], ['硫酸气溶胶', '云层主成分']],
    wind: '0.5–2 m/s（地表）', windNum: 2, humidity: '≈0%（硫酸云层）', gravity: '8.87 m/s²', solarDay: '117 地球日',
    tempNote: '地表平均', headline: '浓硫酸云',
    conditions: [
      { n: '浓硫酸云', i: 'dots', w: 3 }, { n: '硫酸雨', i: 'acid', w: 3 }, { n: '火山热气', i: 'storm', w: 2 },
      { n: '高温霾', i: 'haze', w: 2 }, { n: '金星闪电', i: 'bolt', w: 1 }
    ],
    alert: { title: '金星火山高原提示', text: '麦哲伦号雷达显示高地存在广泛火山平原与熔岩流；硫酸雨滴在距地表数十公里处即受热蒸发，永不落地。' },
    source: 'NASA Planetary Fact Sheet / Magellan 雷达测绘、Venus Express',
    palette: { sky1: '#3a1405', sky2: '#8c3a0c', sky3: '#d97a1e', cloud: '#e8a13c', ridge: '#230c05', ridge2: '#4d1a08', glow: '#ffbf63', accent: '#ff7a30', ink: '#fff2e2', grain: 'rgba(255,140,60,.3)' },
    scene: { clouds: 3, ridge: 'mountain', glow: false, stars: false, particles: 'dust', lava: true }
  },
  {
    id: 'moon-shackleton', planet: '月球', name: '沙克尔顿环形山', en: 'Shackleton Crater', group: '卫星与矮行星',
    temp: -173, hi: -160, lo: -190, swing: 9, unit: '°C',
    press: '≈10⁻¹⁵ bar', pressBar: 0.000000000000001,
    atmos: [['氦 (He)', '外逸层'], ['氖 (Ne)', '外逸层'], ['氢 (H₂)', '外逸层'], ['氩 (Ar)', '微量']],
    wind: '无大气，无风', windNum: 0, humidity: '0%', gravity: '1.62 m/s²', solarDay: '29.5 地球日',
    tempNote: '南极永久阴影区', headline: '静电尘悬浮',
    conditions: [
      { n: '无大气晴空', i: 'clear', w: 3 }, { n: '静电尘悬浮', i: 'dust', w: 2 },
      { n: '微陨石尘', i: 'dust', w: 2 }, { n: '太阳风粒子', i: 'wind', w: 2 }, { n: '水冰霜', i: 'frost', w: 1 }
    ],
    alert: { title: '月球极区低温提示', text: '永久阴影坑内温度长期低于 -180°C，可能存在水冰沉积；昼夜温差近 300°C，昼夜各持续约 14 个地球日。' },
    source: 'NASA Lunar Reconnaissance Orbiter (LRO) / LADEE / Apollo 观测',
    palette: { sky1: '#05070d', sky2: '#111c2c', sky3: '#33445c', cloud: '#8fa6c4', ridge: '#0a1018', ridge2: '#1d2a3a', glow: '#e8f2ff', accent: '#9fc4ff', ink: '#eef5ff', grain: 'rgba(200,225,255,.5)' },
    scene: { clouds: 0, ridge: 'crater', glow: true, stars: true, particles: 'none' }
  },
  {
    id: 'mars-jezero', planet: '火星', name: '耶泽罗陨石坑', en: 'Jezero Crater', group: '类地行星',
    temp: -63, hi: -20, lo: -90, swing: 8, unit: '°C',
    press: '6.1 mbar', pressBar: 0.0061,
    atmos: [['二氧化碳 (CO₂)', '95.1%'], ['氮气 (N₂)', '2.6%'], ['氩 (Ar)', '1.9%'], ['氧 (O₂)', '0.16%']],
    wind: '2–10 m/s', windNum: 7, humidity: '极低（水汽 <0.03%）', gravity: '3.71 m/s²', solarDay: '24 h 37 min（1 Sol）',
    tempNote: '当地平均', headline: '局部尘暴',
    conditions: [
      { n: '局部尘暴', i: 'dust', w: 3 }, { n: '薄霾转晴', i: 'haze', w: 3 }, { n: '尘卷风', i: 'wind', w: 2 },
      { n: '水冰卷云', i: 'cloud', w: 2 }, { n: '清晨霜冻', i: 'frost', w: 2 }, { n: '全球性沙暴', i: 'storm', w: 1 }
    ],
    alert: { title: '火星低压提示', text: '气压仅约地球的 0.6%，CO₂ 稀薄大气无法保温；每 1–3 个火星年可能出现一次全球性沙尘暴，可遮蔽阳光数周。' },
    source: 'NASA / Perseverance（毅力号）MEDA 气象站、Mars Climate Sounder、Viking',
    palette: { sky1: '#482013', sky2: '#a0522b', sky3: '#d99668', cloud: '#e2b58c', ridge: '#3c1a10', ridge2: '#6b3019', glow: '#ffd9a8', accent: '#ffa25c', ink: '#fff2e6', grain: 'rgba(255,190,140,.35)' },
    scene: { clouds: 1, ridge: 'dune', glow: true, stars: false, particles: 'dust' }
  },
  {
    id: 'mars-gale', planet: '火星', name: '盖尔陨石坑', en: 'Gale Crater', group: '类地行星',
    temp: -65, hi: -18, lo: -95, swing: 9, unit: '°C',
    press: '≈7 mbar', pressBar: 0.007,
    atmos: [['二氧化碳 (CO₂)', '95%'], ['氮气 (N₂)', '2.6%'], ['氩 (Ar)', '1.9%'], ['甲烷 (CH₄)', '痕量/有争议']],
    wind: '3–12 m/s', windNum: 9, humidity: '极低', gravity: '3.71 m/s²', solarDay: '24 h 37 min（1 Sol）',
    tempNote: '当地平均', headline: '沙尘转多云',
    conditions: [
      { n: '沙尘转多云', i: 'dust', w: 3 }, { n: '水冰卷云', i: 'cloud', w: 3 }, { n: '霜冻', i: 'frost', w: 2 },
      { n: '尘卷风', i: 'wind', w: 2 }, { n: '季节性尘暴', i: 'storm', w: 2 }
    ],
    alert: { title: '好奇号气象提示', text: 'REMS 长期记录显示盖尔坑日温差常达 70–90°C；大气压随 CO₂ 极冠季节性凝华/升华呈约 20–30% 年周期变化。' },
    source: 'NASA / Curiosity（好奇号）REMS 气象站（2012 至今）、NASA Planetary Fact Sheet',
    palette: { sky1: '#3d241c', sky2: '#8a5a3c', sky3: '#c98f68', cloud: '#dcae87', ridge: '#2e1a14', ridge2: '#573322', glow: '#ffe0bd', accent: '#ffb072', ink: '#fff4e9', grain: 'rgba(255,200,160,.32)' },
    scene: { clouds: 2, ridge: 'dune', glow: true, stars: false, particles: 'dust' }
  },
  {
    id: 'io-loki', planet: '木卫一', name: '洛基火山口', en: 'Loki Patera', group: '卫星与矮行星',
    temp: -143, hi: -130, lo: -165, swing: 10, unit: '°C',
    press: '≈10⁻⁹ bar', pressBar: 0.000000001,
    atmos: [['二氧化硫 (SO₂)', '~90%'], ['硫 (S₂)', '微量'], ['氧 (O₂)', '微量'], ['氯化钠 (NaCl)', '火山气体']],
    wind: '无有效风（火山羽流）', windNum: 0, humidity: '0%', gravity: '1.80 m/s²', solarDay: '1.77 地球日（潮汐锁定）',
    tempNote: '非火山表面平均', headline: '二氧化硫雪',
    conditions: [
      { n: '二氧化硫雪', i: 'snow', w: 3 }, { n: '火山羽流', i: 'storm', w: 3 }, { n: '硫磺霜', i: 'frost', w: 2 },
      { n: '木星辐射带', i: 'bolt', w: 2 }, { n: '熔岩辉光', i: 'clear', w: 1 }
    ],
    alert: { title: '木卫一火山提示', text: '太阳系火山活动最剧烈的天体，羽流可高达 500 km；洛基熔岩湖喷发时局部温度可达 1000°C 以上，SO₂ 霜在冷侧重新凝华成"雪"。' },
    source: 'NASA / Galileo、Juno、New Horizons 与地面红外观测',
    palette: { sky1: '#201a06', sky2: '#6b5a10', sky3: '#b8a12c', cloud: '#d7c65a', ridge: '#1c1605', ridge2: '#4a3a0c', glow: '#ffe86b', accent: '#ffd23c', ink: '#fffbe0', grain: 'rgba(255,225,90,.35)' },
    scene: { clouds: 1, ridge: 'mountain', glow: false, stars: true, particles: 'none', lava: true }
  },
  {
    id: 'jupiter-grs', planet: '木星', name: '大红斑', en: 'Great Red Spot', group: '气态与冰巨星',
    temp: -145, hi: -138, lo: -155, swing: 4, unit: '°C',
    press: '≈1 bar（云顶）', pressBar: 1,
    atmos: [['氢 (H₂)', '89.8%'], ['氦 (He)', '10.2%'], ['甲烷 (CH₄)', '0.3%'], ['氨 (NH₃)', '云层 0.02%']],
    wind: '100–150 m/s（外围急流）', windNum: 130, humidity: '氨冰云', gravity: '24.79 m/s²', solarDay: '9 h 56 min',
    tempNote: '1 bar 云顶', headline: '反气旋风暴',
    conditions: [
      { n: '反气旋风暴', i: 'storm', w: 4 }, { n: '氨云带', i: 'cloud', w: 3 }, { n: '白卵形风暴', i: 'wind', w: 2 },
      { n: '高空氨雪', i: 'snow', w: 2 }, { n: '木星闪电', i: 'bolt', w: 2 }
    ],
    alert: { title: '大红斑风暴提示', text: '已持续至少 190 年的高压反气旋，宽度约 1.6 万公里（可容下整个地球），风速约 430–680 km/h；近数十年呈缩小趋势。' },
    source: 'NASA / Juno（朱诺号）、Hubble、Voyager、Galileo 与 NASA Planetary Fact Sheet',
    palette: { sky1: '#5b2a17', sky2: '#a35c30', sky3: '#d9a166', cloud: '#f0cf9c', ridge: '#3b1b10', ridge2: '#7a3d20', glow: '#ffcf8c', accent: '#ff8a4c', ink: '#fff3e2', grain: 'rgba(255,200,140,.3)' },
    scene: { clouds: 3, ridge: 'bands', glow: false, stars: false, particles: 'none' }
  },
  {
    id: 'saturn-hexagon', planet: '土星', name: '北极六边形', en: 'North Polar Hexagon', group: '气态与冰巨星',
    temp: -178, hi: -170, lo: -188, swing: 4, unit: '°C',
    press: '≈1 bar（云顶）', pressBar: 1,
    atmos: [['氢 (H₂)', '96.3%'], ['氦 (He)', '3.25%'], ['甲烷 (CH₄)', '0.45%'], ['氨冰 (NH₃)', '云层主成分']],
    wind: '≈400 m/s（赤道急流）', windNum: 400, humidity: '氨冰云', gravity: '10.44 m/s²', solarDay: '10 h 33 min',
    tempNote: '1 bar 云顶', headline: '六边形极涡',
    conditions: [
      { n: '六边形极涡', i: 'storm', w: 4 }, { n: '氨冰云带', i: 'cloud', w: 3 }, { n: '高速急流', i: 'wind', w: 3 },
      { n: '极区极光', i: 'bolt', w: 1 }, { n: '深层氦雨', i: 'rain', w: 1 }
    ],
    alert: { title: '土星极涡提示', text: '卡西尼号确认的六边形急流边长约 1.4 万公里，稳定存在数十年；赤道急流风速可达 1800 km/h，为太阳系第二快。' },
    source: 'NASA / Cassini（卡西尼号）、Voyager、NASA Planetary Fact Sheet',
    palette: { sky1: '#4a3c22', sky2: '#9c8550', sky3: '#ddc68c', cloud: '#f0dfae', ridge: '#332a18', ridge2: '#6b5a33', glow: '#fff0c0', accent: '#e8c46a', ink: '#fffaeb', grain: 'rgba(255,230,170,.3)' },
    scene: { clouds: 2, ridge: 'bands', glow: true, stars: false, particles: 'none' }
  },
  {
    id: 'titan-kraken', planet: '土卫六', name: '克拉肯海', en: 'Kraken Mare (Titan)', group: '卫星与矮行星',
    temp: -179, hi: -168, lo: -187, swing: 3, unit: '°C',
    press: '1.48 bar', pressBar: 1.48,
    atmos: [['氮气 (N₂)', '98.4%'], ['甲烷 (CH₄)', '1.4–1.6%'], ['氢气 (H₂)', '~0.1%'], ['其他微量成分', '<0.1%']],
    wind: '2 m/s（东南风）', windNum: 2, humidity: '100%（接近饱和）', gravity: '1.35 m/s²', solarDay: '15.9 地球日（潮汐锁定）',
    tempNote: '地表 / 湖岸', headline: '薄雾',
    conditions: [
      { n: '薄雾转多云', i: 'haze', w: 3 }, { n: '甲烷降雨', i: 'rain', w: 3 }, { n: '多云', i: 'cloud', w: 2 },
      { n: '局部多云', i: 'partly', w: 2 }, { n: '甲烷云', i: 'dots', w: 2 }
    ],
    alert: { title: '泰坦低温提示', text: '泰坦表面温度极低，甲烷湖区天气多变，能见度可能下降，请注意设备保温与能源管理。甲烷以"蒸发—云—降雨—河流—湖泊"循环，类似地球水循环但温度仅 94 K。' },
    source: 'NASA/ESA Cassini–Huygens（卡西尼-惠更斯）探测与泰坦环境模型',
    notes: '参考界面：-179°C / 最高 -168°C 最低 -187°C / 气压 1.48 bar / 湿度 100%',
    palette: { sky1: '#3a2a08', sky2: '#8a620f', sky3: '#d7a335', cloud: '#eec46a', ridge: '#2b1f08', ridge2: '#5c4310', glow: '#ffe6a0', accent: '#ffb43c', ink: '#fff6e2', grain: 'rgba(255,210,120,.28)' },
    scene: { clouds: 2, ridge: 'sea', glow: true, stars: false, particles: 'none' }
  },
  {
    id: 'uranus-cloud', planet: '天王星', name: '甲烷云顶', en: 'Methane Cloud Deck', group: '气态与冰巨星',
    temp: -195, hi: -188, lo: -214, swing: 5, unit: '°C',
    press: '≈1 bar（云顶）', pressBar: 1,
    atmos: [['氢 (H₂)', '82.5%'], ['氦 (He)', '15.2%'], ['甲烷 (CH₄)', '2.3%'], ['硫化氢 (H₂S)', '云层痕量']],
    wind: '可达 250 m/s', windNum: 250, humidity: '甲烷冰晶云', gravity: '8.69 m/s²', solarDay: '17 h 14 min（逆行自转）',
    tempNote: '1 bar 云顶', headline: '甲烷冰晶云',
    conditions: [
      { n: '甲烷冰晶云', i: 'cloud', w: 3 }, { n: '季节性风暴', i: 'storm', w: 3 }, { n: '纬向急流', i: 'wind', w: 3 },
      { n: '极昼辐照', i: 'sun', w: 2 }, { n: '甲烷薄雾', i: 'haze', w: 2 }
    ],
    alert: { title: '天王星极昼提示', text: '自转轴倾斜 98°，极区经历长达 42 地球年的连续白昼与黑夜；曾记录到太阳系最低大气温度 -224°C（49 K）。甲烷吸收红光使行星呈青蓝色。' },
    source: 'NASA / Voyager 2（1986 飞掠）、Hubble、NASA Planetary Fact Sheet',
    palette: { sky1: '#0b3440', sky2: '#2b8392', sky3: '#8fd2cf', cloud: '#c4eeec', ridge: '#082a33', ridge2: '#175763', glow: '#d6fffa', accent: '#5fe0d2', ink: '#e9ffff', grain: 'rgba(190,255,250,.32)' },
    scene: { clouds: 1, ridge: 'bands', glow: false, stars: false, particles: 'none' }
  },
  {
    id: 'neptune-darkspot', planet: '海王星', name: '大暗斑', en: 'Great Dark Spot', group: '气态与冰巨星',
    temp: -200, hi: -193, lo: -210, swing: 4, unit: '°C',
    press: '≈1 bar（云顶）', pressBar: 1,
    atmos: [['氢 (H₂)', '80%'], ['氦 (He)', '19%'], ['甲烷 (CH₄)', '1.5%'], ['甲烷冰晶', '高空云']],
    wind: '可达 600 m/s', windNum: 600, humidity: '甲烷冰晶云', gravity: '11.15 m/s²', solarDay: '16 h 6 min',
    tempNote: '1 bar 云顶', headline: '超音速风暴',
    conditions: [
      { n: '超音速风暴', i: 'storm', w: 4 }, { n: '急流扰动', i: 'wind', w: 3 }, { n: '甲烷云带', i: 'cloud', w: 3 },
      { n: '伴随卷云', i: 'haze', w: 2 }, { n: '高空闪电', i: 'bolt', w: 1 }
    ],
    alert: { title: '海王星狂风提示', text: '风速可达 2100 km/h（约 600 m/s），为太阳系最快，接近音速；尽管接收阳光仅为地球的 0.1%，内部热源仍驱动着剧烈风暴活动。' },
    source: 'NASA / Voyager 2（1989 飞掠）、Hubble、NASA Planetary Fact Sheet',
    palette: { sky1: '#07123d', sky2: '#183a9c', sky3: '#4a7be0', cloud: '#a9c6ff', ridge: '#050e33', ridge2: '#102a78', glow: '#cfe0ff', accent: '#6aa0ff', ink: '#eef4ff', grain: 'rgba(180,210,255,.35)' },
    scene: { clouds: 2, ridge: 'bands', glow: false, stars: false, particles: 'none' }
  },
  {
    id: 'pluto-sputnik', planet: '冥王星', name: '斯普特尼克平原', en: 'Sputnik Planitia', group: '卫星与矮行星',
    temp: -229, hi: -223, lo: -238, swing: 3, unit: '°C',
    press: '≈10 μbar', pressBar: 0.00001,
    atmos: [['氮气 (N₂)', '>97%'], ['甲烷 (CH₄)', '~2.5%'], ['一氧化碳 (CO)', '微量'], ['托林雾霾', '多层 haze']],
    wind: '极稀薄（<10 m/s）', windNum: 5, humidity: '氮霜平衡', gravity: '0.62 m/s²', solarDay: '6.39 地球日',
    tempNote: '氮冰平原', headline: '氮气霜雾',
    conditions: [
      { n: '氮气霜雾', i: 'haze', w: 3 }, { n: '甲烷薄雾', i: 'dots', w: 3 }, { n: '氮冰升华', i: 'frost', w: 2 },
      { n: '稀薄大气晴空', i: 'clear', w: 2 }, { n: '甲烷霜', i: 'snow', w: 1 }
    ],
    alert: { title: '冥王星稀薄大气提示', text: '新视野号发现多层蓝色雾霾与氮冰冰川平原；随轨道远离太阳，大气可能季节性凝华塌陷，表面气压仅约地球的十万分之一。' },
    source: 'NASA / New Horizons（新视野号，2015 飞掠）、 occultation 观测',
    palette: { sky1: '#14182b', sky2: '#3e4a6b', sky3: '#8c9cbb', cloud: '#c3cee0', ridge: '#101320', ridge2: '#2c3550', glow: '#dfe9ff', accent: '#9fb8ff', ink: '#f0f5ff', grain: 'rgba(210,225,255,.4)' },
    scene: { clouds: 1, ridge: 'sea', glow: true, stars: true, particles: 'none' }
  },
  {
    id: 'sun-photosphere', planet: '太阳', name: '光球层', en: 'Photosphere (Sun)', group: '恒星与小天体',
    temp: 5505, hi: 6327, lo: 4127, swing: 90, unit: '°C',
    press: '0.868 mb', pressBar: 0.000868,
    atmos: [['氢 (H)', '90.965%'], ['氦 (He)', '8.889%'], ['氧 (O)', '774 ppm'], ['碳 (C)', '330 ppm'], ['铁 (Fe)', '43 ppm']],
    wind: '太阳风 ~400 km/s', windNum: 400, humidity: '等离子体', gravity: '274.0 m/s²', solarDay: '25.4 地球日（赤道自转）',
    tempNote: '有效温度 5778 K', headline: '米粒对流',
    conditions: [
      { n: '米粒对流', i: 'dots', w: 3 }, { n: '太阳黑子', i: 'spot', w: 3 }, { n: '耀斑爆发', i: 'bolt', w: 2 },
      { n: '日冕物质抛射', i: 'storm', w: 2 }, { n: '太阳风增强', i: 'wind', w: 3 }, { n: '谱斑增亮', i: 'sun', w: 2 }
    ],
    alert: { title: '太阳活动提示', text: '光球有效温度 5778 K（约 5505°C），顶部降至 4400 K。黑子磁场可达 3000 G；太阳活动周期约 11.4 年，耀斑与日冕物质抛射会影响全太阳系空间天气。' },
    source: 'NASA Sun Fact Sheet / SOHO、SDO、Parker Solar Probe',
    palette: { sky1: '#421200', sky2: '#c04a08', sky3: '#ffb63e', cloud: '#ffd977', ridge: '#2a0b00', ridge2: '#6d2204', glow: '#fff0b8', accent: '#ff9a2e', ink: '#fff6e2', grain: 'rgba(255,220,140,.4)' },
    scene: { clouds: 3, ridge: 'bands', glow: true, stars: false, particles: 'dust', lava: true }
  },
  {
    id: 'sun-corona', planet: '太阳', name: '日冕', en: 'Corona (Sun)', group: '恒星与小天体',
    temp: 1000000, hi: 2000000, lo: 500000, swing: 120000, unit: '°C',
    press: '≈10⁻¹² bar', pressBar: 0.000000000001,
    atmos: [['质子/电子等离子体', '>99%'], ['氦离子 (α 粒子)', '~4%'], ['重离子（Fe, O, Si）', '痕量']],
    wind: '太阳风 400–800 km/s', windNum: 600, humidity: '等离子体', gravity: '274.0 m/s²', solarDay: '25.4 地球日（赤道自转）',
    tempNote: '日冕 5×10⁵–2×10⁶ K', headline: '日冕物质抛射',
    conditions: [
      { n: '日冕物质抛射', i: 'storm', w: 4 }, { n: '冕洞高速流', i: 'wind', w: 3 }, { n: '日冕环增亮', i: 'flare', w: 2 },
      { n: '太阳风增强', i: 'wind', w: 3 }, { n: '日珥爆发', i: 'flare', w: 2 }
    ],
    alert: { title: '日冕高温提示', text: '日冕温度达 50 万至 200 万 °C，远高于光球 5500°C，是太阳物理长期未解之谜；日冕无明确上边界，物质以超声速外流形成太阳风并充满日球层。' },
    source: 'NASA Sun Fact Sheet / SOHO、SDO、Parker Solar Probe',
    palette: { sky1: '#04050d', sky2: '#171d3d', sky3: '#5768a8', cloud: '#a8baff', ridge: '#03040a', ridge2: '#121a3c', glow: '#e2ebff', accent: '#93b4ff', ink: '#eef3ff', grain: 'rgba(190,215,255,.4)' },
    scene: { clouds: 2, ridge: 'bands', glow: true, stars: true, particles: 'none' }
  },
  {
    id: 'ceres-occator', planet: '谷神星', name: '奥卡托坑', en: 'Occator Crater (Ceres)', group: '恒星与小天体',
    temp: -105, hi: -38, lo: -150, swing: 8, unit: '°C',
    press: '≈10⁻¹² bar', pressBar: 0.000000000001,
    atmos: [['水蒸气 (H₂O)', '外逸层暂现'], ['碳酸盐/氯化物', '表面盐斑'], ['水冰', ' subsurface'], ['氢 (H)', '太阳风溅射']],
    wind: '无有效风（水汽逸流）', windNum: 0, humidity: '≈0%（局部水汽逸出）', gravity: '0.28 m/s²', solarDay: '9.07 h',
    tempNote: '矮行星表面', headline: '水汽逸流',
    conditions: [
      { n: '水汽逸流', i: 'haze', w: 3 }, { n: '盐斑霜华', i: 'frost', w: 3 }, { n: '冰火山活动', i: 'storm', w: 2 },
      { n: '微陨石尘', i: 'dust', w: 2 }, { n: '无大气晴空', i: 'clear', w: 2 }
    ],
    alert: { title: '谷神星冰火山提示', text: '黎明号在奥卡托坑发现高反照率碳酸钠盐斑与局部水汽逸流，提示浅层卤水/冰火山活动残余；表面重力仅地球的 3%，尘埃与水汽极易逃逸。' },
    source: 'NASA / Dawn（黎明号）VIR、GRaND 与 framing camera 观测',
    palette: { sky1: '#080d13', sky2: '#263541', sky3: '#7f98a6', cloud: '#c4d8e0', ridge: '#070b10', ridge2: '#1c2933', glow: '#e8f4fa', accent: '#a6dbe8', ink: '#eef6fa', grain: 'rgba(210,235,245,.4)' },
    scene: { clouds: 0, ridge: 'crater', glow: true, stars: true, particles: 'none' }
  },
  {
    id: 'vesta-rheasilvia', planet: '灶神星', name: '雷亚希尔维亚盆地', en: 'Rheasilvia (Vesta)', group: '恒星与小天体',
    temp: -60, hi: -23, lo: -100, swing: 8, unit: '°C',
    press: '近真空', pressBar: 0,
    atmos: [['无束缚大气', '—'], ['太阳风溅射粒子', '外逸层'], ['玄武岩/辉石', '表面矿物']],
    wind: '无大气，无风', windNum: 0, humidity: '0%', gravity: '0.25 m/s²', solarDay: '5.34 h',
    tempNote: '南极撞击盆地', headline: '尘埃坡移',
    conditions: [
      { n: '尘埃坡移', i: 'dust', w: 3 }, { n: '无大气晴空', i: 'clear', w: 3 }, { n: '强日照岩面', i: 'sun', w: 2 },
      { n: '微陨石尘', i: 'dust', w: 2 }, { n: '撞击溅射', i: 'storm', w: 1 }
    ],
    alert: { title: '灶神星温差提示', text: '黎明号 VIR 测得塔佩亚坑区域最暖约 -23°C、最冷低于 -100°C；无大气导致日照面与阴影面温差极大，盆地中央峰高约 22 km，为太阳系最高山峰之一。' },
    source: 'NASA / Dawn（黎明号）VIR 热辐射测量与 HED 陨石对照',
    palette: { sky1: '#0b0907', sky2: '#3a3028', sky3: '#9c8470', cloud: '#d8c4a8', ridge: '#0a0806', ridge2: '#2b231b', glow: '#ffe9c8', accent: '#d5ad80', ink: '#fbf2e6', grain: 'rgba(240,215,180,.38)' },
    scene: { clouds: 0, ridge: 'mountain', glow: true, stars: true, particles: 'none' }
  },
  {
    id: 'bennu-nightingale', planet: '贝努', name: '夜莺采样点', en: 'Nightingale (Bennu)', group: '恒星与小天体',
    temp: 20, hi: 77, lo: -73, swing: 10, unit: '°C',
    press: '近真空', pressBar: 0,
    atmos: [['无束缚大气', '—'], ['含水层状硅酸盐', '表面矿物'], ['碳酸盐/磁铁矿', '表面矿物'], ['颗粒喷出物', '暂现']],
    wind: '无大气，无风', windNum: 0, humidity: '0%', gravity: '~0.00006 m/s²', solarDay: '4.30 h',
    tempNote: '近地小行星表面', headline: '颗粒喷发',
    conditions: [
      { n: '颗粒喷发', i: 'dust', w: 3 }, { n: '强日照岩面', i: 'sun', w: 3 }, { n: '微陨石尘', i: 'dust', w: 2 },
      { n: '阴影急冻', i: 'frost', w: 2 }, { n: '无大气晴空', i: 'clear', w: 2 }
    ],
    alert: { title: '贝努颗粒喷发提示', text: 'OSIRIS-REx 的 OTES/OVIRS 测得表面 200–350 K（-73~77°C），250 m 范围内温差可达 150°C；并多次观测到厘米级颗粒从表面喷出，机制可能与热裂解或微撞击有关。' },
    source: 'NASA / OSIRIS-REx OTES、OVIRS 热辐射与采样任务数据',
    palette: { sky1: '#07080b', sky2: '#232833', sky3: '#626b7b', cloud: '#a8b2c0', ridge: '#060709', ridge2: '#191e27', glow: '#dfe7f5', accent: '#a8b8cc', ink: '#f0f3f8', grain: 'rgba(210,220,235,.45)' },
    scene: { clouds: 0, ridge: 'crater', glow: false, stars: true, particles: 'dust' }
  },
  {
    id: 'comet67p-abydos', planet: '67P 彗星', name: '阿拜多斯着陆点', en: 'Abydos (67P/C-G)', group: '恒星与小天体',
    temp: -163, hi: -143, lo: -183, swing: 6, unit: '°C',
    press: '≈10⁻¹² bar（彗发）', pressBar: 0.000000000001,
    atmos: [['水蒸气 (H₂O)', '彗发主成分'], ['二氧化碳 (CO₂)', '~10–30%'], ['一氧化碳 (CO)', '~1–10%'], ['尘埃/有机颗粒', '彗尾']],
    wind: '逸流 ~1–10 m/s（升华气流）', windNum: 5, humidity: '冰尘混合（孔隙率 30–65%）', gravity: '~0.0003 m/s²', solarDay: '12.4 h',
    tempNote: '彗核表层 90–130 K', headline: '升华喷流',
    conditions: [
      { n: '升华喷流', i: 'storm', w: 4 }, { n: '彗发增亮', i: 'haze', w: 3 }, { n: '尘羽扩散', i: 'dust', w: 3 },
      { n: '冰尘霜', i: 'frost', w: 2 }, { n: '近日点活化', i: 'sun', w: 2 }
    ],
    alert: { title: '彗星活化提示', text: '菲莱着陆器 MUPUS 测得昼夜温度 90–130 K、发射率 0.97、热惯性 85±35 J·m⁻²·K⁻¹·s⁻¹/²；表层抗压强度 >2 MPa。接近近日点时升华加剧，形成彗发与双尾。' },
    source: 'ESA / Rosetta-Philae（罗塞塔-菲莱）MUPUS、ROSINA、VIRTIS',
    palette: { sky1: '#03090f', sky2: '#123039', sky3: '#3f8b90', cloud: '#8fd8d0', ridge: '#02070b', ridge2: '#0d2730', glow: '#c9fff2', accent: '#7fe0d0', ink: '#e9fffb', grain: 'rgba(160,240,225,.4)' },
    scene: { clouds: 1, ridge: 'crater', glow: false, stars: true, particles: 'dust' }
  },
  {
    id: 'halley-nucleus', planet: '哈雷彗星', name: '彗核近近日点', en: '1P/Halley Nucleus', group: '恒星与小天体',
    temp: -70, hi: -30, lo: -200, swing: 14, unit: '°C',
    press: '≈10⁻¹³ bar（彗发）', pressBar: 0.0000000000001,
    atmos: [['水蒸气 (H₂O)', '~80%'], ['一氧化碳 (CO)', '~10%'], ['二氧化碳 (CO₂)', '~3%'], ['尘埃/碳质颗粒', '彗尾']],
    wind: '逸流 ~100–500 m/s（喷流）', windNum: 300, humidity: '冰尘混合（反照率 0.04）', gravity: '~0.0005 m/s²', solarDay: '52.8 h（约 2.2 日）',
    tempNote: '周期 75.3 年', headline: '彗发喷流',
    conditions: [
      { n: '彗发喷流', i: 'storm', w: 4 }, { n: '离子尾扰动', i: 'wind', w: 3 }, { n: '尘尾扩散', i: 'dust', w: 3 },
      { n: '冰核升华', i: 'haze', w: 2 }, { n: '深空休眠', i: 'clear', w: 1 }
    ],
    alert: { title: '哈雷彗星周期提示', text: '周期约 75.3 年，1986 年乔托号飞掠测得彗核约 15×8 km、几何反照率仅 0.04（太阳系最暗天体之一）；仅近日点前后数月出现显著彗发，其余时间近乎休眠。' },
    source: 'ESA / Giotto（乔托号，1986）、Vega 与地面观测',
    palette: { sky1: '#020610', sky2: '#0c2447', sky3: '#3878b8', cloud: '#8ec8f5', ridge: '#01040a', ridge2: '#0a1e3c', glow: '#d8efff', accent: '#8be0ff', ink: '#eaf7ff', grain: 'rgba(170,220,255,.42)' },
    scene: { clouds: 1, ridge: 'crater', glow: false, stars: true, particles: 'dust' }
  },
  {
    id: 'main-belt', planet: '主小行星带', name: '2.8 AU 典型轨道', en: 'Main Asteroid Belt', group: '太阳系区域',
    temp: -105, hi: -70, lo: -140, swing: 5, unit: '°C',
    press: '星际真空', pressBar: 0,
    atmos: [['无束缚大气', '—'], ['硅酸盐尘埃', '黄道光尘埃带'], ['水冰/碳质尘', '外带小天体'], ['太阳风等离子体', '背景']],
    wind: '太阳风 ~400 km/s', windNum: 400, humidity: '0%', gravity: '无（轨道自由落体）', solarDay: '小行星自转 5–20 h',
    tempNote: '黑体平衡温度 ≈168 K', headline: '尘带微流星',
    conditions: [
      { n: '尘带微流星', i: 'dust', w: 3 }, { n: '黄道光', i: 'haze', w: 3 }, { n: '太阳风粒子', i: 'wind', w: 3 },
      { n: '碰撞碎屑流', i: 'storm', w: 2 }, { n: '深空晴空', i: 'clear', w: 2 }
    ],
    alert: { title: '小行星带提示', text: '位于火星与木星轨道之间约 2–4 AU，直径 >1 km 的小行星约 200 万颗，但天体间平均距离仍达百万公里；柯克伍德空隙由木星轨道共振清空，带内总质量仅约月球的 4%。' },
    source: 'NASA/JPL Small-Body Database、WISE/NEOWISE、Dawn 与 Hayabusa 系列任务',
    palette: { sky1: '#05060c', sky2: '#1a1c2b', sky3: '#4a473f', cloud: '#c9bd98', ridge: '#04050a', ridge2: '#151722', glow: '#f5e9c8', accent: '#d9c088', ink: '#f6f2e6', grain: 'rgba(230,215,175,.5)' },
    scene: { clouds: 0, ridge: 'crater', glow: false, stars: true, particles: 'dust' }
  },
  {
    id: 'kuiper-belt', planet: '柯伊伯带', name: '经典带 45 AU', en: 'Classical Kuiper Belt', group: '太阳系区域',
    temp: -233, hi: -213, lo: -253, swing: 3, unit: '°C',
    press: '星际真空', pressBar: 0,
    atmos: [['无束缚大气', '—'], ['水冰/甲烷冰', '天体表面'], ['托林有机物', '红色表面'], ['碰撞尘埃', '稀薄尘环']],
    wind: '太阳风 ~400 km/s（衰减）', windNum: 400, humidity: '0%', gravity: '无（轨道自由落体）', solarDay: 'KBO 自转数小时~数日',
    tempNote: '30–60 K 冰质天体', headline: '冰质天体碰撞尘',
    conditions: [
      { n: '冰质天体碰撞尘', i: 'dust', w: 3 }, { n: '太阳风边界扰动', i: 'wind', w: 3 }, { n: '甲烷冰霜', i: 'frost', w: 2 },
      { n: '深空晴空', i: 'clear', w: 3 }, { n: '短周期彗星注入', i: 'storm', w: 1 }
    ],
    alert: { title: '柯伊伯带提示', text: '范围约 30–55 AU，已编目 KBO 逾 2000 颗，估计 >100 km 级天体数十万颗；温度约 30–60 K，是短周期彗星的主要来源，总质量不超过地球的 10%。' },
    source: 'NASA Science / New Horizons、Hubble、JPL Kuiper Belt 资料',
    palette: { sky1: '#04061a', sky2: '#122354', sky3: '#4c74b8', cloud: '#a9caff', ridge: '#030514', ridge2: '#0d1a44', glow: '#d9e8ff', accent: '#8fc4ff', ink: '#eef5ff', grain: 'rgba(180,210,255,.45)' },
    scene: { clouds: 1, ridge: 'sea', glow: false, stars: true, particles: 'none' }
  },
  {
    id: 'oort-cloud', planet: '奥尔特云', name: '内缘 5000 AU', en: 'Inner Oort Cloud', group: '太阳系区域',
    temp: -268, hi: -267, lo: -269, swing: 0.6, unit: '°C',
    press: '星际介质级 ≈10⁻¹⁷ bar', pressBar: 0.00000000000000001,
    atmos: [['无束缚大气', '—'], ['水冰/CO/CO₂ 冰', '彗核组分'], ['星际介质粒子', '外缘渗入'], ['银河宇宙线', '背景辐射']],
    wind: '银河潮汐扰动 ~0.2 km/s', windNum: 200, humidity: '0%', gravity: '太阳引力极弱（轨道周期百万年）', solarDay: '无（各自随机自转）',
    tempNote: '表面 ≈5–6 K', headline: '银河潮汐扰动',
    conditions: [
      { n: '银河潮汐扰动', i: 'wind', w: 3 }, { n: '长周期彗星注入', i: 'storm', w: 2 }, { n: '宇宙线背景', i: 'bolt', w: 2 },
      { n: '星际介质渗入', i: 'haze', w: 2 }, { n: '深空静寂', i: 'clear', w: 3 }
    ],
    alert: { title: '奥尔特云提示', text: '距太阳约 2000–100000 AU 的球壳，含 0.1–2 万亿颗冰质天体，表面温度仅约 5–6 K；从未被直接观测，由长周期彗星轨道反推。外缘被视为太阳引力影响的边界。' },
    source: 'NASA Science / Oort Cloud Facts、JPL 教育资料与长周期彗星轨道统计',
    palette: { sky1: '#020308', sky2: '#0b1024', sky3: '#2a3258', cloud: '#8794c8', ridge: '#010206', ridge2: '#0a0e22', glow: '#cdd6ff', accent: '#a9b6e8', ink: '#e9edff', grain: 'rgba(190,200,255,.5)' },
    scene: { clouds: 0, ridge: 'sea', glow: false, stars: true, particles: 'none' }
  },
  {
    id: 'enceladus-plume', planet: '土卫二', name: '南极虎纹羽流', en: 'Tiger Stripe Plumes (Enceladus)', group: '卫星与矮行星',
    temp: -198, hi: -180, lo: -220, swing: 4, unit: '°C',
    press: '≈10⁻¹² bar（羽流）', pressBar: 0.000000000001,
    atmos: [['水蒸气 (H₂O)', '~90%'], ['氢气 (H₂)', '~1%'], ['甲烷/CO₂', '痕量'], ['盐粒/冰晶/有机分子', '羽流颗粒']],
    wind: '羽流喷出 ~300–500 m/s', windNum: 400, humidity: '水汽羽流（近饱和）', gravity: '0.113 m/s²', solarDay: '1.37 地球日（潮汐锁定）',
    tempNote: '南极虎纹裂隙', headline: '水汽冰羽流',
    conditions: [
      { n: '水汽冰羽流', i: 'storm', w: 4 }, { n: '冰晶降雪', i: 'snow', w: 3 }, { n: '土星 E 环补给', i: 'dust', w: 2 },
      { n: '薄雾', i: 'haze', w: 2 }, { n: '裂隙热辐射', i: 'sun', w: 1 }
    ],
    alert: { title: '土卫二羽流提示', text: '卡西尼号穿过南极羽流，检出盐水、氢气、二氧化硅纳米颗粒与复杂有机物，指示冰壳下全球液态水海洋与可能的热液活动；羽流物质持续补给土星 E 环。' },
    source: 'NASA/ESA Cassini（卡西尼号）INMS、CDA、CIRS 观测',
    palette: { sky1: '#050b16', sky2: '#183b56', sky3: '#7fb6cc', cloud: '#d8f2fa', ridge: '#040912', ridge2: '#102c40', glow: '#e6fbff', accent: '#bfe8ff', ink: '#edfaff', grain: 'rgba(200,240,255,.45)' },
    scene: { clouds: 1, ridge: 'mountain', glow: false, stars: true, particles: 'none' }
  },
  {
    id: 'iss-orbit', planet: '国际空间站', name: '近地轨道舱外', en: 'ISS · LEO 400 km', group: '人造航天器',
    temp: 20, hi: 200, lo: -200, swing: 30, unit: '°C',
    press: '≈10⁻⁷ Pa（舱外）/ 101.3 kPa（舱内）', pressBar: 0.000000000001,
    atmos: [['舱内 氮 (N₂)', '78%'], ['舱内 氧 (O₂)', '21%'], ['舱内 氩/CO₂', '<1%'], ['舱外 原子氧 (AO)', '主要侵蚀源']],
    wind: '无大气 · 轨道速度 7.66 km/s', windNum: 0, humidity: '舱内 40–60%', gravity: '微重力 ~10⁻⁶ g', solarDay: '92.7 分钟（1 圈）',
    tempNote: '向阳 +200°C / 背阳 -200°C（NASA）', headline: '轨道昼夜交替',
    conditions: [
      { n: '轨道昼夜交替', i: 'clear', w: 4 }, { n: '进入地影', i: 'frost', w: 3 }, { n: '原子氧侵蚀', i: 'dust', w: 2 },
      { n: '太阳质子事件', i: 'bolt', w: 2 }, { n: '微陨石与碎片', i: 'wind', w: 2 }, { n: '极光过境', i: 'haze', w: 1 }
    ],
    alert: { title: 'ISS 轨道环境提示', text: '约 400 km 高度、92.7 分钟绕地一圈，每天可见 16 次日出日落；向阳面 +200°C、背阳面 -200°C。舱内维持 101.3 kPa、22–24°C，舱外为超高真空、原子氧与高能辐射环境。' },
    source: 'NASA ISS Facts / ISS National Lab / NASA International Space Station Basics',
    palette: { sky1: '#03060f', sky2: '#0b1d3c', sky3: '#2a5ea0', cloud: '#7db8ff', ridge: '#050a16', ridge2: '#123a72', glow: '#bfe0ff', accent: '#66b7ff', ink: '#eaf4ff', grain: 'rgba(170,215,255,.45)' },
    scene: { clouds: 1, ridge: 'orbit', glow: true, stars: true, particles: 'dust' }
  },
  {
    id: 'tiangong-orbit', planet: '中国空间站', name: '天和核心舱轨位', en: 'Tiangong · China Space Station', group: '人造航天器',
    temp: 22, hi: 26, lo: 19, swing: 2, unit: '°C',
    press: '101.3 kPa（舱内）/ ≈10⁻⁷ Pa（舱外）', pressBar: 0.000000000001,
    atmos: [['舱内 氮 (N₂)', '~78%'], ['舱内 氧 (O₂)', '~21%'], ['舱内 微量气体', '<1%'], ['舱外 原子氧', '电离层 F2 层']],
    wind: '无大气 · 轨道速度 7.67 km/s', windNum: 0, humidity: '舱内环控 30–70%', gravity: '微重力 10⁻³~10⁻⁴ g', solarDay: '92.3 分钟（1 圈）',
    tempNote: '舱内 19–26°C（中国载人航天工程办公室）', headline: '舱内恒温环控',
    conditions: [
      { n: '舱内恒温环控', i: 'clear', w: 4 }, { n: '90 分钟昼夜交替', i: 'sun', w: 3 }, { n: '微重力实验窗口', i: 'dots', w: 2 },
      { n: '空间辐射', i: 'bolt', w: 2 }, { n: '地影进出', i: 'frost', w: 2 }, { n: '电离层等离子体', i: 'haze', w: 1 }
    ],
    alert: { title: '天宫轨道环境提示', text: '运行于倾角 41.47°、高度 340–450 km 的近圆低地球轨道，约 90 分钟绕地一圈；微重力水平 10⁻³~10⁻⁴ g，舱内温度设置 19–26°C。三舱 T 字基本构型，覆盖南北纬 42° 以内约 90% 人口居住区。' },
    source: '中国载人航天工程办公室《中国空间站科学实验资源手册》/ CMSA 公开资料',
    palette: { sky1: '#050a18', sky2: '#14264d', sky3: '#3c639c', cloud: '#9fc4ff', ridge: '#070d1c', ridge2: '#1b3c6e', glow: '#dce9ff', accent: '#ffcf6b', ink: '#f0f6ff', grain: 'rgba(200,220,255,.4)' },
    scene: { clouds: 1, ridge: 'orbit', glow: true, stars: true, particles: 'dust' }
  },
  {
    id: 'hubble-orbit', planet: '哈勃空间望远镜', name: '低地轨道镜筒', en: 'Hubble Space Telescope (HST)', group: '人造航天器',
    temp: 15, hi: 22, lo: 8, swing: 3, unit: '°C',
    press: '≈10⁻⁷ Pa（超高真空）', pressBar: 0.000000000001,
    atmos: [['超高真空', '<10⁻⁷ Pa'], ['原子氧 (AO)', 'LEO 侵蚀源'], ['镜筒光路', '密封无大气']],
    wind: '无大气 · 轨道速度 ~7.5 km/s', windNum: 0, humidity: '0%（真空）', gravity: '微重力（自由落体）', solarDay: '95–97 分钟（1 圈）',
    tempNote: '主镜热控约 15°C（多层隔热 + 加热器）', headline: '轨道昼夜交替',
    conditions: [
      { n: '轨道昼夜交替', i: 'clear', w: 3 }, { n: '进入地影', i: 'frost', w: 3 }, { n: '日照面加热', i: 'sun', w: 2 },
      { n: '原子氧侵蚀', i: 'dust', w: 2 }, { n: '宇宙线命中探测器', i: 'bolt', w: 2 }, { n: '热控稳定观测窗口', i: 'haze', w: 2 }
    ],
    alert: { title: '哈勃轨道提示', text: '约 540 km 高度、95 分钟一圈、倾角 28.5°；多层隔热与加热器使主镜保持约 15°C。1990 年发射，大气外观测紫外至近红外，已完成逾 170 万次观测、经历 5 次航天飞机维修任务。' },
    source: 'NASA Hubble Fact Sheet / NASA Science / ESA/Hubble / STScI',
    palette: { sky1: '#040614', sky2: '#101b3e', sky3: '#3a4f91', cloud: '#a9b9f2', ridge: '#04060f', ridge2: '#152452', glow: '#d9e2ff', accent: '#8fb4ff', ink: '#eef2ff', grain: 'rgba(190,205,255,.4)' },
    scene: { clouds: 0, ridge: 'orbit', glow: true, stars: true, particles: 'none' }
  },
  {
    id: 'webb-l2', planet: '韦布空间望远镜', name: 'L2 遮阳罩冷侧', en: 'JWST · Sun-Earth L2', group: '人造航天器',
    temp: -233, hi: -223, lo: -266, swing: 3, unit: '°C',
    press: '≈10⁻¹⁴ bar（深空真空）', pressBar: 0.00000000000001,
    atmos: [['深空真空', '<10⁻¹⁴ bar'], ['遮阳罩层间', '高真空'], ['MIRI 探测器', '7 K 主动制冷']],
    wind: '无大气；太阳风 ~400 km/s', windNum: 400, humidity: '0%（真空）', gravity: '微重力（L2 晕轨道）', solarDay: '无昼夜（遮阳罩恒定背日）',
    tempNote: '冷侧 <40 K（约 -233°C）', headline: '遮阳罩冷侧恒温',
    conditions: [
      { n: '遮阳罩冷侧恒温', i: 'clear', w: 4 }, { n: '日冕物质抛射掠过', i: 'storm', w: 2 }, { n: '微陨石撞击', i: 'dust', w: 2 },
      { n: '热侧强辐照', i: 'sun', w: 2 }, { n: '深空宇宙线', i: 'bolt', w: 2 }, { n: '稳定红外观测窗口', i: 'haze', w: 3 }
    ],
    alert: { title: '韦布冷热两侧提示', text: '5 层 Kapton E 遮阳罩提供约 SPF 100 万等效隔热：热侧接近沸点、冷侧低于 40 K（约 -233°C），MIRI 进一步制冷至 7 K。位于距地 150 万 km 的日地 L2 晕轨道，约 6 个月绕行一周，太阳/地球/月球始终在同一侧。' },
    source: 'NASA/STScI Webb Orbit & Sunshield / NASA NTRS JWST Project Overview',
    palette: { sky1: '#02030a', sky2: '#091128', sky3: '#2b3f7a', cloud: '#8fa6e8', ridge: '#02030a', ridge2: '#101a3e', glow: '#c9d8ff', accent: '#ffc46b', ink: '#eaf0ff', grain: 'rgba(190,210,255,.4)' },
    scene: { clouds: 1, ridge: 'deep', glow: true, stars: true, particles: 'none' }
  },
  {
    id: 'voyager-interstellar', planet: '旅行者 1 号', name: '星际空间', en: 'Voyager 1 · Interstellar Space', group: '人造航天器',
    temp: -270, hi: -266, lo: -272, swing: .6, unit: '°C',
    press: '星际介质 ≈10⁻¹⁴ bar', pressBar: 0.00000000000001,
    atmos: [['星际等离子体 (H⁺/e⁻)', '~0.1 粒子/cm³'], ['银河宇宙线', '主导辐射场'], ['星际磁场', '~0.5 nT 量级'], ['太阳风粒子', '已越过日球层顶']],
    wind: '星际介质静止 / 探测器 17.0 km/s', windNum: 0, humidity: '0%（真空）', gravity: '微重力（逃逸轨道）', solarDay: '无昼夜（远离恒星热源）',
    tempNote: '等效辐射平衡温度 ~3 K', headline: '星际等离子体波',
    conditions: [
      { n: '星际等离子体波', i: 'wind', w: 4 }, { n: '银河宇宙线增强', i: 'bolt', w: 3 }, { n: '星际磁场扰动', i: 'storm', w: 2 },
      { n: '太阳爆发触发等离子体振荡', i: 'haze', w: 2 }, { n: '深空微陨尘', i: 'dust', w: 2 }, { n: 'DSN 通信窗口', i: 'cloud', w: 1 }
    ],
    alert: { title: '旅行者 1 号星际空间提示', text: '2012 年 8 月穿越约 122 AU 的日球层顶，成为首个进入星际空间的人造物体；2026 年距日约 173 AU，以 17 km/s（3.59 AU/年）远离，单向信号约 24 小时。RTG 功率由 470 W 衰减至约 215 W，等离子体波与磁强计仍在工作，数据率 160 bit/s。' },
    source: 'NASA/JPL Voyager Mission Status / NASA Voyager Interstellar Mission / Science (2013) 日球层顶穿越论文',
    palette: { sky1: '#010208', sky2: '#070b1c', sky3: '#1b2447', cloud: '#7d8ac0', ridge: '#010207', ridge2: '#0c1330', glow: '#b9c8ff', accent: '#9aa9ff', ink: '#e6ebff', grain: 'rgba(170,185,255,.4)' },
    scene: { clouds: 0, ridge: 'deep', glow: false, stars: true, particles: 'none' }
  }
];

/* ---------- 天文参数（近似值，用于地球时间 → 星球季节/当地时刻换算） ----------
   orbit: 公转周期（地球日）; dayH: 一个太阳日（小时）; tilt: 轴倾角（度）
   seasonAmp: 季节引起的温度平移幅度（°C）; phase: J2000 起算的季节相位
   hemi: 地点所在半球; hphase: 地点经度造成的当地时刻相位
   季节相位为按轨道周期与轴倾角的近似换算，非星历表精算；仅用于示意性推演。
   ----------------------------------------------------------------------------- */
const ASTRONOMY = {
  'mercury-caloris':  { orbit: 87.97,   dayH: 4222.6, tilt: 0.03,  seasonAmp: 2,  phase: .12, hemi: 1,  hphase: .21 },
  'venus-maxwell':    { orbit: 224.7,   dayH: 2802,   tilt: 177.4, seasonAmp: 1,  phase: .33, hemi: 1,  hphase: .42 },
  'venus-aphrodite':  { orbit: 224.7,   dayH: 2802,   tilt: 177.4, seasonAmp: 1,  phase: .33, hemi: 1,  hphase: .66 },
  'moon-shackleton':  { orbit: 365.25,  dayH: 708.7,  tilt: 1.5,   seasonAmp: 2,  phase: .55, hemi: -1, hphase: .13 },
  'mars-jezero':      { orbit: 686.98,  dayH: 24.6229,tilt: 25.19, seasonAmp: 16, phase: .27, hemi: 1,  hphase: .31 },
  'mars-gale':        { orbit: 686.98,  dayH: 24.6229,tilt: 25.19, seasonAmp: 16, phase: .27, hemi: -1, hphase: .58 },
  'io-loki':          { orbit: 1.769,   dayH: 42.46,  tilt: 0.05,  seasonAmp: 2,  phase: .08, hemi: 1,  hphase: .74 },
  'jupiter-grs':      { orbit: 4332.6,  dayH: 9.925,  tilt: 3.13,  seasonAmp: 3,  phase: .61, hemi: -1, hphase: .19 },
  'saturn-hexagon':   { orbit: 10759,   dayH: 10.55,  tilt: 26.73, seasonAmp: 5,  phase: .44, hemi: 1,  hphase: .87 },
  'titan-kraken':     { orbit: 10759,   dayH: 382.7,  tilt: 26.73, seasonAmp: 4,  phase: .44, hemi: 1,  hphase: .25 },
  'uranus-cloud':     { orbit: 30687,   dayH: 17.24,  tilt: 97.77, seasonAmp: 10, phase: .78, hemi: 1,  hphase: .49 },
  'neptune-darkspot': { orbit: 60190,   dayH: 16.11,  tilt: 28.32, seasonAmp: 3,  phase: .19, hemi: -1, hphase: .63 },
  'pluto-sputnik':    { orbit: 90560,   dayH: 153.3,  tilt: 122.5, seasonAmp: 8,  phase: .05, hemi: 1,  hphase: .36 },
  'sun-photosphere':  { orbit: 84000000,dayH: 609.12, tilt: 7.25,  seasonAmp: 0,  phase: .21, hemi: 1,  hphase: .33 },
  'sun-corona':       { orbit: 84000000,dayH: 609.12, tilt: 7.25,  seasonAmp: 0,  phase: .21, hemi: 1,  hphase: .68 },
  'ceres-occator':    { orbit: 1681.6,  dayH: 9.074,  tilt: 4.0,   seasonAmp: 6,  phase: .48, hemi: 1,  hphase: .14 },
  'vesta-rheasilvia': { orbit: 1325.8,  dayH: 5.342,  tilt: 29.0,  seasonAmp: 7,  phase: .62, hemi: -1, hphase: .57 },
  'bennu-nightingale':{ orbit: 436.6,   dayH: 4.296,  tilt: 175.0, seasonAmp: 4,  phase: .35, hemi: 1,  hphase: .82 },
  'comet67p-abydos':  { orbit: 2352,    dayH: 12.404, tilt: 7.04,  seasonAmp: 18, phase: .11, hemi: 1,  hphase: .44 },
  'halley-nucleus':   { orbit: 27500,   dayH: 52.8,   tilt: 162.0, seasonAmp: 30, phase: .73, hemi: 1,  hphase: .29 },
  'main-belt':        { orbit: 1709,    dayH: 8.0,    tilt: 0,     seasonAmp: 5,  phase: .55, hemi: 1,  hphase: .71 },
  'kuiper-belt':      { orbit: 110000,  dayH: 12.0,   tilt: 0,     seasonAmp: 2,  phase: .28, hemi: 1,  hphase: .16 },
  'oort-cloud':       { orbit: 73050000,dayH: 24.0,   tilt: 0,     seasonAmp: .5, phase: .4,  hemi: 1,  hphase: .5  },
  'enceladus-plume':  { orbit: 1.37,    dayH: 32.88,  tilt: 0,     seasonAmp: 1,  phase: .9,  hemi: 1,  hphase: .61 },
  'iss-orbit':        { orbit: 365.25,  dayH: 1.545,  tilt: 23.44, seasonAmp: 1,  phase: .30, hemi: 1,  hphase: .17 },
  'tiangong-orbit':   { orbit: 365.25,  dayH: 1.538,  tilt: 23.44, seasonAmp: 1,  phase: .31, hemi: 1,  hphase: .63 },
  'hubble-orbit':     { orbit: 365.25,  dayH: 1.617,  tilt: 23.44, seasonAmp: 1,  phase: .22, hemi: 1,  hphase: .41 },
  'webb-l2':          { orbit: 365.25,  dayH: 4320,   tilt: 0,     seasonAmp: .2, phase: .50, hemi: 1,  hphase: .20 },
  'voyager-interstellar': { orbit: 365.25, dayH: 87660, tilt: 0,   seasonAmp: 0,  phase: .70, hemi: 1,  hphase: .80 }
};
LOCATIONS.forEach(l => { l.astro = ASTRONOMY[l.id]; });
const EPOCH = Date.UTC(2000, 0, 1, 12); // J2000 近似历元
function dayLenText(h) {
  if (h < 48) { const H = Math.floor(h), M = Math.round((h - H) * 60); return H + 'h' + String(M).padStart(2, '0') + 'm'; }
  return (h / 24).toFixed(h / 24 < 10 ? 1 : 0) + ' 地球日';
}
function timeContext(loc, date) {
  const a = loc.astro;
  const t = (date.getTime() - EPOCH) / 86400000;            // 距历元的地球日数
  const deg = ((((t / a.orbit + a.phase) % 1) + 1) % 1) * 360;  // 轨道季节相位角（类 Ls）
  const hemiDeg = (deg + (a.hemi < 0 ? 180 : 0)) % 360;
  const season = Math.sin(hemiDeg * Math.PI / 180);          // -1 冬 ~ +1 夏
  const sols = t / (a.dayH / 24) + a.hphase;
  const localHour = (((sols % 1) + 1) % 1) * 24;
  const weak = a.tilt < 8 || (a.tilt > 150 && a.tilt < 180);
  const seasonName = weak ? '季节效应极弱' : `${loc.planet}${a.hemi > 0 ? '北' : '南'}半球${['春', '夏', '秋', '冬'][Math.floor(hemiDeg / 90) % 4]}`;
  const pad = n => String(n).padStart(2, '0');
  return {
    earth: date,
    earthText: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`,
    deg, hemiDeg, season, seasonName, localHour,
    localText: `${pad(Math.floor(localHour))}:${pad(Math.floor((localHour % 1) * 60))}`,
    dayLen: dayLenText(a.dayH),
    orbitText: a.orbit < 1000 ? a.orbit + ' 地球日' : (a.orbit / 365.25).toFixed(1) + ' 地球年',
    tilt: a.tilt, seasonAmp: a.seasonAmp, hemi: a.hemi
  };
}

/* ---------- 专业观测参数（NASA Planetary Fact Sheet / 任务论文近似值） ----------
   部分条目为模型估算或量级值，用于示意性展示，不作为精密星历数据。
   ----------------------------------------------------------------------------- */
const PRO = {
  '水星': { '日心距': '0.387 AU', '轨道偏心率': '0.2056', '轨道倾角': '7.00°', '公转周期': '87.97 地球日', '自转周期': '58.65 地球日', '太阳日': '176 地球日', '轴倾角': '0.03°', '平均密度': '5.43 g/cm³', '表面重力': '3.70 m/s²', '逃逸速度': '4.25 km/s', '几何反照率': '0.142', '邦德反照率': '0.088', '太阳辐照度': '9082 W/m²', '黑体平衡温度': '440 K', '磁场': '~1% 地球', '主要任务': 'Mariner 10 / MESSENGER' },
  '金星': { '日心距': '0.723 AU', '轨道偏心率': '0.0068', '轨道倾角': '3.39°', '公转周期': '224.7 地球日', '自转周期': '-243 地球日（逆行）', '太阳日': '116.8 地球日', '轴倾角': '177.4°', '平均密度': '5.24 g/cm³', '表面重力': '8.87 m/s²', '逃逸速度': '10.36 km/s', '几何反照率': '0.689', '邦德反照率': '0.76', '太阳辐照度': '2610 W/m²', '黑体平衡温度': '232 K', '平均分子量': '43.45 g/mol', '大气标高': '15.9 km', '磁场': '<10⁻⁴ 地球', '主要任务': 'Venera / Magellan / Akatsuki' },
  '月球': { '日心距': '1 AU（地月系）', '轨道偏心率': '0.0549', '轨道倾角': '5.15°（对黄道）', '公转周期': '27.32 地球日', '太阳日': '29.53 地球日', '轴倾角': '1.54°（对黄道）', '平均密度': '3.34 g/cm³', '表面重力': '1.62 m/s²', '逃逸速度': '2.38 km/s', '几何反照率': '0.12', '太阳辐照度': '1361 W/m²', '外逸层密度': '~10⁴ 粒子/cm³', '磁场': '局部地壳剩磁', '主要任务': 'Apollo / LRO / LADEE' },
  '火星': { '日心距': '1.524 AU', '轨道偏心率': '0.0934', '轨道倾角': '1.85°', '公转周期': '686.98 地球日', '自转周期': '24.62 h（1 Sol）', '轴倾角': '25.19°', '平均密度': '3.93 g/cm³', '表面重力': '3.71 m/s²', '逃逸速度': '5.03 km/s', '几何反照率': '0.170', '邦德反照率': '0.25', '太阳辐照度': '590 W/m²', '黑体平衡温度': '210 K', '平均分子量': '43.34 g/mol', '大气标高': '11.1 km', '磁场': '地壳剩磁（无全球偶极）', '主要任务': 'Viking / Curiosity / Perseverance' },
  '木卫一': { '日心距': '5.20 AU（木星系）', '轨道偏心率': '0.0041', '公转周期': '1.769 地球日', '自转周期': '潮汐锁定', '平均密度': '3.53 g/cm³', '表面重力': '1.80 m/s²', '逃逸速度': '2.56 km/s', '几何反照率': '0.62', '太阳辐照度': '50.5 W/m²', 'SO₂ 大气压': '~10⁻⁹ bar', '火山羽流高度': '可达 500 km', '磁环境': '木星强磁层（辐射带）', '主要任务': 'Voyager / Galileo / Juno' },
  '木星': { '日心距': '5.203 AU', '轨道偏心率': '0.0489', '轨道倾角': '1.30°', '公转周期': '11.86 地球年', '自转周期': '9.925 h（System III）', '轴倾角': '3.13°', '平均密度': '1.33 g/cm³', '表面重力': '24.79 m/s²（1 bar）', '逃逸速度': '59.5 km/s', '几何反照率': '0.538', '邦德反照率': '0.503', '太阳辐照度': '50.5 W/m²', '黑体平衡温度': '110 K', '平均分子量': '2.22 g/mol', '大气标高': '27 km', '磁场': '赤道 ~4.3 G（约 20000× 地球）', '主要任务': 'Voyager / Galileo / Juno' },
  '土星': { '日心距': '9.537 AU', '轨道偏心率': '0.0565', '轨道倾角': '2.49°', '公转周期': '29.45 地球年', '自转周期': '10.55 h', '轴倾角': '26.73°', '平均密度': '0.69 g/cm³', '表面重力': '10.44 m/s²（1 bar）', '逃逸速度': '35.5 km/s', '几何反照率': '0.499', '邦德反照率': '0.342', '太阳辐照度': '14.8 W/m²', '黑体平衡温度': '81 K', '平均分子量': '2.14 g/mol', '大气标高': '59.5 km', '磁场': '赤道 ~0.2 G', '主要任务': 'Voyager / Cassini' },
  '土卫六': { '日心距': '9.537 AU（土星系）', '轨道偏心率': '0.0288', '公转周期': '15.945 地球日', '自转周期': '潮汐锁定', '平均密度': '1.88 g/cm³', '表面重力': '1.35 m/s²', '逃逸速度': '2.64 km/s', '太阳辐照度': '14.8 W/m²', '表面温度': '93.7 K', '平均分子量': '~28.6 g/mol', '大气标高': '~21 km', '甲烷相对湿度': '接近饱和', '湖泊成分': '液态 CH₄ / C₂H₆', '主要任务': 'Cassini–Huygens' },
  '天王星': { '日心距': '19.19 AU', '轨道偏心率': '0.0457', '轨道倾角': '0.77°', '公转周期': '84.02 地球年', '自转周期': '17.24 h（逆行）', '轴倾角': '97.77°', '平均密度': '1.27 g/cm³', '表面重力': '8.69 m/s²（1 bar）', '逃逸速度': '21.3 km/s', '几何反照率': '0.51', '邦德反照率': '0.30', '太阳辐照度': '3.7 W/m²', '黑体平衡温度': '58 K', '甲烷体积分数': '2.3%', '最低记录温度': '49 K（-224°C）', '主要任务': 'Voyager 2（1986）' },
  '海王星': { '日心距': '30.07 AU', '轨道偏心率': '0.0113', '轨道倾角': '1.77°', '公转周期': '164.8 地球年', '自转周期': '16.11 h', '轴倾角': '28.32°', '平均密度': '1.64 g/cm³', '表面重力': '11.15 m/s²（1 bar）', '逃逸速度': '23.5 km/s', '几何反照率': '0.41', '太阳辐照度': '1.5 W/m²', '黑体平衡温度': '47 K', '最大风速': '~600 m/s（2100 km/h）', '内源热/吸收太阳能': '≈2.6 倍', '主要任务': 'Voyager 2（1989）' },
  '冥王星': { '日心距': '39.48 AU', '轨道偏心率': '0.2488', '轨道倾角': '17.16°', '公转周期': '248 地球年', '自转周期': '6.387 地球日', '轴倾角': '122.5°', '平均密度': '1.86 g/cm³', '表面重力': '0.62 m/s²', '逃逸速度': '1.21 km/s', '几何反照率': '~0.6', '太阳辐照度': '0.9 W/m²', '黑体平衡温度': '44 K', '表面气压': '~10 μbar（季节变化）', '氮冰平原': '斯普特尼克平原', '主要任务': 'New Horizons（2015）' },
  '太阳': { '平均半径': '696,000 km', '质量': '1.989×10³⁰ kg（99.8% 太阳系质量）', '平均密度': '1.408 g/cm³', '表面重力': '274.0 m/s²', '逃逸速度': '617.7 km/s', '有效温度': '5778 K', '核心温度': '1.571×10⁷ K', '光度': '3.846×10²⁶ W', '光球气压': '0.868 mb', '赤道自转': '25.4 地球日', '极区自转': '36 地球日', '轴倾角': '7.25°（对黄道）', '黑子周期': '~11.4 年', '极区磁场': '1–2 G / 黑子 3000 G', '主要任务': 'SOHO / SDO / Parker Solar Probe' },
  '谷神星': { '日心距': '2.77 AU', '轨道偏心率': '0.0785', '轨道倾角': '10.59°', '公转周期': '4.60 地球年', '自转周期': '9.074 h', '直径': '~940 km', '平均密度': '2.16 g/cm³', '表面重力': '0.28 m/s²', '逃逸速度': '0.51 km/s', '几何反照率': '0.09', '太阳辐照度': '~177 W/m²', '黑体平衡温度': '~168 K', '分类': '矮行星 / 主带最大天体', '主要任务': 'Dawn（黎明号）' },
  '灶神星': { '日心距': '2.36 AU', '轨道偏心率': '0.0889', '轨道倾角': '7.14°', '公转周期': '3.63 地球年', '自转周期': '5.342 h', '平均密度': '3.46 g/cm³', '表面重力': '0.25 m/s²', '逃逸速度': '0.36 km/s', '几何反照率': '0.38', '太阳辐照度': '~244 W/m²', '表面温度范围': '-23°C ~ <-100°C', '中央峰高度': '~22 km', '陨石类比': 'HED 陨石', '主要任务': 'Dawn（黎明号）' },
  '贝努': { '日心距': '1.126 AU', '轨道偏心率': '0.2037', '轨道倾角': '6.03°', '公转周期': '1.20 地球年', '自转周期': '4.296 h', '平均直径': '~492 m', '平均密度': '1.19 g/cm³', '几何反照率': '0.046', '表面温度范围': '200–350 K（-73~77°C）', '热惯量': '~350 J·m⁻²·K⁻¹·s⁻¹/²', '光谱型': 'B 型碳质（含水硅酸盐）', '逃逸速度': '~0.0002 km/s', '主要任务': 'OSIRIS-REx（采样返回）' },
  '67P 彗星': { '半长轴': '3.463 AU', '近日点': '1.243 AU', '远日点': '5.683 AU', '轨道偏心率': '0.6410', '轨道倾角': '7.04°', '公转周期': '6.44 地球年', '自转周期': '12.404 h', '平均密度': '0.533 g/cm³', '彗核尺寸': '4.1×3.3×1.8 km', '逃逸速度': '~1 m/s', '几何反照率': '0.06', '表层温度': '90–130 K（MUPUS）', '发射率': '0.97', '热惯性': '85±35 J·m⁻²·K⁻¹·s⁻¹/²', '表层孔隙率': '30–65%', '主要任务': 'Rosetta / Philae（ESA）' },
  '哈雷彗星': { '半长轴': '17.8 AU', '近日点': '0.586 AU', '远日点': '35.1 AU', '轨道偏心率': '0.967', '轨道倾角': '162.3°（逆行）', '公转周期': '75.3 地球年', '自转周期': '~52.8 h', '彗核尺寸': '~15×8 km', '平均密度': '~0.6 g/cm³', '几何反照率': '0.04', '彗发成分': 'H₂O ~80% / CO ~10%', '下次回归': '2061 年', '主要任务': 'Giotto / Vega（1986）' },
  '主小行星带': { '日心距范围': '2–4 AU', '典型轨道': '2.8 AU', '典型公转周期': '~4.7 地球年', '太阳辐照度': '~174 W/m²', '黑体平衡温度': '~168 K', '>1 km 天体数': '约 200 万颗', '>100 km 天体数': '约 200 颗', '带内总质量': '约月球质量的 4%', '平均间距': '百万公里量级', '最大天体': '谷神星（~940 km）', '空隙结构': '柯克伍德空隙（木星共振）', '尘埃现象': '黄道光 / 尘埃带', '主要任务': 'WISE/NEOWISE / Dawn / Hayabusa' },
  '柯伊伯带': { '日心距范围': '30–55 AU', '典型距离': '45 AU', '典型公转周期': '~300 地球年', '温度范围': '30–60 K', '太阳辐照度': '~0.7 W/m²', '已编目 KBO': '>2000 颗', '>100 km 天体（估计）': '数十万颗', '总质量上限': '约地球质量的 10%', '主要成分': '水冰 / 甲烷冰 / 托林', '彗星来源': '短周期（木族）彗星', '散射盘外缘': '可延伸至 ~1000 AU', '主要任务': 'New Horizons / Hubble' },
  '奥尔特云': { '日心距范围': '2000–100000 AU', '内缘': '2000–5000 AU', '外缘': '10000–100000 AU', '估计天体数': '0.1–2 万亿颗', '表面温度': '~5–6 K', '典型轨道速度': '~0.2 km/s', '轨道周期': '数十万至百万年量级', '空间形态': '球壳（各倾角随机）', '彗星来源': '长周期彗星', '扰动机制': '银河潮汐 / 恒星掠过 / 巨分子云', '观测状态': '未被直接观测（轨道反推）', 'Voyager 1 抵达': '约 300 年后' },
  '土卫二': { '日心距': '9.537 AU（土星系）', '公转周期': '1.37 地球日', '自转周期': '潮汐锁定', '平均半径': '252 km', '平均密度': '1.61 g/cm³', '表面重力': '0.113 m/s²', '逃逸速度': '0.24 km/s', '几何反照率': '1.38（太阳系最高）', '太阳辐照度': '14.8 W/m²', '羽流速度': '300–500 m/s', '羽流成分': 'H₂O ~90% / H₂ / 盐 / 有机物', '地下海洋': '全球性液态水层', '热液证据': 'SiO₂ 纳米颗粒 / H₂', '主要任务': 'Cassini（INMS / CDA / CIRS）' },
  '国际空间站': { '轨道高度': '400–420 km（近地点 401 / 远地点 405 km）', '轨道倾角': '51.6°', '轨道周期': '92.69 分钟', '轨道速度': '7.66 km/s（27,600 km/h）', '每日绕地圈数': '约 15.5–16 圈 / 16 次日出', '运行机构': 'NASA / Roscosmos / ESA / JAXA / CSA', '总质量': '约 420,000 kg', '桁架长度': '109 m；太阳翼展 73 m', '加压容积': '916 m³', '舱内气压': '101.3 kPa（1 atm）', '舱内温度': '22–24°C', '舱内大气': 'N₂ 78% / O₂ 21%（海平面等效）', '微重力水平': '~10⁻⁶ g', '舱外向阳/背阳温度': '+200°C / -200°C', '太阳翼功率': '约 84–120 kW', '持续驻人': '自 2000 年 11 月起' },
  '中国空间站': { '轨道高度': '340–450 km（典型 ~390 km）', '轨道倾角': '41.47°（手册 41–42°）', '轨道周期': '约 90 分钟（92.2–92.3 分钟）', '轨道速度': '7.67 km/s', '基本构型': '天和 + 问天 + 梦天（T 字三舱）', '组合体质量': '约 100 吨（最大构型）', '全长 / 全宽': '~55.6 m / ~39 m', '加压容积': '340 m³（生活空间 122 m³）', '舱内温度': '19–26°C（环控设置）', '微重力水平': '10⁻³~10⁻⁴ g（残余加速度）', '姿态稳定度': '优于 0.005°/s', '对地覆盖': '南北纬 42° 以内 ~90% 人口区', '设计寿命': '不少于 10 年', '管理机构': '中国载人航天工程办公室（CMSA）' },
  '哈勃空间望远镜': { '发射日期': '1990 年 4 月 24 日（STS-31）', '轨道高度': '约 540–547 km（340 miles）', '轨道倾角': '28.5°', '轨道周期': '95–97 分钟（每日约 15 圈）', '轨道速度': '约 7.5 km/s（5 miles/s）', '主镜口径': '2.4 m（Ritchey–Chrétien）', '望远镜长度 / 质量': '13.2 m / 约 11,000 kg', '角分辨率': '~0.05 角秒', '主镜热控温度': '约 15°C（加热器 + 多层隔热）', '供电': '2 组太阳翼 + 6 组电池', '观测波段': '紫外 / 可见 / 近红外', '累计观测': '>170 万次（>1.7 M）', '维修任务': '5 次航天飞机服务任务', '运营机构': 'NASA / ESA / STScI' },
  '韦布空间望远镜': { '发射日期': '2021 年 12 月 25 日（Ariane 5）', '位置': '日地 L2，距地 150 万 km', '轨道类型': 'L2 晕轨道（约 6 个月一周）', '遮阳罩尺寸': '21.2 × 14.2 m（网球场大小）', '遮阳罩层数': '5 层 Kapton E（硅 / 镀铝涂层）', '等效防晒': '约 SPF 1,000,000', '冷侧温度': '<40 K（约 -233°C）', '光学温度': '<50 K', 'MIRI 探测器': '约 7 K（主动制冷）', '主镜': '6.5 m / 18 块镀金铍镜 / 25 m²', '观测质量': '约 6,200 kg', '太阳翼功率': '2,000 W', '最大数据率': '28 Mbps（DSN）', '通信': '深空网（堪培拉 / 马德里 / 戈德斯通）', '运营机构': 'NASA / ESA / CSA / STScI' },
  '旅行者 1 号': { '发射日期': '1977 年 9 月 5 日', '穿越日球层顶': '2012 年 8 月 25 日（约 122 AU）', '当前日心距': '约 173 AU（259 亿 km，2026 年）', '逃逸速度': '17.0 km/s（3.59 AU/年）', '单向光时': '约 24 小时（1 光日）', '星际介质密度': '~0.1 粒子/cm³（PWS 电子密度）', '等效辐射温度': '~3 K（宇宙背景量级）', 'RTG 功率': '470 W（发射）→ 约 215 W', '数据率': '160 bit/s（X 波段 8.4 GHz）', '高增益天线': '3.7 m', '在役仪器': '等离子体波子系统 (PWS) / 磁强计', '发射质量': '815 kg', '飞掠': '木星（1979）/ 土星与土卫六（1980）', '运营机构': 'NASA / JPL / 深空网' }
};
LOCATIONS.forEach(l => { l.pro = PRO[l.planet] || {}; });

const SKINS = [
  { id: 'iphone', brand: 'Apple', name: 'iPhone', sub: 'iOS 27 · 10 日', icon: 'apple', days: 10, more: '', forecastTitle: '10 日天气预报' },
  { id: 'ipad', brand: 'Apple', name: 'iPad', sub: 'iPadOS 27 · 10 日', icon: 'ipad', days: 10, more: '', forecastTitle: '10 日天气预报' },
  { id: 'xiaomi', brand: '小米', name: '小米 / Redmi', sub: 'HyperOS 3 · 15 日', icon: 'mi', days: 15, more: '查看近15日天气', forecastTitle: '未来 15 天' },
  { id: 'honor', brand: '荣耀', name: '荣耀 / HONOR', sub: 'MagicOS 10 · 15 日', icon: 'honor', days: 15, more: '查看未来 15 天天气', forecastTitle: '多天预报（15 日）' },
  { id: 'vivo', brand: 'vivo', name: 'vivo / iQOO', sub: 'OriginOS 6 · 15 日', icon: 'vivo', days: 15, more: '查看更多天气', forecastTitle: '未来 15 天' },
  { id: 'oppo', brand: 'OPPO', name: 'OPPO / 一加', sub: 'ColorOS 16 · 15 日', icon: 'oppo', days: 15, more: '查看近 15 天天气', forecastTitle: '未来 15 天天气' },
  { id: 'samsung', brand: 'Samsung', name: 'Samsung', sub: 'One UI 8.5 · 10 日', icon: 'samsung', days: 10, more: '', forecastTitle: '每周天气预报（10 日）' }
];

const WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const DAY_LABEL = ['今天', '明天', '后天'];
function dayLabel(i, baseDow) {
  if (i < 3) return DAY_LABEL[i];
  return WEEK[(baseDow + i) % 7];
}

/* ---------- 分类与排序 ----------
   分组按太阳系结构从内到外编排，组内按日心距由近及远。
   CATALOG 每项 = [分组, 日心距(AU，排序权重), 列表展示的距离文案]。
   ----------------------------------------------------------------------------- */
const GROUP_ORDER = ['太阳', '类地行星与月球', '气态与冰巨星', '卫星与矮行星', '小天体与彗星', '太阳系区域', '人造航天器'];
const GROUP_HINT = {
  '太阳': '恒星与日冕', '类地行星与月球': '岩石天体', '气态与冰巨星': '巨行星云顶',
  '卫星与矮行星': '卫星 / 矮行星', '小天体与彗星': '小行星 / 彗核', '太阳系区域': '带与云', '人造航天器': '空间站 / 望远镜 / 探测器'
};
const CATALOG = {
  'sun-photosphere':      ['太阳', 0, '恒星本体'],
  'sun-corona':           ['太阳', 0.01, '日冕 · 0.01 AU 内'],
  'mercury-caloris':      ['类地行星与月球', 0.387, '0.39 AU'],
  'venus-maxwell':        ['类地行星与月球', 0.723, '0.72 AU'],
  'venus-aphrodite':      ['类地行星与月球', 0.7231, '0.72 AU'],
  'moon-shackleton':      ['类地行星与月球', 1.0, '1.00 AU（地月系）'],
  'mars-jezero':          ['类地行星与月球', 1.524, '1.52 AU'],
  'mars-gale':            ['类地行星与月球', 1.5241, '1.52 AU'],
  'jupiter-grs':          ['气态与冰巨星', 5.203, '5.20 AU'],
  'saturn-hexagon':       ['气态与冰巨星', 9.537, '9.54 AU'],
  'uranus-cloud':         ['气态与冰巨星', 19.19, '19.19 AU'],
  'neptune-darkspot':     ['气态与冰巨星', 30.07, '30.07 AU'],
  'ceres-occator':        ['卫星与矮行星', 2.77, '2.77 AU（主带）'],
  'io-loki':              ['卫星与矮行星', 5.20, '5.20 AU（木星系）'],
  'enceladus-plume':      ['卫星与矮行星', 9.537, '9.54 AU（土星系）'],
  'titan-kraken':         ['卫星与矮行星', 9.5371, '9.54 AU（土星系）'],
  'pluto-sputnik':        ['卫星与矮行星', 39.48, '39.48 AU'],
  'bennu-nightingale':    ['小天体与彗星', 1.126, '1.13 AU'],
  'vesta-rheasilvia':     ['小天体与彗星', 2.36, '2.36 AU'],
  'comet67p-abydos':      ['小天体与彗星', 3.463, '3.46 AU（半长轴）'],
  'halley-nucleus':       ['小天体与彗星', 17.8, '17.8 AU（半长轴）'],
  'main-belt':            ['太阳系区域', 2.8, '2–4 AU'],
  'kuiper-belt':          ['太阳系区域', 45, '30–55 AU'],
  'oort-cloud':           ['太阳系区域', 5000, '2000–100000 AU'],
  'iss-orbit':            ['人造航天器', 1.000003, 'LEO 400 km'],
  'tiangong-orbit':       ['人造航天器', 1.000004, 'LEO 390 km'],
  'hubble-orbit':         ['人造航天器', 1.000005, 'LEO 540 km'],
  'webb-l2':              ['人造航天器', 1.01, 'L2 · 150 万 km'],
  'voyager-interstellar': ['人造航天器', 173, '173 AU（星际空间）']
};
LOCATIONS.forEach(l => {
  const s = CATALOG[l.id];
  if (s) { l.group = s[0]; l.au = s[1]; l.auText = s[2]; }
});
const GROUP_INDEX = Object.fromEntries(GROUP_ORDER.map((g, i) => [g, i]));
LOCATIONS.forEach(l => { l.sortKey = (GROUP_INDEX[l.group] ?? 99) * 1e6 + (l.au ?? 0); });
LOCATIONS.sort((a, b) => a.sortKey - b.sortKey);
