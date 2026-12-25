/**
 * Outreach CRM: businesses we contact first, and the messages that go back and forth.
 * Shared by the admin page (client) and the API (server). Data lives in Supabase only
 * (supabase/outreach-2026-12.sql), never in this repository.
 */

export const PROSPECT_STATUSES = [
  { value: 'new', label: 'New' },
  { value: 'drafted', label: 'Drafted' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'replied', label: 'Replied' },
  { value: 'talking', label: 'Talking' },
  { value: 'won', label: 'Won' },
  { value: 'lost', label: 'Lost' },
  { value: 'not_interested', label: 'Not interested' },
] as const;
export type ProspectStatus = (typeof PROSPECT_STATUSES)[number]['value'];

export const CHANNELS = [
  { value: 'email', label: 'Email' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'phone', label: 'Phone call' },
  { value: 'other', label: 'Other' },
] as const;
export type Channel = (typeof CHANNELS)[number]['value'];

export type Direction = 'out' | 'in';
export type MessageStatus = 'draft' | 'sent' | 'received';

export interface OutreachMessage {
  id: string;
  createdAt: string;
  prospectId: string;
  channel: Channel;
  direction: Direction;
  status: MessageStatus;
  sentAt: string | null;
  to: string;
  subject: string;
  body: string;
  externalRef: string;
}

export interface Prospect {
  id: string;
  createdAt: string;
  updatedAt: string;
  key: string;
  status: ProspectStatus;
  name: string;
  niche: string;
  country: string;
  city: string;
  area: string;
  website: string;
  email: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  tiktok: string;
  otherLinks: { label: string; url: string }[];
  diagnosis: string;
  fit: string;
  offer: string;
  score: number | null;
  source: string;
  /** Short campaign label, e.g. "uk-dentists-jan". */
  campaign: string;
  bestTime: string;
  nextFollowUp: string | null;
  notes: string;
  leadId: string | null;
  /** Filled in list views. */
  messageCount?: number;
  lastTouchAt?: string | null;
}

export type ProspectWithMessages = Prospect & { messages: OutreachMessage[] };

/** Fields that can be edited from the admin page or set by an import. */
export const TEXT_FIELDS = [
  'name', 'niche', 'country', 'city', 'area', 'website', 'email', 'phone', 'whatsapp', 'instagram',
  'facebook', 'linkedin', 'tiktok', 'diagnosis', 'fit', 'offer', 'source', 'campaign', 'bestTime', 'notes',
] as const;
export type TextField = (typeof TEXT_FIELDS)[number];

const LIMITS: Partial<Record<TextField, number>> = { diagnosis: 4000, fit: 2000, notes: 10000 };

/** How far along each status is, so an import never moves a prospect backwards. */
export const STATUS_RANK: Record<ProspectStatus, number> = {
  new: 0, drafted: 1, contacted: 2, replied: 3, talking: 4, won: 5, lost: 5, not_interested: 5,
};

const isStatus = (v: unknown): v is ProspectStatus => PROSPECT_STATUSES.some((s) => s.value === v);
const isChannel = (v: unknown): v is Channel => CHANNELS.some((c) => c.value === v);
const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : typeof v === 'number' ? String(v) : '');
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export type ProspectPatch = Partial<Pick<Prospect, TextField | 'status' | 'otherLinks' | 'score' | 'nextFollowUp'>>;

/** Clean a patch from the admin page or an import. Only fields that are present are kept. */
export function cleanProspectPatch(b: Record<string, unknown>): ProspectPatch {
  const p: ProspectPatch = {};
  for (const f of TEXT_FIELDS) {
    if (f in b && b[f] !== undefined && b[f] !== null) p[f] = str(b[f], LIMITS[f] ?? 500);
  }
  if (isStatus(b.status)) p.status = b.status;
  if (Array.isArray(b.otherLinks)) {
    p.otherLinks = b.otherLinks
      .map((l) => (typeof l === 'string' ? { label: '', url: str(l) } : { label: str((l as { label?: unknown })?.label, 60), url: str((l as { url?: unknown })?.url) }))
      .filter((l) => l.url)
      .slice(0, 20);
  }
  if ('score' in b) p.score = typeof b.score === 'number' && Number.isFinite(b.score) ? b.score : null;
  if ('nextFollowUp' in b) p.nextFollowUp = typeof b.nextFollowUp === 'string' && DATE_RE.test(b.nextFollowUp) ? b.nextFollowUp : null;
  return p;
}

export type MessageInput = Omit<OutreachMessage, 'id' | 'createdAt' | 'prospectId'>;

