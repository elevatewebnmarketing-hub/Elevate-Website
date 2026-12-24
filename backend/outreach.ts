/**
 * Outreach CRM storage. Supabase only (supabase/outreach-2026-12.sql).
 */
import { StoreNotReadyError, db } from '@/backend/invoices';
import {
  STATUS_RANK,
  type ImportItem,
  type MessageInput,
  type OutreachMessage,
  type Prospect,
  type ProspectPatch,
  type ProspectStatus,
  type ProspectWithMessages,
} from '@/lib/outreach';

function check(error: { message: string; code?: string } | null, what: string) {
  if (!error) return;
  if (
    error.code === '42P01' ||
    error.code === 'PGRST205' ||
    error.code === '42703' ||
    error.code === 'PGRST204' ||
    /does not exist|schema cache|Could not find/i.test(error.message)
  ) {
    throw new StoreNotReadyError('Database update needed: run supabase/outreach-2026-12.sql in the Supabase SQL Editor (safe to run again).');
  }
  throw new Error(`${what}: ${error.message}`);
}

type ProspectRow = {
  id: string; created_at: string; updated_at: string; key: string | null; status: ProspectStatus; name: string;
  niche: string | null; country: string | null; city: string | null; area: string | null; website: string | null;
  email: string | null; phone: string | null; whatsapp: string | null; instagram: string | null; facebook: string | null;
  linkedin: string | null; tiktok: string | null; other_links: { label: string; url: string }[] | null;
  diagnosis: string | null; fit: string | null; offer: string | null; score: number | string | null; source: string | null;
  best_time: string | null; next_follow_up: string | null; campaign?: string | null; notes: string | null; lead_id: string | null;
};

type MessageRow = {
  id: string; created_at: string; prospect_id: string; channel: OutreachMessage['channel'];
  direction: OutreachMessage['direction']; status: OutreachMessage['status']; sent_at: string | null;
  to_address: string | null; subject: string | null; body: string; external_ref: string | null;
};

const fromRow = (r: ProspectRow): Prospect => ({
  id: r.id,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
  key: r.key ?? '',
  status: r.status,
  name: r.name,
  niche: r.niche ?? '',
  country: r.country ?? '',
  city: r.city ?? '',
  area: r.area ?? '',
  website: r.website ?? '',
  email: r.email ?? '',
  phone: r.phone ?? '',
  whatsapp: r.whatsapp ?? '',
  instagram: r.instagram ?? '',
  facebook: r.facebook ?? '',
  linkedin: r.linkedin ?? '',
  tiktok: r.tiktok ?? '',
  otherLinks: r.other_links ?? [],
  diagnosis: r.diagnosis ?? '',
  fit: r.fit ?? '',
  offer: r.offer ?? '',
  score: r.score === null || r.score === undefined ? null : Number(r.score),
  source: r.source ?? '',
  campaign: r.campaign ?? '',
  bestTime: r.best_time ?? '',
  nextFollowUp: r.next_follow_up,
  notes: r.notes ?? '',
  leadId: r.lead_id,
});

const messageFromRow = (r: MessageRow): OutreachMessage => ({
  id: r.id,
  createdAt: r.created_at,
  prospectId: r.prospect_id,
  channel: r.channel,
  direction: r.direction,
  status: r.status,
  sentAt: r.sent_at,
  to: r.to_address ?? '',
  subject: r.subject ?? '',
  body: r.body,
  externalRef: r.external_ref ?? '',
});

/** Prospect patch -> database columns. Empty strings clear a field. */
function toRow(p: ProspectPatch) {
  const row: Record<string, unknown> = {};
  const text: [keyof ProspectPatch, string][] = [
    ['name', 'name'], ['niche', 'niche'], ['country', 'country'], ['city', 'city'], ['area', 'area'],
    ['website', 'website'], ['email', 'email'], ['phone', 'phone'], ['whatsapp', 'whatsapp'],
    ['instagram', 'instagram'], ['facebook', 'facebook'], ['linkedin', 'linkedin'], ['tiktok', 'tiktok'],
    ['diagnosis', 'diagnosis'], ['fit', 'fit'], ['offer', 'offer'], ['source', 'source'], ['campaign', 'campaign'],
    ['bestTime', 'best_time'], ['notes', 'notes'],
  ];
  for (const [k, col] of text) if (p[k] !== undefined) row[col] = (p[k] as string) || (k === 'name' ? undefined : null);
  if (p.status) row.status = p.status;
  if (p.otherLinks !== undefined) row.other_links = p.otherLinks;
  if (p.score !== undefined) row.score = p.score;
  if (p.nextFollowUp !== undefined) row.next_follow_up = p.nextFollowUp;
  for (const k of Object.keys(row)) if (row[k] === undefined) delete row[k];
  return row;
}

