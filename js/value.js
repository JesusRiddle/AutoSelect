"use strict";
const GROUPS=["Chevrolet","Nissan","Kia"];
const money=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0});
const decimal=new Intl.NumberFormat("es-MX",{minimumFractionDigits:2,maximumFractionDigits:2});
const integer=new Intl.NumberFormat("es-MX",{maximumFractionDigits:0});
const PAIRS=[
 ["chevrolet-aveo-hb","chevrolet-aveo-sedan","Aveo: carrocería"],
 ["chevrolet-aveo-sedan","chevrolet-onix-ls","Chevrolet: sedanes"],
 ["nissan-versa-sense","nissan-versa-advance","Versa: cambio de versión"],
 ["kia-k3-sedan-l","kia-k3-sedan-lx","K3 Sedán: L a LX"],
 ["kia-k3-sedan-lx","kia-k3-sedan-ex","K3 Sedán: LX a EX"],
 ["kia-k3-sedan-ex","kia-k3-hatch-ex","K3 EX: carrocería"],
 ["nissan-magnite-advance","kia-sonet-lx","SUV: Magnite y Sonet"],
 ["kia-k3-sedan-lx","nissan-versa-sense","Sedanes: precios cercanos"],
 ["kia-k3-sedan-l","chevrolet-onix-ls","Sedanes: inversión y rendimiento"]
];
const BOOL_FIELDS=[
 ["startButton","Encendido por botón"],["reverseCamera","Cámara de reversa"],["reverseSensors","Sensores de reversa"],
 ["steeringControls","Controles al volante"],["steeringHeight","Ajuste de volante en altura"],["steeringDepth","Ajuste de volante en profundidad"],
 ["centerArmrest","Descansabrazos central"],["rearUsb","USB trasero"],["powerMirrors","Espejos eléctricos"],["ledDrl","Luces diurnas LED"],
 ["tpms","Monitoreo de presión de llantas"],["esc","Control de estabilidad"]
];
const keyless={automatic:"Automático por proximidad",handle:"Por manija",none:"No"};
const documented=(c,key,registry)=>registry?.vehicles?.[c.id]?.year===c.year&&registry.vehicles[c.id]?.fields?.[key]?.status==="documentado";
const numeric=(c,key,registry)=>documented(c,key,registry)&&Number.isFinite(c[key])&&c[key]>0?c[key]:null;
function publishedPrice(c,registry,history){
 if(c.currency!=="MXN"||!["Contado","Precio de lista"].includes(c.priceType)||!Number.isSafeInteger(c.price)||c.price<=0||!documented(c,"cashPrice",registry))return null;
 const v=registry.vehicles[c.id],src=registry.sources?.[v.priceSourceId];
 if(!src||src.type!=="manufacturer"||src.access!=="retrieved"||v.priceCheckedAt!==c.priceCheckedAt||v.fields.cashPrice.evidenceDate!==c.priceCheckedAt||!v.fields.cashPrice.sourceIds?.includes(v.priceSourceId))return null;
 const records=history?.observations?.[c.id];
 if(!Array.isArray(records)||!records.length||records.some(o=>typeof o?.date!=="string")||new Set(records.map(o=>o.date)).size!==records.length)return null;
 const latest=[...records].sort((a,b)=>a.date.localeCompare(b.date)).at(-1);
 return latest.amount===c.price&&latest.currency===c.currency&&latest.priceType===c.priceType&&latest.date===c.priceCheckedAt&&latest.sourceId===v.priceSourceId&&latest.sourceUrl===src.url?c.price:null;
}
function difference(a,b){return a===null||b===null?null:b-a;}
function buildOverview(cars,registry,history){
 const entries=cars.map(c=>({car:c,price:publishedPrice(c,registry,history),hp:numeric(c,"hp",registry),combined:numeric(c,"combined",registry)}));
 const eligible=entries.filter(e=>e.price!==null),minimum=eligible.length?Math.min(...eligible.map(e=>e.price)):null;
 const bases=eligible.filter(e=>e.price===minimum);
 return {entries:entries.map(e=>({...e,extra:difference(minimum,e.price)})),minimum,bases};
}
function phone(c){
 const mode=(present,wireless)=>present===false?"No":present===true&&wireless===true?"Inalámbrico":present===true&&wireless===false?"Por cable":null;
 const a=mode(c.androidAuto,c.wirelessAndroidAuto),p=mode(c.carplay,c.wirelessCarplay);
 return a===null||p===null?null:a===p?a:"Android Auto: "+a+" / CarPlay: "+p;
}
function equipment(c,key,registry){
 if(!documented(c,key,registry))return null;
 if(key==="screenIn")return c.hasTouchscreen===false?0:numeric(c,key,registry);
 if(key==="keylessAccessMode")return keyless[c[key]]??null;
 if(key==="phoneIntegration")return phone(c);
 if(key==="wheels")return typeof c.wheelMaterial==="string"&&Number.isFinite(c.wheelDiameterIn)?c.wheelMaterial+" "+c.wheelDiameterIn+"″":null;
 if(key==="rearBrakes")return c.rearBrakesNote?null:c[key]??null;
 if(key==="trunk")return ["VDA","SAE"].includes(c.trunkMethod)?numeric(c,key,registry):null;
 return c[key]??null;
}
function buildPair(a,b,registry,history){
 const priceA=publishedPrice(a,registry,history),priceB=publishedPrice(b,registry,history);
 const rows=[],unknown=[];
 const add=(key,label,va,vb,unit="",always=false)=>{
  if(va===null||vb===null){unknown.push(label);return;}
  if(always||va!==vb)rows.push({key,label,a:va,b:vb,unit});
 };
 for(const [key,label,unit] of [["hp","Potencia","hp"],["combined","Rendimiento combinado","km/L"],["torque","Torque","lb-pie"]])add(key,label,numeric(a,key,registry),numeric(b,key,registry),unit,key!=="torque");
 if(a.body!==b.body)add("body","Carrocería",a.body??null,b.body??null);
 for(const [key,label] of BOOL_FIELDS)add(key,label,equipment(a,key,registry),equipment(b,key,registry));
 for(const [key,label,unit] of [["keylessAccessMode","Acceso sin llave",""],["screenIn","Pantalla táctil","″"],["phoneIntegration","Android Auto / CarPlay",""],["airConditioning","Aire acondicionado",""],["wheels","Rines",""],["rearBrakes","Frenos traseros",""],["airbags","Bolsas de aire",""]])add(key,label,equipment(a,key,registry),equipment(b,key,registry),unit);
 if(a.trunkMethod===b.trunkMethod&&["VDA","SAE"].includes(a.trunkMethod))add("trunk","Cajuela ("+a.trunkMethod+")",equipment(a,"trunk",registry),equipment(b,"trunk",registry),"L");
 else unknown.push("Cajuela (métodos no equivalentes o pendientes)");
 return {a,b,priceA,priceB,delta:difference(priceA,priceB),rows,unknown};
}
function pairings(cars,registry,history){
 const by=new Map(cars.map(c=>[c.id,c]));
 return PAIRS.filter(([a,b])=>by.has(a)&&by.has(b)).map(([a,b,title])=>({title,...buildPair(by.get(a),by.get(b),registry,history)}));
}
if(typeof module!=="undefined")module.exports={publishedPrice,buildOverview,buildPair,pairings,equipment};
if(typeof document!=="undefined"){
 const $=id=>document.getElementById(id);
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const link=(href,txt)=>{const a=el("a","",txt);a.href=href;return a;};
 const moneyText=n=>n===null?"—":money.format(n);
 const signedMoney=n=>n===null?"—":(n>0?"+":n<0?"−":"")+money.format(Math.abs(n));
 const numText=(n,f=integer)=>n===null?"—":f.format(n);
 function title(c){return c.brand+" "+c.model+" "+c.version+" · "+c.year;}
 function table(headers,cls){
  const wrap=el("div","table-wrap "+cls);wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label",cls==="value-overview"?"Comparación de inversión":"Diferencias por versión");
  const t=el("table"),head=el("thead"),tr=el("tr"),body=el("tbody");
  for(const h of headers){const th=el("th","",h);th.scope="col";tr.append(th);}
  head.append(tr);t.append(head,body);wrap.append(t);return {wrap,body};
 }
 function row(body,name,cells){
  const tr=el("tr"),th=el("th","");th.scope="row";th.append(typeof name==="string"?el("span","",name):name);tr.append(th);
  for(const cell of cells)tr.append(el("td","",cell));body.append(tr);return tr;
 }
 function vehicleLink(c){const a=link("analisis.html#"+c.id,title(c));a.className="value-car-link";a.setAttribute("data-brand",c.brand.toLowerCase());return a;}
 function renderOverview(summary){
  const section=el("section","value-section"),head=el("div","section-head");head.append(el("h2","","Inversión y rendimiento"),link("#value-pairs","Ver diferencias entre versiones"));section.append(head);
  const base=el("div","value-base");
  base.append(el("span","","Menor precio publicado"),el("strong","",moneyText(summary.minimum)),el("p","",summary.bases.length?summary.bases.map(e=>title(e.car)).join(" / "):"Sin precio documentado"));section.append(base);
  const {wrap,body}=table(["Vehículo","Precio (MXN)","Diferencia respecto al menor precio","Potencia (hp)","Rend. combinado (km/L)"],"value-overview");
  for(const e of summary.entries)row(body,vehicleLink(e.car),[moneyText(e.price),e.extra===0?"Base":signedMoney(e.extra),numText(e.hp),numText(e.combined,decimal)]);
  section.append(wrap,el("p","value-note","Se comparan los importes publicados, no cotizaciones finales de agencia. Los precios de lista y contado pueden diferir en la negociación."));return section;
 }
 function valueText(v,r){
  if(typeof v==="boolean")return v?"Sí":"No";
  if(r.key==="screenIn"&&v===0)return "Sin pantalla táctil";
  return typeof v==="number"?numText(v,r.key==="combined"?decimal:integer)+(r.unit?" "+r.unit:""):String(v);
 }
 function renderPair(p){
  const card=el("article","panel value-pair"),heading=el("h3","",p.title);
  const prices=el("div","value-pair-prices");
  for(const [c,price] of [[p.a,p.priceA],[p.b,p.priceB]]){
   const block=el("div","value-pair-price");block.setAttribute("data-brand",c.brand.toLowerCase());block.append(vehicleLink(c),el("strong","",moneyText(price)));prices.append(block);
  }
  card.append(heading,prices,el("p","value-delta",p.delta===null?"Diferencia no disponible":p.delta===0?"Mismo precio publicado":signedMoney(p.delta)+" · "+(p.delta>0?"más por la segunda opción":"menos por la segunda opción")));
  const {wrap,body}=table(["Característica","Primera opción","Segunda opción"],"value-pair-table");
  for(const r of p.rows){
   const tr=row(body,r.label,[valueText(r.a,r),valueText(r.b,r)]);
   if(["hp","combined","torque","trunk","airbags"].includes(r.key)&&r.a!==r.b){
    const delta=r.b-r.a,fmt=r.key==="combined"?decimal:integer;
    tr.children[2].append(el("small","value-difference",(delta>0?"+":"−")+fmt.format(Math.abs(delta))+(r.unit?" "+r.unit:"")));
   }
  }
  card.append(wrap);
  if(p.unknown.length){const details=el("details","value-unknown");details.append(el("summary","","Datos no comparables ("+p.unknown.length+")"),el("p","",p.unknown.join(" · ")));card.append(details);}
  return card;
 }
 async function load(){
  const root=$("value-root");
  try{
   const read=name=>fetch("data/"+name+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(name);return r.json();});
   const [registry,history,...catalogs]=await Promise.all(["sources","price-history",...GROUPS.map(b=>b.toLowerCase())].map(read));
   if(registry.schemaVersion!==1||history.schemaVersion!==1||catalogs.some(d=>d.schemaVersion!==2||!Array.isArray(d.vehicles)))throw Error("Datos incompatibles");
   const cars=catalogs.flatMap(d=>d.vehicles);if(!cars.length||new Set(cars.map(c=>c.id)).size!==cars.length)throw Error("Catálogo inválido");
   const overview=buildOverview(cars,registry,history),pairs=pairings(cars,registry,history);
   const dates=overview.entries.filter(e=>e.price!==null).map(e=>e.car.priceCheckedAt).sort(),date=d=>d.split("-").reverse().join("/");
   $("value-date").textContent=dates.length?"Precios consultados: "+date(dates[0])+(dates[0]===dates.at(-1)?"":" – "+date(dates.at(-1))):"Sin precios documentados";
   root.replaceChildren(renderOverview(overview));
   const section=el("section","value-section"),head=el("div","section-head"),h=el("h2","","Qué obtienes por la diferencia");h.id="value-pairs";head.append(h,link("analisis.html","Ver pros y contras"));section.append(head,el("p","value-note","Potencia y rendimiento se muestran aunque coincidan; el resto son diferencias comparables documentadas. El rendimiento es de laboratorio."));const grid=el("div","value-grid");
   for(const p of pairs)grid.append(renderPair(p));section.append(grid);root.append(section);
  }catch(e){root.replaceChildren(el("p","empty","No se pudo cargar el análisis costo-beneficio. Revisa los datos del repositorio."));console.error(e);}
 }
 load();
}
