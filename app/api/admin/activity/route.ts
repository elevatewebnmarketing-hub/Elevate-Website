import { requireAdmin } from '@/lib/api-auth';
import { db } from '@/backend/invoices';
import { monthBounds, summarise, dailyCounts, stages, type Pipeline } from '@/lib/activity';

export async function GET(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const month = new URL(request.url).searchParams.get('month') ?? '';
  let bounds: string[];
  try { bounds = monthBounds(month); } catch { return new Response(null,{status:400}); }
  const headers = {'Cache-Control':'private, no-store'};
  try {
    const events: {page:string; kind:string; occurred_at:string}[] = [];
    const cutoff = new Date().toISOString();
    for (;;) {
      const {data,error} = await db().from('enquiry_activity').select('kind,page,occurred_at')
        .gte('occurred_at',bounds[0]).lt('occurred_at',bounds[1]).lt('occurred_at',cutoff)
        .order('occurred_at').order('id').range(events.length, events.length+499);
      if (error || !data) throw error;
      events.push(...data);
      if (data.length < 500) break;
    }
    // Only aggregate counts leave the server. Leads retain their current CRM stage.
    let pipeline: Pipeline | null = null;
    try {
      const result = await Promise.all(stages.map(async stage => {
        const {count,error} = await db().from('leads').select('id',{count:'exact',head:true})
          .eq('status',stage).gte('created_at',bounds[0]).lt('created_at',bounds[1]).lt('created_at',cutoff);
        if(error || count === null) throw error;
        return [stage,count] as const;
      }));
      pipeline = Object.fromEntries(result) as Pipeline;
    } catch { /* Leave unavailable CRM data distinct from zero. */ }
    return Response.json({...summarise(month,events),pipeline,asOf:cutoff,
      days:dailyCounts(month,events,Date.parse(cutoff))},{headers});
  } catch {
    return new Response(null,{status:503,headers});
  }
}
