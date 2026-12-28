const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const json = name => JSON.parse(fs.readFileSync(path.join(root, "data", name+".json"),"utf8"));
const brands = ["chevrolet","nissan","kia"];
const datasets = brands.map(json);
const cars = datasets.flatMap(d=>d.vehicles);
const fields = json("comparison-fields").flatMap(([,r])=>r);
const source = fs.readFileSync(path.join(root,"js/app.js"),"utf8");
const fn = new Function("document",source.slice(0,source.indexOf('$("sort").onchange=render;'))+";return {cashPrice,cashStatus,cellText,valueFor,hasDifference,bestCells,advantagePoints,rankByPoints,scoreText,restoreFavorites};")({});
const by = id=>cars.find(c=>c.id===id);

// Validación del catálogo editable, independiente de cuántos vehículos contiene.
// Un atributo pendiente puede omitirse o ser null; un dato conocido conserva su tipo.
function validateCatalog(data,brand,ids=new Set()){
 const nonempty=v=>typeof v==="string"&&v.trim().length>0;
 const date=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&new Date(v).toJSON()?.slice(0,10)===v;
 assert.equal(data.schemaVersion,2,brand+" schemaVersion");
 assert.equal(data.market,"MX",brand+" market");
 assert.ok(date(data.updatedAt),brand+" updatedAt");
 assert.ok(Array.isArray(data.vehicles),brand+" vehicles");
 for(const c of data.vehicles){
  const at=brand+" / "+c?.id;
  assert.ok(c&&typeof c==="object"&&!Array.isArray(c),at);
  assert.match(c.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/,at+" id");
  assert.ok(!ids.has(c.id),at+" ID duplicado");ids.add(c.id);
  assert.equal(c.brand,brand,at+" brand");
  for(const k of ["model","version","body"])assert.ok(nonempty(c[k]),at+" "+k);
  assert.ok(Number.isInteger(c.year)&&c.year>0,at+" year");
  assert.equal(c.currency,"MXN",at+" currency");
  if(c.price!=null){assert.ok(Number.isFinite(c.price)&&c.price>0,at+" price");assert.ok(["Contado","Precio de lista","Referencia de contado"].includes(c.priceType),at+" priceType");assert.ok(date(c.priceCheckedAt),at+" priceCheckedAt");}
  for(const k of ["engineDisplacementL","hp","torque","city","combined","length","height","trunk","screenIn","wheelDiameterIn"])if(c[k]!=null)assert.ok(Number.isFinite(c[k])&&c[k]>0,at+" "+k);
  for(const k of ["cylinders","airbags"])if(c[k]!=null)assert.ok(Number.isInteger(c[k])&&c[k]>=0,at+" "+k);
  for(const k of ["startButton","proximity","entryKeyless","reverseCamera","reverseSensors","hasTouchscreen","androidAuto","carplay","wirelessAndroidAuto","wirelessCarplay","steeringControls","steeringHeight","steeringDepth","centerArmrest","rearUsb","powerMirrors","ledDrl","onstar","tpms","esc"])if(c[k]!=null)assert.equal(typeof c[k],"boolean",at+" "+k);
  for(const k of ["engineAspiration","transmission","airConditioning","wheelMaterial","rearBrakes"])if(c[k]!=null)assert.ok(nonempty(c[k]),at+" "+k);
  if(c.keylessAccessMode!=null)assert.ok(["automatic","handle","none","automatic_no_handle_unknown","secondary_method_unknown"].includes(c.keylessAccessMode),at+" keylessAccessMode");
  if(c.trunkMethod!=null)assert.ok(["VDA","SAE"].includes(c.trunkMethod),at+" trunkMethod");
 }
}
test("JSON: archivos legibles, grupos, filas y formatos válidos",()=>{
 for(const file of fs.readdirSync(path.join(root,"data")).filter(f=>f.endsWith(".json")))assert.doesNotThrow(()=>json(file.slice(0,-5)),file);
 const formats=new Set(["money","integer","decimal1","decimal2","meters","cash","engine","keyless","screen","connectivity","wheels","brandFeature","trunk"]);
 for(const name of ["fields","comparison-fields"]){
  const groups=json(name),keys=new Set(),titles=new Set();
  for(const [title,rows] of groups){
   assert.ok(typeof title==="string"&&title.trim()&&!titles.has(title),name+" grupo");titles.add(title);
   assert.ok(Array.isArray(rows)&&rows.length,name+" "+title);
   for(const row of rows){
    assert.ok(Array.isArray(row)&&[2,3].includes(row.length),name+" fila");
    const [key,label,format]=row;
    assert.ok(typeof key==="string"&&key.trim()&&!keys.has(key),name+" clave "+key);keys.add(key);
    assert.ok(typeof label==="string"&&label.trim(),name+" "+key+" etiqueta");
    assert.ok(format===undefined||formats.has(format),name+" "+key+" formato");
   }
  }
 }
});
test("JSON: catálogo editable, tipos y casos inválidos con diagnóstico",()=>{
 const ids=new Set();
 for(const [i,data] of datasets.entries())validateCatalog(data,["Chevrolet","Nissan","Kia"][i],ids);
 const sample=structuredClone(datasets[0]),car=sample.vehicles[0];
 const single=(changes)=>({...sample,vehicles:[{...car,...changes}]});
 for(const [changes,field] of [[{id:""},/id/],[{brand:"Kia"},/brand/],[{model:" "},/model/],[{year:"2026"},/year/],[{price:"384600"},/price/],[{startButton:"false"},/startButton/],[{combined:0},/combined/],[{priceCheckedAt:"2026-02-30"},/priceCheckedAt/],[{trunkMethod:"desconocido"},/trunkMethod/]])assert.throws(()=>validateCatalog(single(changes),"Chevrolet"),field);
 assert.throws(()=>validateCatalog({...sample,vehicles:[car,car]},"Chevrolet"),/ID duplicado/);
 assert.doesNotThrow(()=>validateCatalog(single({startButton:null,combined:null,trunkMethod:null}),"Chevrolet"));
 assert.doesNotThrow(()=>validateCatalog({...sample,vehicles:[]},"Chevrolet"));
 assert.doesNotThrow(()=>validateCatalog({...sample,vehicles:[car,{...car,id:"auto-nuevo"}]},"Chevrolet"));
});

