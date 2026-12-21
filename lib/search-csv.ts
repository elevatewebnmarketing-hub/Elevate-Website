// Search Console CSV exports only. Never upload these rows or persist visitor queries.
export type SearchRow={label:string; clicks:number; impressions:number; position:number};
export type SearchFile={kind:'Queries'|'Pages'|'Linking sites';rows:SearchRow[]};
function csv(text:string){
  const rows:string[][]=[];
  let row:string[]=[],field='',quoted=false;
  for(let i=0;i<=text.length;i++){
    const ch=text[i]??'\n';
    if(ch==='"'){
      if(quoted&&text[i+1]==='"'){field+='"';i++}
      else quoted=!quoted;
    }else if(!quoted&&(ch===','||ch==='\n'||ch==='\r')){
      row.push(field.trim());field='';
      if(ch!==','){
        if(row.some(Boolean))rows.push(row);
        row=[];
      }
    }else field+=ch;
  }
  if(quoted)throw Error('Unclosed quote in CSV.');
  return rows;
}
export function parseSearch(text:string):SearchFile{
  const [header,...records]=csv(text);
  const h=header?.map(c=>c.toLowerCase())??[];
  const kind=/^(top )?queries$|^query$/.test(h[0])?'Queries':/^(top )?pages$|^page$/.test(h[0])?'Pages':
    /^(top )?linking sites?$|^site$|^domain$/.test(h[0])?'Linking sites':null;
  const links=kind==='Linking sites';
  const a=h.indexOf(links?'linking pages':'clicks'),b=h.indexOf(links?'target pages':'impressions'),p=h.indexOf('position');
  if(!kind||a<1||b<1||(!links&&p<1)||!records.length)throw Error('Use an English, single-period Queries, Pages or Top linking sites CSV with data.');
  const seen=new Set<string>();
  const rows=records.map((r,i)=>{
    const label=r[0];
    const number=(index:number)=>{
      const cell=r[index]?.replaceAll(',','');
      if(!cell||!Number.isFinite(Number(cell))||Number(cell)<0)throw Error('Invalid number in data row '+(i+1));
      return Number(cell);
    };
    if(!label||seen.has(label)||r.length!==h.length)throw Error('Missing, duplicated or malformed data in row '+(i+1));
    seen.add(label);
    return {label,clicks:number(a),impressions:number(b),position:links?0:number(p)};
  });
  return {kind,rows};
}
export function compareSearch(current:SearchFile,previous:SearchFile|null,hideBrand:boolean){
  if(previous&&previous.kind!==current.kind)throw Error('Choose the same report type for both files.');
  const old=new Map(previous?.rows.map(r=>[r.label,r]));
  return current.rows.filter(r=>!(hideBrand&&current.kind==='Queries'&&/\belevate\b|elevateweb|ufuoma\s+onakpoyan|\b(log ?in|sign ?in|www\.|https?:\/\/)/i.test(r.label)))
    .map(row=>{
      const before=old.get(row.label);
      const moved=before&&current.kind!=='Linking sites'?(row.position<=10&&before.position>10?'Entered':row.position>10&&before.position<=10?'Exited':''):'';
      return {...row,before,moved};
    }).sort((a,b)=>current.kind==='Linking sites'?b.clicks-a.clicks:b.impressions-a.impressions);
}
