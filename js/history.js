"use strict";
const PRICE_TYPES=["Contado","Precio de lista","Referencia de contado"];
const labels={Contado:"Contado publicado","Precio de lista":"Lista oficial","Referencia de contado":"Referencia histórica · por confirmar"};
const mxn=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0});
const compact=new Intl.NumberFormat("es-MX",{notation:"compact",maximumFractionDigits:1});
const pct=new Intl.NumberFormat("es-MX",{maximumFractionDigits:2,minimumFractionDigits:0});
const dateLabel=d=>d?d.split("-").reverse().join("/"):"—";
function validSourceUrl(value){
 try{const u=new URL(value);return u.protocol==="https:"&&!!u.hostname&&!u.username&&!u.password;}catch{return false;}
}
function validObservation(o){
 if(!o||typeof o.date!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(o.date))return false;
 const time=Date.parse(o.date+"T00:00:00Z");
 return Number.isFinite(time)&&new Date(time).toISOString().slice(0,10)===o.date&&Number.isSafeInteger(o.amount)&&o.amount>0&&o.currency==="MXN"&&PRICE_TYPES.includes(o.priceType)&&typeof o.sourceId==="string"&&o.sourceId.trim().length>0&&typeof o.sourceUrl==="string"&&validSourceUrl(o.sourceUrl);
}
function summarize(records){
 if(!Array.isArray(records)||records.some(o=>!validObservation(o)))throw Error("Observaciones inválidas");
 const all=[...records].sort((a,b)=>a.date.localeCompare(b.date));
 if(new Set(all.map(o=>o.date)).size!==all.length)throw Error("Fechas duplicadas");
 if(!all.length)return null;
 const latest=all.at(-1);let start=all.length-1;
 while(start>0&&all[start-1].priceType===latest.priceType)start--;
 const series=all.slice(start),first=series[0],changedMode=start>0;
 const comparable=latest.priceType!=="Referencia de contado";
 const previous=comparable&&series.length>1?series.at(-2):null;
 const difference=previous?latest.amount-first.amount:null;
 const lastDifference=previous?latest.amount-previous.amount:null;
 return {all,series,first,latest,changedMode,comparable,previous,difference,percent:difference===null?null:difference/first.amount*100,lastDifference,lastPercent:previous?lastDifference/previous.amount*100:null};
}
function variation(summary,period="total"){
 const diff=period==="last"?summary?.lastDifference:summary?.difference,percentage=period==="last"?summary?.lastPercent:summary?.percent;
 if(diff==null)return {text:"Sin comparación",className:"history-neutral"};
 if(diff===0)return {text:"Sin cambio · $0 (0%)",className:"history-neutral"};
 const sign=diff>0?"+":"−",arrow=diff>0?"↑":"↓";
 return {text:arrow+" "+sign+mxn.format(Math.abs(diff))+" ("+sign+pct.format(Math.abs(percentage))+"%)",className:diff>0?"history-up":"history-down"};
}
function historyMatchesCatalog(c,s){
 return !!s&&c.price===s.latest.amount&&c.priceType===s.latest.priceType&&c.currency===s.latest.currency&&c.priceCheckedAt===s.latest.date;
}
if(typeof module!=="undefined"&&module.exports){
 module.exports={validObservation,summarize,variation,historyMatchesCatalog};
}else{
 const $=id=>document.getElementById(id),brand=$("history-brand"),car=$("history-car"),summaryRoot=$("history-summary"),detail=$("history-detail");
 let vehicles=[],history,chartObserver;
 const summaries=new Map();
 function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
 function carName(c){return c.brand+" "+c.model+" "+c.version+" · "+c.year;}
 function source(o){const link=el("a","","Fuente");link.href=o.sourceUrl;link.target="_blank";link.rel="noopener noreferrer";return link;}
 function lookup(){return vehicles.filter(c=>brand.value==="Todas"||c.brand===brand.value);}
 function populate(){const old=car.value;car.replaceChildren(el("option","","Todos los vehículos"));car.firstChild.value="";for(const c of lookup()){const op=el("option","",carName(c));op.value=c.id;car.append(op);}car.value=lookup().some(c=>c.id===old)?old:"";}
 function table(cols,cls){const wrap=el("div","table-wrap "+cls);wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label",cls==="history-records"?"Registros de precio":"Resumen del histórico");const t=el("table"),h=el("thead"),row=el("tr");for(const s of cols){const th=el("th","",s);th.scope="col";row.append(th);}h.append(row);const body=el("tbody");t.append(h,body);wrap.append(t);return {wrap,body};}
 function appendTextCell(row,text,extra){const td=el("td","",text);if(extra)td.append(el("small","history-meta",extra));row.append(td);return td;}
 function selectCar(c){car.value=c.id;render();const heading=$("history-detail-title");heading.focus({preventScroll:true});heading.scrollIntoView({block:"start",behavior:"instant"});}
 function renderSummary(){
  const list=lookup().filter(c=>!car.value||c.id===car.value);summaryRoot.replaceChildren();
  $("history-count").textContent=list.length+" vehículo"+(list.length===1?"":"s");
  if(!list.length){summaryRoot.append(el("p","empty","No hay vehículos para el filtro."));return;}
  const {wrap,body}=table(["Vehículo","Precio base","Último precio","Variación acumulada","Último registro"],"history-overview");
  for(const c of list){
   const r=el("tr"),th=el("th","history-model"),btn=el("button","history-model-link",carName(c));th.scope="row";btn.type="button";btn.onclick=()=>selectCar(c);th.append(btn);r.append(th);
   const s=summaries.get(c.id);
   if(s){appendTextCell(r,mxn.format(s.first.amount),dateLabel(s.first.date)+(s.changedMode?" · nueva modalidad":""));appendTextCell(r,mxn.format(s.latest.amount),s.latest.priceType==="Referencia de contado"?labels[s.latest.priceType]:null);const v=variation(s);const change=el("td",v.className,v.text);if(s.previous){const last=variation(s,"last");change.append(el("small","history-meta "+last.className,"Último: "+last.text));}r.append(change);const status=appendTextCell(r,dateLabel(s.latest.date),s.all.length+" registro"+(s.all.length===1?"":"s"));if(!historyMatchesCatalog(c,s))status.append(el("small","history-up","Catálogo sin registro equivalente")); }
   else {appendTextCell(r,"—");appendTextCell(r,"—");appendTextCell(r,"Sin registro");appendTextCell(r,"—");}
   body.append(r);
  }
  summaryRoot.append(wrap);
 }
 function drawChart(canvas,summary){
  const ctx=canvas.getContext("2d");if(!ctx)return;
  const w=Math.max(canvas.clientWidth,260),h=260,dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const values=summary.series,ys=values.map(o=>o.amount),lo=Math.min(...ys),hi=Math.max(...ys);
  const pad=Math.max((hi-lo)*.14,lo*.025,1000),min=Math.max(0,lo-pad),max=hi+pad;
  const left=76,right=20,top=18,bottom=42,plotW=Math.max(1,w-left-right),plotH=h-top-bottom;
  const first=Date.parse(values[0].date+"T00:00:00Z"),last=Date.parse(values.at(-1).date+"T00:00:00Z");
  const fx=o=>left+(first===last?.5:(Date.parse(o.date+"T00:00:00Z")-first)/(last-first))*plotW;
  const fy=o=>top+(max-o.amount)/(max-min)*plotH;
  ctx.clearRect(0,0,w,h);ctx.font="12px system-ui, sans-serif";ctx.textAlign="right";ctx.textBaseline="middle";
  for(let i=0;i<=4;i++){const y=top+plotH*i/4,v=max-(max-min)*i/4;ctx.strokeStyle="#D5DEE8";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(left,y);ctx.lineTo(w-right,y);ctx.stroke();ctx.fillStyle="#536579";ctx.fillText("$"+compact.format(v),left-10,y);}
  if(summary.comparable&&values.length>1){ctx.strokeStyle="#006F66";ctx.lineWidth=2.5;ctx.beginPath();values.forEach((o,i)=>i?ctx.lineTo(fx(o),fy(o)):ctx.moveTo(fx(o),fy(o)));ctx.stroke();}
  for(const o of values){ctx.fillStyle="#006F66";ctx.beginPath();ctx.arc(fx(o),fy(o),4.5,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=1.4;ctx.stroke();}
  ctx.fillStyle="#536579";ctx.textBaseline="top";
  if(first===last){ctx.textAlign="center";ctx.fillText(dateLabel(values[0].date),fx(values[0]),h-bottom+12);}
  else{ctx.textAlign="left";ctx.fillText(dateLabel(values[0].date),left,h-bottom+12);ctx.textAlign="right";ctx.fillText(dateLabel(values.at(-1).date),w-right,h-bottom+12);}
 }
 function renderDetail(){
  if(chartObserver){chartObserver.disconnect();chartObserver=null;}
  detail.replaceChildren();const c=vehicles.find(v=>v.id===car.value);
  if(!c){detail.append(el("p","empty","Selecciona un vehículo para consultar la gráfica y sus registros."));return;}
  const s=summaries.get(c.id);if(!s){detail.append(el("p","empty","Este vehículo aún no tiene registros de precio."));return;}
  const card=el("article","panel history-detail-card");card.append(el("h3","",carName(c)));if(s.changedMode)card.append(el("p","history-meta","La gráfica compara solo el tramo de modalidad actual."));
  if(!s.comparable)card.append(el("p","history-meta","Referencia histórica sin verificación: no calcula variaciones."));
  else if(!s.previous)card.append(el("p","history-meta","Solo hay un registro de esta modalidad. La variación se calculará a partir de la próxima observación comparable."));
  const metrics=el("dl","history-metrics"),total=variation(s),last=variation(s,"last");
  function metric(name,value,cls,note){const item=el("div","history-metric");item.append(el("dt","",name),el("dd",cls,value));if(note)item.append(el("dd","history-meta",note));metrics.append(item);}
  metric("Último precio",mxn.format(s.latest.amount),"",dateLabel(s.latest.date));
  metric("Variación acumulada",total.text,total.className,s.previous?dateLabel(s.first.date)+" – "+dateLabel(s.latest.date):null);
  metric("Último cambio",last.text,last.className,s.previous?dateLabel(s.previous.date)+" – "+dateLabel(s.latest.date):null);
  card.append(metrics);
  const canvas=el("canvas","history-chart");canvas.setAttribute("role","img");canvas.setAttribute("aria-label","Evolución de "+carName(c)+": "+s.series.map(o=>dateLabel(o.date)+" "+mxn.format(o.amount)).join("; "));card.append(canvas);
  const {wrap,body}=table(["Fecha","Precio","Modalidad","Fuente"],"history-records");
  for(const o of [...s.all].reverse()){const r=el("tr");r.append(el("td","",dateLabel(o.date)),el("td","",mxn.format(o.amount)),el("td","",labels[o.priceType]));const td=el("td");td.append(source(o));r.append(td);body.append(r);}card.append(wrap);detail.append(card);
  drawChart(canvas,s);if(typeof ResizeObserver!=="undefined"){chartObserver=new ResizeObserver(()=>drawChart(canvas,s));chartObserver.observe(canvas);}
 }
 function render(){renderSummary();renderDetail();}
 async function load(){
  try{
   const read=name=>fetch("data/"+name+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(name);return r.json();});
   const [data,...catalogs]=await Promise.all(["price-history","chevrolet","nissan","kia"].map(read));if(data.schemaVersion!==1||data.currency!=="MXN"||!data.observations||Array.isArray(data.observations))throw Error("Histórico incompatible");
   history=data;vehicles=catalogs.flatMap(d=>d.vehicles);
   if(Object.keys(history.observations).some(id=>!vehicles.some(c=>c.id===id)))throw Error("ID desconocido en histórico");
   for(const [id,recs] of Object.entries(history.observations))summaries.set(id,summarize(recs));
   const dates=[...summaries.values()].filter(Boolean).map(s=>s.latest.date).sort();
   $("history-date").textContent=dates.length?"Último registro: "+dateLabel(dates.at(-1)):"Sin registros";
   brand.disabled=car.disabled=false;brand.onchange=()=>{populate();render();};car.onchange=render;
   populate();render();
  }catch(e){summaryRoot.replaceChildren(el("p","empty","No se pudo cargar o validar el histórico. Revisa los datos del repositorio."));detail.replaceChildren();console.error(e);}
 }
 load();
}
