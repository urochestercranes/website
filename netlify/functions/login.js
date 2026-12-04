// netlify/functions/login.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  const { password } = await req.json();
  const ok = await bcrypt.compare(password ?? '', process.env.ADMIN_PASSWORD_HASH);
  if (!ok) return Response.json({ error: 'Invalid password' }, { status: 401 });

  const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '8h' });
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Set-Cookie': `token=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${8 * 3600}`,
    },
  });
};

export const config = { path: '/api/login' };