import { db } from '@/backend/invoices';
import { publicPath, type Channel } from '@/lib/activity';

export async function record(kind: Channel, page: string, id: string = crypto.randomUUID()) {
  try {
    const {error} = await db().from('enquiry_activity').insert({id,kind,page});
    if (error?.code === '23505') return 'duplicate';
    if (error) throw error;
    return 'saved';
  } catch {
    console.error('Activity storage unavailable',kind);
    return 'unavailable';
  }
}

export async function completed(request: Request, kind: 'submitted'|'checked'|'requested') {
  let page = '/unknown';
  try {
    const url = new URL(request.headers.get('referer') ?? '');
    if (url.origin === request.headers.get('origin') && publicPath(url.pathname)) page = url.pathname;
  } catch { /* Missing referrer stays unattributed. */ }
  await record(kind,page);
}
