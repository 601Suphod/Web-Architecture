import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const COOKIE_NAME = 'admin_session';
const ALG = 'HS256';

function getSecret() {
  const s = process.env.JWT_SECRET || 'dev-insecure-secret-change-me';
  return new TextEncoder().encode(s);
}

export async function signSession(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecret());
}

export async function verifySession(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload;
  } catch {
    return null;
  }
}

export async function getSessionFromCookies() {
  const token = cookies().get(COOKIE_NAME)?.value;
  return verifySession(token);
}

export const SESSION_COOKIE = COOKIE_NAME;
