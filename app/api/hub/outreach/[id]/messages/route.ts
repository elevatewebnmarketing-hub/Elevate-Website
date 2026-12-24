import { NextResponse } from 'next/server';
import { isUuid, notFound, requireHub } from '@/backend/hub-auth';
import { apiFail } from '@/backend/http';
import { addMessage, getProspect } from '@/backend/outreach';
import { readBoundedJson } from '@/lib/bounded-json';
import { cleanMessage } from '@/lib/outreach';

type Ctx = { params: Promise<{ id: string }> };

/** Save a draft, a message already sent, or a reply. Nothing is sent from here. */
export async function POST(request: Request, { params }: Ctx) {
  const denied = requireHub(request);
  if (denied) return denied;
  const { id } = await params;
  if (!isUuid(id)) return notFound();
  const parsed = await readBoundedJson(request, 100_000);
  if ('response' in parsed) return parsed.response;
  const m = cleanMessage(parsed.body);
  if (!m) return NextResponse.json({ error: 'Add the message text.' }, { status: 400 });
  try {
    const p = await getProspect(id);
    if (!p) return notFound();
    // Both assistants may log the same email, so the second time is not an error.
    const same = p.messages.find(
      (x) =>
        (m.externalRef && x.externalRef === m.externalRef) ||
        (x.channel === m.channel && x.direction === m.direction && x.status === m.status && x.subject === m.subject && x.body === m.body)
    );
    if (same) return NextResponse.json({ alreadySaved: true, message: same });
    return NextResponse.json({ alreadySaved: false, message: await addMessage(id, m) });
  } catch (error) {
    return apiFail(error, 'Save message');
  }
}
