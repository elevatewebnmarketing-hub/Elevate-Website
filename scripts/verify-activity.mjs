// Offline checks. Node 24, no database, messaging or live events.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { publicPath, lagosMonth, monthBounds, summarise } from '../lib/activity.ts';
for (const path of ['/','/guides/how-to-get-recommended-by-chatgpt','/us','/ae/real-estate-website-design','/ai-visibility-check','/partners','/blog/seo']) assert(publicPath(path));
for (const path of ['/p/private','/admin','/i/private','/onboarding','/invoice-generator','/contact?a=secret','/contact#secret','/blog/../secrets','//example.org','/guides/user@email.com',null]) assert(!publicPath(path));
assert.equal(lagosMonth(Date.parse('2026-12-31T23:00:00Z')),'2027-01');
assert.deepEqual(monthBounds('2026-12'),['2026-11-30T23:00:00.000Z','2026-12-31T23:00:00.000Z']);
assert.throws(()=>monthBounds('2026-13'));
const data = summarise('2026-12',['whatsapp','whatsapp','booking','scheduled','form','checker','checked','requested','submitted'].map((kind,i)=>({kind,page:i===0?'/us':'/contact'})));
assert.equal(data.pages.length,2);
assert.equal(data.totals.whatsapp,2);
assert.equal(data.pages[0].counts.whatsapp,1);
assert.equal(data.totals.scheduled,1);
assert.equal(data.totals.booking,1);
assert.equal(data.totals.submitted,1);
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const compile = (path,extra='') => stripTypeScriptTypes(read(path).replace(/^import .*$/gm,'').replace(/^export /gm,''))+extra;
const events=[];
const tracker = Function('publicPath','window','fetch',compile('lib/enquiry-start.ts',';return {trackEnquiryStart,ENQUIRY_STARTS}'))(publicPath,{location:new URL('https://www.elevatewebandmarketing.com/us?q=secret')},async (_,o)=>events.push(JSON.parse(o.body)));
tracker.trackEnquiryStart('whatsapp');
tracker.trackEnquiryStart('whatsapp');
assert.equal(events.length,2);
assert.notEqual(events[0].id,events[1].id);
assert.equal(events[0].page,'/us');
assert(!JSON.stringify(events).includes('secret'));
const sends=[],rows=[];
const handler=Function('NextResponse','Resend','record','publicPath','ENQUIRY_STARTS','clientIp','rateOk','process',
 compile('lib/bounded-json.ts')+compile('app/api/enquiry-start/route.ts',';return POST'))(
 Response,class {emails={send:async (mail,opts)=>{sends.push([mail,opts]);return {error:null}}}},
 async (...row)=>{rows.push(row);return 'saved'},publicPath,tracker.ENQUIRY_STARTS,()=>'',()=>true,{env:{RESEND_API_KEY:'mock'}});
const send = async(body,origin='https://example.org')=>(await handler(new Request('https://example.org/api/enquiry-start',{method:'POST',headers:{origin,host:'example.org','content-type':'application/json'},body:JSON.stringify(body)}))).status;
for(const e of events) assert.equal(await send(e),204);
assert.equal(await send({...events[0],kind:'submitted'}),400);
assert.equal(await send({...events[0],page:'/i/private'}),400);
assert.equal(await send(events[0],'https://example.net'),403);
assert.equal(rows.length,2);
assert.equal(sends.length,2);
assert(sends[0][0].text.includes('https://www.elevatewebandmarketing.com/us'));
assert.notEqual(sends[0][1].idempotencyKey,sends[1][1].idempotencyKey);
console.log('Activity controls, paths, alerts, dates and totals passed.');

const {dailyCounts}=await import('../lib/activity.ts');
const now=Date.parse('2027-01-03T10:00:00Z');
const days=dailyCounts('2027-01',[{kind:'whatsapp',occurred_at:'2026-12-31T23:00:00Z'}],now);
assert.equal(days.length,3);
assert.equal(days[0].counts.whatsapp,1);
assert.equal(days[1].counts.whatsapp,0);
assert.equal(dailyCounts('2026-12',[],now)[0].date,'2026-12-21');
assert.equal(dailyCounts('2028-02',[],Date.parse('2028-03-03')).length,29);
const {parseSearch,compareSearch}=await import('../lib/search-csv.ts');
const queries='Top queries,Clicks,Impressions,CTR,Position\r\n';
const cur=parseSearch(queries+'foo,2,40,5%,10\n"design, Abuja",0,20,0%,12\nElevate web,1,1,100%,1\nnew,0,40,0%,8');
const prev=parseSearch(queries+'foo,0,50,0%,12\n"design, Abuja",1,20,5%,9');
assert.deepEqual(compareSearch(cur,prev,true).map(r=>r.moved),['Entered','','Exited']);
assert.throws(()=>compareSearch(cur,parseSearch(queries.replace('queries','pages')+'url,0,20,0%,12'),true));
assert.equal(parseSearch('Site,Linking pages,Target pages\nexample.com,10,3').rows[0].clicks,10);
console.log('Daily counts, CSV imports and matched comparisons passed.');
