import { NextResponse } from 'next/server';
import { isUuid, notFound, requireHub } from '@/backend/hub-auth';
import { apiFail } from '@/backend/http';
import { getProspect, updateMessage } from '@/backend/outreach';

type Ctx = { params: Promise<{ id: string; messageId: string }> };

/** Mark a saved draft as sent, after a person has sent it. */
export async function PATCH(request: Request, { params }: Ctx) {
  const denied = requireHub(request);
  if (denied) return denied;
  const { id, messageId } = await params;
  if (!isUuid(id) || !isUuid(messageId)) return notFound();
  try {
    const m = (await getProspect(id))?.messages.find((x) => x.id === messageId);
    if (!m) return NextResponse.json({ error: 'No message with that id for this business.' }, { status: 404 });
    if (m.status !== 'draft') return NextResponse.json({ error: 'That message is not a draft.' }, { status: 409 });
    return NextResponse.json(await updateMessage(messageId, { markSent: true }));
  } catch (error) {
    return apiFail(error, 'Update message');
  }
}
