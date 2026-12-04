import jwt from 'jsonwebtoken';

export function isAdmin(req) {
  const cookie = req.headers.get('cookie') || '';
  const token = cookie.split('; ').find(c => c.startsWith('token='))?.slice(6);
  if (!token) return false;
  try {
    jwt.verify(token, process.env.JWT_SECRET);
    return true;
  } catch {
    return false;
  }
}