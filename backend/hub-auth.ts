/**
 * Access for the marketing hub (Claude and ChatGPT, through the Elevate connector).
 * One secret token, HUB_API_TOKEN, that opens /api/hub/* only. It is not an admin session.
 */
import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { logSecurityOutcome } from '@/backend/security-monitor';

const sha256 = (s: string) => crypto.createHash('sha256').update(s).digest();

export function requireHub(request: Request): NextResponse | null {
  const token = process.env.HUB_API_TOKEN ?? '';
  if (token.length < 32) {
    return NextResponse.json({ error: 'The marketing hub is not switched on. Set HUB_API_TOKEN (32+ characters) in Vercel and redeploy.' }, { status: 503 });
  }
  const given = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? '';
  // Hash first so the comparison takes the same time whatever was sent.
  if (!crypto.timingSafeEqual(sha256(given), sha256(token))) {
    logSecurityOutcome('hub_api', 401, request.headers);
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}

export const isUuid = (s: string) => /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(s);
export const notFound = () => NextResponse.json({ error: 'No business with that id. Search again to get the right one.' }, { status: 404 });
