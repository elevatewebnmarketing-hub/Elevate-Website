import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { deleteMessage, updateMessage } from '@/backend/outreach';
import { apiFail } from '@/backend/http';

type Ctx = { params: Promise<{ messageId: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    const b = await request.json();
    const patch: { markSent?: boolean; sentAt?: string; subject?: string; body?: string; to?: string } = {};
    if (b.markSent === true) patch.markSent = true;
    if (typeof b.sentAt === 'string' && !Number.isNaN(Date.parse(b.sentAt))) patch.sentAt = new Date(b.sentAt).toISOString();
    if (typeof b.subject === 'string') patch.subject = b.subject.slice(0, 300);
    if (typeof b.body === 'string' && b.body.trim()) patch.body = b.body.slice(0, 20000);
    if (typeof b.to === 'string') patch.to = b.to.slice(0, 300);
    return NextResponse.json(await updateMessage((await params).messageId, patch));
  } catch (error) {
    return apiFail(error, 'Update message');
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    await deleteMessage((await params).messageId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiFail(error, 'Delete message');
  }
}
