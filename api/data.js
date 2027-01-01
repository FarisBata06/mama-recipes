// Added and edited recipes live in one private file (data.json). The 12 notebook recipes stay in public/recipes.js.
import { get, put } from '@vercel/blob';
import { guard, json, hasStore, hasAI } from './_lib.js';

const FILE = 'data.json';
async function read() {
  const found = await get(FILE, { access: 'private', useCache: false });
  if (!found) return { recipes: {}, etag: null };
  return { recipes: JSON.parse(await new Response(found.stream).text()).recipes, etag: found.blob.etag };
}
const text = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const lines = (v, max = 200) => (Array.isArray(v) ? v.slice(0, max).map(x => text(x, 2000)).filter(Boolean) : []);
function clean(r) {
  if (!r || typeof r !== 'object' || !/^[a-z0-9-]{3,60}$/.test(r.id) || !/^[a-z]{2,20}$/.test(r.cat) || !text(r.title, 200).trim()) return null;
  const out = {
    id: r.id, cat: r.cat, title: text(r.title, 200).trim(), sub: text(r.sub, 300), keys: text(r.keys, 500),
    pages: lines(r.pages, 20).filter(p => /^[a-z0-9-]{3,60}$/.test(p)),
    parts: (Array.isArray(r.parts) ? r.parts : []).slice(0, 40).filter(p => p && ['i', 's', 'n'].includes(p.t)).map(p => ({ t: p.t, h: text(p.h, 200), x: lines(p.x) })),
    check: lines(r.check, 40),
    at: Math.min(Number(r.at) || Date.now(), Date.now()),
  };
  if (r.del) out.del = true;
  return out;
}

export const GET = guard(async () => {
  if (!hasStore()) return json({ store: false, ai: hasAI(), recipes: {} });
  return json({ store: true, ai: hasAI(), recipes: (await read()).recipes });
});

export const POST = guard(async request => {
  if (!hasStore()) return json({ error: 'no-store' }, 503);
  const body = await request.text();
  if (body.length > 300_000) return json({ error: 'too-big' }, 413);
  let recipe;
  try { recipe = clean(JSON.parse(body)); } catch { recipe = null; }
  if (!recipe) return json({ error: 'bad-recipe' }, 400);
  for (let i = 0; i < 6; i++) {
    const { recipes, etag } = await read();
    const old = Object.hasOwn(recipes, recipe.id) ? recipes[recipe.id] : null;
    if (old && old.at >= recipe.at) return json({ recipe: old }); // another phone saved something newer
    if (old) { const { prev, ...last } = old; recipe.prev = last; } // one step back is always kept
    recipes[recipe.id] = recipe;
    try {
      // The etag makes sure two phones saving together never erase each other's recipes.
      await put(FILE, JSON.stringify({ recipes }), { access: 'private', contentType: 'application/json', ...(etag ? { ifMatch: etag, allowOverwrite: true } : {}) });
      return json({ recipe });
    } catch (e) {
      if (i === 5) throw e;
      await new Promise(r => setTimeout(r, 150 + Math.random() * 300));
    }
  }
});
