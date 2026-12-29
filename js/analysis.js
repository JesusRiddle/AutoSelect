"use strict";
const GROUPS=["Chevrolet","Nissan","Kia"];
const money=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0});
const decimal=new Intl.NumberFormat("es-MX",{minimumFractionDigits:2,maximumFractionDigits:2});
const SECTIONS=[["advantages","Ventajas"],["disadvantages","Desventajas"],["checks","Por verificar en agencia"]];
function validAnalysis(analysis,cars){
 if(analysis?.schemaVersion!==1||!/^\d{4}-\d{2}-\d{2}$/.test(analysis.reviewedAt)||!analysis.vehicles||Array.isArray(analysis.vehicles))return false;
 const byId=new Map(cars.map(c=>[c.id,c]));
 return byId.size===cars.length&&Object.keys(analysis.vehicles).length===cars.length&&cars.every(c=>{
  const r=analysis.vehicles[c.id];
  return r&&typeof r.fit==="string"&&r.fit.length>0&&Number.isInteger(r.year)&&typeof r.version==="string"&&SECTIONS.every(([key])=>Array.isArray(r[key])&&r[key].length>0&&r[key].every(p=>typeof p.title==="string"&&p.title.length>0&&typeof p.detail==="string"&&p.detail.length>0&&Array.isArray(p.facts)&&p.facts.length>0&&p.facts.every(f=>f&&byId.has(f.id)&&typeof f.key==="string"&&Number.isInteger(f.year)&&typeof f.version==="string"&&Object.hasOwn(f,"value"))));
 });
}
function pointCurrent(point,byId){return point.facts.every(f=>byId.has(f.id)&&byId.get(f.id).year===f.year&&byId.get(f.id).version===f.version&&Object.is(byId.get(f.id)[f.key]??null,f.value));}
function analysisCurrent(record,car,byId){return record.year===car.year&&record.version===car.version&&SECTIONS.every(([key])=>record[key].every(p=>pointCurrent(p,byId)));}
function validPrice(c){return c.currency==="MXN"&&["Contado","Precio de lista"].includes(c.priceType)&&Number.isFinite(c.price)&&c.price>0;}
function serviceProfile(car,data,registry){
 const v=data?.vehicles?.[car.id],p=data?.profiles?.[v?.profileId];
 const official=id=>{const s=registry?.sources?.[id];return s?.type==="manufacturer"&&s.role==="official-maintenance"&&s.access==="retrieved"&&typeof s.url==="string"&&s.url.startsWith("https://");};
 if(data?.schemaVersion!==1||data.market!=="MX"||data.currency!=="MXN"||typeof data.checkedAt!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(data.checkedAt)||registry?.schemaVersion!==1||!v||!["year","version","engineDisplacementL","transmission"].every(k=>car[k]===v[k])||(car.fuel??null)!==v.fuel||!p)return null;
 if(!["partial","pending","reference"].includes(p.kind)||typeof p.note!=="string"||!p.note||!Array.isArray(p.services)||!Array.isArray(p.sourceIds)||!p.sourceIds.length||!p.sourceIds.every(official))return null;
 if(p.kind==="pending"&&p.services.length||p.kind!=="pending"&&!p.services.length)return null;
 if(p.services.some((a,i)=>!Number.isSafeInteger(a.km)||a.km<=0||(i&&a.km<=p.services[i-1].km)||!Number.isSafeInteger(a.amount)||a.amount<0||(a.amount===0&&a.included!==true)||(a.amount>0&&a.included===true)||!p.sourceIds.includes(a.sourceId)))return null;
 if(p.intervalKm!=null&&(!Number.isSafeInteger(p.intervalKm)||p.intervalKm<=0||!Number.isSafeInteger(p.intervalMonths)||p.intervalMonths<=0))return null;
 return p;
}
if(typeof module!=="undefined")module.exports={validAnalysis,pointCurrent,analysisCurrent,validPrice,serviceProfile};
if(typeof document!=="undefined"){
 const $=id=>document.getElementById(id);
 function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
 function pointList(points,title,key,byId,identityMatches){
  const section=el("section","analysis-points "+key),h=el("h4","",title),list=el("ul");
  section.append(h,list);
  for(const p of points){
   const li=el("li");
   if(identityMatches&&pointCurrent(p,byId))li.append(el("strong","",p.title),el("p","",p.detail));
   else li.append(el("strong","analysis-stale","Punto pendiente de actualizar"),el("p","","Cambió la información en el catálogo. Se requiere revisar este análisis."));
   list.append(li);
  }
  return section;
 }
 function renderServices(car,data,registry){
  const details=el("details","analysis-services");details.append(el("summary","","Servicios documentados"));
  const p=serviceProfile(car,data,registry);
  if(!p){details.append(el("p","","Información de mantenimiento no disponible para esta versión; confirmar en agencia."));return details;}
  details.append(el("p","",p.note));
  const km=new Intl.NumberFormat("es-MX");
  if(p.intervalKm)details.append(el("p","","Intervalo base: "+km.format(p.intervalKm)+" km / "+p.intervalMonths+" meses (lo primero)."));
  const link=(id,text)=>{const a=el("a","",text);a.href=registry.sources[id].url;return a;};
  if(p.services.length){
   const list=el("ul");
   for(const a of p.services){const li=el("li");li.append(link(a.sourceId,km.format(a.km)+" km"),el("span",""," — "+(a.included?"Incluido (sin cargo adicional)":money.format(a.amount))));list.append(li);}
   details.append(list);
  }else{
   for(const id of p.sourceIds){const line=el("p");line.append(link(id,"Programa oficial"));details.append(line);}
  }
  details.append(el("p","analysis-service-note","Referencias de servicio básico en MXN, no cotización de agencia. Consulta: "+data.checkedAt.split("-").reverse().join("/")+"."));
  return details;
 }
 function renderRecord(car,record,byId,data,registry,photos){
  const card=el("article","panel analysis-card"),head=el("div","analysis-head"),identity=el("div","analysis-identity"),key=el("p","make",car.brand+" · "+car.year),name=el("h3","",car.model+" "+car.version),numbers=el("div","analysis-metrics");
  card.id=car.id;card.dataset.brand=car.brand.toLowerCase();name.id=car.id+"-title";card.setAttribute("aria-labelledby",name.id);
  identity.append(key,name);numbers.append(el("strong","analysis-price",validPrice(car)?money.format(car.price):"—"),el("small","",car.hp+" hp · "+decimal.format(car.combined)+" km/L combinado"));
  const photo=photos?.vehicles?.[car.id];
  if(photo&&photo.model===car.brand+" "+car.model&&/^assets\/vehicles\/(?:current\/)?[a-z0-9-]+\.webp$/.test(photo.path)&&typeof photo.alt==="string"){
   const image=el("img","analysis-photo");image.src=photo.path;image.alt=photo.alt;image.loading="lazy";image.decoding="async";head.append(identity,numbers,image);
  }else head.append(identity,numbers);
  card.append(head);
  const matches=record.year===car.year&&record.version===car.version;
  card.append(el("p","analysis-fit",analysisCurrent(record,car,byId)?record.fit:"El catálogo cambió; revisa los puntos pendientes antes de decidir."));
  const grid=el("div","analysis-grid");
  for(const [key,title] of SECTIONS.slice(0,2))grid.append(pointList(record[key],title,key,byId,matches));
  card.append(grid,pointList(record.checks,SECTIONS[2][1],"checks",byId,matches),renderServices(car,data,registry));
  return card;
 }
 async function load(){
  const root=$("analysis");
  try{
   const read=name=>fetch("data/"+name+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(name);return r.json();});
   const [analysis,maintenance,registry,photos,...catalogs]=await Promise.all([read("prospect-analysis"),read("maintenance").catch(()=>null),read("sources").catch(()=>null),read("vehicle-photos").catch(()=>null),...GROUPS.map(b=>read(b.toLowerCase()))]);
   if(catalogs.some(c=>c.schemaVersion!==2||!Array.isArray(c.vehicles)))throw Error("Catálogo inválido");
   const cars=catalogs.flatMap(c=>c.vehicles);
   if(!validAnalysis(analysis,cars))throw Error("Análisis incompleto");
   const byId=new Map(cars.map(c=>[c.id,c]));
   $("analysis-date").textContent="Base auditada: "+analysis.reviewedAt.split("-").reverse().join("/");
   root.replaceChildren();
   root.append(el("p","analysis-context","Rendimientos de laboratorio; las diferencias de precio corresponden al catálogo auditado, no a cotizaciones finales."));
   for(const brand of GROUPS){
    const group=el("section","analysis-group"),title=el("h2","",brand);title.id="analysis-"+brand.toLowerCase();group.setAttribute("aria-labelledby",title.id);group.append(title);
    for(const c of cars.filter(c=>c.brand===brand))group.append(renderRecord(c,analysis.vehicles[c.id],byId,maintenance,registry,photos));
    root.append(group);
   }
  }catch(e){root.replaceChildren(el("p","empty","No se pudo cargar el análisis completo. Revisa los datos del repositorio y vuelve a intentarlo."));console.error(e);}
 }
 load();
}