const messageToRow = (prospectId: string, m: MessageInput) => ({
  prospect_id: prospectId,
  channel: m.channel,
  direction: m.direction,
  status: m.status,
  sent_at: m.sentAt,
  to_address: m.to || null,
  subject: m.subject || null,
  body: m.body,
  external_ref: m.externalRef || null,
});

/** Status a prospect should move to after this message, if it is further along than where it is now. */
function statusAfter(current: ProspectStatus, m: MessageInput): ProspectStatus {
  const next: ProspectStatus = m.direction === 'in' ? 'replied' : m.status === 'draft' ? 'drafted' : 'contacted';
  return STATUS_RANK[next] > STATUS_RANK[current] ? next : current;
}

export async function listProspects(): Promise<Prospect[]> {
  const { data, error } = await db().from('prospects').select('*').order('updated_at', { ascending: false }).limit(5000);
  check(error, 'List prospects');
  const prospects = (data as ProspectRow[]).map(fromRow);
  const { data: msgs, error: mErr } = await db()
    .from('outreach_messages')
    .select('prospect_id, status, sent_at, created_at')
    .limit(20000);
  check(mErr, 'List messages');
  const stats = new Map<string, { count: number; last: string | null }>();
  for (const m of (msgs ?? []) as { prospect_id: string; status: string; sent_at: string | null; created_at: string }[]) {
    const s = stats.get(m.prospect_id) ?? { count: 0, last: null };
    s.count++;
    const when = m.status === 'draft' ? null : m.sent_at ?? m.created_at;
    if (when && (!s.last || when > s.last)) s.last = when;
    stats.set(m.prospect_id, s);
  }
  return prospects.map((p) => ({ ...p, messageCount: stats.get(p.id)?.count ?? 0, lastTouchAt: stats.get(p.id)?.last ?? null }));
}

export async function getProspect(id: string): Promise<ProspectWithMessages | null> {
  const { data, error } = await db().from('prospects').select('*').eq('id', id).maybeSingle();
  check(error, 'Get prospect');
  if (!data) return null;
  const { data: msgs, error: mErr } = await db()
    .from('outreach_messages')
    .select('*')
    .eq('prospect_id', id)
    .order('created_at', { ascending: true });
  check(mErr, 'Get messages');
  return { ...fromRow(data as ProspectRow), messages: (msgs as MessageRow[]).map(messageFromRow) };
}

export async function createProspect(p: ProspectPatch & { name: string }, key?: string): Promise<string> {
  const { data, error } = await db()
    .from('prospects')
    .insert({ ...toRow(p), key: key || null })
    .select('id')
    .single();
  check(error, 'Save prospect');
  return (data as { id: string }).id;
}

export async function updateProspect(id: string, p: ProspectPatch) {
  const { error } = await db().from('prospects').update({ ...toRow(p), updated_at: new Date().toISOString() }).eq('id', id);
  check(error, 'Update prospect');
}

export async function deleteProspect(id: string) {
  const { error } = await db().from('prospects').delete().eq('id', id);
  check(error, 'Delete prospect');
}

export async function addMessage(prospectId: string, m: MessageInput): Promise<OutreachMessage> {
  const { data: p, error: pErr } = await db().from('prospects').select('status').eq('id', prospectId).maybeSingle();
  check(pErr, 'Get prospect');
  if (!p) throw new Error('Prospect not found');
  const { data, error } = await db().from('outreach_messages').insert(messageToRow(prospectId, m)).select('*').single();
  check(error, 'Save message');
  const status = statusAfter((p as { status: ProspectStatus }).status, m);
  await db().from('prospects').update({ status, updated_at: new Date().toISOString() }).eq('id', prospectId);
  return messageFromRow(data as MessageRow);
}

/** Mark a draft as sent (now, or at the given time), or edit its text. */
export async function updateMessage(id: string, patch: { markSent?: boolean; sentAt?: string; subject?: string; body?: string; to?: string }) {
  const row: Record<string, unknown> = {};
  if (patch.subject !== undefined) row.subject = patch.subject || null;
  if (patch.body !== undefined) row.body = patch.body;
  if (patch.to !== undefined) row.to_address = patch.to || null;
  if (patch.markSent) {
    row.status = 'sent';
    row.sent_at = patch.sentAt ?? new Date().toISOString();
  }
  const { data, error } = await db().from('outreach_messages').update(row).eq('id', id).select('*').single();
  check(error, 'Update message');
  const m = messageFromRow(data as MessageRow);
  if (patch.markSent) {
    const { data: p } = await db().from('prospects').select('status').eq('id', m.prospectId).maybeSingle();
    if (p) {
      const status = statusAfter((p as { status: ProspectStatus }).status, m);
      await db().from('prospects').update({ status, updated_at: new Date().toISOString() }).eq('id', m.prospectId);
    }
  }
  return m;
}

