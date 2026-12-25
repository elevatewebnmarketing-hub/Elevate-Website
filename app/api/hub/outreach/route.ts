import { NextResponse } from 'next/server';
import { requireHub } from '@/backend/hub-auth';
import { apiFail } from '@/backend/http';
import { importProspects, knownBusinesses, searchProspects } from '@/backend/outreach';
import { readBoundedJson } from '@/lib/bounded-json';
import { PROSPECT_STATUSES, matchKnown, parseImport } from '@/lib/outreach';

export const maxDuration = 60;

const MAX_ITEMS = 50;

export async function GET(request: Request) {
  const denied = requireHub(request);
  if (denied) return denied;
  try {
    const p = new URL(request.url).searchParams;
    const text = (k: string) => p.get(k)?.trim().slice(0, 100) || undefined;
    const whole = (k: string, fallback: number) => (/^\d{1,6}$/.test(p.get(k) ?? '') ? Number(p.get(k)) : fallback);
    const status = PROSPECT_STATUSES.find((s) => s.value === p.get('status'))?.value;
    if (p.get('status') && !status) return NextResponse.json({ error: 'Unknown status.' }, { status: 400 });
    const due = text('due');
    if (due && !/^\d{4}-\d{2}-\d{2}$/.test(due)) return NextResponse.json({ error: 'due must be a date like 2026-12-31.' }, { status: 400 });
    return NextResponse.json(
      await searchProspects({
        q: text('q'), status, campaign: text('campaign'), country: text('country'), due,
        limit: Math.min(Math.max(whole('limit', 20), 1), MAX_ITEMS),
        offset: whole('offset', 0),
      })
    );
  } catch (error) {
    return apiFail(error, 'Search prospects');
  }
}

/** Add or update businesses. Same shape as the admin import file; notes and later statuses are never overwritten. */
export async function POST(request: Request) {
  const denied = requireHub(request);
  if (denied) return denied;
  const parsed = await readBoundedJson(request, 1_000_000);
  if ('response' in parsed) return parsed.response;
  if (!Array.isArray(parsed.body.prospects) || parsed.body.prospects.length > MAX_ITEMS) {
    return NextResponse.json({ error: `Send a "prospects" list of up to ${MAX_ITEMS} businesses.` }, { status: 400 });
  }
  try {
    const { items, skipped } = parseImport(parsed.body);
    const matched = matchKnown(items, await knownBusinesses());
    const result = await importProspects(matched);
    return NextResponse.json({ ...result, skipped, keys: matched.map((i) => i.key) });
  } catch (error) {
    return apiFail(error, 'Save prospects');
  }
}
