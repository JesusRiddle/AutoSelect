"use strict";
const DEFAULTS={annualKm:12000,basePrice:24,premiumPrice:26,years:3};
const validScenario=s=>Number.isSafeInteger(s.annualKm)&&s.annualKm>=1&&s.annualKm<=100000&&Number.isSafeInteger(s.years)&&s.years>=1&&s.years<=10&&[s.basePrice,s.premiumPrice].every(n=>Number.isFinite(n)&&n>=.01&&n<=100);
const matching=(c,v)=>v&&["year","version","engineDisplacementL","transmission"].every(k=>c[k]===v[k])&&(c.fuel??null)===v.fuel;
function official(r,id){const s=r?.sources?.[id];return s?.type==="manufacturer"&&s.access==="retrieved"&&typeof s.url==="string"&&s.url.startsWith("https://");}
function fuelCost(c,r,scenario){
 const e=r?.vehicles?.[c.id],f=e?.fields?.combined;
 if(!validScenario(scenario)||e?.year!==c.year||f?.status!=="documentado"||!f.sourceIds?.length||!f.sourceIds.every(id=>official(r,id))||!Number.isFinite(c.combined)||c.combined<=0)return null;
 const premium=typeof c.fuel==="string"&&/premium/i.test(c.fuel);
 const price=premium?scenario.premiumPrice:scenario.basePrice,liters=scenario.annualKm/c.combined,annual=liters*price;
 return {price,premium,liters,annual,monthly:annual/12,total:annual*scenario.years};
}
function maintenance(c,data,r,s){
 const v=data?.vehicles?.[c.id],p=data?.profiles?.[v?.profileId];
 if(!validScenario(s)||!matching(c,v)||!p||!Array.isArray(p.services)||!p.sourceIds?.length||!p.sourceIds.every(id=>official(r,id)))return null;
 if(p.services.some((a,i)=>!Number.isSafeInteger(a.km)||a.km<=0||(i&&a.km<=p.services[i-1].km)||!Number.isSafeInteger(a.amount)||a.amount<0||(a.amount===0&&a.included!==true)||!p.sourceIds.includes(a.sourceId)))return null;
 const distance=s.annualKm*s.years;
 if(p.kind==="partial"){
  const entries=p.services.filter(a=>a.km<=distance||(a.included&&s.years>=1));
  return {profile:p,entries,subtotal:entries.reduce((t,a)=>t+a.amount,0),total:null,count:null,status:"partial"};
 }
 if(p.kind!=="reference")return {profile:p,entries:[],total:null,count:null,status:"pending"};
 if(!Number.isSafeInteger(p.intervalKm)||p.intervalKm<=0||!Number.isSafeInteger(p.intervalMonths)||p.intervalMonths<=0)return null;
 const count=Math.floor(Math.max(distance/p.intervalKm,s.years*12/p.intervalMonths));
 const entries=p.services.slice(0,count);
 const subtotal=entries.reduce((t,a)=>t+a.amount,0);
 const complete=entries.length===count&&entries.every((a,i)=>a.km===(i+1)*p.intervalKm);
 return {profile:p,entries,count,subtotal,total:complete?subtotal:null,status:complete?"reference":"partial"};
}
function buildCosts(cars,registry,data,scenario){
 if(!validScenario(scenario))throw Error("Escenario inválido");
 return cars.map(car=>{
  const fuel=fuelCost(car,registry,scenario),service=maintenance(car,data,registry,scenario);
  return {car,fuel,service,total:fuel&&service?.total!==null&&service?.total!==undefined?fuel.total+service.total:null};
 });
}
if(typeof module!=="undefined")module.exports={DEFAULTS,validScenario,fuelCost,maintenance,buildCosts};
if(typeof document!=="undefined"){
 const $=id=>document.getElementById(id),el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const money=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0}),num=new Intl.NumberFormat("es-MX",{maximumFractionDigits:1}),rate=new Intl.NumberFormat("es-MX",{minimumFractionDigits:2,maximumFractionDigits:2});
 const cash=n=>n===null||n===undefined?"—":money.format(n),title=c=>c.brand+" "+c.model+" "+c.version;
 function link(url,txt){const a=el("a","",txt);a.href=url;return a;}
 function createTable(rows){
  const wrap=el("div","table-wrap costs-table");wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label","Comparación de costos de uso");
  const table=el("table"),head=el("thead"),header=el("tr"),body=el("tbody");
  for(const h of ["Vehículo","Combinado (km/L)","Litros/año","Gasolina mensual","Gasolina anual","Gasolina período","Servicio básico período","Suma estimada período"]){const th=el("th","",h);th.scope="col";header.append(th);}
  head.append(header);table.append(head,body);wrap.append(table);
  for(const {car,fuel,service,total} of rows){
   const tr=el("tr"),th=el("th");th.scope="row";th.setAttribute("data-brand",car.brand.toLowerCase());
   const a=link("analisis.html#"+car.id,title(car));a.className="value-car-link";th.append(a,el("small","",car.year+" · "+(fuel?.premium?"Premium":"Precio base supuesto")));tr.append(th);
   for(const txt of [fuel?rate.format(car.combined):"—",fuel?num.format(fuel.liters):"—",cash(fuel?.monthly),cash(fuel?.annual),cash(fuel?.total)])tr.append(el("td","",txt));
   const v=service?.status==="reference"?cash(service.total):service?.status==="partial"?cash(service.subtotal):"—",td=el("td","",v);
   td.append(el("small","",service?.status==="reference"?service.count+" servicios · referencia":service?.status==="partial"?(service.count===null?"Hitos por km; parcial":service.entries.length+"/"+service.count+" servicios; parcial"):"Por cotizar"));tr.append(td,el("td","",cash(total)));body.append(tr);
  }
  return wrap;
 }
 function details(rows,registry){
  const section=el("section","value-section"),head=el("div","section-head");head.append(el("h2","","Servicios documentados"));section.append(head);
  const grid=el("div","cost-detail-grid"),seen=new Set();
  for(const row of rows){
   const p=row.service?.profile;if(!p||seen.has(p))continue;seen.add(p);
   const card=el("details","panel cost-detail");card.setAttribute("data-brand",row.car.brand.toLowerCase());
   const models=rows.filter(x=>x.service?.profile===p).map(x=>x.car.model+" "+x.car.version);
   card.append(el("summary","",row.car.brand+" · "+models.join(" / ")),el("p","",p.note));
   if(p.intervalKm)card.append(el("p","","Intervalo base: "+num.format(p.intervalKm)+" km / "+p.intervalMonths+" meses (lo primero)."));
   if(p.services.length){
    const list=el("ul");for(const a of p.services){const item=el("li");item.append(link(registry.sources[a.sourceId].url,num.format(a.km)+" km"),el("span",""," — "+(a.included?"Incluido (sin cargo adicional)":cash(a.amount))));list.append(item);}card.append(list);
   }
   if(!p.services.length)for(const id of p.sourceIds){const line=el("p");line.append(link(registry.sources[id].url,"Programa oficial"));card.append(line);}
   grid.append(card);
  }
  section.append(grid,el("p","value-note","Fuentes oficiales consultadas el 27/12/2026, México. Los precios son referencias de servicio básico, no cotizaciones de distribuidor."));return section;
 }
 async function load(){
  const root=$("cost-root"),status=$("cost-status"),form=$("cost-form");
  try{
   const read=name=>fetch("data/"+name+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(name);return r.json();});
   const [registry,data,...catalogs]=await Promise.all(["sources","maintenance","chevrolet","nissan","kia"].map(read));
   if(registry.schemaVersion!==1||data.schemaVersion!==1||data.market!=="MX"||data.currency!=="MXN"||catalogs.some(d=>d.schemaVersion!==2||!Array.isArray(d.vehicles)))throw Error("Datos incompatibles");
   const cars=catalogs.flatMap(d=>d.vehicles);if(!cars.length||new Set(cars.map(c=>c.id)).size!==cars.length)throw Error("Catálogo inválido");
   const render=s=>{
    const rows=buildCosts(cars,registry,data,s);
    status.textContent=num.format(s.annualKm*s.years)+" km en "+s.years+" años · MXN · "+num.format(s.annualKm)+" km/año · Base $"+rate.format(s.basePrice)+"/L · Premium $"+rate.format(s.premiumPrice)+"/L";
    const section=el("section","value-section");section.append(createTable(rows),el("p","value-note","Rendimiento combinado de laboratorio; gasto real variable. Gasolina = distancia ÷ km/L × precio por litro. Los importes se redondean solo al mostrar."));
    section.append(el("p","value-note","Mantenimiento: simulación de servicios básicos por secuencia, tomando el mayor número de vencimientos por tiempo o distancia (uso uniforme). Las tarifas por modelo/motor no garantizan la versión exacta. Los parciales y desconocidos no se suman. No incluye compra, reparaciones, desgaste, seguro, impuestos, depreciación, inflación ni financiamiento."));
    root.replaceChildren(section,details(rows,registry));
   };
   form.addEventListener("submit",event=>{event.preventDefault();const s={annualKm:$("annual-km").valueAsNumber,basePrice:$("base-price").valueAsNumber,premiumPrice:$("premium-price").valueAsNumber,years:$("years").valueAsNumber};if(!validScenario(s)){status.textContent="Revisa los valores del escenario.";return;}render(s);});
   render(DEFAULTS);
  }catch(e){root.replaceChildren(el("p","empty","No se pudo cargar la comparación de costos."));console.error(e);}
 }
 load();
}
