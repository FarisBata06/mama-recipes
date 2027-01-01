import { createHmac, timingSafeEqual } from 'node:crypto';

// Second lock behind middleware.js: the same signed cookie is checked again here.
export function signedIn(request) {
  const password = process.env.APP_PASSWORD;
  if (!password) return false;
  const good = Buffer.from(createHmac('sha256', password).update('mama-recipes-v1').digest('hex'));
  const sent = (request.headers.get('cookie') || '').split(';').map(c => c.trim()).find(c => c.startsWith('mama_session='));
  const got = Buffer.from(sent ? sent.slice('mama_session='.length) : '');
  return got.length === good.length && timingSafeEqual(got, good);
}
export const json = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
export const guard = handler => async request => {
  if (!signedIn(request)) return json({ error: 'login' }, 401);
  try { return await handler(request); } catch (e) { console.error(e); return json({ error: 'server' }, 500); }
};
export const hasStore = () => Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
export const hasAI = () => Boolean(process.env.ANTHROPIC_API_KEY);
export const PHOTO_ID = /^u-[a-z0-9-]{8,40}$/;
