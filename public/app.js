{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const frac = (a, b) => `<span class="f"><i>${ar(a)}</i><i>${ar(b)}</i></span>`;
const fmt = s => esc(west(s)).replace(/(\d+(?:\.\d+)?°)/g, '<bdi dir="ltr">$1</bdi>').replace(/(\d+)\[(\d)\/(\d)\]/g, (_, n, a, b) => `<span class="mix">${n}${frac(a, b)}</span>`).replace(/\[(\d)\/(\d)\]/g, (_, a, b) => frac(a, b)).replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/\{(.+?)\}/g, '<mark>$1</mark>');
const ICONS = {
cakes:'<path d="M8 50h48v6H8z" fill="#ffc933"/><path d="M12 28h40v22H12z" fill="#7a3a20"/><path d="M12 36h40v5H12z" fill="#fff3c9"/><path d="M10 28q0-8 8-8h28q8 0 8 8v5q-4 5-8 0-4 6-9 0-5 7-10 0-5 6-9 0-4 5-8 0z" fill="#ffb3c8"/><circle cx="32" cy="14" r="6" fill="#e8265c"/><path d="M33 9q1-5 6-6" stroke="#4d8a2c" stroke-width="2.500" fill="none"/>',
sweets:'<path d="M8 32h48l-7 20q-1 3-4 3H19q-3 0-4-3z" fill="#e0a04a"/><path d="M18 34l4 20M32 34v20M46 34l-4 20" stroke="#b9772a" stroke-width="2.500"/><path d="M6 31q0-5 5-5h42q5 0 5 5t-5 5H11q-5 0-5-5z" fill="#f2bd6b"/><path d="M13 26q3-12 19-12t19 12z" fill="#6b2f1a"/><circle cx="24" cy="18" r="5" fill="#e8265c"/><circle cx="38" cy="16" r="5" fill="#e8265c"/>',
pastries:'<circle cx="32" cy="33" r="24" fill="#e0a04a"/><circle cx="32" cy="33" r="20" fill="#f6cf8b"/><path d="M32 33q4-3 5 2t-6 6-10-7 9-12 16 9-9 18" fill="none" stroke="#8a4a1c" stroke-width="4" stroke-linecap="round"/>',
healthy:'<path d="M32 20c-5-6-22-5-22 14 0 12 9 24 16 24 3 0 4-1 6-1s3 1 6 1c7 0 16-12 16-24 0-19-17-20-22-14z" fill="#5fae45"/><path d="M44 16.500c6 2 10 8 10 17.500 0 12-9 24-16 24-2 0-3-.5-4-.8 10-6 16-24 10-40.700z" fill="#468a31"/><path d="M32 21q-1-8 2-14" stroke="#6b2f1a" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M35 13q3-9 15-8-2 10-15 8z" fill="#8fd06a"/><path d="M17 33q0-7 6-8" stroke="#d6f2c6" stroke-width="3.500" fill="none" stroke-linecap="round"/>',
cooking:'<path d="M10 28h44v20q0 8-8 8H18q-8 0-8-8z" fill="#d8452e"/><path d="M42 28h12v20q0 8-8 8h-4z" fill="#ad3220"/><path d="M3 32h8v8H7q-4 0-4-4zM53 32h8v4q0 4-4 4h-4z" fill="#7c2315"/><path d="M8 22h48v7H8z" fill="#f2efe9"/><path d="M14 22q2-10 18-10t18 10z" fill="#d9d3c8"/><circle cx="32" cy="10" r="4" fill="#7c2315"/>',
soup:'<path d="M22 20q-4-5 0-9t0-8M33 20q-4-5 0-9t0-8M44 20q-4-5 0-9t0-8" stroke="#b9a79c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M6 32h52q0 24-20 24H26Q6 56 6 32z" fill="#2f7fb8"/><path d="M44 32h14q0 24-20 24h-4q10-6 10-24z" fill="#236492"/><ellipse cx="32" cy="32" rx="26" ry="7" fill="#f5f1ea"/><ellipse cx="32" cy="32" rx="21" ry="4.600" fill="#f08a24"/><circle cx="25" cy="32" r="2" fill="#3f8a34"/><circle cx="38" cy="31" r="2" fill="#3f8a34"/>'};
const pic = c => `<svg class="pic" viewBox="0 0 64 64" aria-hidden="true">${ICONS[c] || ''}</svg>`;
const ico = (d, c = '') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const HEART = ico('M12 20.5C5 15.5 3 12 3 8.700 3 6 5 4 7.500 4 9.400 4 11 5 12 6.700 13 5 14.600 4 16.500 4 19 4 21 6 21 8.700 21 12 19 15.500 12 20.500z', 'h');
const CART = ico('M3 4h3l2.500 11h9.500l2.500-8H7M9.500 19.500v.1M17 19.500v.1'),
  POT = ico('M4 10h16v7q0 3-3 3H7q-3 0-3-3zM2 10h20M9 6V3M15 6V3'), CAM = ico('M3 8h4l2-3h6l2 3h4v11H3zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z'), X = ico('M6 6l12 12M18 6L6 18'), CLOCK = ico('M12 21a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 8v5l3 2M9 1.500h6');
const SCALE = ico('M12 4v16M7 20h10M4 7h16M6.500 7l-3.500 7h7zM17.500 7l-3.500 7h7z');
const BACK = `<button class="back" data-do="back">${ico('M9 5l7 7-7 7')}رجوع</button>`;
const empty = (p, text) => `<div class="empty">${p}<p>${text}</p></div>`;
const count = n => n === 0 ? 'قريباً' : n === 1 ? 'وصفة واحدة' : n === 2 ? 'وصفتان' : ar(n) + (n < 11 ? ' وصفات' : ' وصفة');
const catName = id => (CATEGORIES.find(c => c.id === id) || { name: '' }).name;

// ---------- الوصفات: وصفات الدفتر + ما أضيف أو عُدّل ----------
let over = load('mama-data', {}), pend = load('mama-pend', []), pendPics = load('mama-pend-pics', []);
let BOOK = [], idx = [], cloud = 'phone';
const tidy = r => ({ ...r, title: west(r.title), sub: west(r.sub || ''), check: (r.check || []).map(west), parts: r.parts.map(p => ({ ...p, h: west(p.h || ''), x: p.x.map(west) })) });
function rebuild() {
  const base = RECIPES.map(r => over[r.id] || r), extra = Object.values(over).filter(r => !RECIPES.some(b => b.id === r.id)).sort((a, b) => a.at - b.at);
  BOOK = [...base, ...extra].filter(r => !r.del).map(tidy);
  idx = BOOK.map(r => { const t = norm([r.title, r.sub || '', r.keys || ''].join(' ')), b = norm(r.parts.flatMap(p => [p.h || '', ...p.x]).join(' ')); return { r, t: t + ' ' + same(t), b: b + ' ' + same(b) }; });
}
const byId = id => BOOK.find(r => r.id === id);
const strip = r => { const { prev, ...x } = r; return x; };
function store(r) {
  const old = over[r.id] || RECIPES.find(b => b.id === r.id);
  const rec = { ...strip(r), at: Math.max(Date.now(), ((old && old.at) || 0) + 1) };
  if (old) rec.prev = strip(old);
  over[r.id] = rec; if (!pend.includes(r.id)) pend.push(r.id);
  const ok = save('mama-data', over); save('mama-pend', pend); rebuild(); sync();
  return ok;
}

