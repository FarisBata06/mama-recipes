// حسابات بلا واجهة: توحيد الحروف، المكونات، مضاعفة المقادير، البدائل، المؤقت
const DIG = '٠١٢٣٤٥٦٧٨٩';
const ar = String;
// الأرقام في التطبيق كله 123، حتى لو كُتبت ١٢٣
const west = s => String(s).replace(/[٠-٩]/g, d => DIG.indexOf(d)).replace(/(\d)٫(?=\d)/g, '$1.');
const plain = s => s.replace(/[{}~]/g, '');
// حتى لا يؤثر اختلاف الإملاء على البحث
const norm = s => plain(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ڤ/g, 'ف').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[٠-٩]/g, d => DIG.indexOf(d)).replace(/\s+/g, ' ').trim();
const same = s => s.replace(/شو?كو?لا(ته|تا|ه)?/g, 'شوكلا').replace(/دقيق(?!ه|ت)/g, 'طحين').replace(/زبده/g, 'زبد').replace(/صلصه/g, 'صوص').replace(/براوينز|براونيز/g, 'براوني').replace(/كعكه?/g, 'كيكه').replace(/بي?ا?كي?نج/g, 'بكنج');

const AZ = 'ء-يa-z';
const FIND = ING.map(([id, , p]) => [id, new RegExp(`(?<![${AZ}])(?:و|ف)?(?:ال|بال|لل|ب|ل|كال)?(?:${p})(?![${AZ}])`, 'g')]);
const ingName = id => (ING.find(i => i[0] === id) || [0, id.replace(/^x:/, '')])[1];
const prep = s => norm(s).replace(/شو?كو?لا(ته|تا|ه)?/g, 'شوكلا');
function findIngredients(text) {
  let t = prep(text); const out = [];
  for (const [id, re] of FIND) t = t.replace(re, (m, ...a) => { const pos = a.find(x => typeof x === 'number'); if (!out.some(o => o.id === id)) out.push({ id, pos }); return '#'.repeat(m.length); });
  return { found: out.sort((a, b) => a.pos - b.pos), rest: t };
}
// ما يبقى بعد حذف الأرقام ووحدات القياس، لمكونات لا نعرفها
const UNITS = /(?<![ء-ي])(كوب|كوبان|كوبين|اكواب|كاسه?|ملعقه|ملاعق|كبيره?|صغيره?|طعام|شاي|م|ص|ك|غ|غم|غرام|جرام|كيلو|كغ|مل|لتر|حبه|حبات|حبتان|علبه|باكيت|كيس|رشه|قليل|نصف|ربع|ثلث|من|مع|حسب|الرغبه|طازج|طازه|مفروم|مقطع|ناعم|عصير|برش|مبشور|قشرها?|باقه|فصوص?|قطع|قطعه)(?![ء-ي])/g;
const leftover = t => t.replace(/#+/g, ' ').replace(/[\d.,،٫\[\]\/()"«»:+\-ـ]/g, ' ').replace(UNITS, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(w => w.length > 2).slice(0, 2).join(' ');

// مكونات الوصفة: كل عنصر قائمة يكفي واحد منها («جوز أو بندق»)
function needs(r) {
  const out = [], add = g => { if (g.length && !g.some(x => ALWAYS.has(x)) && !out.some(o => o.join() === g.join())) out.push(g); };
  for (const p of r.parts) {
    if (/^(أو|ممكن|اختياري|للتزيين)/.test(p.h || '')) continue;
    const list = p.t === 'i' ? p.x : p.t === 's' ? p.x.filter(x => /^(علبه|باكيت) /.test(norm(x))) : [];
    for (const line of list) {
      if (/^~~.*~~$/.test(line) || /للزينة|للتزيين|اختياري|حسب الرغبة/.test(line)) continue;
      for (const seg of line.split(/\s\+\s|\+/)) {
        const { found, rest } = findIngredients(seg), ids = found.map(f => f.id);
        if (!ids.length) { const x = leftover(rest); if (x) add(['x:' + x]); }
        else if (/(?<![ء-ي])او(?![ء-ي])/.test(norm(seg))) add([...new Set(ids)]);
        else ids.forEach(i => add([i]));
      }
    }
  }
  for (const id of (RECIPES.find(b => b.id === r.id) || {}).also || []) add([id]);
  return out.filter(g => g.length === 1 || !out.some(o => o.length === 1 && g.includes(o[0]))); // واحد منها مطلوب أصلاً
}
const has = (have, id) => have.includes(id) || (id.startsWith('x:') && have.some(h => h.startsWith('x:') && (h.includes(id.slice(2)) || id.includes(h.slice(2)))));
const needCache = new WeakMap();
const needOf = r => { if (!needCache.has(r)) needCache.set(r, needs(r)); return needCache.get(r); };
const missing = (r, have) => needOf(r).filter(g => !g.some(id => has(have, id)));
function parseHave(text) {
  const out = [];
  for (const piece of text.split(/[،,؛;\n+]+/)) {
    const { found, rest } = findIngredients(piece);
    if (found.length) out.push(...found.map(f => f.id)); else { const x = leftover(rest); if (x) out.push('x:' + x); }
  }
  return [...new Set(out)];
}

// مضاعفة المقادير: السطر الذي يبدأ برقم تتغير أرقامه، وغيره نضع قبله «٢ ×»
const NICE = [[0, ''], [1 / 8, '[1/8]'], [1 / 6, '[1/6]'], [1 / 4, '[1/4]'], [1 / 3, '[1/3]'], [3 / 8, '[3/8]'], [1 / 2, '[1/2]'], [5 / 8, '[5/8]'], [2 / 3, '[2/3]'], [3 / 4, '[3/4]'], [7 / 8, '[7/8]'], [1, '']];
function niceNumber(n) {
  if (n >= 20) return ar(Math.round(n));
  let w = Math.floor(n + 1e-9); const best = NICE.reduce((a, b) => Math.abs(b[0] - (n - w)) < Math.abs(a[0] - (n - w)) ? b : a);
  if (best[0] === 1) w++;
  return (w ? ar(w) : '') + best[1] || ar(0);
}
function scaleLine(line, k) {
  line = west(line);
  if (k === 1 || /^~~/.test(line)) return line;
  const times = k === .5 ? 'نصف ' : ar(k) + ' × ';
  return line.replace(/كوبان|كوبين/g, '2 كوب').replace(/بيضتان|بيضتين/g, '2 بيضة').split(/(\s*\+\s*)/).map((seg, i) => {
    if (i % 2 || !seg.trim()) return seg;
    if (!/^[({\s]*[\d\[]/.test(seg)) return times + seg;
    return seg.replace(/(\d+)(?:\.(\d+))?(\[(\d)\/(\d)\])?|\[(\d)\/(\d)\]/g, (m, w, dec, mix, a, b, c, d) => {
      const v = w ? +w + (dec ? dec / 10 ** dec.length : 0) + (mix ? a / b : 0) : c / d;
      return niceNumber(v * k);
    }).replace(/\(كوب\)/g, `(${times}كوب)`);
  }).join('');
}

// الكسور في صندوق الكتابة: ½ بدل [1/2]
const FR = { '1/2': '½', '1/4': '¼', '3/4': '¾', '1/3': '⅓', '2/3': '⅔', '1/8': '⅛', '3/8': '⅜', '5/8': '⅝', '7/8': '⅞', '1/6': '⅙' };
const soft = s => west(s).replace(/\[(\d\/\d)\]/g, (m, f) => FR[f] || m).replace(/[{}]/g, '');
const hard = s => west(s).replace(/[½¼¾⅓⅔⅛⅜⅝⅞⅙]/g, c => `[${Object.keys(FR).find(k => FR[k] === c)}]`)
  .replace(/(?<![\d٠-٩\/\[])([\d٠-٩])\s?\/\s?([\d٠-٩])(?![\d٠-٩\/\]])/g, (_, a, b) => `[${norm(a)}/${norm(b)}]`)
  .replace(/\[\d\/\d\]|(\d+)\.(\d+)|\d+/g, (m, a, b) => m[0] === '[' ? m : a ? `${a}.${b}` : ar(m));

// الوقت المكتوب في الخطوة بالدقائق
function minutesIn(s) {
  const t = norm(s).replace(/\[(\d)\/(\d)\]/g, (_, a, b) => a / b).replace(/٫/g, '.');
  let m;
  if (m = t.match(/(\d+(?:\.\d+)?)\s*(?:ـ|-|الي|او)?\s*(?:\d+\s*)?(?:دقيقه|دقايق|د\.|د(?![ء-ي]))/)) return +m[1];
  if (/دقيقتين|دقيقتان/.test(t)) return 2;
  if (/نصف ساعه/.test(t)) return 30;
  if (/ربع ساعه/.test(t)) return 15;
  if (m = t.match(/(\d+(?:\.\d+)?)?\s*ساع(ه|ات|تين|تان)(?: و(نصف|ربع))?/)) return ((m[1] ? +m[1] : /تين|تان/.test(m[2]) ? 2 : 1) + (m[3] === 'نصف' ? .5 : m[3] === 'ربع' ? .25 : 0)) * 60;
  return 0;
}

// سؤال عن بديل: أي مكوّن نريد استبداله، وبماذا
function answerSub(q) {
  const t = prep(q), ids = findIngredients(q).found; if (!ids.length) return null;
  let from = ids[0], to = ids[1];
  const swap = t.search(/استبد|ابدل|بدلت|نبدل|replace|substitute/), instead = t.search(/(?<!است)(بدل|بدال|عوض|مكان|بديل|instead)/);
  const at = swap >= 0 ? swap : instead;
  if (at >= 0) { from = ids.find(i => i.pos > at) || ids[0]; to = ids.find(i => i !== from); }
  const s = SUBS[from.id];
  return { from: from.id, to: to && to.id, entry: s || null, match: s && to ? s[1].find(o => o[0] === to.id) || null : null };
}

// ---------- تحويل الأكواب والملاعق والغرامات ----------
const ML = { cup: 240, tbsp: 15, tsp: 5, ml: 1, l: 1000 }, GR = { g: 1, kg: 1000, oz: 28.35 };
const toMl = (n, u, id) => ML[u] ? n * ML[u] : CUP_G[id] ? n * GR[u] / CUP_G[id] * 240 : null;
const toG = (n, u, id) => GR[u] ? n * GR[u] : CUP_G[id] ? n * ML[u] / 240 * CUP_G[id] : null;
const WORDS = { cup: ['كوب', 'كوبان', 'أكواب', 'كوب'], tbsp: ['ملعقة كبيرة', 'ملعقتان كبيرتان', 'ملاعق كبيرة', 'ملعقة كبيرة'], tsp: ['ملعقة صغيرة', 'ملعقتان صغيرتان', 'ملاعق صغيرة', 'ملعقة صغيرة'] };
function amount(n, u) {
  const w = WORDS[u], near = Math.round(n);
  if (Math.abs(n - near) < .01) return near === 1 ? w[0] : near === 2 ? w[1] : `${ar(near)} ${near < 11 ? w[2] : w[3]}`;
  return niceNumber(n) + ' ' + w[3];
}
const grams = n => { const v = n >= 100 ? Math.round(n / 5) * 5 : n >= 10 ? Math.round(n) : Math.max(.5, Math.round(n * 2) / 2); return ar(v); };
// أقرب قياس يمكن كيله فعلاً بالأكواب والملاعق
function spoons(ml) {
  if (ml < 13) { const t = Math.max(.125, ml < 1 ? Math.round(ml / 5 * 8) / 8 : Math.round(ml / 5 * 4) / 4); return amount(t, 'tsp'); }
  if (ml < 56) return amount(Math.round(ml / 15 * 2) / 2, 'tbsp');
  const c = ml / 240, whole = Math.floor(c + .02), cuts = [0, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 1];
  const best = cuts.reduce((a, b) => Math.abs(whole + b - c) < Math.abs(whole + a - c) ? b : a);
  if (Math.abs(whole + best - c) * 240 <= Math.max(4, ml * .045)) return amount(whole + best, 'cup');
  const low = cuts.filter(x => whole + x <= c).pop(), rest = Math.round((c - whole - low) * 16 * 2) / 2;
  return rest ? `${amount(whole + low, 'cup')} + ${amount(rest, 'tbsp')}` : amount(whole + low, 'cup');
}
function parseNum(text) {
  const t = norm(hard(String(text).replace(/(\d|[٠-٩])[,،](?=\d|[٠-٩])/g, '$1.'))).replace(/٫/g, '.').replace(/\s/g, ''), m = t.match(/^(\d+(?:\.\d+)?)?(?:\[(\d)\/(\d)\])?$/);
  const n = m && t && (m[3] !== '0') ? +(m[1] || 0) + (m[2] ? m[2] / m[3] : 0) : 0;
  return n > 0 && n <= 100000 ? n : 0;
}
const PART = { 'نصف': .5, 'ربع': .25, 'ثلث': 1 / 3, 'ثلثين': 2 / 3, 'ثلثا': 2 / 3 };
const QTY = new RegExp('(?<![ء-ي\\d.٫\\]])و?(?:(\\d+(?:[.٫]\\d+)?)?\\s*(?:\\[(\\d)/(\\d)\\])?|(نصف|ربع|ثلثين|ثلثا|ثلث))\\s*(?:'
  + '(كوبان|كوبين|كوب|اكواب)|((?:ملعقتان|ملعقتين|ملعقه|ملاعق|م)\\.?\\s*(?:كبيرتان|كبيرتين|كبيره|طعام|ك))|((?:ملعقتان|ملعقتين|ملعقه|ملاعق|م)\\.?\\s*(?:صغيرتان|صغيرتين|صغيره|شاي|ص))|(غرام|جرام|غم|غ|جم)|(كيلو(?:غرام)?|كغم?)|(مل)|(لتر|ليتر))(?![ء-ي])(?:\\s+و\\s?(نصف|ربع|ثلث))?', 'g');
const KINDS = ['cup', 'tbsp', 'tsp', 'g', 'kg', 'ml', 'l'];
// ما يعادل سطر المقادير: to = "g" غرام، "cup" أكواب وملاعق. لا نخمّن: إن لم يكن السطر واضحاً لا نكتب شيئاً.
function convertLine(line, k, to) {
  if (!to || /^~~/.test(line)) return '';
  const out = [], segs = line.split('+'), name = id => segs.length > 1 && id ? ' ' + ingName(id) : '';
  for (const seg of segs) {
    const t = norm(seg).replace(/\[(\d)\/(\d)\]\s*و\s*(\d+)(?=\s)/g, '$3[$1/$2]'); if (/(?<![ء-ي])الا(?![ء-ي])/.test(t)) continue;
    const all = [...t.matchAll(QTY)]; if (all.length !== 1) continue;
    const m = all[0], u = KINDS[m.slice(5, 12).findIndex(Boolean)], weighed = !['cup', 'tbsp', 'tsp'].includes(u);
    if (weighed === (to === 'g') || /\d\s*[-ـ]\s*$/.test(t.slice(0, m.index))) continue;
    const found = findIngredients(seg).found[0], id = found && found.id;
    let n = m[4] ? PART[m[4]] : m[1] || m[2] ? +(m[1] || '0').replace('٫', '.') + (m[2] ? m[2] / m[3] : 0) : /تان|تين|كوبان|كوبين/.test(m[0]) ? 2 : 1;
    n = (n + (m[12] ? PART[m[12]] : 0)) * k;
    if (to === 'g') { if (LIQUID.has(id)) out.push(grams(toMl(n, u)) + ' مل' + name(id)); else if (CUP_G[id]) out.push(grams(toG(n, u, id)) + ' غ' + name(id)); }
    else { const ml = toMl(n, u, id); if (ml) out.push(spoons(ml) + name(id)); }
  }
  return out.join(' + ');
}
// «م.» وحدها لا تبيّن إن كانت الملعقة كبيرة أو صغيرة
const vagueSpoon = line => !/^~~/.test(line) && /(?<![ء-ي])م\.?(?!\s*\.?\s*(ك|ص|طعام|شاي|كبيره|صغيره)(?![ء-ي]))(?![ء-ي])/.test(norm(line));