test("catálogo: 11 versiones, 31 filas, IDs únicos",()=>{
 assert.equal(cars.length,11);assert.ok(cars.every(c=>!("finalist" in c)));
 assert.doesNotMatch(fs.readFileSync(path.join(root,"index.html"),"utf8"),/finalist/i);
 assert.equal(new Set(cars.map(c=>c.id)).size,11);assert.equal(fields.length,31);assert.equal(new Set(fields.map(r=>r[0])).size,31);
 assert.ok(!fields.some(r=>r[0].startsWith("promo")));
});
test("esquema, rangos y 341 celdas",()=>{
 for(const d of datasets)assert.equal(d.schemaVersion,2);
 for(const c of cars){
  for(const k of ["price","hp","torque","length","height","engineDisplacementL","wheelDiameterIn","torqueRpmMin","torqueRpmMax","tank","combined"])assert.ok(Number.isFinite(c[k])&&c[k]>0,c.id+" "+k);
  assert.ok(c.torqueRpmMin<=c.torqueRpmMax);assert.equal(c.range,Math.round(c.tank*c.combined));assert.equal(c.currency,"MXN");
  assert.equal(fn.cashPrice(c),c.price);
  if(c.hasTouchscreen)assert.ok(c.screenIn>0);
  if(c.allWheelDisc!==undefined)assert.equal(c.allWheelDisc,c.frontBrakes==="Disco"&&c.rearBrakes==="Disco");
  for(const [key,,format] of fields)assert.equal(typeof fn.cellText(c,key,format),"string");
 }
});
test("precio: no acreditar referencia histórica ni financiación como contado",()=>{
 const hb=by("chevrolet-aveo-hb"),onix=by("chevrolet-onix-ls"),sense=by("nissan-versa-sense");
 assert.equal(fn.cellText(hb,"cashPrice","cash"),"$384,600");
 assert.ok(fn.cellText({...hb,priceType:"Referencia de contado"},"cashPrice","cash").endsWith("(ref. histórica, por confirmar)"));
 assert.equal(fn.cellText(sense,"cashPrice","cash"),"$373,990");
 assert.equal(fn.cellText(by("kia-k3-sedan-l"),"cashPrice","cash"),"$335,700");
 assert.equal(fn.cashStatus(sense),"Lista oficial");
 for(const c of cars)assert.equal(fn.cellText(c,"cashPrice","cash"),new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(c.price));
 assert.equal(fields.find(f=>f[0]==="cashPrice")[1],"Precio (MXN)");
 assert.equal(fn.cellText(onix,"cashPrice","cash"),"$391,300");
 assert.equal(fn.cashPrice({...hb,priceType:"Crédito"}),null);
 assert.equal(fn.cashPrice({...hb,currency:"USD"}),null);
});
test("comparación: no confundir ausencia, referencia y falta de datos",()=>{
 const hb=by("chevrolet-aveo-hb"),onix=by("chevrolet-onix-ls"),sense=by("nissan-versa-sense"),advance=by("nissan-versa-advance"),magnite=by("nissan-magnite-advance"),kia=by("kia-k3-sedan-l"),kh=by("kia-k3-hatch-ex");
 assert.equal(fn.cellText(kia,"onstar","brandFeature"),"No aplica");
 assert.equal(fn.hasDifference([hb,onix],"keylessAccessMode"),false);
 assert.equal(fn.hasDifference([sense,advance],"keylessAccessMode"),true);
 assert.equal(fn.hasDifference([onix,advance],"keylessAccessMode"),false);
 assert.equal(fn.hasDifference([onix,kia],"keylessAccessMode"),true);
 assert.equal(fn.hasDifference([hb,kia],"phoneIntegration"),true);
 assert.equal(fn.hasDifference([{androidAuto:true,carplay:null},{androidAuto:false,carplay:null}],"phoneIntegration"),true);
 assert.equal(fn.hasDifference([magnite,kia],"trunk"),false);
 assert.equal(fn.bestCells([magnite,kia],"trunk",json("sources")).size,0);
 assert.equal(fn.hasDifference([kia,kh],"trunk"),true);
 assert.equal(fn.bestCells([kia,kh],"trunk",json("sources")).has(kia.id),true);
 assert.equal(fn.hasDifference([kia,kh],"rearBrakes"),false);
 assert.equal(fn.cellText(onix,"screenIn","screen"),"Sin pantalla táctil");
});
test("ventajas por rubro: precio, empates, datos documentados y criterios no comparables",()=>{
 const sources=json("sources"),w=(key,selection=cars)=>[...fn.bestCells(selection,key,sources).keys()].sort();
 assert.deepEqual(w("cashPrice"),["kia-k3-sedan-l"]);
 assert.deepEqual(w("screenIn"),["nissan-versa-advance","nissan-versa-sense"]);
 assert.deepEqual(w("trunk"),["kia-k3-sedan-ex","kia-k3-sedan-l","kia-k3-sedan-lx"]);
 assert.deepEqual(w("airConditioning"),["kia-sonet-lx","nissan-magnite-advance"]);
 assert.deepEqual(w("keylessAccessMode"),["nissan-magnite-advance","nissan-versa-advance"]);
 assert.ok(w("startButton").includes("chevrolet-onix-ls"));assert.ok(!w("startButton").includes("chevrolet-aveo-hb"));
 assert.ok(w("rearBrakes").includes("kia-k3-sedan-ex"));assert.ok(!w("rearBrakes").includes("kia-k3-sedan-l"));
 for(const key of ["engine","cylinders","transmission","length","height","onstar","centerArmrest"])assert.deepEqual(w(key),[]);
 assert.deepEqual(w("cashPrice",[by("kia-k3-sedan-ex"),by("kia-k3-hatch-ex")]),[]);
 assert.deepEqual(w("cashPrice",[by("kia-k3-sedan-l")]),[]);
 assert.deepEqual(w("cashPrice",[{...by("kia-k3-sedan-l"),priceType:"Referencia de contado"},by("kia-k3-sedan-lx"),by("kia-k3-sedan-ex")]),["kia-k3-sedan-lx"]);
 assert.equal(fn.bestCells(cars,"cashPrice",null).size,0);
});


