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
const state={brand:"Todas",cars:[],fields:[],selected:new Set(),favorites:new Set(),loading:true,sources:null,photos:null};
const missing=v=>v===undefined||v===null||v==="";
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function display(value,format){if(missing(value))return "—";if(typeof value==="boolean")return value?"Sí":"No";if(format==="money")return money.format(value);if(typeof value==="number"){if(format==="meters")return meters.format(value);if(format==="decimal2")return twoDecimals.format(value);if(format==="decimal1")return oneDecimal.format(value);return number.format(value);}return String(value);}
// Solo contado explícito o lista de referencia; nunca se usa el precio promocional.
function cashPrice(c){return ["Contado","Precio de lista","Referencia de contado"].includes(c.priceType)&&c.currency==="MXN"&&typeof c.price==="number"&&Number.isFinite(c.price)&&c.price>0?c.price:null;}
function cashStatus(c){return cashPrice(c)===null?"Contado pendiente":c.priceType==="Contado"?"Contado publicado":c.priceType==="Precio de lista"?"Lista oficial":"Ref. histórica · por confirmar";}
function phoneIntegration(c){
 const a=c.androidAuto,p=c.carplay,wa=c.wirelessAndroidAuto,wp=c.wirelessCarplay;
 if(missing(a)&&missing(p))return null;
 if(a===false&&p===false)return false;
 if(a===true&&p===true){
  if(wa===true&&wp===true)return "Sí (inalámbrico)";
  if(wa===false&&wp===false)return "Sí (por cable)";
  if(missing(wa)&&missing(wp))return "Sí (modo pendiente)";
 }
 const mode=(available,wireless)=>available===true?(wireless===true?"Inalámbrico":wireless===false?"Por cable":"Sí (modo pendiente)"):display(available);
 return "Android Auto: "+mode(a,wa)+" / CarPlay: "+mode(p,wp);
}
function valueFor(c,key){
 if(key==="cashPrice")return cashPrice(c);
 if(key==="engine")return missing(c.engineDisplacementL)?null:oneDecimal.format(c.engineDisplacementL)+" L"+(c.engineAspiration?" "+c.engineAspiration:" (asp. pendiente)");
 if(key==="wheels")return missing(c.wheelMaterial)||missing(c.wheelDiameterIn)?null:c.wheelMaterial+" "+number.format(c.wheelDiameterIn)+"″";
 if(key==="phoneIntegration")return phoneIntegration(c);
 if(key==="screenIn")return c.hasTouchscreen===false?"Sin pantalla táctil":c.screenIn;
 if(key==="onstar"&&c.brand!=="Chevrolet")return NOT_APPLICABLE;
 return c[key];
}
function cellText(c,key,format){
 const v=valueFor(c,key);
 if(format==="cash")return v===null?"—":display(v,"money")+(c.priceType==="Referencia de contado"?" (ref. histórica, por confirmar)":"");
 if(format==="keyless")return missing(v)?"—":keylessLabels[v]??"—";
 if(format==="brandFeature"&&v===NOT_APPLICABLE)return "No aplica";
 if(format==="trunk"&&!missing(v))return display(v)+(c.trunkMethod?" ("+c.trunkMethod+")":"");
 if(key==="rearBrakes"&&!missing(v)&&c.rearBrakesNote)return c.rearBrakesNote;
 return display(v,format);
}
function cellTooltip(c,key){
 const v=valueFor(c,key);
 if(missing(v))return "Pendiente de verificar";
 if(key==="cashPrice")return c.priceNote??cashStatus(c);
 if(key==="height"&&c.heightNote)return c.heightNote;
 if(v===NOT_APPLICABLE)return "OnStar es un servicio específico de GM; otros fabricantes tienen servicios propios.";
 if(key==="engine"&&missing(c.engineAspiration))return "Aspiración no especificada en los datos auditados.";
 if(key==="wheels"&&c.wheelFinish)return "Acabado: "+c.wheelFinish;
 if(key==="trunk")return c.trunkMethod?"Método de medición: "+c.trunkMethod:"Método de medición no indicado; verificar antes de comparar.";
 if(key==="keylessAccessMode")return c.keylessAccessNote??keylessLabels[v];
 if(key==="rearBrakes"&&c.rearBrakesNote)return "Fuente secundaria; consultar notas de auditoría.";
 return "";
}
function visible(){let cars=state.cars.filter(c=>(state.brand==="Todas"||c.brand===state.brand));const sort=$("sort").value;return cars.sort((a,b)=>["brand","ranking"].includes(sort)?brands.indexOf(a.brand)-brands.indexOf(b.brand):sort==="price"?(cashPrice(a)??Infinity)-(cashPrice(b)??Infinity):(b[sort]??-Infinity)-(a[sort]??-Infinity));}
function compared(){
 return visible().filter(c=>state.selected.has(c.id)).sort((a,b)=>brands.indexOf(a.brand)-brands.indexOf(b.brand)||(cashPrice(a)??Infinity)-(cashPrice(b)??Infinity));
}
function save(){try{localStorage.setItem("autoselect-selected-v2",JSON.stringify([...state.selected]));}catch{}}
function restoreFavorites(storage,ids){
 try{const saved=JSON.parse(storage.getItem("autoselect-favorites"));return new Set(Array.isArray(saved)?saved.filter(id=>ids.has(id)):[]);}catch{return new Set();}
}
function updateFavoriteButton(){$("favorites").disabled=!state.favorites.size;}
function updateFavoriteControl(button,c){
 const active=state.favorites.has(c.id);
 if(button.classList.contains("favorite-indicator"))button.replaceChildren(el("span","favorite-symbol",active?"★":"☆"));else button.textContent=active?"★":"☆";
 button.setAttribute("aria-label",(active?"Quitar":"Añadir")+" "+c.brand+" "+c.model+" "+c.version+(active?" de":" a")+" favoritos");
 button.setAttribute("aria-pressed",String(active));
 button.title=active?"Quitar de favoritos":"Añadir a favoritos";
}
function animateFavorite(button,active){
 if(!button)return;
 button.classList.remove("favorite-pop","favorite-remove");
 void button.offsetWidth;
 button.classList.add(active?"favorite-pop":"favorite-remove");
 button.addEventListener("animationend",()=>button.classList.remove("favorite-pop","favorite-remove"),{once:true});
}
function toggleFavorite(c,source){
 const active=!state.favorites.has(c.id);
 active?state.favorites.add(c.id):state.favorites.delete(c.id);
 try{localStorage.setItem("autoselect-favorites",JSON.stringify([...state.favorites]));}catch{}
 document.querySelectorAll("[data-favorite-control]").forEach(button=>{
  const car=state.cars.find(item=>item.id===button.dataset.favoriteControl);
  if(car)updateFavoriteControl(button,car);
 });
 updateFavoriteButton();
 renderTable();
 animateFavorite(source,active);
 animateFavorite($("table").querySelector('[data-favorite-control="'+c.id+'"]'),active);
}
function favoriteStar(c){
 const button=el("button","favorite-star");button.type="button";button.dataset.favoriteControl=c.id;
 button.onclick=()=>toggleFavorite(c,button);
 updateFavoriteControl(button,c);return button;
}
function renderTabs(){
 const root=$("brands"),options=["Todas",...brands];
 if(!root.children.length)for(const b of options){
  const n=el("button","",b);n.type="button";n.dataset.brand=b==="Todas"?"all":b.toLowerCase();n.onclick=()=>{if(state.brand!==b){state.brand=b;render();}};root.append(n);
 }
 // Los botones no se recrean: el foco de teclado permanece en la marca elegida.
 for(const [i,b] of options.entries())root.children[i].setAttribute("aria-pressed",String(b===state.brand));
}
// Las fotografías son independientes de las especificaciones y precios.
function vehiclePhoto(c){
 const p=state.photos?.vehicles?.[c.id];
 if(!p||!["placeholder","illustrative","exact"].includes(p.status)||p.model!==c.brand+" "+c.model||p.body!==c.body||!/^assets\/vehicles\/(?:current\/)?[a-z0-9-]+\.webp$/.test(p.path)||!p.caption||!p.alt||!Number.isInteger(p.width)||p.width<=0||!Number.isInteger(p.height)||p.height<=0)return null;
 if(p.status==="exact"&&(p.photoModelYear!==c.year||p.photoVersion!==c.version||p.photoMarket!=="México"))return null;
 return p;
}
function renderVehiclePhoto(c){
 const p=vehiclePhoto(c),block=el("span","vehicle-photo"),frame=el("span","vehicle-photo-frame");
 const captionText=p?(p.caption==="Imagen provisional"?"":(p.status==="illustrative"?"Ilustrativa · ":"")+p.caption):"Foto pendiente";
 const caption=el("small","vehicle-photo-caption",captionText);
 function fallback(message){frame.replaceChildren(el("span","vehicle-photo-empty",message));caption.textContent=message==="Foto pendiente"?"Sin fotografía autorizada":"Foto no disponible";}
 if(p){
  const img=el("img");img.alt=p.alt;img.width=p.width;img.height=p.height;img.loading="lazy";img.decoding="async";img.tabIndex=0;img.setAttribute("role","button");img.setAttribute("aria-label","Ampliar foto: "+p.alt);
  const open=event=>{event.preventDefault();event.stopPropagation();openPhoto(img,c.brand+" "+c.model+" "+c.version);};img.onclick=open;img.onkeydown=event=>{if(event.key==="Enter"||event.key===" "){open(event);}};
  img.onerror=()=>fallback("Foto no disponible");img.src=p.path;frame.append(img);
 }else fallback("Foto pendiente");
 block.append(frame);if(captionText)block.append(caption);return block;
}
function openPhoto(source,caption){
 const modal=$("photo-modal"),image=modal.querySelector(".photo-modal-image");
 image.src=source.src;image.alt=source.alt;modal.querySelector(".photo-modal-caption").textContent=caption;
 modal.hidden=false;modal.setAttribute("aria-hidden","false");document.body.classList.add("photo-modal-open");modal.querySelector(".photo-modal-close").focus();
}
function closePhoto(){
 const modal=$("photo-modal");if(modal.hidden)return;
 modal.hidden=true;modal.setAttribute("aria-hidden","true");modal.querySelector(".photo-modal-image").removeAttribute("src");document.body.classList.remove("photo-modal-open");
}
$("photo-modal").addEventListener("click",event=>{if(event.target.closest("[data-close-photo],.photo-modal-close"))closePhoto();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closePhoto();});
function renderCars(){
 const list=visible(),root=$("cars");root.replaceChildren();$("count").textContent="("+list.length+")";
 for(const c of list){
  const label=el("label","car"),checkbox=el("input"),content=el("span","car-content");
  checkbox.id="compare-"+c.id;label.setAttribute("for",checkbox.id);
  label.setAttribute("data-brand",c.brand.toLowerCase());
  checkbox.type="checkbox";checkbox.checked=state.selected.has(c.id);
  checkbox.setAttribute("aria-label","Comparar "+c.brand+" "+c.model+" "+c.version);
  checkbox.onchange=()=>{checkbox.checked?state.selected.add(c.id):state.selected.delete(c.id);save();renderTable();};
  const identity=el("span","car-identity");identity.append(el("span","make",c.brand+" · "+c.year),el("strong","car-model",c.model),el("span","version",c.version));
  const pricing=el("span","car-pricing"),price=el("span","price",display(cashPrice(c),"money"));price.title=cellTooltip(c,"cashPrice");pricing.append(price);
  if(cashPrice(c)===null||c.priceType==="Referencia de contado")pricing.append(el("small","car-price-type",cashStatus(c)));
  content.append(identity,pricing);
  label.append(renderVehiclePhoto(c),content);const slot=el("div","car-slot");slot.setAttribute("data-brand",c.brand.toLowerCase());slot.append(label,favoriteStar(c),checkbox);root.append(slot);
 }
}
// Ventajas por rubro. Se excluyen datos no documentados.
const binaryAdvantages=new Set(["startButton","reverseCamera","reverseSensors","steeringControls","steeringHeight","steeringDepth","centerArmrest","rearUsb","powerMirrors","ledDrl","tpms","esc"]);
function advantageValue(c,key){
 if(binaryAdvantages.has(key))return typeof c[key]==="boolean"?Number(c[key]):null;
 if(key==="cashPrice")return c.priceType==="Referencia de contado"?null:cashPrice(c);
 if(["hp","torque","city","combined","airbags","trunk"].includes(key))return Number.isFinite(c[key])?c[key]:null;
 if(key==="screenIn")return c.hasTouchscreen===false?0:Number.isFinite(c.screenIn)?c.screenIn:null;
 if(key==="keylessAccessMode")return ({automatic:2,handle:1,none:0})[c.keylessAccessMode]??null;
 if(key==="phoneIntegration"){
  if(c.androidAuto===false&&c.carplay===false)return 0;
  if(c.androidAuto===true&&c.carplay===true){
   if(c.wirelessAndroidAuto===true&&c.wirelessCarplay===true)return 2;
   if(c.wirelessAndroidAuto===false&&c.wirelessCarplay===false)return 1;
  }
  return null;
 }
 if(key==="airConditioning")return ({"Automático":1,"Manual":0,"Control electrónico":0})[c.airConditioning]??null;
 if(key==="wheels")return ({"Aluminio":1,"Acero":0})[c.wheelMaterial]??null;
 if(key==="rearBrakes")return c.rearBrakesNote?null:({"Disco":1,"Tambor":0})[c.rearBrakes]??null;
 return null;
}
function bestCells(cars,key,registry){
 const result=new Map(),groups=key==="trunk"?["VDA","SAE"].map(m=>cars.filter(c=>c.trunkMethod===m)):[cars];
 for(const group of groups){
  const candidates=group.filter(c=>registry?.vehicles?.[c.id]?.fields?.[key]?.status==="documentado").map(c=>({c,v:advantageValue(c,key)})).filter(x=>Number.isFinite(x.v));
  if(candidates.length<2||new Set(candidates.map(x=>x.v)).size<2)continue;
  const scores=candidates.map(x=>x.v),best=key==="cashPrice"?Math.min(...scores):Math.max(...scores);
  const reason=key==="trunk"?"Mayor cajuela documentada entre mediciones "+group[0].trunkMethod:key==="cashPrice"?"Menor precio publicado":key==="wheels"?"Rin de aluminio: preferencia de equipamiento, no diámetro":key==="rearBrakes"?"Freno de disco: preferencia de equipamiento, no prueba de frenado":"Ventaja documentada en este rubro";
  for(const {c,v} of candidates)if(v===best)result.set(c.id,reason);
 }
 return result;
}
function advantagePoints(cars,groups,registry){
 if(!registry)return cars.map(()=>null);
 const counts=new Map(cars.map(c=>[c.id,0]));
 for(const [,rows] of groups)for(const [key] of rows)for(const id of bestCells(cars,key,registry).keys())counts.set(id,counts.get(id)+1);
 return cars.map(c=>counts.get(c.id));
}
function scoreText(points,index,ranking){
 const value=points[index];
 if(value===null)return "—";
 if(!ranking||points.length<2||!points.some(n=>n>0))return String(value);
 // Ranking de competición: 1, 1, 3. El empate no se rompe con otro criterio.
 return value+" · "+(1+points.filter(n=>n!==null&&n>value).length)+".º";
}
function vehicleSourceLink(c,kind,text){const rec=state.sources?.vehicles?.[c.id],id=kind==="technical"?rec?.technicalSourceId:rec?.priceSourceId,s=state.sources?.sources?.[id];if(!s||typeof s.url!=="string"||!/^https:\/\//i.test(s.url))return null;const link=el("a","column-link",text);link.href=s.url;link.target="_blank";link.rel="noopener noreferrer";link.setAttribute("aria-label",text+" de "+c.brand+" "+c.model+" "+c.version+" "+c.year);return link;}
function highlightFavorites(){
 const table=$("table").querySelector(".comparison-table");
 if(!table)return;
 for(const header of table.tHead.rows[0].cells){
  if(!header.dataset.vehicle)continue;
  const active=state.favorites.has(header.dataset.vehicle);
  for(const row of table.rows)row.cells[header.cellIndex]?.toggleAttribute("data-favorite",active);
 }
}
function comparisonHeader(c){
 const th=el("th","compare-vehicle");th.scope="col";th.setAttribute("data-vehicle",c.id);th.setAttribute("data-brand",c.brand.toLowerCase());
 th.append(el("span","compare-brand",c.brand+" · "+c.year),el("strong","compare-model",c.model),el("span","compare-version",c.version.replace(/automático/gi,"autom.")));
 const star=el("button","favorite-indicator");star.type="button";star.dataset.favoriteControl=c.id;
 star.onclick=()=>toggleFavorite(c,star);updateFavoriteControl(star,c);th.append(star);
 return th;
}
function comparisonSources(cars){
 const foot=el("tfoot"),tr=el("tr","compare-sources"),heading=el("th","","Documentación");heading.scope="row";tr.append(heading);
 for(const c of cars){
  const td=el("td"),links=el("div","column-links");
  for(const [kind,label] of [["technical","Ficha técnica"],["price","Fuente del precio"]]){
   const link=vehicleSourceLink(c,kind,label);if(link)links.append(link);
  }
  const photo=state.photos?.vehicles?.[c.id];
  if(["pending","placeholder"].includes(photo?.status)&&typeof photo.officialGalleryUrl==="string"&&/^https:\/\//i.test(photo.officialGalleryUrl)){
   const gallery=el("a","column-link","Galería oficial");gallery.href=photo.officialGalleryUrl;gallery.target="_blank";gallery.rel="noopener noreferrer";gallery.setAttribute("aria-label","Galería oficial de "+c.brand+" "+c.model+" "+c.year);links.append(gallery);
  }
  if(links.children.length)td.append(links);else td.append(el("small","column-source-unavailable","Fuentes no disponibles"));
  tr.append(td);
 }
 foot.append(tr);return foot;
}
function renderTable(){
 const cars=compared(),root=$("table"),groups=state.fields;
 root.replaceChildren();const hidden=state.selected.size-cars.length;
 $("summary").textContent=cars.length+" de "+visible().length+" visibles seleccionados"+(hidden>0?" · "+hidden+" en otras marcas":"");
 if(!cars.length){root.append(el("div","empty","Selecciona vehículos para comparar."));return;}
 const wrap=el("div","table-wrap");wrap.tabIndex=0;wrap.setAttribute("role","region");wrap.setAttribute("aria-label","Tabla comparativa, desplazamiento horizontal");
 const table=el("table","comparison-table"),thead=el("thead"),head=el("tr"),first=el("th","first","Característica");first.scope="col";head.append(first);
 for(const c of cars)head.append(comparisonHeader(c));
 thead.append(head);table.append(thead);
 const tbody=el("tbody");
 for(const [group,rows] of groups){
  const gr=el("tr","group"),gt=el("th");gt.colSpan=cars.length+1;gt.append(el("span","group-name",group));gr.append(gt);tbody.append(gr);
  for(const [key,label,fmt] of rows){
   const tr=el("tr"),th=el("th","",label);th.scope="row";tr.append(th);const best=bestCells(cars,key,state.sources);
   for(const c of cars){
    const value=valueFor(c,key);let cls=missing(value)||value===NOT_APPLICABLE?"missing":value===true?"yes":value===false||(key==="keylessAccessMode"&&value==="none")?"no":"";
    const winning=best.get(c.id);
    if(winning)cls+=" best";
    const td=el("td",cls,cellText(c,key,fmt));const tip=cellTooltip(c,key);
    if(winning){td.setAttribute("aria-label",td.textContent+" · "+winning);td.title=[winning,tip].filter(Boolean).join(" · ");}
    else if(tip)td.title=tip;
    tr.append(td);
   }
   tbody.append(tr);
   if(key==="cashPrice"){
    const difference=el("tr"),heading=el("th","","Diferencia de precio");heading.scope="row";difference.append(heading);
    cars.forEach((car,i)=>{
     const previous=cars[i-1],price=cashPrice(car),previousPrice=previous&&cashPrice(previous);
     const amount=previous&&previous.brand===car.brand&&price!==null&&previousPrice!==null?price-previousPrice:null;
     difference.append(el("td",amount===null?"missing":"",amount===null?"—":display(amount,"money")));
    });
    tbody.append(difference);
   }
  }
 }
 const ranking=$("sort").value==="ranking",score=el("tr","score-row"),scoreLabel=el("th","",ranking?"Puntos · puesto":"Puntos (ventajas verdes)");scoreLabel.scope="row";scoreLabel.title="Un punto por celda verde; empates cuentan. En modo ranking, el puesto se indica junto a los puntos. No es una evaluación ponderada.";score.append(scoreLabel);
  const points=advantagePoints(cars,groups,state.sources);
 for(const [i,value] of points.entries())score.append(el("td",value===null?"missing":"",scoreText(points,i,ranking)));
 tbody.append(score);
 table.append(tbody,comparisonSources(cars));wrap.append(table);root.append(wrap);highlightFavorites();
}
function render(){renderTabs();renderCars();renderTable();updateFavoriteButton();}
async function load(){try{const read=name=>fetch("data/"+name+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error(name);return r.json();});const [fields,registry,photos,...datasets]=await Promise.all([read("comparison-fields"),read("sources").catch(()=>null),read("vehicle-photos").catch(()=>null),...brands.map(b=>read(b.toLowerCase()))]);state.sources=registry?.schemaVersion===1?registry:null;state.photos=photos?.schemaVersion===1?photos:null;if(!Array.isArray(fields)||datasets.some((d,i)=>d.schemaVersion!==2||!Array.isArray(d.vehicles)||d.vehicles.some(c=>c.brand!==brands[i]||typeof c.id!=="string"||!c.id)))throw new Error("Datos incompatibles");state.fields=fields;state.cars=datasets.flatMap(d=>d.vehicles);const ids=new Set(state.cars.map(c=>c.id));if(ids.size!==state.cars.length)throw new Error("IDs duplicados");state.selected=new Set(state.cars.map(c=>c.id));try{const saved=JSON.parse(localStorage.getItem("autoselect-selected-v2"));if(Array.isArray(saved)&&saved.every(id=>typeof id==="string"))state.selected=new Set(saved.filter(id=>ids.has(id)));}catch{}try{state.favorites=restoreFavorites(localStorage,ids);}catch{state.favorites=new Set();}const dates=datasets.map(d=>d.updatedAt).filter(d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)).sort(),formatDate=d=>d.split("-").reverse().join("/");$("date").textContent=dates.length===datasets.length?"Datos: "+formatDate(dates[0])+(dates[0]!==dates.at(-1)?" – "+formatDate(dates.at(-1)):""):"Fecha de datos pendiente";state.loading=false;for(const id of ["all","none","sort"])$(id).disabled=false;render();}catch(e){$("table").replaceChildren(el("div","empty","No se pudieron cargar o validar los datos. Recarga la página; si persiste, revisa los JSON del repositorio. No abras el HTML directamente."));console.error(e);}}
$("sort").onchange=render;$("all").onclick=()=>{state.cars.forEach(c=>state.selected.add(c.id));save();render();};$("none").onclick=()=>{state.selected.clear();save();render();};$("favorites").onclick=()=>{if(!state.favorites.size)return;state.brand="Todas";state.selected=new Set(state.favorites);save();render();};load();
