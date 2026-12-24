import { NextResponse } from 'next/server';
import { isUuid, notFound, requireHub } from '@/backend/hub-auth';
import { apiFail } from '@/backend/http';
import { appendNote, getProspect, updateProspect } from '@/backend/outreach';
import { readBoundedJson } from '@/lib/bounded-json';
import { cleanProspectPatch } from '@/lib/outreach';

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Ctx) {
  const denied = requireHub(request);
  if (denied) return denied;
  const { id } = await params;
  if (!isUuid(id)) return notFound();
  try {
    const p = await getProspect(id);
    return p ? NextResponse.json(p) : notFound();
  } catch (error) {
    return apiFail(error, 'Get prospect');
  }
}

/** Update details, status or follow-up date. `addNote` adds a dated line; existing notes can't be replaced from here. */
export async function PATCH(request: Request, { params }: Ctx) {
  const denied = requireHub(request);
  if (denied) return denied;
  const { id } = await params;
  if (!isUuid(id)) return notFound();
  const parsed = await readBoundedJson(request, 50_000);
  if ('response' in parsed) return parsed.response;
  try {
    if (!(await getProspect(id))) return notFound();
    const { addNote, by, ...fields } = parsed.body;
    const patch = cleanProspectPatch(fields);
    delete patch.notes;
    if (!patch.name) delete patch.name;
    if (Object.keys(patch).length) await updateProspect(id, patch);
    if (typeof addNote === 'string' && addNote.trim()) {
      const who = by === 'claude' ? 'Claude' : by === 'chatgpt' ? 'ChatGPT' : 'Assistant';
      await appendNote(id, `[${new Date().toISOString().slice(0, 10)}, ${who}] ${addNote.trim().slice(0, 1000)}`);
    }
    return NextResponse.json(await getProspect(id));
  } catch (error) {
    return apiFail(error, 'Update prospect');
  }
}
