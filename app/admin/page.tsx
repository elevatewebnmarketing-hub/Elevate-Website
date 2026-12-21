'use client';

import {useEffect,useState} from 'react';
import Link from 'next/link';
import Activity from '@/admin/Activity';
import { ArrowUpRight } from 'lucide-react';

const content = [['blog','Blog posts'],['portfolio','Portfolio'],['testimonials','Testimonials'],['pricing','Pricing rows']];
export default function AdminDashboardPage() {
  const [stats,setStats]=useState<(number|null)[]>([]);
  useEffect(()=>{
    const controller=new AbortController();
    Promise.all(content.map(async ([path])=>{
      try {
        const res=await fetch('/api/'+path,{signal:controller.signal});
        const rows=res.ok ? await res.json() : null;
        return Array.isArray(rows) ? rows.length : null;
      } catch {return null}
    })).then(values=>{if(!controller.signal.aborted)setStats(values)});
    return ()=>controller.abort();
  },[]);
  return <>
    <Activity/>
    <h2 className="text-lg font-bold text-primary mb-3">Site content</h2>
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
      {content.map(([path,label],i)=><Link key={path} href={'/admin/'+path} className="bg-white border rounded-xl p-4 flex items-center gap-3 text-primary hover:underline">
        <span className="font-bold text-xl">{stats[i]??'—'}</span>{label}<ArrowUpRight className="ml-auto" aria-hidden size={17}/>
      </Link>)}
    </div>
  </>;
}
