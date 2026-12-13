'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Send, Search, Plus, Upload, Download, Globe, Mail, MessageCircle, Phone, Copy, Trash2, ExternalLink, Check, Clock, List, LayoutGrid } from 'lucide-react';
import { Breadcrumbs } from '@/admin/Breadcrumbs';
import { CardSkeleton } from '@/admin/Skeleton';
import {
  CHANNELS,
  PROSPECT_STATUSES,
  gmailComposeLink,
  gmailSearchLink,
  socialLink,
  websiteLink,
  whatsappLink,
  type Channel,
  type OutreachMessage,
  type Prospect,
  type ProspectStatus,
  type ProspectWithMessages,
} from '@/lib/outreach';

const STATUS_STYLE: Record<ProspectStatus, string> = {
  new: 'bg-gray-100 text-gray-700',
  drafted: 'bg-sky-50 text-sky-700',
  contacted: 'bg-indigo-50 text-indigo-700',
  replied: 'bg-amber-50 text-amber-800',
  talking: 'bg-violet-50 text-violet-700',
  won: 'bg-emerald-50 text-emerald-700',
  lost: 'bg-gray-100 text-gray-500',
  not_interested: 'bg-gray-100 text-gray-500',
};

const CLOSED: ProspectStatus[] = ['won', 'lost', 'not_interested'];
const statusLabel = (s: ProspectStatus) => PROSPECT_STATUSES.find((x) => x.value === s)?.label ?? s;
const channelLabel = (c: Channel) => CHANNELS.find((x) => x.value === c)?.label ?? c;
const fmt = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '';
const today = () => new Date().toISOString().slice(0, 10);

async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { credentials: 'include', cache: 'no-store', ...init, headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || 'Something went wrong');
  return data as T;
}