export async function deleteMessage(id: string) {
  const { error } = await db().from('outreach_messages').delete().eq('id', id);
  check(error, 'Delete message');
}

/**
 * Add or update prospects by their key. Existing prospects keep anything the file leaves out,
 * and never move backwards in the pipeline. Messages already saved (same reference, or same
 * channel, subject and text) are not added twice.
 */
export async function importProspects(items: ImportItem[]) {
  const keys = [...new Set(items.map((i) => i.key))];
  const existing = new Map<string, { id: string; status: ProspectStatus }>();
  for (let i = 0; i < keys.length; i += 200) {
    const { data, error } = await db().from('prospects').select('id, key, status').in('key', keys.slice(i, i + 200));
    check(error, 'Read prospects');
    for (const r of (data ?? []) as { id: string; key: string; status: ProspectStatus }[]) existing.set(r.key, { id: r.id, status: r.status });
  }

  let created = 0;
  let updated = 0;
  const idByKey = new Map<string, { id: string; status: ProspectStatus }>();
  const fresh = items.filter((i) => !existing.has(i.key));
  const seen = new Set<string>();
  const toInsert = fresh.filter((i) => (seen.has(i.key) ? false : (seen.add(i.key), true)));
  for (let i = 0; i < toInsert.length; i += 200) {
    const chunk = toInsert.slice(i, i + 200);
    const { data, error } = await db()
      .from('prospects')
      .insert(chunk.map((it) => ({ ...toRow({ status: 'new', ...it.patch }), key: it.key })))
      .select('id, key, status');
    check(error, 'Add prospects');
    for (const r of (data ?? []) as { id: string; key: string; status: ProspectStatus }[]) idByKey.set(r.key, { id: r.id, status: r.status });
    created += chunk.length;
  }
  for (const it of items) {
    const ex = existing.get(it.key);
    if (!ex) continue;
    const patch = { ...it.patch };
    if (patch.status && STATUS_RANK[patch.status] <= STATUS_RANK[ex.status]) delete patch.status;
    // An import fills in and refreshes details but leaves your own notes alone.
    delete patch.notes;
    if (Object.keys(patch).length) {
      await updateProspect(ex.id, patch);
      updated++;
    }
    idByKey.set(it.key, { id: ex.id, status: patch.status ?? ex.status });
  }

  let messagesAdded = 0;
  for (const it of items) {
    if (!it.messages.length) continue;
    const target = idByKey.get(it.key);
    if (!target) continue;
    const { data: have, error } = await db()
      .from('outreach_messages')
      .select('channel, subject, body, external_ref')
      .eq('prospect_id', target.id);
    check(error, 'Read messages');
    const known = (have ?? []) as { channel: string; subject: string | null; body: string; external_ref: string | null }[];
    const add = it.messages.filter(
      (m) =>
        !known.some(
          (k) => (m.externalRef && k.external_ref === m.externalRef) || (k.channel === m.channel && (k.subject ?? '') === m.subject && k.body === m.body)
        )
    );
    if (!add.length) continue;
    const { error: insErr } = await db().from('outreach_messages').insert(add.map((m) => messageToRow(target.id, m)));
    check(insErr, 'Add messages');
    messagesAdded += add.length;
    const status = add.reduce((s, m) => statusAfter(s, m), target.status);
    if (status !== target.status) {
      await db().from('prospects').update({ status, updated_at: new Date().toISOString() }).eq('id', target.id);
    }
  }
  return { created, updated, messagesAdded };
}

/** Everything, in the same shape the import takes, so a file can go out and come back in. */
export async function exportProspects() {
  const { data, error } = await db().from('prospects').select('*').order('created_at', { ascending: true }).limit(5000);
  check(error, 'Export prospects');
  const { data: msgs, error: mErr } = await db().from('outreach_messages').select('*').order('created_at', { ascending: true }).limit(20000);
  check(mErr, 'Export messages');
  const byProspect = new Map<string, OutreachMessage[]>();
  for (const m of (msgs as MessageRow[]).map(messageFromRow)) {
    const list = byProspect.get(m.prospectId) ?? [];
    list.push(m);
    byProspect.set(m.prospectId, list);
  }
  return {
    exportedAt: new Date().toISOString(),
    prospects: (data as ProspectRow[]).map(fromRow).map(({ id, createdAt, updatedAt, leadId, messageCount, lastTouchAt, ...p }) => ({
      ...p,
      key: p.key || id,
      messages: (byProspect.get(id) ?? []).map(({ id: _m, createdAt: _c, prospectId: _p, ...m }) => m),
    })),
  };
}