test("integración del DOM simulado: filtros, selección y CSV", async()=>{
 const vm=require("node:vm");
 const elements=new Map();
 function node(tag){
  return {tag,children:[],textContent:"",className:"",checked:false,disabled:false,value:"",attributes:{},setAttribute(k,v){this.attributes[k]=v},append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},click(){}};
 }
 const get=id=>{if(!elements.has(id))elements.set(id,node(id));return elements.get(id)};
 get("sort").value="brand";
 let blob,saved;const errors=[];const stored=new Map([["autoselect-selected-v1",JSON.stringify(cars.slice(0,9).map(c=>c.id))]]);
 const ctx=vm.createContext({document:{getElementById:get,createElement:node},localStorage:{getItem:key=>stored.get(key)??null,setItem:(key,s)=>{stored.set(key,s);saved=s}},fetch:async url=>({ok:true,json:async()=>json(url.split("/").at(-1).replace(".json",""))}),Intl,console:{error:e=>errors.push(e)},Blob,URL:{createObjectURL:b=>{blob=b;return "blob:mock"},revokeObjectURL(){}},setTimeout:()=>{}});
 vm.runInContext(source,ctx);
 await new Promise(r=>setImmediate(r));
 assert.equal(errors.length,0);assert.equal(get("cars").children.length,11);
 assert.equal(vm.runInContext("compared().length",ctx),11);
 const cards=()=>get("cars").children.map(slot=>slot.children[0]);
 const stars=()=>get("cars").children.map(slot=>slot.children[1]);
 const photos=()=>cards().map(card=>card.children.find(n=>n.className==="vehicle-photo"));
 assert.equal(photos().length,11);
 for(const [i,card] of cards().entries()){
  const c=cars[i],content=card.children.find(n=>n.className==="car-content");
  assert.equal(card.attributes["data-brand"],c.brand.toLowerCase());
  assert.equal(content.children[0].children[1].textContent,c.model);assert.equal(content.children[0].children[2].textContent,c.version);
  assert.equal(content.children[1].children.length,1);
  assert.equal(content.children[1].children[0].textContent,new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(c.price));
  assert.equal(content.children[2].children[0].children[0].textContent,c.hp+" hp");
  assert.equal(content.children[2].children[1].children[0].textContent,c.combined.toFixed(2)+" km/L");
  assert.equal(card.children.at(-1).textContent,"Seleccionado");assert.equal(card.children[0].checked,true);
 }
 const card=cards()[0];card.children[0].checked=false;card.children[0].onchange();assert.equal(card.children.at(-1).textContent,"Comparar");
 card.children[0].checked=true;card.children[0].onchange();assert.equal(card.children.at(-1).textContent,"Seleccionado");
 assert.equal(photos().filter(p=>p.children[0].children[0].tag==="img").length,11);
 assert.equal(photos().filter(p=>p.children[1].textContent==="Imagen provisional").length,11);
 const firstPhoto=photos()[0],firstImg=firstPhoto.children[0].children[0];
 assert.match(firstImg.src,/^assets\/vehicles\/.*\.webp$/);assert.equal(firstImg.loading,"lazy");assert.equal(firstImg.decoding,"async");assert.ok(firstImg.alt);
 firstImg.onerror();assert.equal(firstPhoto.children[0].children[0].textContent,"Foto no disponible");assert.equal(firstPhoto.children[1].textContent,"Foto no disponible");
 vm.runInContext('const oldPhotos=state.photos;state.photos=null;render()',ctx);
 assert.ok(photos().every(p=>p.children[0].children[0].textContent==="Foto pendiente"));
 vm.runInContext('state.photos=oldPhotos;render()',ctx);
 const getTable=()=>get("table").children[0].children[0];
 const checkTable=(comparedCars)=>{
  const table=getTable(),[head,body,foot]=table.children,header=head.children[0].children,footer=foot.children[0].children;
  assert.equal(table.className,"comparison-table");assert.equal(head.tag,"thead");assert.equal(body.tag,"tbody");assert.equal(foot.tag,"tfoot");
  assert.equal(header.length,comparedCars.length+1);assert.equal(footer.length,comparedCars.length+1);
  assert.equal(footer[0].textContent,"Documentación");assert.equal(footer[0].scope,"row");
  for(const [i,c] of comparedCars.entries()){
   const column=header[i+1];assert.equal(column.scope,"col");assert.equal(column.className,"compare-vehicle");assert.equal(column.attributes["data-brand"],c.brand.toLowerCase());
   assert.deepEqual(column.children.map(n=>n.className),["compare-brand","compare-model","compare-version"]);
   assert.deepEqual(column.children.map(n=>n.textContent),[c.brand+" · "+c.year,c.model,c.version]);
   const links=footer[i+1].children[0].children;const registry=json("sources"),ref=registry.vehicles[c.id];
   assert.equal(links[0].textContent,"Ficha técnica");assert.equal(links[0].href,registry.sources[ref.technicalSourceId].url);
   assert.equal(links[1].textContent,"Fuente del precio");assert.equal(links[1].href,registry.sources[ref.priceSourceId].url);
   assert.ok(links.every(a=>a.href.startsWith("https://")&&a.rel==="noopener noreferrer"));
  }
  assert.ok(body.children.filter(n=>n.className==="group").every(n=>n.children[0].children[0].className==="group-name"&&n.children[0].children[0].textContent));
  assert.equal(body.children.filter(n=>!["group","score-row"].includes(n.className)).length,vm.runInContext("comparisonGroups(compared()).reduce((n,g)=>n+g[1].length,0)",ctx));
  const score=body.children.at(-1);assert.equal(score.className,"score-row");assert.equal(score.children[0].textContent,get("sort").value==="ranking"?"Puntos · puesto":"Puntos (ventajas verdes)");
  assert.equal(score.children.length,comparedCars.length+1);
  for(const [i] of comparedCars.entries())assert.equal(Number(score.children[i+1].textContent.split(" · ")[0]),body.children.filter(tr=>tr.className!=="group"&&tr.className!=="score-row"&&tr.children[i+1]?.className.includes("best")).length);

 };
 checkTable(cars);
 const winningCells=(label,selection)=>{const row=getTable().children[1].children.find(tr=>tr.children[0]?.textContent===label);return row.children.slice(1).flatMap((td,i)=>td.className.includes("best")?[selection[i].id]:[]);};
 assert.deepEqual(winningCells("Precio (MXN)",cars),["kia-k3-sedan-l"]);
 assert.deepEqual(winningCells("Pantalla táctil (″)",cars),["nissan-versa-sense","nissan-versa-advance"]);
 const footerLinks=getTable().children[2].children[0].children.slice(1).flatMap(td=>td.children[0].children);
 assert.equal(footerLinks.length,24);assert.equal(footerLinks.filter(a=>a.textContent==="Galería oficial").length,2);

 get("all").onclick();
 assert.equal(vm.runInContext("compared().length",ctx),11);assert.equal(photos().filter(p=>p.children[0].children[0].tag==="img").length,11);
 get("sort").value="price";get("sort").onchange();
 assert.equal(vm.runInContext("compared()[0].id",ctx),"kia-k3-sedan-l");
 checkTable([...cars].sort((a,b)=>a.price-b.price));
 assert.deepEqual(winningCells("Precio (MXN)",[...cars].sort((a,b)=>a.price-b.price)),["kia-k3-sedan-l"]);
 get("csv").onclick();let csv=await blob.text();
 assert.equal(csv.split("\r\n").length,33);assert.match(csv,/\$384,600/);assert.doesNotMatch(csv,/lista oficial|contado publicado/i);assert.doesNotMatch(csv,/por confirmar/);assert.doesNotMatch(csv,/\*/);assert.doesNotMatch(csv,/Ficha técnica|Fuente del precio|Documentación/);assert.match(csv,/Puntos \(ventajas verdes\)/);
 get("sort").value="ranking";get("sort").onchange();
 const ranked=fn.rankByPoints(cars,json("comparison-fields"),json("sources"));
 checkTable(ranked);
 assert.deepEqual(Array.from(vm.runInContext("compared().map(c=>c.id)",ctx)),ranked.map(c=>c.id));
 const rankRow=getTable().children[1].children.at(-1).children.slice(1);
 assert.deepEqual(rankRow.slice(0,4).map(td=>td.textContent),["10 · 1.º","10 · 1.º","10 · 1.º","9 · 4.º"]);
 assert.deepEqual(cards().map(card=>card.children[0].attributes["aria-label"]),cars.map(c=>"Comparar "+c.brand+" "+c.model+" "+c.version));
 get("csv").onclick();csv=await blob.text();assert.match(csv,/10 · 1\.º/);
 get("different").checked=true;get("different").onchange();
 checkTable(Array.from(vm.runInContext("compared()",ctx)));
 get("sort").value="price";get("sort").onchange();
get("different").checked=true;get("different").onchange();
 checkTable([...cars].sort((a,b)=>a.price-b.price));
 get("csv").onclick();csv=await blob.text();
 assert.equal(csv.split("\r\n").length,2+vm.runInContext("comparisonGroups(compared()).reduce((n,g)=>n+g[1].length,0)",ctx));
 const brandButtons=get("brands").children;
 assert.equal(brandButtons.length,4);
 assert.equal(brandButtons[0].attributes["aria-pressed"],"true");
 brandButtons[3].onclick();
 assert.equal(get("brands").children[3],brandButtons[3]);
 assert.equal(brandButtons[0].attributes["aria-pressed"],"false");
 assert.equal(brandButtons[3].attributes["aria-pressed"],"true");
 assert.equal(get("cars").children.length,5);
 assert.equal(get("summary").textContent,"5 de 5 visibles seleccionados · 6 en otras marcas");
 get("none").onclick();
 assert.equal(vm.runInContext("compared().length",ctx),0);assert.equal(get("csv").disabled,true);
 cards()[0].children[0].checked=true;cards()[0].children[0].onchange();
 assert.equal(cards()[0].children.at(-1).textContent,"Seleccionado");
 assert.equal(vm.runInContext("compared().length",ctx),1);assert.equal(get("different").disabled,true);
 assert.equal(vm.runInContext("comparisonGroups(compared()).reduce((n,g)=>n+g[1].length,0)",ctx),31);
 assert.equal(JSON.parse(saved).length,7);
 brandButtons[0].onclick();
 assert.equal(get("summary").textContent,"7 de 11 visibles seleccionados");
 assert.equal(vm.runInContext("compared().length",ctx),7);
 assert.ok(stored.has("autoselect-selected-v2"));
 await vm.runInContext("load()",ctx);
 assert.equal(vm.runInContext("compared().length",ctx),7);
 assert.equal(get("cars").children.length,11);
 get("sort").value="brand";get("sort").onchange();
 // Favoritos independientes de la selección, persistentes y recuperables entre marcas.
 assert.equal(get("favorites").disabled,true);
 assert.equal(stars()[0].attributes["aria-pressed"],"false");
 const before=vm.runInContext("compared().length",ctx);
 stars()[0].onclick();stars()[5].onclick();
 assert.equal(stars()[0].attributes["aria-pressed"],"true");
 assert.equal(vm.runInContext("compared().length",ctx),before);
 assert.equal(get("favorites").disabled,false);
 assert.deepEqual(JSON.parse(stored.get("autoselect-favorites")),[cars[0].id,cars[5].id]);
 await vm.runInContext("load()",ctx);
 assert.equal(stars()[0].textContent,"★");
 brandButtons[3].onclick();
 get("favorites").onclick();
 assert.equal(brandButtons[0].attributes["aria-pressed"],"true");
 assert.equal(cards().length,11);
 assert.deepEqual(Array.from(vm.runInContext("[...state.selected]",ctx)),[cars[0].id,cars[5].id]);
 assert.equal(vm.runInContext("compared().length",ctx),2);
 stars().filter(s=>s.attributes["aria-pressed"]==="true").forEach(s=>s.onclick());
 assert.equal(get("favorites").disabled,true);
 assert.equal(vm.runInContext("compared().length",ctx),2);
 assert.deepEqual(JSON.parse(stored.get("autoselect-favorites")),[]);
});

