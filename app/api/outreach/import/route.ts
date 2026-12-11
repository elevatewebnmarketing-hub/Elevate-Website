import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { importProspects } from '@/backend/outreach';
import { apiFail } from '@/backend/http';
import { parseImport } from '@/lib/outreach';

export const maxDuration = 60;

/** Add or update prospects from a JSON file (see docs/OUTREACH-CRM.md for the format). */
export async function POST(request: Request) {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    const text = await request.text();
    if (text.length > 5_000_000) return NextResponse.json({ error: 'That file is too big (5 MB at most).' }, { status: 413 });
    let json: unknown;
    try {
      json = JSON.parse(text);
    } catch {
      return NextResponse.json({ error: 'That file is not valid JSON.' }, { status: 400 });
    }
    const { items, skipped } = parseImport(json);
    const result = await importProspects(items);
    return NextResponse.json({ ...result, skipped });
  } catch (error) {
    return apiFail(error, 'Import prospects');
  }
}
