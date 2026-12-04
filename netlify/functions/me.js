import { isAdmin } from './_auth.js';

export default async (req) =>
  isAdmin(req)
    ? Response.json({ ok: true })
    : Response.json({ error: 'Unauthorized' }, { status: 401 });

export const config = { path: '/api/me' };