test("registro de fuentes: trazabilidad completa y sin referencias huérfanas",()=>{
 const r=json("sources");assert.equal(r.schemaVersion,1);assert.equal(Object.keys(r.vehicles).length,cars.length);
 assert.equal(new Set(Object.values(r.sources).map(s=>s.url)).size,Object.keys(r.sources).length);
 for(const s of Object.values(r.sources)){assert.equal(new URL(s.url).protocol,"https:");assert.match(s.checkedAt,/^\d{4}-\d{2}-\d{2}$/);assert.ok(["retrieved","not_retrieved"].includes(s.access));}
 for(const c of cars){const v=r.vehicles[c.id];assert.ok(v);assert.equal(Object.keys(v.fields).length,31);assert.ok(v.priceSourceId&&v.technicalSourceId);assert.equal(r.sources[v.priceSourceId].type,"manufacturer");
 assert.equal(r.sources[v.priceSourceId].access,"retrieved");const linked=new Set(v.sourceRefs.map(s=>s.id));
 for(const id of linked)assert.ok(r.sources[id],id);
 for(const [k] of fields){const e=v.fields[k];assert.ok(e,c.id+" "+k);assert.ok(r.statusDefinitions[e.status]);for(const id of e.sourceIds){assert.ok(r.sources[id],id);assert.ok(linked.has(id),id);}if(e.status==="pendiente"||e.status==="no_aplica")assert.equal(e.evidenceDate,null);else assert.match(e.evidenceDate,/^\d{4}-\d{2}-\d{2}$/);}
 }
 assert.equal(cars.filter(c=>c.priceType==="Contado").length,3);
 assert.equal(cars.filter(c=>c.priceType==="Precio de lista").length,8);
});

