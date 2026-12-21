'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { channels, lagosMonth, type Channel, type Summary } from '@/lib/activity';

const keys = Object.keys(channels) as Channel[];
const ring = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';
export default function Activity() {
  const [month,setMonth] = useState(() => lagosMonth());
  const [version,refresh] = useState(0);
  const [data,setData] = useState<Summary|null>(null);
  const [failed,setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    setData(null);
    setFailed(false);
    fetch('/api/admin/activity?month=' + encodeURIComponent(month), {
      signal: controller.signal, cache:'no-store', credentials:'same-origin',
    }).then(async res => {
      if (!res.ok) throw new Error();
      const summary: Summary = await res.json();
      if (!controller.signal.aborted) setData(summary);
    }).catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  },[month,version]);

  return <section aria-labelledby="activity-title" className="mb-10">
    <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
      <div>
        <h2 id="activity-title" className="text-xl font-bold text-primary">Enquiry activity</h2>
        <p className="text-sm text-slate-600">Lagos time · <Link href="/admin/leads" className="underline">Open the lead inbox</Link></p>
      </div>
      <div className="flex items-end flex-wrap gap-3">
        <label className="text-sm font-medium">Reporting month
          <input className={'block border border-slate-400 rounded-lg p-2 min-h-[44px] mt-1 ' + ring}
            type="month" max={lagosMonth()} value={month} onChange={e=>{if(e.target.value) setMonth(e.target.value)}}/>
        </label>
        <button type="button" onClick={()=>refresh(v=>v+1)} className={'bg-primary text-white px-4 rounded-lg min-h-[44px] ' + ring}>Refresh</button>
      </div>
    </div>
    <div role="status" className="text-slate-700">{failed ? 'Activity data unavailable. Check the database connection and enquiry activity migration, then refresh.' : data?.month !== month ? 'Loading activity…' : !data.pages.length ? 'No activity recorded for this month. Earlier activity cannot be reconstructed from notification emails.' : ''}</div>
    {data && data.month === month && data.pages.length > 0 && <>
      <dl className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {keys.map(k=><div key={k} className={'rounded-xl border p-4 '+(k==='whatsapp'?'bg-emerald-950 border-emerald-950 text-white':'bg-white border-slate-200 text-primary')}>
          <dt className="text-sm font-medium">{channels[k]}</dt>
          <dd className="text-3xl font-bold mt-2 tabular-nums">{data.totals[k].toLocaleString('en-NG')}</dd>
        </div>)}
      </dl>
      <div role="region" aria-label="Activity by page" tabIndex={0} className={'mt-5 overflow-auto max-h-[28rem] rounded-xl bg-white border border-slate-200 ' + ring}>
        <table className="w-full text-sm text-left tabular-nums">
          <caption className="p-4 text-left font-bold">Activity by page · {month}</caption>
          <thead className="sticky top-0 bg-slate-100 text-primary"><tr><th className="px-4 py-3" scope="col">Page</th>
            {keys.map(k=><th className="text-right p-3" key={k} scope="col">{channels[k]}</th>)}</tr></thead>
          <tbody>{data.pages.map(({page,counts})=><tr className="border-t border-slate-200" key={page}>
            <th scope="row" className="min-w-[13rem] max-w-xs break-words px-4 py-3 font-medium">{page==='/unknown'?'Unknown page':page}</th>
            {keys.map(k=><td key={k} className="p-3 text-right">{counts[k]}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </>}
    <p className="mt-3 text-sm text-slate-600">Counts are actions on each page. A click does not confirm a message or identify a person. Only embedded Calendly confirmations are captured. Check Calendly for cancellations and external bookings.</p>
  </section>;
}
