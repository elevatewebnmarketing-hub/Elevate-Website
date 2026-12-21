'use client';
import Link from 'next/link';
import {useState} from 'react';
import {parseSearch,compareSearch,type SearchFile} from '@/lib/search-csv';

const field='rounded-lg bg-white px-3 py-2 border border-slate-300 min-h-[44px] max-w-full';
const count=(n:number)=>n.toLocaleString('en-NG');
const delta=(n:number)=>n>0?'+'+count(n):count(n);
function Upload({label,onLoad}:{label:string;onLoad:(data:SearchFile|null)=>void}){
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  return <div className="min-w-0">
    <label className="font-semibold text-sm">{label}
      <input type="file" accept=".csv,text/csv" disabled={busy} className={field+' block mt-2 w-full file:mr-2 file:text-blue-800'} onChange={async e=>{
        const file=e.target.files?.[0];onLoad(null);setError('');
        if(!file)return;
        setBusy(true);
        try{
          if(file.size>5000000)throw Error('Choose one unzipped CSV under 5 MB.');
          onLoad(parseSearch(await file.text()));
        }catch(err){setError(err instanceof Error?err.message:'Could not read the file.')}
        finally{setBusy(false)}
      }}/>
    </label>
    {error&&<p className="text-red-800 mt-2" role="alert">{error}</p>}
  </div>;
}
export default function SearchReport(){
  const [cur,setCur]=useState<SearchFile|null>(null);
  const [prev,setPrev]=useState<SearchFile|null>(null);
  const [hide,setHide]=useState(true);
  const [filter,setFilter]=useState('');
  const [group,setGroup]=useState('All');
  const [limit,setLimit]=useState(50);
  const [reset,setReset]=useState(0);
  const invalid=!!(prev&&cur&&prev.kind!==cur.kind);
  const links=cur?.kind==='Linking sites';
  const rows=cur&&!invalid?compareSearch(cur,prev,hide):[];
  const near=(r:{position:number})=>r.position>10&&r.position<=20;
  const list=rows.filter(r=>r.label.toLowerCase().includes(filter.toLowerCase())&&(links||group==='All'||(group==='Near'?near(r):r.moved===group)));
  const clicks=rows.reduce((n,r)=>n+r.clicks,0);
  const metrics=links?[['Referring sites',count(rows.length)],['Linking pages',count(clicks)],['Sites with multiple target pages',count(rows.filter(r=>r.impressions>1).length)]]:
    [['Clicks',count(clicks)],['Impressions',count(rows.reduce((n,r)=>n+r.impressions,0))],['Above 10 through 20',count(rows.filter(near).length)],['Entered / exited top 10',prev?rows.filter(r=>r.moved==='Entered').length+' / '+rows.filter(r=>r.moved==='Exited').length:'—']];
  return <div className="text-primary space-y-5">
    <Link href="/admin" className="text-blue-800 underline">Enquiry overview</Link>
    <h1 className="text-3xl font-bold">Search performance</h1>
    <p>Use the <a className="underline text-blue-800" href="https://search.google.com/search-console?resource_id=https%3A%2F%2Fwww.elevatewebandmarketing.com%2F" target="_blank" rel="noreferrer">Elevate Search Console property</a>. Export Queries or Pages for 28 complete days and the prior 28 with identical country and Web filters. For referral research, compare two snapshots of Links → Top linking sites.</p>
    <section className="rounded-2xl border bg-white p-5 space-y-4">
      <div key={reset} className="grid sm:grid-cols-2 gap-4">
        <Upload label="Latest CSV" onLoad={file=>{setCur(file);setGroup('All');setFilter('');setLimit(50)}}/>
        <Upload label="Previous CSV (optional)" onLoad={file=>{setPrev(file);setGroup('All')}}/>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-600">Processed in this tab. No upload or saved history.</p>
        <button className={field} onClick={()=>{setCur(null);setPrev(null);setReset(v=>v+1);setFilter('');setGroup('All');setHide(true)}}>Clear reports</button>
      </div>
      {invalid&&<p role="alert" className="text-red-800">Reports must match. Queries and Pages cannot establish which URL ranked for a query.</p>}
    </section>
    {cur&&!invalid&&<>
      <h2 className="font-bold text-xl">{cur.kind} · exported rows only</h2>
      {cur.kind==='Queries'&&<label className="flex gap-3 items-center text-sm"><input className="w-6 h-6" type="checkbox" checked={hide} onChange={e=>setHide(e.target.checked)}/>Hide common Elevate and navigational terms (review remaining rows manually)</label>}
      <dl className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">{metrics.map(([k,v])=><div className="p-4 bg-white border rounded-xl" key={k}><dt className="text-sm">{k}</dt><dd className="text-2xl font-bold mt-1">{v}</dd></div>)}</dl>
      <p className="text-sm text-slate-600">{links?'Linking pages are counts reported by Google. Verify the destination and relevance before pursuing a listing.':'Positions are averages. Only matched rows count towards movements. To identify a query’s URL, filter by a single page in Search Console before exporting Queries.'} Missing comparisons appear as a dash. Summary cards cover the full report after brand filtering.</p>
      <div className="flex flex-wrap gap-3">
        <input className={field} type="search" placeholder="Filter rows" aria-label="Filter rows" value={filter} onChange={e=>setFilter(e.target.value)}/>
        {!links&&<select className={field} aria-label="Position filter" value={group} onChange={e=>setGroup(e.target.value)}>
          <option value="All">All positions</option><option value="Near">Above 10 through 20</option>
          <option disabled={!prev} value="Entered">Entered top 10</option><option disabled={!prev} value="Exited">Exited top 10</option>
        </select>}
      </div>
      <p role="status">{list.length} matching rows</p>
      <div role="region" tabIndex={0} aria-label="Search data" className="rounded-xl border bg-white overflow-auto max-h-[34rem] focus-visible:outline-blue-700">
        <table className="text-right w-full text-sm tabular-nums"><caption className="sr-only">{cur.kind} comparison</caption>
          <thead className="sticky top-0 bg-slate-100"><tr>{[cur.kind,...(links?['Linking pages','Change','Target pages']:['Clicks','Impressions','Change in impressions','CTR','Avg. position','Previous position','Top 10'])].map((h,i)=><th key={h} scope="col" className={'p-3 '+(!i?'text-left':'')}>{h}</th>)}</tr></thead>
          <tbody>{list.slice(0,limit).map(r=><tr key={r.label} className="border-t">
            <th scope="row" className="p-3 font-medium min-w-[13rem] max-w-md break-words text-left">{r.label}</th>
            <td className="p-3">{count(r.clicks)}</td>
            {links?<><td className="p-3">{r.before?delta(r.clicks-r.before.clicks):'—'}</td><td className="p-3">{count(r.impressions)}</td></>:<>
              <td className="p-3">{count(r.impressions)}</td><td className="p-3">{r.before?delta(r.impressions-r.before.impressions):'—'}</td>
              <td className="p-3">{r.impressions?(100*r.clicks/r.impressions).toFixed(2)+'%':'—'}</td><td className="p-3">{r.position}</td>
              <td className="p-3">{r.before?.position??'—'}</td><td className="p-3">{r.moved||(r.before?'Unchanged':'—')}</td></>}
          </tr>)}</tbody>
        </table>
      </div>
      {list.length>limit&&<button className={field} onClick={()=>setLimit(n=>n+50)}>Show 50 more</button>}
    </>}
  </div>
}