const hp=require("../js/history.js");
test("histórico: observación inicial real y coherencia con catálogo y fuentes",()=>{
 const h=json("price-history"),r=json("sources");assert.equal(h.schemaVersion,1);assert.equal(h.currency,"MXN");
 for(const c of cars){const recs=h.observations[c.id];assert.ok(Array.isArray(recs)&&recs.length>=1);const s=hp.summarize(recs);assert.ok(hp.historyMatchesCatalog(c,s),c.id);for(const o of recs){assert.ok(hp.validObservation(o));assert.ok(r.sources[o.sourceId]);}}
});
test("histórico: variaciones y cambios de modalidad sin falsas comparaciones",()=>{
 const o=json("price-history").observations["chevrolet-aveo-hb"][0];const next={...o,date:"2027-01-01",amount:o.amount+10000};
 const single=hp.summarize([o]);assert.equal(single.difference,null);assert.equal(hp.variation(single).text,"Sin comparación");
 const rise=hp.summarize([next,o]);assert.equal(rise.difference,10000);assert.equal(rise.percent,10000/o.amount*100);assert.match(hp.variation(rise).text,/↑/);
 const fall=hp.summarize([o,{...next,amount:o.amount-10000}]);assert.equal(fall.difference,-10000);assert.match(hp.variation(fall).text,/↓/);
 assert.equal(hp.summarize([o,{...next,amount:o.amount}]).difference,0);
 const changed=hp.summarize([o,{...next,priceType:"Precio de lista"}]);assert.equal(changed.difference,null);assert.ok(changed.changedMode);
 assert.equal(hp.validObservation({...o,priceType:"Crédito"}),false);assert.equal(hp.validObservation({...o,currency:"USD"}),false);assert.equal(hp.validObservation({...o,date:"2027-02-30"}),false);assert.throws(()=>hp.summarize([o,{...o,amount:1}]));
});

test("histórico: base y última variación independientes, referencias no verificadas y fuentes",()=>{
 const r=json("sources"),h=json("price-history");
 assert.deepEqual(Object.keys(h.observations).sort(),cars.map(c=>c.id).sort());
 for(const c of cars){
  const v=r.vehicles[c.id],s=hp.summarize(h.observations[c.id]),source=r.sources[v.priceSourceId];
  assert.equal(v.year,c.year);assert.equal(s.latest.sourceId,v.priceSourceId);
  assert.equal(s.latest.sourceUrl,source.url);assert.equal(v.priceCheckedAt,c.priceCheckedAt);
  assert.ok(v.fields.cashPrice.sourceIds.includes(s.latest.sourceId));
  assert.equal(v.fields.cashPrice.evidenceDate,c.priceCheckedAt);
  assert.ok((c.priceType==="Contado"?["official-price"]:["official-list-price","official-spec-price"]).includes(source.role));
 }
 const a={...h.observations["chevrolet-aveo-hb"][0],amount:400000},
 b={...a,date:"2027-01-10",amount:420000},c={...b,date:"2027-02-10",amount:410000};
 const s=hp.summarize([c,a,b]);
 assert.equal(s.difference,10000);assert.equal(s.percent,2.5);
 assert.equal(s.lastDifference,-10000);assert.equal(s.lastPercent,-10000/420000*100);
 assert.match(hp.variation(s).text,/↑/);assert.match(hp.variation(s,"last").text,/↓/);
 assert.equal(hp.summarize([a,b,{...c,amount:b.amount}]).lastDifference,0);
 assert.equal(hp.summarize([a]).lastDifference,null);
 const ref=hp.summarize([a,b].map(o=>({...o,priceType:"Referencia de contado"})));
 assert.equal(ref.difference,null);assert.equal(ref.lastDifference,null);assert.equal(ref.comparable,false);
 const reset=hp.summarize([a,{...b,priceType:"Precio de lista"},c]);
 assert.equal(reset.lastDifference,null);assert.equal(reset.difference,null);assert.equal(reset.series.length,1);
 for(const bad of [{amount:NaN},{amount:0},{amount:1.5},{sourceId:" "},{sourceUrl:"https://"},{sourceUrl:"https://user:pass@example.com"},{sourceUrl:"javascript:alert(1)"}])assert.equal(hp.validObservation({...a,...bad}),false);
});

test("histórico: resumen, selección, detalle y cambios con DOM simulado",async()=>{
 const vm=require("node:vm"),elements=new Map(),errors=[];
 function node(tag){
  return {tag,children:[],textContent:"",value:"",attributes:{},setAttribute(k,v){this.attributes[k]=v},append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},get firstChild(){return this.children[0]},focus(){},scrollIntoView(){},getContext(){return null}};
 }
 const get=id=>{if(!elements.has(id))elements.set(id,node(id));return elements.get(id)};
 get("history-brand").value="Todas";
 const data=json("price-history"),id=cars[0].id,a=data.observations[id][0];
 // Datos ficticios únicamente en memoria de prueba.
 data.observations[id].push({...a,date:"2027-01-10",amount:a.amount+20000},{...a,date:"2027-02-10",amount:a.amount+10000});
 const ctx=vm.createContext({document:{getElementById:get,createElement:node},fetch:async url=>({ok:true,json:async()=>url.includes("price-history")?data:json(url.split("/").at(-1).replace(".json",""))}),Intl,URL,console:{error:e=>errors.push(e)}});
 vm.runInContext(fs.readFileSync(path.join(root,"js/history.js"),"utf8"),ctx);
 await new Promise(r=>setImmediate(r));
 assert.equal(errors.length,0);assert.equal(get("history-count").textContent,"11 vehículos");
 const rows=()=>get("history-summary").children[0].children[0].children[1].children;
 assert.equal(rows().length,11);assert.match(rows()[0].children[3].textContent,/↑/);assert.match(rows()[0].children[3].children[0].textContent,/↓/);
 rows()[0].children[0].children[0].onclick();
 const card=get("history-detail").children[0],metrics=card.children.find(n=>n.className==="history-metrics");
 assert.equal(metrics.children.length,3);assert.match(metrics.children[1].children[1].textContent,/↑/);assert.match(metrics.children[2].children[1].textContent,/↓/);
 assert.equal(card.children.at(-1).children[0].children[1].children.length,3);
 get("history-brand").value="Kia";get("history-brand").onchange();assert.equal(rows().length,5);
 assert.equal(get("history-car").value,"");
});


test("fotografías: cobertura, rutas individuales, alcance y formato local",()=>{
 const registry=json("vehicle-photos"),assetPaths=new Set();
 assert.equal(registry.schemaVersion,1);assert.deepEqual(Object.keys(registry.vehicles).sort(),cars.map(c=>c.id).sort());
 for(const c of cars){
  const p=registry.vehicles[c.id];assert.equal(p.model,c.brand+" "+c.model);assert.equal(p.body,c.body);
  if(p.status==="pending"){assert.ok(!p.path);assert.ok(p.reason);assert.equal(new URL(p.officialGalleryUrl).protocol,"https:");continue;}
  assert.ok(["placeholder","illustrative","exact"].includes(p.status));
  if(p.status==="exact"){assert.equal(p.photoModelYear,c.year);assert.equal(p.photoVersion,c.version);assert.equal(p.photoMarket,"México");}
  assert.ok(p.caption&&p.alt&&p.author);
  if(p.status==="placeholder"){assert.equal(p.caption,"Imagen provisional");assert.ok(p.reason);assert.equal(p.author,"AutoSelect");}
  else {assert.ok(p.changes&&p.sourceTitle);assert.equal(new URL(p.sourceUrl).protocol,"https:");assert.ok(p.license||p.authorization);}
  assert.equal(p.path,"assets/vehicles/current/"+c.id+".webp");
  assert.match(p.path,/^assets\/vehicles\/current\/[a-z0-9-]+\.webp$/);
  const bytes=fs.readFileSync(path.join(root,p.path));
  assert.equal(bytes.toString("ascii",0,4),"RIFF");assert.equal(bytes.toString("ascii",8,12),"WEBP");assert.ok(bytes.length<150000);
  assert.ok(p.width>0&&p.width<=800&&p.height>0&&p.height<=500);
  assetPaths.add(p.path);
 }
 assert.equal(assetPaths.size,11);assert.equal(Object.values(registry.vehicles).filter(p=>p.status==="placeholder").length,11);
 assert.ok([...assetPaths].reduce((n,p)=>n+fs.statSync(path.join(root,p)).size,0)<600000);
});