export default function AdminOutreachPage() {
  const [items, setItems] = useState<Prospect[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [filter, setFilter] = useState<ProspectStatus | 'open' | 'all' | 'due'>('open');
  const [country, setCountry] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [view, setView] = useState<'list' | 'board'>('list');
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(() => {
    return api<Prospect[]>('/api/outreach')
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const p of items) c[p.status] = (c[p.status] ?? 0) + 1;
    return c;
  }, [items]);
  const countries = useMemo(() => [...new Set(items.map((p) => p.country).filter(Boolean))].sort(), [items]);
  const due = items.filter((p) => p.nextFollowUp && p.nextFollowUp <= today() && !CLOSED.includes(p.status)).length;

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((p) => {
      if (filter === 'open' && CLOSED.includes(p.status)) return false;
      if (filter === 'due' && !(p.nextFollowUp && p.nextFollowUp <= today() && !CLOSED.includes(p.status))) return false;
      if (filter !== 'open' && filter !== 'all' && filter !== 'due' && p.status !== filter) return false;
      if (country !== 'all' && p.country !== country) return false;
      if (!q) return true;
      return [p.name, p.niche, p.city, p.area, p.email, p.website, p.instagram, p.phone, p.whatsapp].some((v) => v.toLowerCase().includes(q));
    });
  }, [items, filter, country, query]);

  async function importFile(file: File) {
    setError('');
    setNotice('Importing…');
    try {
      const text = await file.text();
      const r = await api<{ created: number; updated: number; messagesAdded: number; skipped: number }>('/api/outreach/import', { method: 'POST', body: text });
      setNotice(`Imported: ${r.created} new, ${r.updated} updated, ${r.messagesAdded} messages added${r.skipped ? `, ${r.skipped} skipped (no name)` : ''}.`);
      await load();
    } catch (e) {
      setNotice('');
      setError((e as Error).message);
    }
  }

  function patchLocal(id: string, patch: Partial<Prospect>) {
    setItems((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  // Board: same country and search filters as the list, every stage shown.
  const boardItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((p) => {
      if (country !== 'all' && p.country !== country) return false;
      if (!q) return true;
      return [p.name, p.niche, p.city, p.area, p.email, p.website, p.instagram, p.phone, p.whatsapp].some((v) => v.toLowerCase().includes(q));
    });
  }, [items, country, query]);

  async function moveTo(id: string, status: ProspectStatus) {
    const before = items.find((p) => p.id === id);
    if (!before || before.status === status) return;
    setError('');
    patchLocal(id, { status });
    try {
      await api(`/api/outreach/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) });
    } catch (e) {
      patchLocal(id, { status: before.status });
      setError((e as Error).message);
    }
  }

  function openInList(id: string) {
    setFilter('all');
    setView('list');
    setOpenId(id);
    setTimeout(() => document.getElementById(`prospect-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  }

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Dashboard', href: '/admin' }, { label: 'Outreach' }]} />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
        <h1 className="font-heading font-bold text-3xl text-primary flex items-center gap-2">
          <Send size={26} className="text-accent" aria-hidden /> Outreach
        </h1>
        <div className="flex flex-wrap gap-2 text-sm">
          <button type="button" onClick={() => setAdding((v) => !v)} className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent text-white hover:bg-accent/90">
            <Plus size={15} aria-hidden /> Add business
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50">
            <Upload size={15} aria-hidden /> Import
          </button>
          <a href="/api/outreach/export" className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50">
            <Download size={15} aria-hidden /> Export
          </a>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) importFile(f);
              e.target.value = '';
            }}
          />
        </div>
      </div>
      <p className="text-text/80 mb-6">
        Businesses you reach out to first. Each one keeps its links, what we saw wrong online, and every message sent or received, so a reply can be picked up at a glance. Nothing is sent from here: the buttons open Gmail or WhatsApp with the message filled in.
      </p>

      {adding && <AddProspect onDone={(id) => { setAdding(false); load().then(() => setOpenId(id)); }} onCancel={() => setAdding(false)} />}

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mb-4" aria-label="Pipeline">
        {PROSPECT_STATUSES.map((s) => (
          <button
            key={s.value}
            type="button"
            onClick={() => {
              setFilter(s.value);
              setView('list');
            }}
            aria-pressed={view === 'list' && filter === s.value}
            className={`rounded-xl border p-3 text-left transition ${filter === s.value ? 'border-accent bg-accent/5' : 'border-gray-200 bg-white hover:border-accent'}`}
          >
            <span className="block font-heading font-bold text-2xl text-primary">{counts[s.value] ?? 0}</span>
            <span className="text-xs text-text/70">{s.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-6 text-sm">
        <div className="flex rounded-full border border-gray-200 bg-white p-0.5" role="group" aria-label="View">
          {(['list', 'board'] as const).map((v) => (
            <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`flex items-center gap-1 px-3 py-1 rounded-full ${view === v ? 'bg-accent/10 text-primary font-medium' : ''}`}>
              {v === 'list' ? <List size={14} aria-hidden /> : <LayoutGrid size={14} aria-hidden />} {v === 'list' ? 'List' : 'Pipeline'}
            </button>
          ))}
        </div>
        {view === 'list' && (['open', 'due', 'all'] as const).map((f) => (
          <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={`px-3 py-1.5 rounded-full border ${filter === f ? 'border-accent bg-accent/10 text-primary font-medium' : 'border-gray-200 bg-white'}`}>
            {f === 'open' ? 'Still open' : f === 'due' ? `Follow up due (${due})` : `All (${items.length})`}
          </button>
        ))}
        <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Country" className="px-3 py-1.5 rounded-full border border-gray-200 bg-white">
          <option value="all">All countries</option>
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <label className="relative ml-auto">
          <span className="sr-only">Search</span>
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text/50" aria-hidden />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, city, email, site" className="pl-8 pr-3 py-1.5 rounded-full border border-gray-200 bg-white w-64" />
        </label>
      </div>

      {notice && <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">{notice}</div>}
      {error && <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm">{error}</div>}

      {loading ? (
        <CardSkeleton />
      ) : view === 'board' ? (
        <Board items={boardItems} onMove={moveTo} onOpen={openInList} />
      ) : shown.length === 0 ? (
        <div className="p-10 text-center bg-white rounded-card shadow-soft border border-gray-100">
          <Send className="mx-auto mb-3 text-text/40" size={32} aria-hidden />
          <p className="text-text/80">{items.length ? 'No businesses in this view.' : 'No businesses yet. Import a file or add one.'}</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {shown.map((p) => (
            <li key={p.id} id={`prospect-${p.id}`} className="bg-white rounded-card shadow-soft border border-gray-100 scroll-mt-4">
              <button type="button" onClick={() => setOpenId(openId === p.id ? null : p.id)} aria-expanded={openId === p.id} className="w-full flex flex-wrap items-center justify-between gap-3 p-5 text-left">
                <span className="min-w-0">
                  <span className="font-heading font-semibold text-primary">{p.name}</span>
                  {p.niche && <span className="text-text/70"> · {p.niche}</span>}
                  <span className="block text-sm text-text/60">
                    {[p.area || p.city, p.country].filter(Boolean).join(', ')}
                    {p.messageCount ? ` · ${p.messageCount} message${p.messageCount === 1 ? '' : 's'}` : ''}
                    {p.lastTouchAt && ` · last ${fmt(p.lastTouchAt)}`}
                  </span>
                  {p.diagnosis && <span className="block text-sm text-text/70 mt-1 line-clamp-1">{p.diagnosis}</span>}
                </span>
                <span className="flex items-center gap-2">
                  {p.nextFollowUp && !CLOSED.includes(p.status) && (
                    <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${p.nextFollowUp <= today() ? 'bg-red-50 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                      <Clock size={12} aria-hidden /> {p.nextFollowUp}
                    </span>
                  )}
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLE[p.status]}`}>{statusLabel(p.status)}</span>
                </span>
              </button>
              {openId === p.id && (
                <ProspectPanel
                  id={p.id}
                  onChanged={(patch) => patchLocal(p.id, patch)}
                  onDeleted={() => {
                    setItems((l) => l.filter((x) => x.id !== p.id));
                    setOpenId(null);
                  }}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Board({ items, onMove, onOpen }: { items: Prospect[]; onMove: (id: string, s: ProspectStatus) => void; onOpen: (id: string) => void }) {
  const [over, setOver] = useState<ProspectStatus | null>(null);
  const byStatus = useMemo(() => {
    const m = new Map<ProspectStatus, Prospect[]>();
    for (const s of PROSPECT_STATUSES) m.set(s.value, []);
    for (const p of items) m.get(p.status)?.push(p);
    // Follow-ups that are due first, then the most recently touched.
    for (const list of m.values())
      list.sort((a, b) => (a.nextFollowUp ?? '9999').localeCompare(b.nextFollowUp ?? '9999') || (b.lastTouchAt ?? '').localeCompare(a.lastTouchAt ?? ''));
    return m;
  }, [items]);

  return (
    <div className="overflow-x-auto pb-2" aria-label="Pipeline board">
      <div className="flex gap-3 min-w-max">
        {PROSPECT_STATUSES.map((s) => {
          const list = byStatus.get(s.value) ?? [];
          return (
            <section
              key={s.value}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(s.value);
              }}
              onDragLeave={() => setOver((o) => (o === s.value ? null : o))}
              onDrop={(e) => {
                e.preventDefault();
                setOver(null);
                const id = e.dataTransfer.getData('text/plain');
                if (id) onMove(id, s.value);
              }}
              className={`w-64 shrink-0 rounded-card border p-2 ${over === s.value ? 'border-accent bg-accent/5' : 'border-gray-200 bg-gray-50'}`}
            >
              <h2 className="flex items-center justify-between px-1 pb-2 text-sm font-semibold text-primary">
                <span>{s.label}</span>
                <span className="text-xs font-normal text-text/60">{list.length}</span>
              </h2>
              <ul className="space-y-2 max-h-[70vh] overflow-y-auto">
                {list.map((p) => (
                  <li
                    key={p.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', p.id);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    className="bg-white rounded-xl border border-gray-100 shadow-soft p-3 text-sm cursor-grab active:cursor-grabbing"
                  >
                    <button type="button" onClick={() => onOpen(p.id)} className="block w-full text-left">
                      <span className="block font-medium text-primary line-clamp-1">{p.name}</span>
                      <span className="block text-xs text-text/60 line-clamp-1">{[p.niche, p.country].filter(Boolean).join(' · ')}</span>
                      {p.lastTouchAt && <span className="block text-xs text-text/50">Last {fmt(p.lastTouchAt)}</span>}
                    </button>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      {p.nextFollowUp && !CLOSED.includes(p.status) ? (
                        <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${p.nextFollowUp <= today() ? 'bg-red-50 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                          <Clock size={11} aria-hidden /> {p.nextFollowUp}
                        </span>
                      ) : (
                        <span />
                      )}
                      <select
                        value={p.status}
                        onChange={(e) => onMove(p.id, e.target.value as ProspectStatus)}
                        aria-label={`Move ${p.name} to`}
                        className="text-xs border border-gray-200 rounded-md px-1 py-0.5 bg-white"
                      >
                        {PROSPECT_STATUSES.map((o) => (
                          <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function AddProspect({ onDone, onCancel }: { onDone: (id: string) => void; onCancel: () => void }) {
  const [f, setF] = useState({ name: '', niche: '', country: '', city: '', website: '', email: '', whatsapp: '', instagram: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      const r = await api<{ id: string }>('/api/outreach', { method: 'POST', body: JSON.stringify(f) });
      onDone(r.id);
    } catch (e2) {
      setErr((e2 as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={save} className="mb-6 p-5 bg-white rounded-card shadow-soft border border-gray-100 grid sm:grid-cols-2 gap-3">
      {(Object.keys(f) as (keyof typeof f)[]).map((k) => (
        <label key={k} className="text-sm">
          <span className="block text-text/70 mb-1 capitalize">{k === 'whatsapp' ? 'WhatsApp' : k}</span>
          <input value={f[k]} required={k === 'name'} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200" />
        </label>
      ))}
      {err && <p className="sm:col-span-2 text-sm text-red-700">{err}</p>}
      <div className="sm:col-span-2 flex gap-2">
        <button type="submit" disabled={busy} className="px-4 py-2 rounded-lg bg-accent text-white disabled:opacity-50">Add</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg border border-gray-200">Cancel</button>
      </div>
    </form>
  );
}

const DETAIL_FIELDS: [keyof Prospect, string][] = [
  ['name', 'Business name'],
  ['niche', 'Niche'],
  ['country', 'Country'],
  ['city', 'City'],
  ['area', 'Area'],
  ['website', 'Website'],
  ['email', 'Email'],
  ['phone', 'Phone'],
  ['whatsapp', 'WhatsApp'],
  ['instagram', 'Instagram'],
  ['facebook', 'Facebook'],
  ['linkedin', 'LinkedIn'],
  ['tiktok', 'TikTok'],
  ['offer', 'Package to pitch'],
  ['bestTime', 'Best time to reach them'],
  ['source', 'Where we found them'],
];

function ProspectPanel({ id, onChanged, onDeleted }: { id: string; onChanged: (patch: Partial<Prospect>) => void; onDeleted: () => void }) {
  const [p, setP] = useState<ProspectWithMessages | null>(null);
  const [draft, setDraft] = useState<Partial<Prospect>>({});
  const [err, setErr] = useState('');
  const [saved, setSaved] = useState('');
  const [editing, setEditing] = useState(false);

  const reload = useCallback(() => {
    api<ProspectWithMessages>(`/api/outreach/${id}`).then(setP).catch((e) => setErr(e.message));
  }, [id]);
  useEffect(() => {
    reload();
  }, [reload]);

  if (err && !p) return <div className="px-5 pb-5 text-sm text-red-700">{err}</div>;
  if (!p) return <div className="px-5 pb-5 text-sm text-text/60">Loading…</div>;

  const v = { ...p, ...draft };
  const latestDraft = [...p.messages].reverse().find((m) => m.direction === 'out');
  const waNumber = v.whatsapp || v.phone;

  async function save(patch: Partial<Prospect>) {
    setErr('');
    try {
      await api(`/api/outreach/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
      setP((cur) => (cur ? { ...cur, ...patch } : cur));
      onChanged(patch);
      setDraft({});
      setSaved('Saved');
      setTimeout(() => setSaved(''), 1500);
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  async function remove() {
    if (!confirm(`Delete ${p?.name} and all its messages for good?`)) return;
    try {
      await api(`/api/outreach/${id}`, { method: 'DELETE' });
      onDeleted();
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  const links: [string, string][] = (
    [
      ['Website', websiteLink(v.website)],
      ['Instagram', socialLink('instagram', v.instagram)],
      ['Facebook', socialLink('facebook', v.facebook)],
      ['LinkedIn', socialLink('linkedin', v.linkedin)],
      ['TikTok', socialLink('tiktok', v.tiktok)],
      ...v.otherLinks.map((l) => [l.label || 'Link', l.url] as [string, string]),
    ] as [string, string][]
  ).filter(([, url]) => url);

  return (
    <div className="px-5 pb-5 border-t border-gray-100 pt-4 space-y-5">
      <div className="flex flex-wrap gap-2 text-sm">
        {links.map(([label, url]) => (
          <a key={label + url} href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">
            {label === 'Website' ? <Globe size={15} aria-hidden /> : <ExternalLink size={14} aria-hidden />} {label}
          </a>
        ))}
        {waNumber && (
          <a href={whatsappLink(waNumber, latestDraft?.channel === 'whatsapp' && latestDraft.status === 'draft' ? latestDraft.body : '')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">
            <MessageCircle size={15} aria-hidden /> WhatsApp
          </a>
        )}
        {v.phone && (
          <a href={`tel:${v.phone.replace(/[^\d+]/g, '')}`} className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">
            <Phone size={15} aria-hidden /> Call
          </a>
        )}
        {v.email && (
          <>
            <a href={gmailComposeLink(v.email)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Mail size={15} aria-hidden /> New email
            </a>
            <a href={gmailSearchLink(v.email)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">
              <Search size={15} aria-hidden /> Their emails in Gmail
            </a>
          </>
        )}
        <button type="button" onClick={remove} className="ml-auto p-1.5 text-text/50 hover:text-red-600" aria-label="Delete business">
          <Trash2 size={16} />
        </button>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 text-sm">
        <label>
          <span className="block font-medium text-primary mb-1">Status</span>
          <select value={v.status} onChange={(e) => save({ status: e.target.value as ProspectStatus })} className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white">
            {PROSPECT_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="block font-medium text-primary mb-1">Next follow-up</span>
          <input type="date" value={v.nextFollowUp ?? ''} onChange={(e) => save({ nextFollowUp: e.target.value || null })} className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white" />
        </label>
        <div className="self-end text-text/60">{saved || (p.updatedAt && `Updated ${fmt(p.updatedAt)}`)}</div>
      </div>

      {(v.diagnosis || v.fit) && !editing && (
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          {v.diagnosis && (
            <div>
              <p className="text-text/60">What we saw online</p>
              <p className="whitespace-pre-line">{v.diagnosis}</p>
            </div>
          )}
          {v.fit && (
            <div>
              <p className="text-text/60">Why they can pay</p>
              <p className="whitespace-pre-line">{v.fit}</p>
            </div>
          )}
        </div>
      )}

      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save(draft).then(() => setEditing(false));
          }}
          className="grid sm:grid-cols-2 gap-3 text-sm"
        >
          {DETAIL_FIELDS.map(([k, label]) => (
            <label key={k}>
              <span className="block text-text/70 mb-1">{label}</span>
              <input value={String(v[k] ?? '')} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200" />
            </label>
          ))}
          <label className="sm:col-span-2">
            <span className="block text-text/70 mb-1">What we saw online</span>
            <textarea rows={3} value={v.diagnosis} onChange={(e) => setDraft({ ...draft, diagnosis: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200" />
          </label>
          <label className="sm:col-span-2">
            <span className="block text-text/70 mb-1">Why they can pay</span>
            <textarea rows={2} value={v.fit} onChange={(e) => setDraft({ ...draft, fit: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200" />
          </label>
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-accent text-white">Save details</button>
            <button type="button" onClick={() => { setDraft({}); setEditing(false); }} className="px-4 py-2 rounded-lg border border-gray-200">Cancel</button>
          </div>
        </form>
      ) : (
        <div>
          <dl className="grid sm:grid-cols-3 gap-x-8 gap-y-2 text-sm">
            {DETAIL_FIELDS.filter(([k]) => !['name', 'website', 'instagram', 'facebook', 'linkedin', 'tiktok'].includes(k) && v[k])
              .map(([k, label]) => (
                <div key={k}>
                  <dt className="text-text/60">{label}</dt>
                  <dd className="break-words">{String(v[k])}</dd>
                </div>
              ))}
          </dl>
          <button type="button" onClick={() => setEditing(true)} className="mt-3 text-sm text-accent hover:underline">Edit details and links</button>
        </div>
      )}

      <Timeline messages={p.messages} prospect={v} onChange={reload} onStatus={(s) => onChanged({ status: s })} />

      <label className="block text-sm">
        <span className="block font-medium text-primary mb-1">Your notes (private)</span>
        <textarea
          rows={3}
          className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white"
          value={v.notes}
          onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
          onBlur={() => draft.notes !== undefined && draft.notes !== p.notes && save({ notes: draft.notes })}
          placeholder="What you discussed, next step, what they care about…"
        />
        <span className="text-xs text-text/60">Saved when you click away.</span>
      </label>
      {err && <p className="text-sm text-red-700">{err}</p>}
    </div>
  );
}

function Timeline({ messages, prospect, onChange, onStatus }: { messages: OutreachMessage[]; prospect: Prospect; onChange: () => void; onStatus: (s: ProspectStatus) => void }) {
  const [err, setErr] = useState('');
  const [copied, setCopied] = useState('');
  const [logging, setLogging] = useState(false);
  const blank = { channel: 'email' as Channel, direction: 'out' as 'out' | 'in', status: 'sent' as 'sent' | 'draft', to: prospect.email, subject: '', body: '', sentAt: '' };
  const [m, setM] = useState(blank);

  async function call(url: string, init: RequestInit) {
    setErr('');
    try {
      await api(url, init);
      onChange();
      const fresh = await api<Prospect>(`/api/outreach/${prospect.id}`);
      onStatus(fresh.status);
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  async function copy(text: string, id: string) {
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(id);
    setTimeout(() => setCopied(''), 1500);
  }

  function openLink(msg: OutreachMessage) {
    if (msg.channel === 'email' && (msg.to || prospect.email)) return gmailComposeLink(msg.to || prospect.email, msg.subject, msg.body);
    if (msg.channel === 'whatsapp' && (prospect.whatsapp || prospect.phone)) return whatsappLink(prospect.whatsapp || prospect.phone, msg.body);
    return '';
  }

  return (
    <section aria-label="Messages">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-heading font-semibold text-primary">Messages</h3>
        <button type="button" onClick={() => setLogging((x) => !x)} className="text-sm text-accent hover:underline">
          {logging ? 'Close' : 'Log a message or reply'}
        </button>
      </div>
      {messages.length === 0 && !logging && <p className="text-sm text-text/60">No messages yet.</p>}
      <ol className="space-y-3">
        {messages.map((msg) => {
          const link = msg.status === 'draft' ? openLink(msg) : '';
          return (
            <li key={msg.id} className={`rounded-xl border p-4 text-sm ${msg.direction === 'in' ? 'border-amber-200 bg-amber-50/50 ml-6' : msg.status === 'draft' ? 'border-dashed border-gray-300' : 'border-gray-200'}`}>
              <div className="flex flex-wrap items-center gap-2 text-xs text-text/60 mb-2">
                <span className="font-medium text-primary">{msg.direction === 'in' ? 'They replied' : msg.status === 'draft' ? 'Draft' : 'We sent'}</span>
                <span>· {channelLabel(msg.channel)}</span>
                {msg.to && <span>· to {msg.to}</span>}
                {msg.sentAt && <span>· {fmt(msg.sentAt)}</span>}
              </div>
              {msg.subject && <p className="font-medium mb-1">{msg.subject}</p>}
              <p className="whitespace-pre-line text-text/90">{msg.body}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {link && (
                  <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white hover:bg-accent/90">
                    {msg.channel === 'whatsapp' ? <MessageCircle size={14} aria-hidden /> : <Mail size={14} aria-hidden />} Open in {msg.channel === 'whatsapp' ? 'WhatsApp' : 'Gmail'}
                  </a>
                )}
                {msg.status === 'draft' && (
                  <button type="button" onClick={() => call(`/api/outreach/messages/${msg.id}`, { method: 'PATCH', body: JSON.stringify({ markSent: true }) })} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50">
                    <Check size={14} aria-hidden /> I sent it
                  </button>
                )}
                <button type="button" onClick={() => copy(msg.body, msg.id)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50">
                  <Copy size={14} aria-hidden /> {copied === msg.id ? 'Copied' : 'Copy'}
                </button>
                <button type="button" onClick={() => confirm('Delete this message?') && call(`/api/outreach/messages/${msg.id}`, { method: 'DELETE' })} className="ml-auto p-1.5 text-text/40 hover:text-red-600" aria-label="Delete message">
                  <Trash2 size={14} />
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      {logging && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await call(`/api/outreach/${prospect.id}/messages`, {
              method: 'POST',
              body: JSON.stringify({ ...m, sentAt: m.sentAt ? new Date(m.sentAt).toISOString() : undefined }),
            });
            setM(blank);
            setLogging(false);
          }}
          className="mt-4 p-4 rounded-xl border border-gray-200 grid sm:grid-cols-2 gap-3 text-sm"
        >
          <label>
            <span className="block text-text/70 mb-1">What is it?</span>
            <select
              value={m.direction === 'in' ? 'in' : m.status}
              onChange={(e) => setM({ ...m, direction: e.target.value === 'in' ? 'in' : 'out', status: e.target.value === 'draft' ? 'draft' : 'sent' })}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white"
            >
              <option value="sent">A message I sent</option>
              <option value="in">Their reply</option>
              <option value="draft">A draft to send later</option>
            </select>
          </label>
          <label>
            <span className="block text-text/70 mb-1">Channel</span>
            <select value={m.channel} onChange={(e) => setM({ ...m, channel: e.target.value as Channel })} className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white">
              {CHANNELS.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </label>
          {m.direction === 'out' && (
            <label>
              <span className="block text-text/70 mb-1">To</span>
              <input value={m.to} onChange={(e) => setM({ ...m, to: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200" />
            </label>
          )}
          {m.status !== 'draft' && (
            <label>
              <span className="block text-text/70 mb-1">When (leave blank for now)</span>
              <input type="datetime-local" value={m.sentAt} onChange={(e) => setM({ ...m, sentAt: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200" />
            </label>
          )}
          {m.channel === 'email' && (
            <label className="sm:col-span-2">
              <span className="block text-text/70 mb-1">Subject</span>
              <input value={m.subject} onChange={(e) => setM({ ...m, subject: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200" />
            </label>
          )}
          <label className="sm:col-span-2">
            <span className="block text-text/70 mb-1">Message</span>
            <textarea required rows={5} value={m.body} onChange={(e) => setM({ ...m, body: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200" />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="px-4 py-2 rounded-lg bg-accent text-white">Save message</button>
          </div>
        </form>
      )}
      {err && <p className="mt-2 text-sm text-red-700">{err}</p>}
    </section>
  );
}
