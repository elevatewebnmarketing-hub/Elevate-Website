import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { createProspect, listProspects } from '@/backend/outreach';
import { apiFail } from '@/backend/http';
import { cleanProspectPatch, slug } from '@/lib/outreach';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    return NextResponse.json(await listProspects());
  } catch (error) {
    return apiFail(error, 'List prospects');
  }
}

export async function POST(request: Request) {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    const patch = cleanProspectPatch(await request.json());
    if (!patch.name) return NextResponse.json({ error: 'Add the business name.' }, { status: 400 });
    const key = `${slug(`${patch.country ?? ''}-${patch.name}`)}-${Math.random().toString(36).slice(2, 6)}`;
    const id = await createProspect({ ...patch, name: patch.name }, key);
    return NextResponse.json({ id });
  } catch (error) {
    return apiFail(error, 'Add prospect');
  }
}