const analysisHelpers=require("../js/analysis.js");
test("análisis: once versiones, ventajas/desventajas y comprobaciones trazables",()=>{
 const a=json("prospect-analysis"),map=new Map(cars.map(c=>[c.id,c]));
 assert.ok(analysisHelpers.validAnalysis(a,cars));
 assert.deepEqual(Object.keys(a.vehicles).sort(),cars.map(c=>c.id).sort());
 for(const c of cars){
  const r=a.vehicles[c.id];
  assert.ok(analysisHelpers.analysisCurrent(r,c,map),c.id);
  assert.ok(r.advantages.length>=4&&r.disadvantages.length>=3&&r.checks.length>=1);
  for(const k of ["advantages","disadvantages","checks"]){
   assert.equal(new Set(r[k].map(p=>p.title)).size,r[k].length);
   for(const p of r[k]){
    assert.ok(p.facts.every(f=>!f.key.startsWith("promo")));
    assert.ok(analysisHelpers.pointCurrent(p,map));
   }
  }
 }
 const k=a.vehicles["kia-k3-sedan-ex"],peer=by("kia-k3-sedan-lx"),changed=new Map(map);
 changed.set(peer.id,{...peer,price:peer.price+1});
 assert.ok(!analysisHelpers.pointCurrent(k.disadvantages[0],changed));
 assert.ok(!analysisHelpers.analysisCurrent(k,by("kia-k3-sedan-ex"),changed));
 assert.ok(!analysisHelpers.analysisCurrent(k,{...by("kia-k3-sedan-ex"),year:2028},map));
 assert.equal(analysisHelpers.validPrice({...peer,priceType:"Crédito"}),false);
 assert.equal(analysisHelpers.validPrice({...peer,priceType:"Referencia de contado"}),false);
 for(const page of ["index.html","historico.html","analisis.html"]){
  const html=fs.readFileSync(path.join(root,page),"utf8");
  assert.match(html,/href="analisis.html"/);
 }
});

test("análisis: render completo de once versiones y 114 puntos",async()=>{
 const vm=require("node:vm"),map=new Map(),errors=[];
 const node=tag=>({tag,textContent:"",className:"",children:[],append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},setAttribute(){}});
 const get=id=>{if(!map.has(id))map.set(id,node("div"));return map.get(id)};
 const data=json("prospect-analysis");
 const ctx=vm.createContext({document:{getElementById:get,createElement:node},fetch:async url=>({ok:true,json:async()=>json(url.split("/").at(-1).replace(".json",""))}),Intl,console:{error:e=>errors.push(e)}});
 vm.runInContext(fs.readFileSync(path.join(root,"js/analysis.js"),"utf8"),ctx);
 await new Promise(r=>setImmediate(r));
 assert.equal(errors.length,0);
 const groups=get("analysis").children.filter(n=>n.className==="analysis-group");
 assert.deepEqual(groups.map(g=>g.children[0].textContent),["Chevrolet","Nissan","Kia"]);
 const cards=groups.flatMap(g=>g.children.slice(1));
 assert.equal(cards.length,11);
 assert.equal(cards.flatMap(c=>c.children[2].children.flatMap(s=>s.children[1].children)).length,92);
 assert.equal(cards.flatMap(c=>c.children[3].children[1].children).length,22);
 for(const c of cards)assert.equal(c.children[1].textContent,data.vehicles[c.id].fit);
});

const value=require("../js/value.js");
test("costo-beneficio: precios trazables, base común, nueve contrastes y datos omitidos",()=>{
 const r=json("sources"),h=json("price-history"),o=value.buildOverview(cars,r,h),pairs=value.pairings(cars,r,h);
 assert.equal(o.entries.length,11);assert.equal(o.minimum,335700);assert.deepEqual(o.bases.map(e=>e.car.id),["kia-k3-sedan-l"]);
 assert.equal(o.entries.find(e=>e.car.id==="kia-k3-sedan-ex").extra,64800);
 assert.equal(o.entries.find(e=>e.car.id==="chevrolet-onix-ls").extra,55600);
 assert.equal(pairs.length,9);assert.equal(new Set(pairs.flatMap(p=>[p.a.id,p.b.id])).size,11);
 const get=(a,b)=>pairs.find(p=>p.a.id===a&&p.b.id===b);
 const lx=get("kia-k3-sedan-l","kia-k3-sedan-lx"),ex=get("kia-k3-sedan-lx","kia-k3-sedan-ex"),versa=get("nissan-versa-sense","nissan-versa-advance"),suv=get("nissan-magnite-advance","kia-sonet-lx");
 assert.equal(lx.delta,37100);assert.equal(ex.delta,27700);assert.equal(versa.delta,37000);assert.equal(suv.delta,2910);
 assert.ok(lx.rows.some(x=>x.key==="reverseCamera"&&x.a===false&&x.b===true));
 assert.ok(ex.rows.some(x=>x.key==="startButton"&&x.a===false&&x.b===true));
 assert.ok(versa.rows.some(x=>x.key==="rearUsb"&&x.b===true));assert.ok(!versa.rows.some(x=>x.key==="reverseCamera"));
 assert.ok(!suv.rows.some(x=>x.key==="trunk"));
 const body=get("kia-k3-sedan-ex","kia-k3-hatch-ex");assert.equal(body.delta,0);assert.ok(body.rows.some(x=>x.key==="trunk"&&x.a===544&&x.b===390));
 assert.equal(get("chevrolet-aveo-sedan","chevrolet-onix-ls").delta,-4600);
 assert.equal(get("kia-k3-sedan-lx","nissan-versa-sense").delta,1190);
 const base=by("kia-k3-sedan-l");
 for(const c of [{...base,priceType:"Crédito"},{...base,priceType:"Referencia de contado"},{...base,price:base.promoPrice},{...base,price:base.price+1},{...base,year:2028},{...base,currency:"USD"}])assert.equal(value.publishedPrice(c,r,h),null);
 assert.equal(value.publishedPrice(base,r,{observations:{}}),null);
 assert.equal(value.buildOverview(cars,{},h).minimum,null);
 assert.equal(value.buildOverview(cars.map(c=>({...c,priceType:"Crédito"})),r,h).bases.length,0);
 const dupHistory=structuredClone(h);dupHistory.observations[base.id].push({...dupHistory.observations[base.id][0]});assert.equal(value.publishedPrice(base,r,dupHistory),null);
 for(const page of ["index.html","historico.html","analisis.html","costo-beneficio.html"])assert.match(fs.readFileSync(path.join(root,page),"utf8"),/href="costo-beneficio.html"/);
});
test("costo-beneficio: render de 11 vehículos y nueve contrastes; fallo de carga visible",async()=>{
 const vm=require("node:vm"),map=new Map(),errors=[];
 const node=tag=>({tag,textContent:"",className:"",children:[],append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},setAttribute(){}});
 const get=id=>{if(!map.has(id))map.set(id,node("div"));return map.get(id)};
 let fail=false;
 const ctx=vm.createContext({document:{getElementById:get,createElement:node},fetch:async url=>({ok:!fail,json:async()=>json(url.split("/").at(-1).replace(".json",""))}),Intl,console:{error:e=>errors.push(e)}});
 const script=fs.readFileSync(path.join(root,"js/value.js"),"utf8");vm.runInContext(script,ctx);
 await new Promise(r=>setImmediate(r));assert.equal(errors.length,0);
 const rootNode=get("value-root"),[overview,pairs]=rootNode.children;
 assert.equal(overview.children[2].children[0].children[1].children.length,11);
 assert.equal(pairs.children[2].children.length,9);
 assert.match(pairs.children[2].children[1].children[2].textContent,/−\$4,600/);
 assert.match(get("value-date").textContent,/27\/12\/2026/);
 fail=true;const badCtx=vm.createContext({document:{getElementById:get,createElement:node},fetch:async()=>({ok:false}),Intl,console:{error:e=>errors.push(e)}});vm.runInContext(script,badCtx);
 await new Promise(r=>setImmediate(r));assert.match(rootNode.children[0].textContent,/No se pudo cargar/);assert.equal(errors.length,1);
});

