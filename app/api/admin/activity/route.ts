import { requireAdmin } from '@/lib/api-auth';
import { db } from '@/backend/invoices';
import { monthBounds, summarise } from '@/lib/activity';

export async function GET(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const month = new URL(request.url).searchParams.get('month') ?? '';
  let bounds: string[];
  try { bounds = monthBounds(month); } catch { return new Response(null,{status:400}); }
  const headers = {'Cache-Control':'private, no-store'};
  try {
    const events: {page:string; kind:string}[] = [];
    const cutoff = new Date().toISOString();
    for (;;) {
      const {data,error} = await db().from('enquiry_activity').select('kind,page')
        .gte('occurred_at',bounds[0]).lt('occurred_at',bounds[1]).lt('occurred_at',cutoff)
        .order('occurred_at').order('id').range(events.length, events.length+499);
      if (error || !data) throw error;
      events.push(...data);
      if (data.length < 500) break;
    }
    return Response.json(summarise(month,events),{headers});
  } catch {
    return new Response(null,{status:503,headers});
  }
}
