import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { deleteProspect, getProspect, updateProspect } from '@/backend/outreach';
import { apiFail } from '@/backend/http';
import { cleanProspectPatch } from '@/lib/outreach';

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    const p = await getProspect((await params).id);
    return p ? NextResponse.json(p) : NextResponse.json({ error: 'Not found' }, { status: 404 });
  } catch (error) {
    return apiFail(error, 'Get prospect');
  }
}

export async function PATCH(request: Request, { params }: Ctx) {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    const patch = cleanProspectPatch(await request.json());
    if (patch.name === '') delete patch.name;
    await updateProspect((await params).id, patch);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiFail(error, 'Update prospect');
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    await deleteProspect((await params).id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiFail(error, 'Delete prospect');
  }
}