test("paleta aprobada: tres marcas, contraste legible y verde independiente",()=>{
 const css=fs.readFileSync(path.join(root,"css/styles.css"),"utf8");
 const expected={chevrolet:["#087D9C","#E0F2F8"],nissan:["#BB513B","#FCE9E2"],kia:["#7053A2","#EEE8F9"]};
 function luminance(hex){return hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);}
 function contrast(a,b){const aa=luminance(a),bb=luminance(b);return (Math.max(aa,bb)+.05)/(Math.min(aa,bb)+.05);}
 for(const [brand,[header,bg]] of Object.entries(expected)){
  const style=css.match(new RegExp('\\[data-brand="'+brand+'"\\] \\{([^}]+)\\}'))[1];
  const read=key=>style.match(new RegExp('--brand-'+key+':(#[0-9A-Fa-f]{6})'))[1];
  assert.equal(read("header"),header);assert.equal(read("bg"),bg);
  assert.ok(contrast(read("light"),header)>=4.5);
  assert.ok(contrast("#F7FAFC",header)>=4.5);
  assert.ok(contrast(read("color"),bg)>=4.5);
 }
 assert.match(css,/\.comparison-table \.best \{ background:#DBF3E2 !important; color:#135B34;/);
 for(const page of ["analisis.html","historico.html","costo-beneficio.html"])assert.match(fs.readFileSync(path.join(root,page),"utf8"),/styles\.css\?v=17\.1/);
 assert.match(fs.readFileSync(path.join(root,"index.html"),"utf8"),/styles\.css\?v=24\.0/);
});

const costs=require("../js/costs.js");
test("costos de uso: 11 versiones, fuente de rendimiento y precio de premium separado",()=>{
 const r=json("sources"),m=json("maintenance"),s=costs.DEFAULTS,rows=costs.buildCosts(cars,r,m,s);
 assert.equal(rows.length,11);assert.deepEqual(rows.map(e=>e.car.id),cars.map(c=>c.id));
 for(const e of rows){assert.equal(e.fuel.liters,s.annualKm/e.car.combined);assert.equal(e.fuel.total,e.fuel.annual*s.years);assert.equal(e.fuel.monthly,e.fuel.annual/12);}
 const mag=rows.find(e=>e.car.id==="nissan-magnite-advance");
 assert.equal(mag.fuel.price,26);assert.equal(rows.filter(e=>e.fuel.premium).length,1);
 const onix=rows.find(e=>e.car.id==="chevrolet-onix-ls");assert.equal(Math.round(onix.fuel.annual),12361);
 assert.equal(costs.fuelCost({...onix.car,combined:0},r,s),null);assert.equal(costs.fuelCost({...onix.car,year:2028},r,s),null);
 const stale=structuredClone(r);stale.vehicles[onix.car.id].fields.combined.status="parcial";assert.equal(costs.fuelCost(onix.car,stale,s),null);
 const alt=costs.buildCosts(cars,r,m,{...s,basePrice:30,premiumPrice:35,annualKm:6000,years:2});
 assert.equal(alt.find(e=>e.car.id===mag.car.id).fuel.price,35);assert.equal(alt[0].fuel.total,6000/cars[0].combined*30*2);
 for(const bad of [{annualKm:0},{annualKm:NaN},{basePrice:-1},{premiumPrice:Infinity},{years:1.5},{years:11}])assert.throws(()=>costs.buildCosts(cars,r,m,{...s,...bad}),/inválido/);
});
test("mantenimiento: cobertura por año, motor y caja; vencimiento por tiempo o distancia, ausencia y cero explícito",()=>{
 const r=json("sources"),m=json("maintenance"),s=costs.DEFAULTS,rows=costs.buildCosts(cars,r,m,s),get=id=>rows.find(e=>e.car.id===id);
 assert.deepEqual(Object.keys(m.vehicles),cars.map(c=>c.id));
 for(const p of Object.values(m.profiles))for(const id of p.sourceIds)assert.equal(r.sources[id].role,"official-maintenance");
 const hb=get("chevrolet-aveo-hb");assert.equal(hb.service.entries[0].amount,0);assert.equal(hb.service.entries[0].included,true);assert.equal(hb.service.subtotal,9787);assert.equal(hb.total,null);
 for(const id of ["chevrolet-aveo-sedan","chevrolet-onix-ls"]){assert.equal(get(id).service.status,"pending");assert.equal(get(id).total,null);}
 assert.equal(get("nissan-versa-sense").service.total,20420);assert.equal(get("nissan-versa-advance").service.total,20420);assert.equal(get("nissan-magnite-advance").service.total,17360);
 assert.equal(get("kia-k3-sedan-l").service.total,20327);assert.equal(get("kia-k3-hatch-ex").service.total,20327);assert.equal(get("kia-sonet-lx").service.total,20702);
 const versa=by("nissan-versa-sense"),kia=by("kia-sonet-lx");
 assert.equal(costs.maintenance(versa,m,r,{...s,annualKm:1000,years:1}).count,2);
 assert.equal(costs.maintenance(versa,m,r,{...s,annualKm:30000,years:1}).count,3);
 const longer=costs.maintenance(versa,m,r,{...s,years:4});assert.equal(longer.total,null);assert.equal(longer.count,8);assert.equal(longer.entries.length,6);
 assert.equal(costs.maintenance(kia,m,r,{...s,annualKm:40000,years:5}).total,null);
 assert.equal(costs.maintenance({...versa,year:2028},m,r,s),null);assert.equal(costs.maintenance({...versa,transmission:"Manual"},m,r,s),null);
 const corrupt=structuredClone(m);corrupt.profiles.versa.services[0].amount=0;assert.equal(costs.maintenance(versa,corrupt,r,s),null);
 const empty=structuredClone(m);empty.profiles.versa.services.splice(1,1);assert.equal(costs.maintenance(versa,empty,r,s).total,null);
});
test("costos: navegación, cálculo interactivo, once filas, siete perfiles y fallo de carga",async()=>{
 const vm=require("node:vm"),map=new Map(),errors=[],handlers={};
 const node=tag=>({tag,textContent:"",className:"",children:[],append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},setAttribute(){},addEventListener(type,fn){handlers[type]=fn}});
 const get=id=>{if(!map.has(id))map.set(id,node(id));return map.get(id)};
 const script=fs.readFileSync(path.join(root,"js/costs.js"),"utf8"),doc={getElementById:get,createElement:node};
 vm.runInNewContext(script,{document:doc,fetch:async url=>({ok:true,json:async()=>json(url.split("/").at(-1).replace(".json",""))}),Intl,console:{error:e=>errors.push(e)}});
 await new Promise(r=>setImmediate(r));assert.equal(errors.length,0);
 const nodeRoot=get("cost-root");assert.equal(nodeRoot.children[0].children[0].children[0].children[1].children.length,11);assert.equal(nodeRoot.children[1].children[1].children.length,7);
 assert.match(get("cost-status").textContent,/36,000 km/);
 for(const [k,v] of Object.entries({"annual-km":10000,"base-price":25,"premium-price":27,years:2}))get(k).valueAsNumber=v;
 handlers.submit({preventDefault(){}});assert.match(get("cost-status").textContent,/20,000 km/);assert.match(get("cost-status").textContent,/27\.00/);
 for(const page of ["index.html","analisis.html","historico.html","costo-beneficio.html","costos-uso.html"])assert.match(fs.readFileSync(path.join(root,page),"utf8"),/href="costos-uso.html"/);
 vm.runInNewContext(script,{document:doc,fetch:async()=>({ok:false}),Intl,console:{error:e=>errors.push(e)}});
 await new Promise(r=>setImmediate(r));assert.match(nodeRoot.children[0].textContent,/No se pudo cargar/);assert.equal(errors.length,1);
});


