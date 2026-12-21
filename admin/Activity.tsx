'use client';

import {useEffect,useState} from 'react';
import Link from 'next/link';
import {RefreshCw,Download,Inbox,Search,Calendar,MessageCircle,ClipboardList,FileText} from 'lucide-react';
import {channels,lagosMonth,firstDay,stages,empty,type Report,type Channel,type Counts} from '@/lib/activity';

const keys=Object.keys(channels) as Channel[];
const primary = ['whatsapp','scheduled','submitted','checked'] as const;
const icons=[MessageCircle,Calendar,FileText,ClipboardList];
const stageNames=['New','Contacted','Call booked','Quoted','Won','Lost'];
const panel='rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm min-w-0';
const control='rounded-lg border border-slate-300 bg-white text-primary px-3 py-2 min-h-[44px] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-slate-50';
const focus='focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';
const fmt=(n:number)=>n.toLocaleString('en-NG');
const paths=['/','/contact','/get-quote','/services/website-design','/services/local-seo','/locations/nigeria','/guides/how-to-get-recommended-by-chatgpt','/guides/why-your-website-isnt-on-google','/ai-visibility-check','/us','/ae/real-estate-website-design','/partners'];
function download(report:Report){
  const rows=[['Month','Page',...keys.map(k=>channels[k])],...report.pages.map(p=>[report.month,p.page,...keys.map(k=>String(p.counts[k]))])];
  const uri=URL.createObjectURL(new Blob([rows.map(r=>r.map(c=>'"'+c.replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv'}));
  const a=document.createElement('a');a.href=uri;a.download='elevate-pages-'+report.month+'.csv';a.click();
  setTimeout(()=>URL.revokeObjectURL(uri),1000);
}
function CountsTable({rows,label,column}:{rows:{page:string;counts:Counts}[];label:string;column:string}){
  return <div className={'max-h-96 overflow-auto rounded-xl border border-slate-200 '+focus} tabIndex={0} role="region" aria-label={label}>
    <table className="w-full text-sm text-right tabular-nums">
      <caption className="sr-only">{label}</caption>
      <thead className="sticky top-0 bg-slate-100 text-slate-800"><tr>
        <th scope="col" className="p-3 text-left">{column}</th>
        {keys.map(k=><th scope="col" className="p-3" key={k}>{channels[k]}</th>)}
      </tr></thead>
      <tbody>{rows.map(({page,counts})=><tr key={page} className="border-t hover:bg-slate-50">
        <th className="p-3 text-left min-w-[11rem] max-w-xs font-medium break-words" scope="row">{page==='/unknown'?'Unknown page':page}</th>
        {keys.map(k=><td key={k} className={'p-3 '+(counts[k]?'font-bold text-teal-800':'text-slate-600')}>{fmt(counts[k])}</td>)}
      </tr>)}</tbody>
    </table>
    {!rows.length&&<p className="p-4">No matching rows.</p>}
  </div>
}
function Trend({days}:{days:Report['days']}){
  const [metric,setMetric]=useState<Channel>('whatsapp');
  const points=days.map(d=>d.counts[metric]);
  const max=Math.ceil(Math.max(4,...points)/4)*4;
  const total=points.reduce((sum,n)=>sum+n,0);
  return <section className={panel}>
    <div className="flex flex-wrap justify-between items-center gap-2">
      <h2 className="text-lg font-bold">Daily activity</h2>
      <select className={control+' max-w-full'} aria-label="Daily chart metric" value={metric} onChange={e=>setMetric(e.target.value as Channel)}>
        {keys.map(k=><option key={k} value={k}>{channels[k]}</option>)}
      </select>
    </div>
    <p className="text-sm mt-2 text-slate-600">{fmt(total)} {channels[metric].toLowerCase()} across {days.length} {days.length===1?'day':'days'} of tracking</p>
    <div className="flex mt-7 mb-9 gap-2 text-xs text-slate-600" aria-hidden="true">
      <div className="flex flex-col justify-between h-48 -my-1">{[4,3,2,1,0].map(n=><span key={n}>{fmt(max*n/4)}</span>)}</div>
      <div className="relative flex-1 h-[11.5rem]">
        {[0,25,50,75,100].map(n=><div key={n} className="absolute w-full border-t border-dashed border-slate-200" style={{top:n+'%'}}/>)}
        <div className="absolute inset-0 flex justify-around gap-0.5 items-end">
          {days.map(({date},i)=><div key={date} title={date+' · '+points[i]} className="relative flex-1 max-w-10 h-full flex justify-center items-end">
            {points[i]>0?<div className="w-4/5 bg-teal-700 rounded-t" style={{height:points[i]/max*100+'%'}}/>:<span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-slate-500"/>}
            {(i===0||i===days.length-1||(i%5===0&&i<days.length-3))&&<span className="absolute top-full pt-2">{date.slice(-2)}</span>}
          </div>)}
        </div>
        {!total&&<div className="absolute inset-0 flex items-center justify-center"><span className="bg-white text-sm text-slate-600 px-3 py-1">No events for this metric</span></div>}
      </div>
    </div>
    <details><summary className="cursor-pointer text-sm text-blue-800 font-semibold py-3">View daily figures</summary>
      <CountsTable label="Counts by day" column="Lagos date" rows={days.map(d=>({page:d.date,counts:d.counts}))}/>
    </details>
  </section>
}
function Bars({items}:{items:[string,number][]}){
  const peak=Math.max(1,...items.map(i=>i[1]));
  return <dl className="space-y-3 mt-4 text-sm">{items.map(([label,value])=><div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1">
    <dt>{label}</dt><dd className="font-bold tabular-nums">{fmt(value)}</dd>
    <div aria-hidden="true" className="col-span-2 h-1.5 bg-slate-100 rounded-full"><div className="h-full bg-blue-700 rounded-full" style={{width:value*100/peak+'%'}}/></div>
  </div>)}</dl>
}
export default function Activity(){
  const [month,setMonth]=useState(()=>lagosMonth());
  const [data,setData]=useState<Report|null>(null);
  const [failed,setFailed]=useState(false);
  const [version,refresh]=useState(0);
  const [query,setQuery]=useState('');
  const [sort,setSort]=useState<Channel>('whatsapp');
  useEffect(()=>{
    const controller=new AbortController();
    setFailed(false);setData(null);
    fetch('/api/admin/activity?month='+encodeURIComponent(month),{signal:controller.signal,cache:'no-store'})
      .then(async res=>{
        if(!res.ok) throw new Error();
        const report:Report=await res.json();
        if(!Array.isArray(report.days)||report.month!==month)throw new Error();
        if(!controller.signal.aborted)setData(report);
      }).catch(()=>{if(!controller.signal.aborted)setFailed(true)});
    return ()=>controller.abort();
  },[month,version]);
  const report=data?.month===month?data:null;
  const rows=report?[...report.pages,...paths.filter(path=>!report.pages.some(r=>r.page===path)).map(page=>({page,counts:empty()}))]
    .filter(r=>r.page.toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>b.counts[sort]-a.counts[sort]):[];
  return <div className="text-primary mb-8 space-y-5 [&_button:focus-visible]:outline [&_a:focus-visible]:outline">
    <div className="flex flex-wrap justify-between items-center gap-4">
      <div><h1 className="font-heading font-bold text-3xl">Enquiry overview</h1>
        <p className="text-sm text-slate-600 mt-1">Elevate Web &amp; Marketing · Lagos time</p></div>
      <div className="flex gap-2 flex-wrap">
        <input type="month" className={control+' max-w-full'} aria-label="Reporting month" min={firstDay.slice(0,7)} max={lagosMonth()} value={month}
          onChange={e=>{const m=e.target.value;if(m>=firstDay.slice(0,7)&&m<=lagosMonth())setMonth(m)}}/>
        <button className={control} onClick={()=>refresh(n=>n+1)}><RefreshCw size={15} aria-hidden/>Refresh</button>
      </div>
    </div>
    <div role="status" className="text-sm text-slate-600">{failed?'Activity unavailable. Refresh or check the database connection.':!report?'Loading activity…':
      (month==='2026-12'?'Tracking started 21 December. ':'')+(report.pages.length?'':'No activity recorded. ')+
      'Updated '+new Date(report.asOf).toLocaleString('en-GB',{timeZone:'Africa/Lagos',dateStyle:'medium',timeStyle:'short'})}</div>
    {report&&<>
      <dl className="grid grid-cols-2 xl:grid-cols-4 gap-3 tabular-nums">
        {primary.map((k,i)=>{const Icon=icons[i];return <div key={k} className={'rounded-2xl p-4 sm:p-5 border '+(i===0?'bg-primary text-white border-primary':'bg-white border-slate-200')}>
          <dt className="text-sm font-medium break-words"><Icon size={20} aria-hidden className={'mb-3 '+(i===0?'text-teal-300':'text-blue-700')}/>{channels[k]}</dt>
          <dd className="text-3xl font-semibold mt-2">{fmt(report.totals[k])}</dd>
        </div>})}
      </dl>
      <div className="grid xl:grid-cols-[1.65fr_1fr] gap-4">
        <Trend days={report.days}/>
        <section className={panel}><h2 className="text-lg font-bold">All actions</h2>
          <Bars items={keys.map(k=>[channels[k],report.totals[k]])}/></section>
      </div>
      <section className={panel}>
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h2 className="text-lg font-bold">Lead pipeline</h2>
          <Link className={control} href="/admin/leads"><Inbox size={17} aria-hidden/>Open leads</Link>
        </div>
        <p className="text-sm text-slate-600 mb-4">Current status of leads created in the selected month. Won deals may still be awaiting payment.</p>
        {report.pipeline?<dl className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2">{stages.map((s,i)=><div key={s} className={'rounded-lg p-3 '+(s==='won'?'bg-emerald-50 text-emerald-900':'bg-slate-50')}>
          <dt className="text-sm">{stageNames[i]}</dt><dd className="text-xl font-bold">{fmt(report.pipeline![s])}</dd>
        </div>)}</dl>:<p role="status">Lead counts unavailable.</p>}
      </section>
      <section className={panel}>
        <div className="flex flex-wrap gap-2 justify-between items-center mb-3">
          <h2 className="text-lg font-bold">Activity by page</h2>
          <button className={control} onClick={()=>download({...report,pages:rows})}><Download size={16} aria-hidden/>Export shown rows</button>
        </div>
        <div className="flex flex-wrap gap-3 mb-3">
          <input aria-label="Filter by page path" type="search" value={query} placeholder="Filter by page path" className={control+' max-w-full flex-1 min-w-0'} onChange={e=>setQuery(e.target.value)}/>
          <select className={control+' max-w-full'} aria-label="Sort pages by highest count" value={sort} onChange={e=>setSort(e.target.value as Channel)}>
            {keys.map(k=><option value={k} key={k}>Most {channels[k].toLowerCase()}</option>)}
          </select>
        </div>
        <CountsTable rows={rows} column="Page" label="Activity by page" />
        <p className="mt-3 text-sm text-slate-600">Key pages stay visible at zero. Counts represent actions, not visitors. WhatsApp clicks cannot confirm sent messages. Calendly confirmations cover embedded bookings only.</p>
      </section>
    </>}
    <Link className={control} href="/admin/search"><Search size={17} aria-hidden/>Compare Search Console reports</Link>
  </div>
}