/* ---------- Used by the marketing hub (app/api/hub), so Claude and ChatGPT get short answers ---------- */

const PAGE = 1000; // Supabase returns at most 1,000 rows a request by default.

async function allRows<T>(read: (from: number, to: number) => PromiseLike<{ data: unknown; error: { message: string; code?: string } | null }>, what: string) {
  const rows: T[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await read(from, from + PAGE - 1);
    check(error, what);
    const page = (data ?? []) as T[];
    rows.push(...page);
    if (page.length < PAGE) return rows;
  }
}

export async function knownBusinesses() {
  const rows = await allRows<{ key: string | null; website: string | null; email: string | null }>(
    (a, b) => db().from('prospects').select('key, website, email').order('id').range(a, b),
    'Read prospects'
  );
  return rows.filter((r) => r.key).map((r) => ({ key: r.key!, website: r.website ?? '', email: r.email ?? '' }));
}

const CLOSED: ProspectStatus[] = ['won', 'lost', 'not_interested'];

export type ProspectSearch = { q?: string; status?: ProspectStatus; campaign?: string; country?: string; due?: string; limit: number; offset: number };

/** Short rows for a list. `due` is a date: open businesses whose follow-up is on or before it. */
export async function searchProspects(s: ProspectSearch) {
  let query = db()
    .from('prospects')
    .select('id, key, status, name, niche, country, city, website, email, campaign, score, next_follow_up, updated_at', { count: 'exact' });
  if (s.status) query = query.eq('status', s.status);
  if (s.campaign) query = query.eq('campaign', s.campaign);
  if (s.country) query = query.eq('country', s.country);
  if (s.due) query = query.lte('next_follow_up', s.due).not('status', 'in', `(${CLOSED.join(',')})`);
  // Only plain characters reach the filter, so a search can't change the query.
  const q = (s.q ?? '').replace(/[^\p{L}\p{N}\s.@+-]/gu, ' ').trim();
  if (q) query = query.or(['name', 'niche', 'city', 'website', 'email'].map((c) => `${c}.ilike.%${q}%`).join(','));
  const { data, error, count } = await query.order('updated_at', { ascending: false }).order('id').range(s.offset, s.offset + s.limit - 1);
  check(error, 'Search prospects');
  return { total: count ?? 0, prospects: data ?? [] };
}

/** Per campaign: how many businesses, how many we wrote to, how many wrote back. Counted from saved messages. */
export async function outreachSummary(today: string) {
  const [prospects, messages] = await Promise.all([
    allRows<{ id: string; status: ProspectStatus; campaign: string | null; next_follow_up: string | null }>(
      (a, b) => db().from('prospects').select('id, status, campaign, next_follow_up').order('id').range(a, b),
      'Read prospects'
    ),
    allRows<{ prospect_id: string; direction: string; status: string }>(
      (a, b) => db().from('outreach_messages').select('prospect_id, direction, status').order('id').range(a, b),
      'Read messages'
    ),
  ]);
  const wrote = new Set(messages.filter((m) => m.direction === 'out' && m.status === 'sent').map((m) => m.prospect_id));
  const replied = new Set(messages.filter((m) => m.direction === 'in').map((m) => m.prospect_id));
  const tally = (rows: typeof prospects) => {
    const byStatus: Partial<Record<ProspectStatus, number>> = {};
    for (const p of rows) byStatus[p.status] = (byStatus[p.status] ?? 0) + 1;
    return {
      businesses: rows.length,
      messaged: rows.filter((p) => wrote.has(p.id)).length,
      replied: rows.filter((p) => replied.has(p.id)).length,
      messagedNoReply: rows.filter((p) => wrote.has(p.id) && !replied.has(p.id)).length,
      followUpDue: rows.filter((p) => p.next_follow_up && p.next_follow_up <= today && !CLOSED.includes(p.status)).length,
      byStatus,
    };
  };
  const groups = new Map<string, typeof prospects>();
  for (const p of prospects) groups.set(p.campaign ?? '', [...(groups.get(p.campaign ?? '') ?? []), p]);
  return {
    all: tally(prospects),
    campaigns: [...groups].map(([campaign, rows]) => ({ campaign: campaign || '(none)', ...tally(rows) })),
  };
}

/** Adds a dated line to the private notes and leaves what is already there alone. */
export async function appendNote(id: string, line: string) {
  const { data, error } = await db().from('prospects').select('notes').eq('id', id).single();
  check(error, 'Read notes');
  const notes = [(data as { notes: string | null }).notes, line].filter(Boolean).join('\n');
  const { error: saveError } = await db().from('prospects').update({ notes, updated_at: new Date().toISOString() }).eq('id', id);
  check(saveError, 'Save note');
}
