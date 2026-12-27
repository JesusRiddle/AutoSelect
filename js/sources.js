"use strict";
const brandSelect=document.getElementById("source-brand");
const list=document.getElementById("source-list");
const formatDate=d=>d?d.split("-").reverse().join("/"):"Sin confirmar";
const eligible=c=>["Contado","Precio de lista","Referencia de contado"].includes(c.priceType)&&c.currency==="MXN"&&Number.isFinite(c.price)&&c.price>0;
const cashType=c=>!eligible(c)?"Contado pendiente":({Contado:"Contado publicado","Precio de lista":"Lista oficial; contado por confirmar","Referencia de contado":"Referencia histórica; contado por confirmar"})[c.priceType]??"Contado pendiente";
const statusLabels={documentado:"Documentado",parcial:"Parcial",secundario:"Fuente secundaria",pendiente:"Pendiente",no_aplica:"No aplica"};
const money=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0});
let registry,vehicles,groups;
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function sourceLink(id,label){const s=registry.sources[id];if(!s)return el("span","","Fuente pendiente");const a=el("a","",label??s.title);try{const u=new URL(s.url);if(u.protocol!=="https:")throw new Error("Unsafe URL");a.href=u.href;a.target="_blank";a.rel="noopener noreferrer";}catch{return el("span","","Enlace por revisar");}return a;}
function linkDetails(record){const s=registry.sources[record.id],li=el("li");if(!s)return li;li.append(sourceLink(record.id),el("span","source-meta"," · "+(s.type==="manufacturer"?"Fabricante":s.type==="secondary"?"Secundaria":s.type==="independent-test"?"Ensayo externo":"Tienda externa")+" · "+formatDate(s.checkedAt)+(s.access!=="retrieved"?" · no recuperada en esta revisión":"")));
const location=[record.trim,record.page?"p. "+record.page:record.pages,record.scope].filter(Boolean).join(" · ");if(location)li.append(el("small","source-meta",location));if(s.note)li.append(el("small","source-meta",s.note));return li;}
function render(){
 list.replaceChildren();const brand=brandSelect.value;
 for(const c of vehicles.filter(c=>brand==="Todas"||c.brand===brand)){
 const r=registry.vehicles[c.id];if(!r)continue;
 const card=el("article","panel source-card");card.id=c.id;
 card.append(el("h2","",c.brand+" "+c.model+" "+c.version+" · "+c.year));
 card.append(el("p","",eligible(c)?money.format(c.price)+" · "+cashType(c):"Contado pendiente"));
 const quick=el("div","source-quick");quick.append(sourceLink(r.technicalSourceId,"Ficha técnica"),sourceLink(r.priceSourceId,"Fuente del precio"));card.append(quick);
 card.append(el("p","source-meta","Auditoría técnica: "+formatDate(r.technicalAuditedAt)+" · Precio comprobado: "+formatDate(r.priceCheckedAt)));
 const detail=el("details","source-detail");detail.append(el("summary","","Fuentes y referencias ("+r.sourceRefs.length+")"));const ul=el("ul");for(const ref of r.sourceRefs)ul.append(linkDetails(ref));detail.append(ul);card.append(detail);
 const evidence=el("details","source-detail");evidence.append(el("summary","","Trazabilidad de características ("+Object.keys(r.fields).length+")"));
 const table=el("div","source-evidence");for(const [group,rows] of groups){table.append(el("h3","",group));for(const [key,label] of rows){const v=r.fields[key];if(!v)continue;const line=el("div","source-evidence-row");line.append(el("strong","",label),el("span","source-meta",statusLabels[v.status]??v.status));const refs=el("div","source-meta");for(const [i,id] of v.sourceIds.entries()){if(i)refs.append(document.createTextNode(" · "));refs.append(sourceLink(id));}if(v.evidenceDate)refs.append(document.createTextNode(" · "+formatDate(v.evidenceDate)));line.append(refs);if(v.note)line.append(el("small","source-meta",v.note));table.append(line);}}
 evidence.append(table);card.append(evidence);list.append(card);
 }
 if(!list.children.length)list.append(el("p","empty","No hay vehículos para esta marca."));
 const anchor=location.hash.slice(1);if(anchor){const item=document.getElementById(anchor);if(item)item.scrollIntoView({block:"start"});}
}
async function load(){try{const read=name=>fetch("data/"+name+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(name);return r.json();});const [reg,fields,...data]=await Promise.all(["sources","comparison-fields","chevrolet","nissan","kia"].map(read));if(reg.schemaVersion!==1||!reg.vehicles||!reg.sources)throw Error("Registro incompatible");registry=reg;groups=fields;vehicles=data.flatMap(d=>d.vehicles);document.getElementById("review-date").textContent="Revisión de fuentes: "+formatDate(reg.reviewedAt);brandSelect.onchange=render;render();}catch(e){list.replaceChildren(el("p","empty","No se pudieron cargar las fuentes. Recarga la página o consulta el registro en GitHub."));console.error(e);}}
load();
