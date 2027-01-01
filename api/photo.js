// Photos of added recipes, kept in private storage and sent only to signed-in phones.
import { get, put } from '@vercel/blob';
import { guard, json, hasStore, PHOTO_ID } from './_lib.js';

const idOf = request => { const id = new URL(request.url).searchParams.get('id') || ''; return PHOTO_ID.test(id) ? id : null; };

export const GET = guard(async request => {
  const id = idOf(request);
  const found = id && hasStore() && await get(`photos/${id}.jpg`, { access: 'private' });
  if (!found) return json({ error: 'not-found' }, 404);
  return new Response(found.stream, { headers: { 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff', 'cache-control': 'private, max-age=31536000, immutable' } });
});

export const POST = guard(async request => {
  const id = idOf(request);
  if (!id) return json({ error: 'bad-id' }, 400);
  if (!hasStore()) return json({ error: 'no-store' }, 503);
  const data = Buffer.from(await request.arrayBuffer());
  if (data.length > 4_000_000) return json({ error: 'too-big' }, 413);
  if (data[0] !== 0xff || data[1] !== 0xd8) return json({ error: 'not-jpeg' }, 400);
  await put(`photos/${id}.jpg`, data, { access: 'private', contentType: 'image/jpeg', allowOverwrite: true });
  return json({ ok: true });
});
