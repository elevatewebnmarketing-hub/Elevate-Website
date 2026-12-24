import { NextResponse } from 'next/server';
import { requireHub } from '@/backend/hub-auth';
import { readBoundedJson } from '@/lib/bounded-json';
import { checkVisibility } from '@/lib/visibility-check';

export const runtime = 'nodejs';
export const maxDuration = 30;

/** The public visibility check, without the lead log and owner email: here we are researching, not being visited. */
export async function POST(request: Request) {
  const denied = requireHub(request);
  if (denied) return denied;
  const parsed = await readBoundedJson(request, 4096);
  if ('response' in parsed) return parsed.response;
  const { url } = parsed.body;
  if (typeof url !== 'string' || url.trim().length < 4 || url.length > 2048) {
    return NextResponse.json({ error: 'Send a website address, for example yourbusiness.com.' }, { status: 400 });
  }
  try {
    return NextResponse.json(await checkVisibility(url));
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'That website could not be reached.' }, { status: 422 });
  }
}