// ---------- الحفظ على الخادم حتى تظهر الوصفات على كل الهواتف ----------
let syncing = false, again = false;
async function sync() {
  if (syncing) { again = true; return; }
  syncing = true;
  try {
    const res = await fetch('api/data', { cache: 'no-store' });
    if (res.status === 401 && /vercel\.app$/.test(location.hostname)) { cloud = 'login'; return; }
    const d = await res.json();
    if (!d.store) { cloud = 'phone'; return; }
    for (const id of [...pendPics]) {
      const b = await photoBlob(id);
      if (b) { const r = await fetch('api/photo?id=' + id, { method: 'POST', body: b, headers: { 'content-type': 'image/jpeg' } }); if (!r.ok) throw 0; }
      pendPics = pendPics.filter(x => x !== id); save('mama-pend-pics', pendPics);
    }
    let changed = false;
    for (const id of [...pend]) {
      const mine = over[id], r = await fetch('api/data', { method: 'POST', body: JSON.stringify(strip(mine)), headers: { 'content-type': 'application/json' } });
      if (!r.ok) throw 0;
      const { recipe } = await r.json(); d.recipes[id] = recipe;
      if (over[id].at === mine.at) pend = pend.filter(x => x !== id);
      save('mama-pend', pend);
    }
    for (const [id, r] of Object.entries(d.recipes)) if (!pend.includes(id) && (!over[id] || over[id].at !== r.at)) { over[id] = r; changed = true; }
    cloud = 'all';
    if (changed) { save('mama-data', over); rebuild(); if (!draft && !/^#k-/.test(location.hash) && !document.activeElement.matches('input,textarea')) route(true); }
  } catch { cloud = 'wait'; }
  finally { syncing = false; if ($('cloud')) $('cloud').textContent = cloudText(); if (again) { again = false; sync(); } }
}
const cloudText = () => ({ all: 'كل الوصفات محفوظة وتظهر على كل الهواتف.', phone: 'الوصفات الجديدة محفوظة على هذا الهاتف فقط.', wait: pend.length ? 'لا يوجد اتصال. التعديلات محفوظة هنا، وسنرسلها عندما يعود الإنترنت.' : 'لا يوجد اتصال الآن.', login: 'أغلقي التطبيق وافتحيه، ثم اكتبي كلمة السر من جديد.' }[cloud]);

// ---------- الصور ----------
const mem = {}, photoURL = id => id.startsWith('u-') ? mem[id] ? mem[id].url : 'api/photo?id=' + id : `pages/${id}.jpg`;
async function photoBlob(id) {
  if (mem[id]) return mem[id].blob;
  try { const m = await caches.match('/api/photo?id=' + id); return m ? await m.blob() : null; } catch { return null; }
}
async function shrink(file) {
  const url = URL.createObjectURL(file), img = new Image(); img.src = url;
  try { await img.decode(); } finally { setTimeout(() => URL.revokeObjectURL(url), 2000); }
  const k = Math.min(1, 1700 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/jpeg', .82));
}
async function addPhotos(files) {
  const d = draft; let bad = 0;
  for (const f of files) {
    try {
      const blob = await shrink(f), id = 'u-' + uid(); mem[id] = { blob, url: URL.createObjectURL(blob) };
      try { await (await caches.open('mama-photos')).put('/api/photo?id=' + id, new Response(blob, { headers: { 'content-type': 'image/jpeg' } })); } catch {}
      d.pages.push(id);
    } catch { bad++; }
  }
  if (draft !== d) return;
  keepDraft(); drawEditor(); if (bad) toast('لم نستطع فتح الصورة. جرّبي صورة أخرى.');
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// ---------- رسائل ومؤقت ----------
let toastTimer, undo, toastAt = 0;
function toast(text, label, fn) {
  clearTimeout(toastTimer); undo = fn; toastAt = Date.now();
  $('toast').innerHTML = `<div><span>${esc(text)}</span>${fn ? `<button data-do="undo">${label}</button>` : ''}</div>`;
  toastTimer = setTimeout(() => $('toast').innerHTML = '', fn ? 9000 : 4500);
}
let timer = load('mama-timer', null), sound, rang = false;
function beep() { if (!sound) return; for (const t of [0, .3, .6]) { const o = sound.createOscillator(), g = sound.createGain(); o.frequency.value = 880; g.gain.value = .25; o.connect(g).connect(sound.destination); o.start(sound.currentTime + t); o.stop(sound.currentTime + t + .18); } }
function tick() {
  const el = $('timer'); el.hidden = !timer; if (!timer) return;
  const s = Math.ceil((timer.end - Date.now()) / 1000), done = s <= 0; el.classList.toggle('done', done);
  if (done) { if (!rang || s % 3 === 0) { beep(); navigator.vibrate && navigator.vibrate([300, 150, 300]); } rang = true; }
  const h = Math.floor(s / 3600), z = n => ar(String(n).padStart(2, '0')), text = done ? 'انتهى الوقت!' : (h ? ar(h) + ':' : '') + z(Math.floor(s / 60) % 60) + ':' + z(s % 60);
  if (!el.firstChild) el.innerHTML = '<span></span><b></b><button data-do="stop">إيقاف</button>';
  el.children[0].textContent = timer.label; el.children[1].textContent = text;
}
setInterval(tick, 1000);
let lock; const awake = async on => { try { if (on) lock = await navigator.wakeLock.request('screen'); else if (lock) { lock.release(); lock = null; } } catch {} };

// ---------- الشاشات ----------
let fav = load('mama-fav', []), recent = load('mama-recent', []), shop = load('mama-shop', []), have = load('mama-have', []);
let unit = load('mama-unit', '');
const scale = {}, ticks = {};
const hit = (w, s) => { const a = w.replace(/^ال(?=..)/, ''); return s.includes(a) || s.includes(same(a)); };
const list = (a, showCat) => `<ul class="list">${a.map(r => { const sub = r.sub ? fmt(r.sub) : showCat ? catName(r.cat) : ''; return `<li><a href="#r-${r.id}"><b>${fmt(r.title)}</b>${sub ? `<span>${sub}</span>` : ''}</a><button class="heart" data-do="fav" data-v="${r.id}" aria-pressed="${fav.includes(r.id)}" aria-label="المفضلة: ${esc(plain(r.title))}">${HEART}</button></li>`; }).join('')}</ul>`;

function home() {
  const words = norm($('q').value).split(' ').filter(Boolean);
  if (words.length) {
    const l = idx.filter(e => words.every(w => hit(w, e.t) || hit(w, e.b))).sort((a, b) => words.every(w => hit(w, b.t)) - words.every(w => hit(w, a.t))).map(e => e.r);
    $('out').innerHTML = l.length ? list(l, 1) : empty('', 'لم نجد هذه الوصفة. جرّبي كلمة أقصر.'); return;
  }
  const last = recent.map(byId).filter(Boolean).slice(0, 3);
  $('out').innerHTML = `<div class="tiles">${CATEGORIES.map((c, i, l) => `<a class="c-${c.id}${!i || (i === l.length - 1 && i % 2) ? ' wide' : ''}" href="#c-${c.id}">${pic(c.id)}<b>${c.name}</b><span>${count(BOOK.filter(r => r.cat === c.id).length)}</span></a>`).join('')}</div>
  <div class="row"><a class="btn" href="#shop">${CART}قائمة التسوّق</a><a class="btn" href="#convert">${SCALE}تحويل المقاييس</a></div>${last.length ? `<h3>آخر ما فتحتِ</h3>${list(last, 1)}` : ''}`;
}
function category(c) {
  const a = BOOK.filter(r => r.cat === c.id);
  return `<div class="bar">${BACK}</div><h2>${c.name}</h2>` + (a.length ? list(a) : empty(pic(c.id), `لا توجد وصفات في قسم «${c.name}» بعد.`)) + `<div class="row"><a class="btn" href="#add">${ico('M12 4v16M4 12h16')}إضافة وصفة إلى ${c.name}</a></div>`;
}
const favourites = () => { const a = BOOK.filter(r => fav.includes(r.id)); return '<h2>المفضلة</h2>' + (a.length ? list(a, 1) : empty('', 'اضغطي على القلب بجانب أي وصفة لتظهر هنا.')); };

const bar = (r, on) => `<div class="bar">${BACK}<button class="switch" role="switch" aria-checked="${on}" data-do="edit">السماح بالتعديل<i></i></button></div>`;
function recipe(r) {
  const k = scale[r.id] || 1, t = ticks[r.id] || (ticks[r.id] = new Set()); let n = 0;
  const hasI = r.parts.some(p => p.t === 'i'), hasS = r.parts.some(p => p.t === 's');
  return `<article>${bar(r, false)}<h2>${fmt(r.title)}</h2>${r.sub ? `<p class="sub">${fmt(r.sub)}</p>` : ''}
  <div class="row">${hasS ? `<a class="btn main" href="#k-${r.id}">${POT}ابدئي الطبخ</a>` : ''}<button class="btn" data-do="fav" data-v="${r.id}" aria-pressed="${fav.includes(r.id)}">${HEART}<span>${fav.includes(r.id) ? 'في المفضلة' : 'أضيفي للمفضلة'}</span></button></div>
  ${hasI ? `<b>الكمية</b><div class="seg">${[[.5, 'نصف'], [1, 'عادية'], [2, 'ضعف'], [3, '3 أضعاف']].map(([v, l]) => `<button data-do="scale" data-v="${v}" aria-pressed="${v === k}">${l}</button>`).join('')}</div>${k === 1 ? '' : '<p class="hint">تغيّرت أرقام المقادير فقط. الطريقة والوقت مكتوبان للكمية العادية.</p>'}${unitBar(r, k)}` : ''}
  ${r.parts.map(p => (p.h ? `<h3>${fmt(p.h)}</h3>` : '') + (p.t === 'i' ? `<ul class="ing">${p.x.map(x => `<li><label><input type="checkbox" data-tick="${n}" ${t.has(n++) ? 'checked' : ''}><span>${line(x, k)}</span></label></li>`).join('')}</ul>` : p.t === 's' ? `<ul class="steps">${p.x.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>` : `<div class="note">${p.x.map(x => `<p>${fmt(x)}</p>`).join('')}</div>`)).join('')}
  ${hasI ? `<div class="row"><button class="btn" data-do="toshop">${CART}أضيفي المقادير لقائمة التسوّق</button></div>` : ''}
  ${(r.check || []).length ? `<div class="check"><h3>للتأكد من الدفتر</h3><ul>${r.check.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></div>` : ''}
  ${(r.pages || []).length ? `<details ${hasI || hasS ? '' : 'open'}><summary>صورة الصفحة الأصلية</summary>${r.pages.map(p => `<img class="photo" loading="lazy" src="${photoURL(p)}" alt="صورة ${esc(plain(r.title))}">`).join('')}</details>` : ''}</article>`;
}

// المقدار كما في الدفتر، وتحته ما يعادله. كلام الدفتر لا يتغير أبداً.
const line = (x, k) => { const c = convertLine(x, k, unit); return fmt(scaleLine(x, k)) + (c ? ` <small class="eq">≈ ${fmt(c)}</small>` : ''); };
function unitBar(r, k) {
  const all = r.parts.filter(p => p.t === 'i').flatMap(p => p.x), can = ['g', 'cup'].filter(u => all.some(x => convertLine(x, k, u)));
  if (!can.length) return '';
  return `<b>القياس</b><div class="seg three">${[['', 'كما هي'], ['g', 'بالغرام'], ['cup', 'بالأكواب']].map(([v, l]) => `<button data-do="unit" data-v="${v}" aria-pressed="${v === unit}">${l}</button>`).join('')}</div>${!unit ? '' : !can.includes(unit) ? `<p class="hint">مقادير هذه الوصفة مكتوبة ${unit === 'g' ? 'بالغرام' : 'بالأكواب والملاعق'} من قبل.</p>` : `<p class="hint">الأرقام بعد علامة ≈ تقريبية.${unit === 'g' && all.some(vagueSpoon) ? ' كلمة «م.» وحدها لا نحوّلها، لأنها قد تكون ملعقة كبيرة أو صغيرة.' : ''}</p>`}`;
}

// وضع الطبخ: خطوة واحدة كبيرة في كل شاشة
let step = 0;
function cook(r) {
  const steps = r.parts.filter(p => p.t === 's').flatMap(p => p.x.map(x => ({ h: p.h, x }))), k = scale[r.id] || 1;
  step = Math.max(0, Math.min(step, steps.length - 1)); const s = steps[step], m = s ? minutesIn(s.x) : 0, last = step === steps.length - 1;
  if (!s) return `<div class="bar">${BACK}</div>` + empty('', 'لم تُكتب طريقة لهذه الوصفة بعد.');
  return `<div class="cook"><div><div class="bar"><button class="back" data-do="back">${X}خروج</button><b>خطوة ${ar(step + 1)} من ${ar(steps.length)}</b></div><div class="prog"><i style="width:${(step + 1) / steps.length * 100}%"></i></div></div>
  <div class="step"><p class="sub">${fmt(r.title)}${s.h && s.h !== 'الطريقة' ? ' · ' + fmt(s.h) : ''}</p><p class="big">${fmt(s.x)}</p>${m ? `<button class="btn" data-do="timer" data-v="${m}">${CLOCK}ابدئي المؤقت: ${m >= 60 && m % 60 === 0 ? (m === 60 ? 'ساعة' : m === 120 ? 'ساعتان' : ar(m / 60) + ' ساعات') : m === 90 ? 'ساعة ونصف' : m === 2 ? 'دقيقتان' : ar(m) + (m < 11 ? ' دقائق' : ' دقيقة')}</button>` : ''}
  <details><summary>المقادير</summary>${r.parts.filter(p => p.t === 'i').map(p => `${p.h ? `<b>${fmt(p.h)}</b>` : ''}<ul class="steps">${p.x.map(x => `<li>${line(x, k)}</li>`).join('')}</ul>`).join('')}</details></div>
  <div class="two"><button class="btn" data-do="prev" ${step ? '' : 'disabled'}>السابق</button><button class="btn main" data-do="${last ? 'finish' : 'next'}">${last ? 'انتهينا، بالعافية!' : 'التالي'}</button></div></div>`;
}

// ماذا أطبخ بما عندي
const need1 = n => n === 1 ? 'ينقصك شيء واحد' : n === 2 ? 'ينقصك شيئان' : 'ينقصك 3 أشياء';
const alt = g => g.map(ingName).join(' أو ');
function pantry() {
  const freq = {}; BOOK.forEach(r => needOf(r).flat().forEach(i => freq[i] = (freq[i] || 0) + 1));
  const quick = Object.keys(freq).filter(i => !i.startsWith('x:') && !have.includes(i)).sort((a, b) => freq[b] - freq[a]).slice(0, 14);
  const groups = [[], [], [], []], all = BOOK.filter(r => needOf(r).length);
  if (have.length) all.forEach(r => { const m = missing(r, have); if (m.length < 4 && m.length < needOf(r).length) groups[m.length].push([r, m]); });
  return `<h2>ماذا أطبخ بما عندي؟</h2><p class="hint">اكتبي المكونات الموجودة في بيتك، وستظهر الوصفات التي تناسبها. الماء والملح محسوبان دائماً.</p>
  <form class="ask" data-form="have"><input type="text" name="t" placeholder="مثال: بيض، طحين، سكر" aria-label="المكونات الموجودة عندك" autocomplete="off" enterkeyhint="done"><button class="btn main">أضيفي</button></form>
  ${have.length ? `<b>عندي الآن (اضغطي لحذف أي شيء)</b><div class="chips">${have.map(i => `<button aria-pressed="true" data-do="unhave" data-v="${esc(i)}" aria-label="حذف ${esc(ingName(i))}">${esc(ingName(i))} ✕</button>`).join('')}</div>` : ''}
  ${quick.length ? `<b>اضغطي على ما هو موجود</b><div class="chips">${quick.map(i => `<button data-do="have" data-v="${i}">${ingName(i)}</button>`).join('')}</div>` : ''}
  ${have.length ? `<button class="btn quiet" data-do="clearhave">امسحي الكل وابدئي من جديد</button>` : ''}
  ${groups.map((g, n) => g.length ? `<h3>${n ? need1(n) : 'تستطيعين عملها الآن'}</h3><ul class="list">${g.map(([r, m]) => `<li><a href="#r-${r.id}"><b>${fmt(r.title)}</b><span>${n ? 'ينقصك: ' + esc(m.map(alt).join('، ')) : 'كل المكونات عندك'}</span></a></li>${n ? `<li><div class="chips"><button data-do="buy" data-v="${esc(m.map(g => g[0]).join('|'))}">أضيفي الناقص للتسوّق</button>${m.flat().filter(i => SUBS[i]).slice(0, 3).map(i => `<button data-do="swapto" data-v="${i}">بديل ${ingName(i)}؟</button>`).join('')}</div></li>` : ''}`).join('')}</ul>` : '').join('')}
  ${have.length && !groups.some(g => g.length) ? empty('', 'لا توجد وصفة قريبة بعد. أضيفي مكونات أكثر.') : ''}`;
}

// البدائل
let ask = { q: '' };
function subCard() {
  if (!ask.q) return '';
  const a = answerSub(ask.q); let out = '';
  if (a && a.entry) {
    const [amount, opts, note] = a.entry, from = ingName(a.from), line = o => `<li><b>${o[1]}</b><br>${fmt(o[2])}</li>`;
    out = `<div class="card"><h3>بدل ${amount}</h3>${a.match ? `<p><b>نعم، يمكنك استخدام ${ingName(a.to)} بدل ${from}.</b></p><p>${fmt(a.match[2])}</p>${opts.length > 1 ? '<p><b>وهناك بدائل أخرى:</b></p>' : ''}` : a.to ? `<p>ليس عندنا أن ${ingName(a.to)} يصلح بدل ${from}. هذه هي البدائل المعروفة:</p>` : ''}<ul class="steps">${opts.filter(o => o !== a.match).map(line).join('')}</ul>${note ? `<p><b>انتبهي:</b> ${note}</p>` : ''}</div>`;
  } else out = `<div class="card"><p>${a ? `لا نعرف بديلاً جيداً لمكوّن «${ingName(a.from)}».` : 'لم نجد هذا المكوّن. اكتبي اسمه فقط، مثل: زبدة.'}</p></div>`;
  return out;
}
const swap = () => `<h2>بدائل المكونات</h2><p class="hint">اكتبي المكوّن الناقص، أو اسألي: هل أستطيع استبدال الزبدة بالزيت؟</p>
  <form class="ask" data-form="swap"><input type="text" name="t" value="${esc(ask.q)}" placeholder="مثال: بديل البيض" aria-label="سؤالك عن البديل" autocomplete="off" enterkeyhint="search"><button class="btn main">اسألي</button></form>
  ${subCard()}<h3>الأكثر سؤالاً</h3><div class="chips">${['egg', 'butter', 'milk', 'oil', 'sugar', 'flour', 'bakingpowder', 'vanilla', 'cocoa', 'creamcheese', 'condensed', 'qishta', 'whipcream', 'yogurt', 'honey', 'yeast', 'powdersugar', 'lemon'].map(i => `<button data-do="swapto" data-v="${i}">${ingName(i)}</button>`).join('')}</div>`;

// تحويل المقاييس: المقادير، الفرن، القالب
let conv = { n: '1', u: 'cup', i: 'flour', from: 4, to: 5, ...load('mama-conv', {}) }; conv.n = west(conv.n);
const CONV_UNITS = [['cup', 'كوب'], ['tbsp', 'ملعقة كبيرة'], ['tsp', 'ملعقة صغيرة'], ['g', 'غرام'], ['ml', 'مل'], ['oz', 'أونصة']];
const cupName = id => CUP_NAME[id] || ingName(id), CUP_IDS = Object.keys(CUP_G).sort((a, b) => cupName(a).localeCompare(cupName(b), 'ar'));
function convOut() {
  const n = parseNum(conv.n), ml = toMl(n, conv.u, conv.i), g = toG(n, conv.u, conv.i);
  if (!n) return '<p>اكتبي رقماً، مثل: 2 أو ½ أو 250</p>';
  const dec = v => ar(v >= 10 ? Math.round(v) : Math.round(v * 10) / 10);
  const rows = [['g', 'بالميزان', grams(g) + ' غرام'], ['cup', 'بالأكواب والملاعق', spoons(ml)], ['ml', 'بالمليلتر', grams(ml) + ' مل'], ['oz', 'بالأونصة', dec(g / 28.35) + ' أونصة']];
  return `<p>${niceNumber(n) && n < 20 ? fmt(niceNumber(n)) : dec(n)} ${CONV_UNITS.find(u => u[0] === conv.u)[1]} ${cupName(conv.i)} ≈</p>${rows.filter(r => r[0] !== conv.u && !(WORDS[conv.u] && r[2] === amount(n, conv.u))).map(([, l, v], i) => `<p class="res${i ? '' : ' first'}"><span>${l}</span><b>${fmt(v)}</b></p>`).join('')}`;
}
function panOut() {
  const k = PANS[conv.to][1] / PANS[conv.from][1];
  return Math.abs(k - 1) < .08 ? '<p><b>القالبان متقاربان. استخدمي المقادير نفسها.</b></p>' : `<p>اضربي كل المقادير في:</p><p class="res first"><b>${fmt(niceNumber(k))}</b></p><p class="hint">هذا لارتفاع الكيكة نفسه. ${k > 1 ? 'القالب الأكبر قد يحتاج وقتاً أطول' : 'القالب الأصغر قد ينضج أسرع'}، فافحصيها بعود خشب.</p>`;
}
const pick = (f, list, label) => `<select data-conv="${f}" aria-label="${label}">${list.map(([v, n]) => `<option value="${v}" ${String(conv[f]) === String(v) ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
const pans = PANS.map((p, i) => [i, ar(p[0]) + ' سم']);
const convert = () => `<div class="bar">${BACK}</div><h2>تحويل المقاييس</h2>
  <label class="field"><b>الكمية</b><input type="text" data-conv="n" value="${esc(conv.n)}" autocomplete="off" enterkeyhint="done"></label>
  <div class="fracs">${['½', '¼', '¾', '⅓', '⅔'].map(f => `<button data-do="convfrac" data-v="${f}">${f}</button>`).join('')}<button data-do="convfrac" data-v="">مسح</button></div>
  <div class="seg three" id="units">${CONV_UNITS.map(([v, n]) => `<button data-do="convunit" data-v="${v}" aria-pressed="${v === conv.u}">${n}</button>`).join('')}</div>
  <label class="field"><b>المكوّن</b>${pick('i', CUP_IDS.map(i => [i, cupName(i)]), 'المكوّن')}</label>
  <div class="card" id="conv-out" aria-live="polite">${convOut()}</div><p class="hint">الوزن تقريبي، لأن الطحين المضغوط في الكوب أثقل. الميزان أدق دائماً.</p>
  <h3>حرارة الفرن</h3><table><thead><tr><th>مئوية</th><th>فهرنهايت</th><th>الغاز</th><th>الفرن</th></tr></thead><tbody>${OVEN.map(([c, f, g, t]) => `<tr><td>${fmt(c + '°')}</td><td>${fmt(f + '°')}</td><td>${fmt(g)}</td><td>${t}</td></tr>`).join('')}</tbody></table><p class="hint">إذا كان الفرن بمروحة، أنقصي 20 درجة مئوية.</p>
  <h3>قالبي حجمه مختلف</h3><label class="field"><b>قالب الوصفة</b>${pick('from', pans, 'قالب الوصفة')}</label><label class="field"><b>القالب الذي عندي</b>${pick('to', pans, 'القالب الذي عندي')}</label><div class="card" id="pan-out" aria-live="polite">${panOut()}</div>
  <h3>مقاسات سريعة</h3><ul class="steps">${['الكوب = 240 مل = 16 ملعقة كبيرة', 'الملعقة الكبيرة = 3 ملاعق صغيرة = 15 مل', 'الملعقة الصغيرة = 5 مل', 'البيضة الكبيرة من دون قشر ≈ 50 غ (البياض 33 والصفار 17)', 'إصبع الزبدة الأمريكي = [1/2] كوب ≈ 113 غ', 'ظرف الخميرة الفورية (7 غ) ≈ 2[1/4] ملعقة صغيرة', 'ظرف البيكنج باودر (10 غ) ≈ ملعقتان صغيرتان'].map(x => `<li>${fmt(x)}</li>`).join('')}</ul>
  <div class="note"><p><b>كيف نقيس الطحين؟</b> نغرفه بالملعقة إلى الكوب من دون ضغط، ثم نمسح الزائد بالسكين.</p></div>`;
const reconv = () => { save('mama-conv', conv); $('conv-out').innerHTML = convOut(); $('pan-out').innerHTML = panOut(); };

// التسوّق
const shopping = () => `<div class="bar">${BACK}</div><h2>قائمة التسوّق</h2><form class="ask" data-form="shop"><input type="text" name="t" placeholder="مثال: حليب" aria-label="أضيفي شيئاً للقائمة" autocomplete="off" enterkeyhint="done"><button class="btn main">أضيفي</button></form>
  ${shop.length ? `<ul class="ing">${shop.map((s, i) => `<li><label><input type="checkbox" data-shop="${i}" ${s.ok ? 'checked' : ''}><span>${fmt(s.t)}</span></label></li>`).join('')}</ul><div class="row"><button class="btn" data-do="bought">امسحي ما اشتريته</button><button class="btn quiet" data-do="clearshop">امسحي القائمة كلها</button></div>` : empty(CART, 'القائمة فارغة. أضيفي ما تحتاجينه، أو اضغطي «أضيفي المقادير» داخل أي وصفة.')}`;
function toShop(items) { const add = items.filter(t => !shop.some(s => s.t === t && !s.ok)); shop.push(...add.map(t => ({ t }))); save('mama-shop', shop); toast(add.length ? 'أُضيفت إلى قائمة التسوّق' : 'موجودة في القائمة من قبل', 'افتحيها', () => location.hash = 'shop'); }

// الإعدادات
const opt = (k, v, name, pre = '') => `<button data-do="pref" data-k="${k}" data-v="${v}" aria-pressed="${String(prefs[k]) === String(v)}">${pre}${name}</button>`;
function options() {
  const gone = Object.values(over).filter(r => r.del);
  return `<h2>الإعدادات</h2><h3>حجم الخط</h3><div class="opts">${SIZES.map(([v, n]) => opt('size', v, `<span style="font-size:${v}px">${n}</span>`)).join('')}</div>
  <h3>شكل الخط</h3><div class="opts">${FONTS.map(([v, n, f]) => opt('font', v, `<span style='font-family:${f}'>${n}</span>`)).join('')}</div>
  <h3>سماكة الخط</h3><div class="opts">${opt('bold', '', 'عادية')}${opt('bold', '1', '<b>عريضة</b>')}</div>
  <h3>لون التطبيق</h3><div class="opts">${COLORS.map(([v, n, c]) => opt('color', v, n, `<i style="background:${c}"></i>`)).join('')}</div>
  <h3>لون الورق</h3><div class="opts">${PAPERS.map(([v, n, c]) => opt('paper', v, n, `<i style="background:${c}"></i>`)).join('')}</div><p class="hint">يظهر لون الورق في الوضع الفاتح.</p>
  <h3>الإضاءة</h3><div class="opts">${LOOKS.map(([v, n]) => opt('look', v, n)).join('')}</div>
  <h3>حفظ الوصفات</h3><p id="cloud">${cloudText()}</p>
  ${gone.length ? `<h3>وصفات محذوفة</h3><ul class="list">${gone.map(r => `<li><a><b>${fmt(r.title)}</b></a><button class="btn" style="width:auto" data-do="restore" data-v="${r.id}">استرجاع</button></li>`).join('')}</ul>` : ''}`;
}

// ---------- إضافة وتعديل ----------
let draft = null, lastCat = '';
const KIND = { i: ['المقادير', 'كل مكوّن في سطر\nمثال:\n2 كوب طحين\n3 بيضات'], s: ['الطريقة', 'كل خطوة في سطر'], n: ['ملاحظات', 'أي ملاحظة'] };
const toDraft = r => ({ id: r.id, cat: r.cat, title: soft(r.title), sub: soft(r.sub || ''), pages: [...(r.pages || [])], check: [...(r.check || [])], parts: r.parts.map(p => ({ t: p.t, h: soft(p.h || ''), text: p.x.map(soft).join('\n'), raw: p.x, rawH: p.h || '' })) });
const newDraft = () => ({ isNew: 1, id: 'n-' + uid(), cat: lastCat, title: '', sub: '', pages: [], check: [], parts: ['i', 's'].map(t => ({ t, h: KIND[t][0], text: '', raw: [], rawH: '' })) });
const keepDraft = () => { if (draft && draft.isNew) save('mama-draft', draft); };
// السطر الذي لم يتغير يبقى كما هو، حتى العلامة الصفراء
function fromDraft(d) {
  const old = d.isNew ? null : byId(d.id), back = (s, raw) => raw.find(x => soft(x) === s) ?? hard(s), sure = old && (old.check || []).length && !d.check.length ? s => s.replace(/[{}]/g, '') : s => s;
  return { id: d.id, cat: d.cat, title: sure(back(d.title.trim(), old ? [old.title] : [])), sub: sure(back(d.sub.trim(), old ? [old.sub || ''] : [])), keys: old ? old.keys || '' : '', pages: d.pages, check: d.check,
    parts: d.parts.map(p => ({ t: p.t, h: sure(back(p.h.trim(), [p.rawH])), x: p.text.split('\n').map(s => s.trim()).filter(Boolean).map(s => sure(back(s, p.raw))) })).filter(p => p.x.length) };
}
const sig = r => JSON.stringify([r.cat, r.title, r.sub || '', r.pages || [], r.check || [], r.parts.map(p => [p.t, p.h || '', p.x])]);
function editor() {
  const d = draft, old = !d.isNew && over[d.id];
  return `<div class="editing">${d.isNew ? '<h2>إضافة وصفة جديدة</h2><p class="hint">صوّري الوصفة، أو اكتبيها، أو الاثنين معاً.</p>' : bar(d, true)}
  ${d.isNew ? photos(d) : ''}
  <label class="field"><b>اسم الوصفة</b><input type="text" data-f="title" value="${esc(d.title)}" placeholder="مثال: كيكة التمر" autocomplete="off"></label>
  <div class="field"><b>القسم</b><div class="opts">${CATEGORIES.map(c => `<button data-do="cat" data-v="${c.id}" aria-pressed="${d.cat === c.id}">${c.name}</button>`).join('')}</div></div>
  ${d.isNew ? '' : `<label class="field"><b>وصف قصير</b><input type="text" data-f="sub" value="${esc(d.sub)}" autocomplete="off"></label>`}
  ${d.parts.map((p, i) => `<div class="part"><div class="top"><input type="text" data-f="h" data-i="${i}" value="${esc(p.h)}" placeholder="العنوان" aria-label="عنوان الجزء">${`<button class="x" data-do="delpart" data-v="${i}" aria-label="حذف هذا الجزء">${X}</button>`}</div>
  <textarea rows="${p.t === 'n' ? 2 : 4}" data-f="text" data-i="${i}" placeholder="${KIND[p.t][1]}" aria-label="${KIND[p.t][0]}">${esc(p.text)}</textarea>${p.t === 'i' ? `<p class="hint">للكسور اضغطي:</p><div class="fracs">${['½', '¼', '¾', '⅓', '⅔'].map(f => `<button data-do="frac" data-i="${i}" data-v="${f}">${f}</button>`).join('')}</div>` : ''}</div>`).join('')}
  <div class="row"><button class="btn" data-do="part" data-v="i">+ مقادير</button><button class="btn" data-do="part" data-v="s">+ طريقة</button><button class="btn" data-do="part" data-v="n">+ ملاحظة</button></div>
  ${d.check.length ? `<div class="check"><h3>للتأكد من الدفتر</h3><p class="hint">صحّحي الكلمة في مكانها إذا لزم، ثم اضغطي «تأكدت».</p><ul>${d.check.map((x, i) => `<li>${fmt(x)}<button class="btn" data-do="checked" data-v="${i}">تأكدت</button></li>`).join('')}</ul></div>` : ''}
  ${d.isNew ? '' : photos(d) + `<div class="row">${old ? '<button class="btn" data-do="previous">استرجاع النسخة السابقة</button>' : ''}<button class="btn" data-do="delete">حذف الوصفة</button></div>`}
  <div class="savebar"><div class="two"><button class="btn main" data-do="save">${d.isNew ? 'حفظ الوصفة' : 'حفظ التعديلات'}</button><button class="btn" data-do="cancel">${d.isNew ? 'مسح' : 'إلغاء'}</button></div></div></div>`;
}
const photos = d => `<div class="row"><button class="btn" data-do="pick">${CAM}${d.pages.length ? 'إضافة صورة أخرى' : 'صوّري أو اختاري صورة'}</button><input type="file" id="file" accept="image/*" multiple hidden></div>
  ${d.pages.length ? `<div class="shots">${d.pages.map((p, i) => `<div><img src="${photoURL(p)}" alt="صورة ${ar(i + 1)}"><button class="x" data-do="delshot" data-v="${i}" aria-label="حذف الصورة ${ar(i + 1)}">${X}</button></div>`).join('')}</div>` : ''}`;
const grow = el => { const y = scrollY; el.style.height = 'auto'; el.style.height = el.scrollHeight + 4 + 'px'; if (scrollY !== y) scrollTo(0, y); };
function drawEditor() { const y = scrollY; $('view').innerHTML = editor(); document.querySelectorAll('textarea').forEach(grow); scrollTo(0, y); }
function commit(quiet) {
  const d = draft, rec = fromDraft(d), old = d.isNew ? null : byId(d.id);
  if (d.isNew) {
    if (!rec.title) return toast('اكتبي اسم الوصفة أولاً'), $('view').querySelector('[data-f=title]').focus(), false;
    if (!rec.cat) return toast('اختاري القسم'), $('view').querySelector('[data-do=cat]').scrollIntoView({ block: 'center' }), false;
    if (!rec.parts.length && !rec.pages.length) return toast('اكتبي المقادير، أو أضيفي صورة'), false;
  } else { if (!rec.title) rec.title = old.title; if (sig(rec) === sig(old)) { draft = null; return true; } }
  pendPics.push(...rec.pages.filter(p => p.startsWith('u-') && !pendPics.includes(p) && !(old && (old.pages || []).includes(p)))); save('mama-pend-pics', pendPics);
  const before = old && strip(old), ok = store(rec); draft = null;
  if (d.isNew) localStorage.removeItem('mama-draft');
  if (!ok) toast('ذاكرة الهاتف ممتلئة. احذفي بعض الملفات ثم احفظي من جديد.');
  else toast(d.isNew ? 'حُفظت الوصفة' : 'حُفظت التعديلات', 'تراجع', () => { store(before || { ...rec, del: true }); if (!before) { location.hash = 'c-' + rec.cat; } route(true); toast('رجعنا كما كانت'); });
  return rec;
}

// ---------- التنقل: كل شاشة لها عنوان بعد # حتى يعمل زر الرجوع في الهاتف ----------
const scrolls = {}; let now = null, moves = 0;
function route(stay) {
  const h = location.hash, y = scrollY;
  if (!stay && Date.now() - toastAt > 400) $('toast').innerHTML = '';
  if (draft && !stay) { if (draft.isNew) keepDraft(), draft = null; else commit(); }
  const c = CATEGORIES.find(c => '#c-' + c.id === h), r = h.startsWith('#r-') && byId(h.slice(3)), k = h.startsWith('#k-') && byId(h.slice(3));
  if (c) lastCat = c.id;
  if (k && now !== h) step = 0;
  if (!!k !== document.body.classList.contains('cooking')) { document.body.classList.toggle('cooking', !!k); awake(!!k); }
  if (/^#swap-/.test(h)) { const id = h.slice(6); if (SUBS[id] && ask.id !== id) ask = { id, q: 'بديل ' + ingName(id) }; }
  if (h === '#add' && !draft) draft = load('mama-draft', null) || newDraft();
  if (h === '#add' && draft.isNew && !draft.cat) draft.cat = lastCat;
  const editing = draft && (h === '#add' || h === '#r-' + draft.id);
  const view = editing ? editor() : k ? cook(k) : r ? recipe(r) : c ? category(c) : h === '#favourites' ? favourites() : h === '#pantry' ? pantry() : /^#swap/.test(h) ? swap() : h === '#shop' ? shopping() : h === '#convert' ? convert() : h === '#options' ? options() : null;
  const tab = h === '#favourites' ? 'fav' : h === '#pantry' ? 'pantry' : h === '#add' ? 'add' : /^#swap/.test(h) ? 'swap' : h === '#options' ? 'set' : 'home';
  $('home').hidden = view !== null; $('view').hidden = view === null;
  if (view === null) home(); else $('view').innerHTML = view;
  if (editing) document.querySelectorAll('textarea').forEach(grow);
  if (r && !stay) { recent = [r.id, ...recent.filter(x => x !== r.id)].slice(0, 6); save('mama-recent', recent); }
  document.querySelectorAll('#tabs a').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, stay ? y : r || k || editing ? 0 : scrolls[h] || 0); now = h;
}
addEventListener('scroll', () => { if (now === location.hash) scrolls[now] = scrollY; }, { passive: true });
addEventListener('hashchange', () => { moves++; route(); });
$('q').oninput = home;

const setHave = a => { have = a; save('mama-have', have); route(true); };
const DO = {
  back() { const r = byId(location.hash.slice(3)); if (moves) history.back(); else location.hash = /^#k-/.test(location.hash) ? 'r-' + r.id : r ? 'c-' + r.cat : 'home-page'; },
  undo() { const f = undo; $('toast').innerHTML = ''; undo = null; f && f(); },
  stop() { timer = null; rang = false; save('mama-timer', null); $('timer').innerHTML = ''; tick(); },
  fav(v, t) { const on = !fav.includes(v); fav = on ? [...fav, v] : fav.filter(x => x !== v); save('mama-fav', fav); t.setAttribute('aria-pressed', on); const s = t.querySelector('span'); if (s) s.textContent = on ? 'في المفضلة' : 'أضيفي للمفضلة'; },
  scale(v) { scale[location.hash.slice(3)] = +v; route(true); },
  unit(v) { unit = v; save('mama-unit', v); route(true); },
  convunit(v) { conv.u = v; reconv(); document.querySelectorAll('#units button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); },
  convfrac(v) { const el = document.querySelector('[data-conv=n]'); el.value = v ? el.value.replace(/[½¼¾⅓⅔]|\s/g, '').replace(/[.,٫،].*/, '') + v : ''; conv.n = el.value; reconv(); if (!v) el.focus(); },
  toshop() { const r = byId(location.hash.slice(3)), t = ticks[r.id]; let n = 0; toShop(r.parts.filter(p => p.t === 'i').flatMap(p => p.x).filter(x => !t.has(n++) && !/^~~/.test(x)).map(x => scaleLine(x, scale[r.id] || 1).replace(/[{}]/g, ''))); },
  next() { step++; route(true); scrollTo(0, 0); }, prev() { step--; route(true); scrollTo(0, 0); }, finish() { DO.back(); },
  timer(v) { try { sound = sound || new AudioContext(); sound.resume(); } catch {} timer = { end: Date.now() + v * 60000, label: plain(byId(location.hash.slice(3)).title) }; rang = false; save('mama-timer', timer); $('timer').innerHTML = ''; tick(); },
  have(v) { setHave([...have, v]); }, unhave(v) { setHave(have.filter(x => x !== v)); }, clearhave() { const old = have; setHave([]); toast('مُسحت المكونات', 'تراجع', () => setHave(old)); },
  buy(v) { toShop(v.split('|').map(ingName)); },
  swapto(v) { ask = { id: v, q: 'بديل ' + ingName(v) }; if (location.hash === '#swap-' + v) route(true); else location.hash = 'swap-' + v; scrollTo(0, 0); },
  bought() { shop = shop.filter(s => !s.ok); save('mama-shop', shop); route(true); }, clearshop() { const old = shop; shop = []; save('mama-shop', shop); route(true); toast('مُسحت القائمة', 'تراجع', () => { shop = old; save('mama-shop', shop); route(true); }); },
  pref(v, t) { const k = t.dataset.k; prefs[k] = k === 'size' ? +v : v; save('mama-' + k, prefs[k]); applyPrefs(); route(true); },
  restore(v) { store({ ...over[v], del: undefined }); route(true); toast('رجعت الوصفة'); },
  edit() { if (draft) { if (commit()) route(true); } else { $('toast').innerHTML = ''; draft = toDraft(byId(location.hash.slice(3))); route(true); scrollTo(0, 0); } },
  cat(v) { draft.cat = v; keepDraft(); drawEditor(); },
  part(v) { draft.parts.push({ t: v, h: KIND[v][0], text: '', raw: [], rawH: '' }); keepDraft(); drawEditor(); const a = document.querySelectorAll('textarea'); a[a.length - 1].focus(); },
  delpart(v) { const [p] = draft.parts.splice(v, 1), d = draft; keepDraft(); drawEditor(); if (p.text.trim()) toast('حُذف هذا الجزء', 'تراجع', () => { if (draft !== d) return; d.parts.splice(v, 0, p); keepDraft(); drawEditor(); }); },
  frac(v, t) { const a = document.querySelector(`textarea[data-i="${t.dataset.i}"]`); a.focus(); a.setRangeText(v, a.selectionStart, a.selectionEnd, 'end'); a.dispatchEvent(new Event('input', { bubbles: true })); },
  checked(v) { draft.check.splice(v, 1); drawEditor(); },
  pick() { $('file').click(); }, delshot(v) { draft.pages.splice(v, 1); keepDraft(); drawEditor(); },
  save() { const was = draft, rec = commit(); if (!rec) return; if (was.isNew) { location.replace('#r-' + was.id); } else route(true); scrollTo(0, 0); },
  cancel() { const d = draft; if (d.isNew) { localStorage.removeItem('mama-draft'); draft = null; route(true); scrollTo(0, 0); if (d.title || d.pages.length || d.parts.some(p => p.text)) toast('مُسحت الوصفة', 'تراجع', () => { save('mama-draft', d); draft = d; if (location.hash === '#add') route(true); else { draft = null; location.hash = 'add'; } }); } else { const changed = sig(fromDraft(d)) !== sig(byId(d.id)); draft = null; route(true); scrollTo(0, 0); if (changed) toast('أُلغيت التعديلات', 'تراجع', () => { if (location.hash === '#r-' + d.id) { draft = d; route(true); } }); } },
  previous() { const r = over[draft.id], p = r.prev || RECIPES.find(b => b.id === r.id); if (!p) return toast('لا توجد نسخة سابقة'); draft = null; store({ ...p, del: undefined }); route(true); scrollTo(0, 0); toast('رجعت النسخة السابقة', 'تراجع', () => { store(r); route(true); }); },
  delete() { const r = byId(draft.id); draft = null; store({ ...r, del: true }); location.replace('#c-' + r.cat); toast('حُذفت الوصفة', 'تراجع', () => { store(r); location.hash = 'r-' + r.id; }); },
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-do],[data-tab=home]'); if (!t) return;
  if (t.dataset.tab) { $('q').value = ''; scrolls['#home-page'] = 0; if (!$('home').hidden) { home(); scrollTo(0, 0); } return; }
  DO[t.dataset.do](t.dataset.v, t);
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target.dataset.form, el = e.target.elements.t, v = el.value.trim(); if (!v) return;
  if (f === 'have') { const add = parseHave(v).filter(i => !have.includes(i) && !ALWAYS.has(i)); setHave([...have, ...add]); document.querySelector('[data-form=have] input').focus({ preventScroll: true }); }
  else if (f === 'shop') { shop.push(...v.split(/[،,\n]/).map(s => s.trim()).filter(Boolean).map(t => ({ t: hard(t) }))); save('mama-shop', shop); route(true); document.querySelector('[data-form=shop] input').focus({ preventScroll: true }); }
  else { ask = { id: location.hash.slice(6), q: v }; el.blur(); route(true); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.conv) { conv[t.dataset.conv] = t.value; reconv(); }
  if (t.dataset.f && draft) { const o = t.dataset.i === undefined ? draft : draft.parts[t.dataset.i]; o[t.dataset.f] = t.value; if (t.tagName === 'TEXTAREA') grow(t); keepDraft(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'file') { addPhotos([...t.files]); t.value = ''; }
  else if (t.dataset.tick) { const s = ticks[location.hash.slice(3)]; s[t.checked ? 'add' : 'delete'](+t.dataset.tick); }
  else if (t.dataset.shop) { shop[t.dataset.shop].ok = t.checked; save('mama-shop', shop); }
});
addEventListener('online', sync);
document.addEventListener('visibilitychange', () => { if (document.hidden) return; sync(); tick(); if (document.body.classList.contains('cooking')) awake(true); });
// لا يضيع التعديل إذا أُغلق التطبيق قبل الحفظ
addEventListener('pagehide', () => { if (draft && !draft.isNew) commit(); });

rebuild(); route(); tick(); sync();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && /vercel\.app$|^localhost$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
}