test("puntuación: una ventaja verde = un punto, empates, selección y catálogo dinámico",()=>{
 const r=json("sources");
 const expected=selection=>selection.map(c=>fields.filter(([key])=>fn.bestCells(selection,key,r).has(c.id)).length);
 const all=json("comparison-fields");
 assert.deepEqual(fn.advantagePoints(cars,all,r),expected(cars));
 const two=[by("nissan-versa-sense"),by("nissan-versa-advance")];assert.deepEqual(fn.advantagePoints(two,all,r),expected(two));
 assert.deepEqual(fn.advantagePoints([two[0]],all,r),[0]);assert.deepEqual(fn.advantagePoints([],all,r),[]);
 assert.deepEqual(fn.advantagePoints(two,all,null),[null,null]);
 const added={...two[0],id:"test-new-car",price:1},extended=structuredClone(r);extended.vehicles[added.id]=structuredClone(r.vehicles[two[0].id]);
 assert.deepEqual(fn.advantagePoints([...two,added],[["Precio",[["cashPrice"]]]],extended),[0,0,1]);
 const tied=[{...two[0],price:100},{...two[1],price:100},{...added,price:200}];
 assert.deepEqual(fn.advantagePoints(tied,[["Precio",[["cashPrice"]]]],extended),[1,1,0]);
 assert.deepEqual(fn.advantagePoints(tied.slice(0,2),[["Precio",[["cashPrice"]]]],extended),[0,0]);
});

test("ranking: orden por ventajas, empates sin desempate arbitrario y sin fuentes",()=>{
 const all=json("comparison-fields"),r=json("sources"),ordered=fn.rankByPoints(cars,all,r),points=fn.advantagePoints(ordered,all,r);
 assert.deepEqual(points,[...points].sort((a,b)=>b-a));
 assert.deepEqual(ordered.filter((c,i)=>points[i]===10).map(c=>c.id),["nissan-versa-advance","nissan-magnite-advance","kia-k3-sedan-ex"]);
 assert.deepEqual(points.slice(0,4).map((_,i)=>fn.scoreText(points,i,true)),["10 · 1.º","10 · 1.º","10 · 1.º","9 · 4.º"]);
 assert.equal(fn.scoreText([0,0],0,true),"0");assert.equal(fn.scoreText([0],0,true),"0");assert.equal(fn.scoreText([null,null],0,true),"—");
 assert.equal(fn.scoreText([10,10,9,0],3,true),"0 · 4.º");assert.equal(fn.scoreText([10,10],1,false),"10");
 assert.deepEqual(fn.rankByPoints(cars,all,null),cars);
 assert.deepEqual(fn.rankByPoints([],all,r),[]);
 const pair=[by("nissan-versa-sense"),by("nissan-versa-advance")],changed=fn.rankByPoints(pair,all,r);
 assert.ok(fn.advantagePoints(changed,all,r)[0]>=fn.advantagePoints(changed,all,r)[1]);
 assert.match(fs.readFileSync(path.join(root,"index.html"),"utf8"),/value="ranking">Ranking \(comparativa\)/);
});

test("favoritos: descartar IDs retirados, duplicados y almacenamiento inválido",()=>{
 const ids=new Set(["a","b"]);
 const restore=value=>[...fn.restoreFavorites({getItem:()=>value},ids)];
 assert.deepEqual(restore('["a","retirado","a","b",1]'),["a","b"]);
 assert.deepEqual(restore('{"a":true}'),[]);
 assert.deepEqual(restore('malformed'),[]);
 assert.deepEqual(restore(null),[]);
 assert.deepEqual([...fn.restoreFavorites({getItem(){throw Error("sin acceso")}},ids)],[]);
});