export function cleanMessage(b: Record<string, unknown>): MessageInput | null {
  const body = str(b.body, 20000);
  if (!body) return null;
  const direction: Direction = b.direction === 'in' ? 'in' : 'out';
  const status: MessageStatus = direction === 'in' ? 'received' : b.status === 'draft' ? 'draft' : 'sent';
  const when = typeof b.sentAt === 'string' && !Number.isNaN(Date.parse(b.sentAt)) ? new Date(b.sentAt).toISOString() : null;
  return {
    channel: isChannel(b.channel) ? b.channel : 'email',
    direction,
    status,
    sentAt: status === 'draft' ? null : when ?? new Date().toISOString(),
    to: str(b.to, 300),
    subject: str(b.subject, 300),
    body,
    externalRef: str(b.externalRef, 200),
  };
}

/** The import file: { "prospects": [ { key, name, ..., messages: [...] } ] } (or a bare array). */
export type ImportItem = { key: string; patch: ProspectPatch; messages: MessageInput[] };

export function parseImport(json: unknown): { items: ImportItem[]; skipped: number } {
  const list = Array.isArray(json) ? json : Array.isArray((json as { prospects?: unknown })?.prospects) ? (json as { prospects: unknown[] }).prospects : null;
  if (!list) throw new Error('The file should hold a "prospects" list.');
  const items: ImportItem[] = [];
  let skipped = 0;
  for (const raw of list.slice(0, 2000)) {
    if (!raw || typeof raw !== 'object') { skipped++; continue; }
    const r = raw as Record<string, unknown>;
    const patch = cleanProspectPatch(r);
    if (!patch.name) { skipped++; continue; }
    const key = str(r.key, 120) || slug(`${patch.country ?? ''}-${patch.name}`);
    const messages = Array.isArray(r.messages)
      ? (r.messages as unknown[]).map((m) => (m && typeof m === 'object' ? cleanMessage(m as Record<string, unknown>) : null)).filter((m): m is MessageInput => !!m)
      : [];
    items.push({ key, patch, messages });
  }
  return { items, skipped };
}

export function slug(s: string) {
  return s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 120);
}

/* ---------- Spotting the same business twice ---------- */

const SHARED_HOSTS = /(^|\.)(instagram|facebook|fb|linkedin|tiktok|twitter|x|youtube|linktr|wa|whatsapp|google|t)\.(com|ee|me)$/;

/** "https://www.Example.com/about" -> "example.com". Empty for social profiles, which many businesses share. */
export function websiteHost(value: string): string {
  try {
    const host = new URL(websiteLink(value)).hostname.toLowerCase().replace(/^www\./, '');
    return host.includes('.') && !SHARED_HOSTS.test(host) ? host : '';
  } catch {
    return '';
  }
}

/**
 * Point each new item at a business we already have with the same website or email, so two
 * assistants adding the same business under different keys don't create it twice.
 */
export function matchKnown(items: ImportItem[], known: { key: string; website: string; email: string }[]): ImportItem[] {
  const keys = new Set(known.map((k) => k.key));
  const byContact = new Map<string, string>();
  const marks = (website = '', email = '') => [websiteHost(website), email.trim().toLowerCase()].filter(Boolean);
  for (const k of known) for (const m of marks(k.website, k.email)) if (!byContact.has(m)) byContact.set(m, k.key);
  return items.map((it) => {
    const mine = marks(it.patch.website, it.patch.email);
    const key = keys.has(it.key) ? it.key : mine.map((m) => byContact.get(m)).find(Boolean) ?? it.key;
    keys.add(key);
    for (const m of mine) if (!byContact.has(m)) byContact.set(m, key);
    return { ...it, key };
  });
}

/* ---------- Links the admin page builds ---------- */

export function digits(phone: string) {
  return phone.replace(/[^\d]/g, '');
}

export function whatsappLink(number: string, text = '') {
  const d = digits(number);
  if (!d) return '';
  return `https://wa.me/${d}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/** Opens a new Gmail message with the fields filled in. Nothing is sent until you press Send in Gmail. */
export function gmailComposeLink(to: string, subject = '', body = '') {
  const e = encodeURIComponent;
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${e(to)}&su=${e(subject)}&body=${e(body)}`;
}

/** Finds every Gmail message to or from this address. */
export function gmailSearchLink(email: string) {
  return `https://mail.google.com/mail/u/0/#search/${encodeURIComponent(email)}`;
}

/** Turns "@handle", "handle" or a full address into a link. */
export function socialLink(kind: 'instagram' | 'facebook' | 'linkedin' | 'tiktok', value: string) {
  const v = value.trim();
  if (!v) return '';
  if (/^https?:\/\//i.test(v)) return v;
  const h = v.replace(/^@/, '');
  switch (kind) {
    case 'instagram': return `https://www.instagram.com/${h}`;
    case 'facebook': return `https://www.facebook.com/${h}`;
    case 'linkedin': return `https://www.linkedin.com/company/${h}`;
    case 'tiktok': return `https://www.tiktok.com/@${h}`;
  }
}

export function websiteLink(value: string) {
  const v = value.trim();
  if (!v) return '';
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}
