import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { addMessage } from '@/backend/outreach';
import { apiFail } from '@/backend/http';
import { cleanMessage } from '@/lib/outreach';

type Ctx = { params: Promise<{ id: string }> };

/** Log a message you sent, a draft, or their reply. Nothing is sent from here. */
export async function POST(request: Request, { params }: Ctx) {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    const m = cleanMessage(await request.json());
    if (!m) return NextResponse.json({ error: 'Add the message text.' }, { status: 400 });
    return NextResponse.json(await addMessage((await params).id, m));
  } catch (error) {
    return apiFail(error, 'Save message');
  }
}
