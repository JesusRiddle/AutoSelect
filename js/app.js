"use strict";
const $=id=>document.getElementById(id);
const brands=["Chevrolet","Nissan","Kia"];
const money=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0});
const number=new Intl.NumberFormat("es-MX",{maximumFractionDigits:3});
const state={brand:"Todas",cars:[],fields:[],selected:new Set(),initialized:false};
const missing=v=>v===undefined||v===null||v==="";
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function display(value,format){if(missing(value))return "—";if(typeof value==="boolean")return value?"Sí":"No";if(format==="money")return money.format(value);return typeof value==="number"?number.format(value):String(value);}
// Solo contado explícito o lista de referencia; nunca se usa el precio promocional.
function cashPrice(c){return ["Contado","Precio de lista"].includes(c.priceType)&&typeof c.price==="number"&&Number.isFinite(c.price)&&c.price>0?c.price:null;}
function isCashReference(c){return c.priceType==="Precio de lista";}
function valueFor(c,key){
if(key==="cashPrice")return cashPrice(c);
if(key==="phoneIntegration"){
 const a=c.androidAuto,p=c.carplay;
 if(missing(a)&&missing(p))return null;
 if(a===p&&typeof a==="boolean")return a;
 return "Android Auto: "+display(a)+" / CarPlay: "+display(p);
}
if(key==="proximity"&&c.keylessAccessNote)return c.keylessAccessNote;
if(key==="proximity"&&c.entryKeyless===true)return "Sí (manija)";
if(key==="rearBrakes"&&c.rearBrakesNote)return c.rearBrakesNote;
if(key==="screenIn"&&missing(c.screenIn)&&c.screenNote)return c.screenNote;
if(key==="height"&&!missing(c.heightWithRoofRails))return number.format(c.height)+" / "+number.format(c.heightWithRoofRails)+" con rieles";
return c[key];
}
function cellText(c,key,format){const v=valueFor(c,key);if(format==="cash")return display(v,"money")+(v!==null&&isCashReference(c)?"*":"");return display(v,format);}
function visible(){let cars=state.cars.filter(c=>(state.brand==="Todas"||c.brand===state.brand)&&(!$("finalists").checked||c.finalist));const sort=$("sort").value;return cars.sort((a,b)=>sort==="brand"?brands.indexOf(a.brand)-brands.indexOf(b.brand):sort==="price"?(cashPrice(a)??Infinity)-(cashPrice(b)??Infinity):(b[sort]??-Infinity)-(a[sort]??-Infinity));}
function compared(){return visible().filter(c=>state.selected.has(c.id));}
function save(){try{localStorage.setItem("autoselect-selected-v1",JSON.stringify([...state.selected]));}catch{}}
function renderTabs(){const root=$("brands");root.replaceChildren();for(const b of ["Todas",...brands]){const n=el("button","",b);n.type="button";n.setAttribute("aria-pressed",String(b===state.brand));n.onclick=()=>{state.brand=b;render();};root.append(n);}}
function renderCars(){const list=visible(),root=$("cars");root.replaceChildren();$("count").textContent="("+list.length+")";for(const c of list){const label=el("label","car");const checkbox=el("input");checkbox.type="checkbox";checkbox.checked=state.selected.has(c.id);checkbox.setAttribute("aria-label","Comparar "+c.brand+" "+c.model+" "+c.version);checkbox.onchange=()=>{checkbox.checked?state.selected.add(c.id):state.selected.delete(c.id);save();renderTable();};label.append(checkbox,el("span","make",c.brand+" · "+c.year),el("strong","",c.model),el("span","version",c.version),el("span","price",cellText(c,"cashPrice","cash")),el("small","",cashPrice(c)===null?"Contado pendiente":isCashReference(c)?"Lista · contado por confirmar":"Contado"));root.append(label);}}
function bestIndex(cars,key){if(!["combined","hp","torque","trunk"].includes(key)||cars.length<2||cars.some(c=>missing(c[key])))return null;const nums=cars.map(c=>c[key]);if(new Set(nums).size===1)return null;return Math.max(...nums);}
function renderTable(){const cars=compared(),root=$("table");root.replaceChildren();$("summary").textContent=cars.length+" vehículos seleccionados";$("csv").disabled=!cars.length;if(!cars.length){root.append(el("div","empty","Selecciona vehículos para comparar."));return;}const wrap=el("div","table-wrap"),table=el("table"),thead=el("thead"),head=el("tr"),first=el("th","first","Característica");first.scope="col";head.append(first);for(const c of cars){const th=el("th","",c.brand+" "+c.model);th.scope="col";th.append(el("small","",c.version+" · "+c.year));head.append(th);}thead.append(head);table.append(thead);const tbody=el("tbody");for(const [group,fields] of state.fields){const rows=fields.filter(([key])=>!$("different").checked||new Set(cars.map(c=>missing(valueFor(c,key))?null:valueFor(c,key))).size>1);if(!rows.length)continue;const gr=el("tr","group"),gt=el("th","",group);gt.colSpan=cars.length+1;gt.scope="colgroup";gr.append(gt);tbody.append(gr);for(const [key,label,fmt] of rows){const tr=el("tr"),th=el("th","",label);th.scope="row";tr.append(th);const best=bestIndex(cars,key);for(const c of cars){const value=valueFor(c,key);let cls=missing(value)?"missing":value===true?"yes":value===false?"no":"";if(best!==null&&best===value)cls+=" best";const td=el("td",cls,cellText(c,key,fmt));if(missing(value))td.title="Pendiente de verificar";tr.append(td);}tbody.append(tr);}}table.append(tbody);wrap.append(table);root.append(wrap);}
function render(){renderTabs();renderCars();renderTable();}
function exportCsv(){const cars=compared();if(!cars.length)return;const rows=[["Categoría","Característica",...cars.map(c=>c.brand+" "+c.model+" "+c.version+" "+c.year)]];for(const [group,fields] of state.fields){for(const [key,label,fmt] of fields){if($("different").checked&&new Set(cars.map(c=>missing(valueFor(c,key))?null:valueFor(c,key))).size<2)continue;rows.push([group,key==="cashPrice"?label+" (* lista; contado por confirmar)":label,...cars.map(c=>cellText(c,key,fmt))]);}}const quote=v=>'"'+String(v).replaceAll('"','""')+'"';const csv="\uFEFF"+rows.map(r=>r.map(quote).join(",")).join("\r\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=el("a");a.href=url;a.download="autoselect-comparativa.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
async function load(){try{const [fields,...datasets]=await Promise.all(["comparison-fields",...brands.map(b=>b.toLowerCase())].map(name=>fetch("data/"+name+".json").then(r=>{if(!r.ok)throw new Error(name);return r.json();})));state.fields=fields;state.cars=datasets.flatMap(d=>d.vehicles);const saved=localStorage.getItem("autoselect-selected-v1");try{if(saved)state.selected=new Set(JSON.parse(saved));else state.selected=new Set(state.cars.filter(c=>c.finalist).map(c=>c.id));}catch{state.selected=new Set(state.cars.filter(c=>c.finalist).map(c=>c.id));}$("date").textContent="Datos: "+datasets.map(d=>d.updatedAt).sort().at(-1).split("-").reverse().join("/");render();}catch(e){$("table").replaceChildren(el("div","empty","No se pudieron cargar los datos. Ejecuta la aplicación desde un servidor web o GitHub Pages."));console.error(e);}}
$("finalists").onchange=render;$("sort").onchange=render;$("different").onchange=renderTable;$("all").onclick=()=>{visible().forEach(c=>state.selected.add(c.id));save();render();};$("none").onclick=()=>{visible().forEach(c=>state.selected.delete(c.id));save();render();};$("csv").onclick=exportCsv;load();
