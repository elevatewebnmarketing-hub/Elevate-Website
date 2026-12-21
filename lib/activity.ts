export const channels = {
  whatsapp: 'WhatsApp clicks', booking: 'Booking opens', scheduled: 'Calendly confirmations',
  form: 'Form starts', submitted: 'Forms submitted', checker: 'Checker clicks',
  checked: 'Checks completed', requested: 'Fix lists requested',
} as const;
export type Channel = keyof typeof channels;
export type Counts = Record<Channel, number>;
export type Summary = { month: string; totals: Counts; pages: {page: string; counts: Counts}[] };
export const empty = () => Object.fromEntries(Object.keys(channels).map(key => [key, 0])) as Counts;

// Only public route shapes. No URL parameters, arbitrary tokens, account or client paths.
const pages = new Set(('/ /about /services /portfolio /blog /process /pricing /contact /faq /get-quote /team /how-to-get-more-customers /google-business-profile-website-offer /ai-visibility-check /uk /us /ae/real-estate-website-design /partners /case-studies /terms /privacy /guides /locations /ca /au').split(' '));
export function publicPath(path: unknown): path is string {
  return typeof path === 'string' && path.length <= 200 && (pages.has(path) ||
    /^\/(blog|services|portfolio|guides|locations|websites-for|case-studies)\/[a-z0-9][a-z0-9_-]*$/i.test(path));
}
export function lagosMonth(now = Date.now()) {
  return new Date(now + 3600000).toISOString().slice(0, 7);
}
export function monthBounds(month: string) {
  if (!/^20\d\d-(0[1-9]|1[0-2])$/.test(month)) throw new Error('Invalid month');
  const [y,m] = month.split('-').map(Number);
  return [m-1,m].map(index => new Date(Date.UTC(y,index,1,-1)).toISOString());
}
export function summarise(month: string, events: {page:string; kind:string}[]): Summary {
  const totals = empty();
  const pages = new Map<string,Counts>();
  for (const {page,kind} of events) {
    if (!Object.hasOwn(channels, kind)) continue;
    const counts = pages.get(page) ?? empty();
    counts[kind as Channel]++;
    totals[kind as Channel]++;
    pages.set(page,counts);
  }
  return {month,totals,pages:Array.from(pages,([page,counts])=>({page,counts}))
    .sort((a,b)=>b.counts.whatsapp-a.counts.whatsapp || b.counts.scheduled-a.counts.scheduled || a.page.localeCompare(b.page))};
}

export const stages = ['new','contacted','call_booked','quoted','won','lost'] as const;
export type Pipeline = Record<typeof stages[number],number>;
export type Report = Summary & {
  days: {date:string; counts: Counts}[];
  pipeline: Pipeline | null;
  asOf: string;
};
export const firstDay = '2026-12-21';
export function dailyCounts(month:string, rows:{occurred_at:string;kind:string}[], now:number) {
  const [start,end] = monthBounds(month).map(Date.parse);
  const days = new Map<string,Counts>();
  const key = (time:number) => new Date(time+3600000).toISOString().slice(0,10);
  for(let t=start;t<end && t<=now;t+=86400000) {
    if(key(t)>=firstDay) days.set(key(t),empty());
  }
  for(const row of rows) {
    const time = Date.parse(row.occurred_at);
    if(!Number.isFinite(time) || time>now || !Object.hasOwn(channels,row.kind)) continue;
    const counts=days.get(key(time));
    if(counts) counts[row.kind as Channel]++;
  }
  return Array.from(days,([date,counts])=>({date,counts}));
}
