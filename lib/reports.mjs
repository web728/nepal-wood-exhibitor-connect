import {extras,brands,pending,total} from './rules.mjs';
export const reportTypes=[['master','Master workbook (all reports)'],['companies','Company directory'],['power','Power requirements'],['furniture','Furniture & accessories'],['fascia','Fascia names'],['design','Bare stall & design approvals'],['branding','Venue branding'],['payments','Orders & payment status'],['pending','Pending requirements'],['team','Exhibitor team details']];
const base=['Company','Stall','Hall','Scheme','Area (sqm)'];
const identity=e=>[e.company,e.stall,e.hall,e.type,e.area];
const n=v=>Number(v)||0;
const choice=v=>v==='yes'?'Yes':v==='no'?'Not required':'Not submitted';
const gen=r=>[0,15,20,30][n(r.generator)]||0;
const cost=(r,k,list)=>list.reduce((s,x,i)=>s+n(r[k]?.[i])*x[1],0);
export function reportRows(type,rows){const make=(headers,fn,filter=()=>true)=>[headers,...rows.filter(filter).map(e=>[...identity(e),...fn(e,e.r||{})])];switch(type){
case 'companies':return make([...base,'Contact','Email','Phone','Country'],e=>[e.contact,e.email,e.phone,e.country]);
case 'power':return make([...base,'Declaration','Build-up kW','Show kW','Phase','Generator KVA','Power estimate INR'],(e,r)=>[e.type==='Bare'?'Required':choice(r.powerChoice),n(r.build),n(r.show),r.phase,gen(r),n(r.build)*2500+n(r.show)*3500+([0,15000,20000,30000][n(r.generator)]||0)]);
case 'furniture':return make([...base,'Declaration',...extras.map(x=>x[0]),'Estimate INR'],(e,r)=>[choice(r.extraChoice),...extras.map((_,i)=>n(r.extras?.[i])),cost(r,'extras',extras)]);
case 'fascia':return make([...base,'Fascia name','Status'],(e,r)=>[r.fascia,r.fascia?.trim()?'Submitted':'Pending'],e=>e.type==='Shell');
case 'design':return make([...base,'Fabricator','Phone','Site manager','Materials','Electrical layout','Design file ID','Approval','Remarks'],(e,r)=>[r.fabricator,r.fabricatorPhone,r.manager,r.materials,r.electrical,r.designId,e.approval,e.remarks],e=>e.type==='Bare');
case 'branding':return make([...base,'Declaration',...brands.map(x=>x[0]),'Artwork file ID','Estimate INR'],(e,r)=>[choice(r.brandChoice),...brands.map((_,i)=>n(r.branding?.[i])),r.artworkId,cost(r,'branding',brands)]);
case 'payments':return make([...base,'Total estimate INR (before tax)','Payment status','Remarks'],(e,r)=>[total(r),e.payment,e.remarks]);
case 'pending':return make([...base,'Email','Pending tasks','Count'],e=>[e.email,pending(e).join('; '),pending(e).length],e=>pending(e).length>0);
case 'team':return make([...base,'Contact','Email','Phone','Team details'],(e,r)=>[e.contact,e.email,e.phone,r.team]);
default:throw Error('Unknown report')}}
export function reportSheets(type,rows){return (type==='master'?reportTypes.slice(1):reportTypes.filter(x=>x[0]===type)).map(([key,label])=>({name:label.slice(0,31),rows:reportRows(key,rows)}))}
