"use strict";
const $=id=>document.getElementById(id);
const brands=["Chevrolet","Nissan","Kia"];
const money=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0});
const number=new Intl.NumberFormat("es-MX",{maximumFractionDigits:3});
const oneDecimal=new Intl.NumberFormat("es-MX",{minimumFractionDigits:1,maximumFractionDigits:1,useGrouping:false});
const twoDecimals=new Intl.NumberFormat("es-MX",{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:false});
const meters=new Intl.NumberFormat("es-MX",{minimumFractionDigits:3,maximumFractionDigits:3,useGrouping:false});
const NOT_APPLICABLE="N/A";
const keylessLabels={
 automatic:"Sí (aproximación automática)",
 handle:"Sí (manija)",
 none:"No",
 automatic_no_handle_unknown:"Sin apertura automática; manija pendiente",
 secondary_method_unknown:"Sí (ref.; mecanismo pendiente)"
};
const state={brand:"Todas",cars:[],fields:[],selected:new Set(),initialized:false};
const missing=v=>v===undefined||v===null||v==="";
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function display(value,format){if(missing(value))return "—";if(typeof value==="boolean")return value?"Sí":"No";if(format==="money")return money.format(value);if(typeof value==="number"){if(format==="meters")return meters.format(value);if(format==="decimal2")return twoDecimals.format(value);if(format==="decimal1")return oneDecimal.format(value);return number.format(value);}return String(value);}
// Solo contado explícito o lista de referencia; nunca se usa el precio promocional.
function cashPrice(c){return ["Contado","Precio de lista"].includes(c.priceType)&&typeof c.price==="number"&&Number.isFinite(c.price)&&c.price>0?c.price:null;}
function isCashReference(c){return c.priceType==="Precio de lista";}
function phoneIntegration(c){
 const a=c.androidAuto,p=c.carplay,wa=c.wirelessAndroidAuto,wp=c.wirelessCarplay;
 if(missing(a)&&missing(p))return null;
 if(a===false&&p===false)return false;
 if(a===true&&p===true){
  if(wa===true&&wp===true)return "Sí (inalámbrico)";
  if(wa===false&&wp===false)return "Sí (por cable)";
  if(missing(wa)||missing(wp))return "Sí (modo pendiente)";
 }
 const mode=(available,wireless)=>available===true?(wireless===true?"Inalámbrico":wireless===false?"Por cable":"Sí (modo pendiente)"):display(available);
 return "Android Auto: "+mode(a,wa)+" / CarPlay: "+mode(p,wp);
}
function valueFor(c,key){
 if(key==="cashPrice")return cashPrice(c);
 if(key==="engine")return missing(c.engineDisplacementL)?null:oneDecimal.format(c.engineDisplacementL)+" L"+(c.engineAspiration?" "+c.engineAspiration:"");
 if(key==="wheels")return missing(c.wheelMaterial)||missing(c.wheelDiameterIn)?null:c.wheelMaterial+" "+number.format(c.wheelDiameterIn)+"″";
 if(key==="phoneIntegration")return phoneIntegration(c);
 if(key==="screenIn")return c.hasTouchscreen===false?"Sin pantalla táctil":c.screenIn;
 if(key==="onstar"&&c.brand!=="Chevrolet")return NOT_APPLICABLE;
 return c[key];
}
function cellText(c,key,format){
 const v=valueFor(c,key);
 if(format==="cash")return display(v,"money")+(v!==null&&isCashReference(c)?"*":"");
 if(format==="keyless")return missing(v)?"—":keylessLabels[v]??"—";
 if(format==="brandFeature"&&v===NOT_APPLICABLE)return "No aplica";
 if(format==="trunk"&&!missing(v))return display(v)+(c.trunkMethod?" ("+c.trunkMethod+")":"");
 if(key==="rearBrakes"&&!missing(v)&&c.rearBrakesNote)return c.rearBrakesNote;
 return display(v,format);
}
function cellTooltip(c,key){
 const v=valueFor(c,key);
 if(missing(v))return "Pendiente de verificar";
 if(v===NOT_APPLICABLE)return "OnStar es un servicio específico de GM; otros fabricantes tienen servicios propios.";
 if(key==="engine"&&missing(c.engineAspiration))return "Aspiración no especificada en los datos auditados.";
 if(key==="wheels"&&c.wheelFinish)return "Acabado: "+c.wheelFinish;
 if(key==="trunk")return c.trunkMethod?"Método de medición: "+c.trunkMethod:"Método de medición no indicado; verificar antes de comparar.";
 if(key==="keylessAccessMode")return c.keylessAccessNote??keylessLabels[v];
 if(key==="rearBrakes"&&c.rearBrakesNote)return "Fuente secundaria; consultar notas de auditoría.";
 return "";
}
// Los estados desconocidos y no aplicables no constituyen diferencias de equipamiento.
function comparisonValue(c,key){
 const v=valueFor(c,key);
 if(missing(v)||v===NOT_APPLICABLE)return null;
 if(key==="keylessAccessMode"&&["automatic_no_handle_unknown","secondary_method_unknown"].includes(v))return null;
 if(key==="phoneIntegration"&&typeof v==="string"&&(v.includes("pendiente")||v.includes("—")))return null;
 return v;
}
function hasDifference(cars,key){
 if(key==="engine"){
  const sizes=new Set(cars.map(c=>c.engineDisplacementL).filter(v=>!missing(v)));
  const aspirations=new Set(cars.map(c=>c.engineAspiration).filter(v=>!missing(v)));
  return sizes.size>1||aspirations.size>1;
 }
 if(key==="keylessAccessMode"){
  const modes=new Set(cars.map(c=>comparisonValue(c,key)).filter(v=>!missing(v)));
  const automatic=new Set(cars.map(c=>c.proximity).filter(v=>typeof v==="boolean"));
  const entry=new Set(cars.map(c=>c.entryKeyless).filter(v=>typeof v==="boolean"));
  return modes.size>1||automatic.size>1||entry.size>1;
 }
 return new Set(cars.map(c=>comparisonValue(c,key)).filter(v=>!missing(v))).size>1;
}
function visible(){let cars=state.cars.filter(c=>(state.brand==="Todas"||c.brand===state.brand)&&(!$("finalists").checked||c.finalist));const sort=$("sort").value;return cars.sort((a,b)=>sort==="brand"?brands.indexOf(a.brand)-brands.indexOf(b.brand):sort==="price"?(cashPrice(a)??Infinity)-(cashPrice(b)??Infinity):(b[sort]??-Infinity)-(a[sort]??-Infinity));}
function compared(){return visible().filter(c=>state.selected.has(c.id));}
function save(){try{localStorage.setItem("autoselect-selected-v1",JSON.stringify([...state.selected]));}catch{}}
function renderTabs(){const root=$("brands");root.replaceChildren();for(const b of ["Todas",...brands]){const n=el("button","",b);n.type="button";n.setAttribute("aria-pressed",String(b===state.brand));n.onclick=()=>{state.brand=b;render();};root.append(n);}}
function renderCars(){const list=visible(),root=$("cars");root.replaceChildren();$("count").textContent="("+list.length+")";for(const c of list){const label=el("label","car");const checkbox=el("input");checkbox.type="checkbox";checkbox.checked=state.selected.has(c.id);checkbox.setAttribute("aria-label","Comparar "+c.brand+" "+c.model+" "+c.version);checkbox.onchange=()=>{checkbox.checked?state.selected.add(c.id):state.selected.delete(c.id);save();renderTable();};label.append(checkbox,el("span","make",c.brand+" · "+c.year),el("strong","",c.model),el("span","version",c.version),el("span","price",cellText(c,"cashPrice","cash")),el("small","",cashPrice(c)===null?"Contado pendiente":isCashReference(c)?"Lista · contado por confirmar":"Contado"));root.append(label);}}
function bestIndex(cars,key){if(!["combined","hp","torque","trunk"].includes(key)||cars.length<2||cars.some(c=>missing(c[key])))return null;if(key==="trunk"&&(cars.some(c=>missing(c.trunkMethod))||new Set(cars.map(c=>c.trunkMethod)).size!==1))return null;const nums=cars.map(c=>c[key]);if(new Set(nums).size===1)return null;return Math.max(...nums);}
function renderTable(){const cars=compared(),root=$("table");root.replaceChildren();$("summary").textContent=cars.length+" vehículos seleccionados";$("csv").disabled=!cars.length;if(!cars.length){root.append(el("div","empty","Selecciona vehículos para comparar."));return;}const wrap=el("div","table-wrap"),table=el("table"),thead=el("thead"),head=el("tr"),first=el("th","first","Característica");first.scope="col";head.append(first);for(const c of cars){const th=el("th","",c.brand+" "+c.model);th.scope="col";th.append(el("small","",c.version+" · "+c.year));head.append(th);}thead.append(head);table.append(thead);const tbody=el("tbody");for(const [group,fields] of state.fields){const rows=fields.filter(([key])=>!$("different").checked||hasDifference(cars,key));if(!rows.length)continue;const gr=el("tr","group"),gt=el("th","",group);gt.colSpan=cars.length+1;gt.scope="colgroup";gr.append(gt);tbody.append(gr);for(const [key,label,fmt] of rows){const tr=el("tr"),th=el("th","",label);th.scope="row";tr.append(th);const best=bestIndex(cars,key);for(const c of cars){const value=valueFor(c,key);let cls=missing(value)||value===NOT_APPLICABLE?"missing":value===true?"yes":value===false||(key==="keylessAccessMode"&&value==="none")?"no":"";if(best!==null&&best===value)cls+=" best";const td=el("td",cls,cellText(c,key,fmt));const tip=cellTooltip(c,key);if(tip)td.title=tip;tr.append(td);}tbody.append(tr);}}table.append(tbody);wrap.append(table);root.append(wrap);}
function render(){renderTabs();renderCars();renderTable();}
function exportCsv(){const cars=compared();if(!cars.length)return;const rows=[["Categoría","Característica",...cars.map(c=>c.brand+" "+c.model+" "+c.version+" "+c.year)]];for(const [group,fields] of state.fields){for(const [key,label,fmt] of fields){if($("different").checked&&!hasDifference(cars,key))continue;rows.push([group,key==="cashPrice"?label+" (* lista; contado por confirmar)":label,...cars.map(c=>cellText(c,key,fmt))]);}}const quote=v=>'"'+String(v).replaceAll('"','""')+'"';const csv="\uFEFF"+rows.map(r=>r.map(quote).join(",")).join("\r\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=el("a");a.href=url;a.download="autoselect-comparativa.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function load(){try{const [fields,...datasets]=await Promise.all(["comparison-fields",...brands.map(b=>b.toLowerCase())].map(name=>fetch("data/"+name+".json").then(r=>{if(!r.ok)throw new Error(name);return r.json();})));state.fields=fields;state.cars=datasets.flatMap(d=>d.vehicles);const saved=localStorage.getItem("autoselect-selected-v1");try{if(saved)state.selected=new Set(JSON.parse(saved));else state.selected=new Set(state.cars.filter(c=>c.finalist).map(c=>c.id));}catch{state.selected=new Set(state.cars.filter(c=>c.finalist).map(c=>c.id));}$("date").textContent="Datos: "+datasets.map(d=>d.updatedAt).sort().at(-1).split("-").reverse().join("/");render();}catch(e){$("table").replaceChildren(el("div","empty","No se pudieron cargar los datos. Ejecuta la aplicación desde un servidor web o GitHub Pages."));console.error(e);}}
$("finalists").onchange=render;$("sort").onchange=render;$("different").onchange=renderTable;$("all").onclick=()=>{visible().forEach(c=>state.selected.add(c.id));save();render();};$("none").onclick=()=>{visible().forEach(c=>state.selected.delete(c.id));save();render();};$("csv").onclick=exportCsv;load();
