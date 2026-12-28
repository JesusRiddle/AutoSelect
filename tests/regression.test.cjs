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
const count=cars.length;
const filterIndex=datasets.findLastIndex(d=>d.vehicles.length>0);
const filteredCount=datasets[filterIndex].vehicles.length;
const others=count-filteredCount;
const photosById=json("vehicle-photos").vehicles;
const imageCount=cars.filter(c=>photosById[c.id]?.status!=="pending").length;
const minimum=Math.min(...cars.map(c=>c.price));
const cheapest=cars.filter(c=>c.price===minimum).map(c=>c.id);
const observed={date:"2026-12-27",amount:384600,currency:"MXN",priceType:"Contado",sourceId:"test",sourceUrl:"https://example.com/price"};
// Casos controlados para comparar versiones sin depender de los modelos a la venta.
const examples=[
 {id:"a",price:100,screenIn:8,trunk:500,trunkMethod:"VDA",airConditioning:"Manual",keylessAccessMode:"none",startButton:false,rearBrakes:"Tambor"},
 {id:"b",price:200,screenIn:10,trunk:500,trunkMethod:"VDA",airConditioning:"Automático",keylessAccessMode:"automatic",startButton:true,rearBrakes:"Disco"},
 {id:"c",price:200,screenIn:10,trunk:390,trunkMethod:"VDA",airConditioning:"Automático",keylessAccessMode:"automatic",startButton:true,rearBrakes:"Disco"}
].map(c=>({...c,year:2026,currency:"MXN",priceType:"Contado",hasTouchscreen:true}));
const evidence={vehicles:Object.fromEntries(examples.map(c=>[c.id,{year:c.year,fields:Object.fromEntries(fields.map(([key])=>[key,{status:"documentado"}]))}]))};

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
 const sample=structuredClone(datasets[0]),car={...cars[0],brand:"Chevrolet"};
 const single=(changes)=>({...sample,vehicles:[{...car,...changes}]});
 for(const [changes,field] of [[{id:""},/id/],[{brand:"Kia"},/brand/],[{model:" "},/model/],[{year:"2026"},/year/],[{price:"384600"},/price/],[{startButton:"false"},/startButton/],[{combined:0},/combined/],[{priceCheckedAt:"2026-02-30"},/priceCheckedAt/],[{trunkMethod:"desconocido"},/trunkMethod/]])assert.throws(()=>validateCatalog(single(changes),"Chevrolet"),field);
 assert.throws(()=>validateCatalog({...sample,vehicles:[car,car]},"Chevrolet"),/ID duplicado/);
 assert.doesNotThrow(()=>validateCatalog(single({startButton:null,combined:null,trunkMethod:null}),"Chevrolet"));
 assert.doesNotThrow(()=>validateCatalog({...sample,vehicles:[]},"Chevrolet"));
 assert.doesNotThrow(()=>validateCatalog({...sample,vehicles:[car,{...car,id:"auto-nuevo"}]},"Chevrolet"));
});

test("catálogo: versiones activas, 31 filas, IDs únicos",()=>{
 assert.ok(count>0);assert.ok(cars.every(c=>!("finalist" in c)));
 assert.doesNotMatch(fs.readFileSync(path.join(root,"index.html"),"utf8"),/finalist/i);
 assert.equal(new Set(cars.map(c=>c.id)).size,count);assert.equal(fields.length,31);assert.equal(new Set(fields.map(r=>r[0])).size,31);
 assert.ok(!fields.some(r=>r[0].startsWith("promo")));
});
test("esquema, rangos y todas las celdas",()=>{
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
test("evidencia: revisar cada celda y excluir del puntaje las no documentadas",()=>{
 const registry=json("sources");
 for(const [key,,format] of fields){
  const winners=fn.bestCells(cars,key,registry);
  for(const c of cars){
   const field=registry.vehicles[c.id].fields[key],at=c.id+" / "+key;
   const text=fn.cellText(c,key,format);
   if(field.status==="documentado"){
    assert.ok(field.sourceIds.some(id=>{
     const source=registry.sources[id];
     return source?.type==="manufacturer"&&source.access==="retrieved";
    }),at);
    assert.ok(text&&text!=="—"&&text!=="No aplica",at);
   }else{
    assert.ok(!winners.has(c.id),at);
    if(field.status==="pendiente")assert.equal(text,"—",at);
    if(field.status==="no_aplica")assert.equal(text,"No aplica",at);
   }
  }
 }
});
test("precio: no acreditar referencia histórica ni financiación como contado",()=>{
 const hb={...examples[0],price:384600},sense={...examples[1],priceType:"Precio de lista",price:373990};
 assert.equal(fn.cellText(hb,"cashPrice","cash"),"$384,600");
 assert.ok(fn.cellText({...hb,priceType:"Referencia de contado"},"cashPrice","cash").endsWith("(ref. histórica, por confirmar)"));
 assert.equal(fn.cellText(sense,"cashPrice","cash"),"$373,990");
 assert.equal(fn.cashStatus(sense),"Lista oficial");
 for(const c of cars)assert.equal(fn.cellText(c,"cashPrice","cash"),new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(c.price));
 assert.equal(fields.find(f=>f[0]==="cashPrice")[1],"Precio (MXN)");

 assert.equal(fn.cashPrice({...hb,priceType:"Crédito"}),null);
 assert.equal(fn.cashPrice({...hb,currency:"USD"}),null);
});
test("comparación: no confundir ausencia, referencia y falta de datos",()=>{
 const hb={androidAuto:true},onix={proximity:null,entryKeyless:true,hasTouchscreen:false};
 const sense={proximity:false},advance={proximity:true,entryKeyless:true},magnite={...examples[1],trunkMethod:"SAE"};
 const kia={...examples[0],brand:"Kia",entryKeyless:false,androidAuto:false},kh={...examples[2],rearBrakes:"Tambor"};
 assert.equal(fn.cellText(kia,"onstar","brandFeature"),"No aplica");
 assert.equal(fn.hasDifference([hb,onix],"keylessAccessMode"),false);
 assert.equal(fn.hasDifference([sense,advance],"keylessAccessMode"),true);
 assert.equal(fn.hasDifference([onix,advance],"keylessAccessMode"),false);
 assert.equal(fn.hasDifference([onix,kia],"keylessAccessMode"),true);
 assert.equal(fn.hasDifference([hb,kia],"phoneIntegration"),true);
 assert.equal(fn.hasDifference([{androidAuto:true,carplay:null},{androidAuto:false,carplay:null}],"phoneIntegration"),true);
 assert.equal(fn.hasDifference([magnite,kia],"trunk"),false);
 assert.equal(fn.bestCells([magnite,kia],"trunk",evidence).size,0);
 assert.equal(fn.hasDifference([kia,kh],"trunk"),true);
 assert.equal(fn.bestCells([kia,kh],"trunk",evidence).has(kia.id),true);
 assert.equal(fn.hasDifference([kia,kh],"rearBrakes"),false);
 assert.equal(fn.cellText(onix,"screenIn","screen"),"Sin pantalla táctil");
});
test("ventajas por rubro: precio, empates, datos documentados y criterios no comparables",()=>{
 const w=(key,selection=examples)=>[...fn.bestCells(selection,key,evidence).keys()].sort();
 const [a,b,c]=examples;
 assert.deepEqual(w("cashPrice"),["a"]);
 for(const key of ["screenIn","airConditioning","keylessAccessMode","startButton","rearBrakes"])assert.deepEqual(w(key),["b","c"],key);
 assert.deepEqual(w("trunk"),["a","b"]);
 for(const key of ["engine","cylinders","transmission","length","height","onstar","centerArmrest"])assert.deepEqual(w(key),[]);
 assert.deepEqual(w("cashPrice",[b,c]),[]);
 assert.deepEqual(w("cashPrice",[a]),[]);
 assert.deepEqual(w("cashPrice",[{...a,priceType:"Referencia de contado"},b,{...c,price:300}]),["b"]);
 assert.equal(fn.bestCells(cars,"cashPrice",null).size,0);
});


test("integración del DOM simulado: filtros, selección y CSV", async()=>{
 const vm=require("node:vm");
 const elements=new Map();
 function node(tag){
  return {tag,children:[],textContent:"",className:"",checked:false,disabled:false,value:"",attributes:{},setAttribute(k,v){this.attributes[k]=v},toggleAttribute(k,on){if(on)this.attributes[k]="";else delete this.attributes[k]},append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},click(){}};
 }
 const get=id=>{if(!elements.has(id))elements.set(id,node(id));return elements.get(id)};
 get("table").querySelector=()=>{
  const table=get("table").children[0]?.children[0];
  if(!table)return null;
  const rows=table.children.flatMap(section=>section.children.map(row=>({cells:row.children})));
  rows[0].cells.forEach((cell,i)=>{cell.cellIndex=i;cell.dataset={vehicle:cell.attributes["data-vehicle"]};});
  return {rows,tHead:{rows}};
 };
 get("sort").value="brand";
 let blob,saved;const errors=[];const stored=new Map([["autoselect-selected-v1",JSON.stringify(cars.slice(0,-1).map(c=>c.id))]]);
 const ctx=vm.createContext({document:{getElementById:get,createElement:node},localStorage:{getItem:key=>stored.get(key)??null,setItem:(key,s)=>{stored.set(key,s);saved=s}},fetch:async url=>({ok:true,json:async()=>json(url.split("/").at(-1).replace(".json",""))}),Intl,console:{error:e=>errors.push(e)},Blob,URL:{createObjectURL:b=>{blob=b;return "blob:mock"},revokeObjectURL(){}},setTimeout:()=>{}});
 vm.runInContext(source,ctx);
 await new Promise(r=>setImmediate(r));
 assert.equal(errors.length,0);assert.equal(get("cars").children.length,count);
 assert.equal(vm.runInContext("compared().length",ctx),count);
 const cards=()=>get("cars").children.map(slot=>slot.children[0]);
 const stars=()=>get("cars").children.map(slot=>slot.children[1]);
 const photos=()=>cards().map(card=>card.children.find(n=>n.className==="vehicle-photo"));
 assert.equal(photos().length,count);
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
 assert.equal(photos().filter(p=>p.children[0].children[0].tag==="img").length,imageCount);
 assert.equal(photos().filter(p=>p.children[1].textContent==="Imagen provisional").length,Object.values(photosById).filter(p=>p.status==="placeholder").length);
 const firstPhoto=photos().find(p=>p.children[0].children[0].tag==="img");
 if(firstPhoto){
  const firstImg=firstPhoto.children[0].children[0];
  assert.match(firstImg.src,/^assets\/vehicles\/.*\.webp$/);assert.equal(firstImg.loading,"lazy");assert.equal(firstImg.decoding,"async");assert.ok(firstImg.alt);
  firstImg.onerror();assert.equal(firstPhoto.children[0].children[0].textContent,"Foto no disponible");assert.equal(firstPhoto.children[1].textContent,"Foto no disponible");
 }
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
 assert.deepEqual(winningCells("Precio (MXN)",cars),cheapest);
 assert.deepEqual(winningCells("Pantalla táctil (″)",cars),[...fn.bestCells(cars,"screenIn",json("sources")).keys()]);
 const footerLinks=getTable().children[2].children[0].children.slice(1).flatMap(td=>td.children[0].children);
 const galleries=Object.values(photosById).filter(p=>["pending","placeholder"].includes(p.status)&&p.officialGalleryUrl);
 assert.equal(footerLinks.length,2*count+galleries.length);
 assert.deepEqual(footerLinks.filter(a=>a.textContent==="Galería oficial").map(a=>a.href).sort(),galleries.map(p=>p.officialGalleryUrl).sort());

 get("all").onclick();
 assert.equal(vm.runInContext("compared().length",ctx),count);assert.equal(photos().filter(p=>p.children[0].children[0].tag==="img").length,imageCount);
 get("sort").value="price";get("sort").onchange();
 assert.equal(vm.runInContext("compared()[0].id",ctx),cheapest[0]);
 checkTable([...cars].sort((a,b)=>a.price-b.price));
 assert.deepEqual(winningCells("Precio (MXN)",[...cars].sort((a,b)=>a.price-b.price)),cheapest);
 get("csv").onclick();let csv=await blob.text();
 assert.equal(csv.split("\r\n").length,fields.length+2);for(const c of cars)assert.ok(csv.includes(fn.cellText(c,"cashPrice","cash")));assert.doesNotMatch(csv,/lista oficial|contado publicado/i);assert.doesNotMatch(csv,/por confirmar/);assert.doesNotMatch(csv,/\*/);assert.doesNotMatch(csv,/Ficha técnica|Fuente del precio|Documentación/);assert.match(csv,/Puntos \(ventajas verdes\)/);
 get("sort").value="ranking";get("sort").onchange();
 const ranked=fn.rankByPoints(cars,json("comparison-fields"),json("sources"));
 checkTable(ranked);
 assert.deepEqual(Array.from(vm.runInContext("compared().map(c=>c.id)",ctx)),ranked.map(c=>c.id));
 const rankRow=getTable().children[1].children.at(-1).children.slice(1);
 const points=fn.advantagePoints(ranked,json("comparison-fields"),json("sources"));
 assert.deepEqual(rankRow.map(td=>td.textContent),points.map((v,i)=>fn.scoreText(points,i,true)));
 assert.deepEqual(cards().map(card=>card.children[0].attributes["aria-label"]),cars.map(c=>"Comparar "+c.brand+" "+c.model+" "+c.version));
 get("csv").onclick();csv=await blob.text();assert.ok(csv.includes(rankRow[0].textContent));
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
 brandButtons[filterIndex+1].onclick();
 assert.equal(get("brands").children[filterIndex+1],brandButtons[filterIndex+1]);
 assert.equal(brandButtons[0].attributes["aria-pressed"],"false");
 assert.equal(brandButtons[filterIndex+1].attributes["aria-pressed"],"true");
 assert.equal(get("cars").children.length,filteredCount);
 assert.equal(get("summary").textContent,filteredCount+" de "+filteredCount+" visibles seleccionados"+(others?" · "+others+" en otras marcas":""));
 get("none").onclick();
 assert.equal(vm.runInContext("compared().length",ctx),0);assert.equal(get("csv").disabled,true);
 cards()[0].children[0].checked=true;cards()[0].children[0].onchange();
 assert.equal(cards()[0].children.at(-1).textContent,"Seleccionado");
 assert.equal(vm.runInContext("compared().length",ctx),1);assert.equal(get("different").disabled,true);
 assert.equal(vm.runInContext("comparisonGroups(compared()).reduce((n,g)=>n+g[1].length,0)",ctx),31);
 assert.equal(JSON.parse(saved).length,others+1);
 brandButtons[0].onclick();
 assert.equal(get("summary").textContent,(others+1)+" de "+count+" visibles seleccionados");
 assert.equal(vm.runInContext("compared().length",ctx),others+1);
 assert.ok(stored.has("autoselect-selected-v2"));
 await vm.runInContext("load()",ctx);
 assert.equal(vm.runInContext("compared().length",ctx),others+1);
 assert.equal(get("cars").children.length,count);
 get("sort").value="brand";get("sort").onchange();
 // Favoritos independientes de la selección, persistentes y recuperables entre marcas.
 assert.equal(get("favorites").disabled,true);
 assert.equal(stars()[0].attributes["aria-pressed"],"false");
 const checkGold=ids=>{
  const {rows}=get("table").querySelector();
  for(const {cells} of rows){
   if(cells.length===1)continue;
   for(const [i,cell] of cells.entries())assert.equal("data-favorite" in cell.attributes,ids.includes(rows[0].cells[i].dataset.vehicle));
  }
 };
 checkGold([]);
 const before=vm.runInContext("compared().length",ctx);
 stars()[0].onclick();stars().at(-1).onclick();
 checkGold([cars[0].id,cars.at(-1).id]);
 assert.equal(stars()[0].attributes["aria-pressed"],"true");
 assert.equal(vm.runInContext("compared().length",ctx),before);
 assert.equal(get("favorites").disabled,false);
 assert.deepEqual(JSON.parse(stored.get("autoselect-favorites")),[cars[0].id,cars.at(-1).id]);
 await vm.runInContext("load()",ctx);
 assert.equal(stars()[0].textContent,"★");
 get("sort").value="price";get("sort").onchange();
 checkGold([cars[0].id,cars.at(-1).id]);
 brandButtons[filterIndex+1].onclick();
 get("favorites").onclick();
 assert.equal(brandButtons[0].attributes["aria-pressed"],"true");
 assert.equal(cards().length,count);
 assert.deepEqual(Array.from(vm.runInContext("[...state.selected]",ctx)),[cars[0].id,cars.at(-1).id]);
 assert.equal(vm.runInContext("compared().length",ctx),2);
 stars().filter(s=>s.attributes["aria-pressed"]==="true").forEach(s=>s.onclick());
 assert.equal(get("favorites").disabled,true);
 assert.equal(vm.runInContext("compared().length",ctx),2);
 checkGold([]);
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
 for(const c of cars)assert.ok(["Contado","Precio de lista"].includes(c.priceType));
});

const hp=require("../js/history.js");
test("histórico: observación inicial real y coherencia con catálogo y fuentes",()=>{
 const h=json("price-history"),r=json("sources");assert.equal(h.schemaVersion,1);assert.equal(h.currency,"MXN");
 for(const c of cars){const recs=h.observations[c.id];assert.ok(Array.isArray(recs)&&recs.length>=1);const s=hp.summarize(recs);assert.ok(hp.historyMatchesCatalog(c,s),c.id);for(const o of recs){assert.ok(hp.validObservation(o));assert.ok(r.sources[o.sourceId]);}}
});
test("histórico: variaciones y cambios de modalidad sin falsas comparaciones",()=>{
 const o=observed;const next={...o,date:"2027-01-01",amount:o.amount+10000};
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
 const a={...observed,amount:400000},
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
 const data=json("price-history"),id=cars[0].id,a={...data.observations[id][0],date:"2026-12-27"};
 // Datos ficticios únicamente en memoria de prueba.
 data.observations[id]=[a,{...a,date:"2027-01-10",amount:a.amount+20000},{...a,date:"2027-02-10",amount:a.amount+10000}];
 const ctx=vm.createContext({document:{getElementById:get,createElement:node},fetch:async url=>({ok:true,json:async()=>url.includes("price-history")?data:json(url.split("/").at(-1).replace(".json",""))}),Intl,URL,console:{error:e=>errors.push(e)}});
 vm.runInContext(fs.readFileSync(path.join(root,"js/history.js"),"utf8"),ctx);
 await new Promise(r=>setImmediate(r));
 assert.equal(errors.length,0);assert.equal(get("history-count").textContent,count+" vehículos");
 const rows=()=>get("history-summary").children[0].children[0].children[1].children;
 assert.equal(rows().length,count);assert.match(rows()[0].children[3].textContent,/↑/);assert.match(rows()[0].children[3].children[0].textContent,/↓/);
 rows()[0].children[0].children[0].onclick();
 const card=get("history-detail").children[0],metrics=card.children.find(n=>n.className==="history-metrics");
 assert.equal(metrics.children.length,3);assert.match(metrics.children[1].children[1].textContent,/↑/);assert.match(metrics.children[2].children[1].textContent,/↓/);
 assert.equal(card.children.at(-1).children[0].children[1].children.length,3);
 get("history-brand").value=cars.at(-1).brand;get("history-brand").onchange();assert.equal(rows().length,filteredCount);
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
 assert.equal(assetPaths.size,imageCount);
 assert.ok([...assetPaths].reduce((n,p)=>n+fs.statSync(path.join(root,p)).size,0)<600000);
});

const analysisHelpers=require("../js/analysis.js");
test("análisis: versiones, ventajas/desventajas y comprobaciones trazables",()=>{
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
 const peer=cars[0],k=a.vehicles[peer.id],changed=new Map(map);
 const point=k.disadvantages[0],fact=point.facts[0];
 changed.set(fact.id,{...map.get(fact.id),[fact.key]:"dato alterado"});
 assert.ok(!analysisHelpers.pointCurrent(point,changed));
 assert.ok(!analysisHelpers.analysisCurrent(k,peer,changed));
 assert.ok(!analysisHelpers.analysisCurrent(k,{...peer,year:peer.year+1},map));
 assert.equal(analysisHelpers.validPrice({...peer,priceType:"Crédito"}),false);
 assert.equal(analysisHelpers.validPrice({...peer,priceType:"Referencia de contado"}),false);
 for(const page of ["index.html","historico.html","analisis.html"]){
  const html=fs.readFileSync(path.join(root,page),"utf8");
  assert.match(html,/href="analisis.html"/);
 }
});

test("análisis: render completo de todas las fichas y sus puntos",async()=>{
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
 assert.equal(cards.length,count);

 const m=json("maintenance"),r=json("sources");
 for(const c of cards){
  assert.equal(c.children[1].textContent,data.vehicles[c.id].fit);
  const record=data.vehicles[c.id];
  assert.deepEqual(c.children[2].children.map(s=>s.children[1].children.length),[record.advantages.length,record.disadvantages.length]);
  assert.equal(c.children[3].children[1].children.length,record.checks.length);
  const detail=c.children[4],profile=m.profiles[m.vehicles[c.id].profileId];
  assert.equal(detail.tag,"details");assert.equal(detail.children[0].textContent,"Servicios documentados");
  assert.equal(detail.children[1].textContent,profile.note);
  const rows=detail.children.find(n=>n.tag==="ul")?.children??[];
  assert.equal(rows.length,profile.services.length);
  for(const [i,service] of profile.services.entries()){
   assert.equal(rows[i].children[0].href,r.sources[service.sourceId].url);
   assert.equal(rows[i].children[0].textContent,new Intl.NumberFormat("es-MX").format(service.km)+" km");
   assert.equal(rows[i].children[1].textContent," — "+(service.included?"Incluido (sin cargo adicional)":new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(service.amount)));
  }
  if(!rows.length)assert.ok(detail.children.some(n=>n.children.some(a=>a.textContent==="Programa oficial"&&a.href===r.sources[profile.sourceIds[0]].url)));
 }
});

const value=require("../js/value.js");
test("costo-beneficio: precios trazables, base común, contrastes y datos omitidos",()=>{
 const r=json("sources"),h=json("price-history"),o=value.buildOverview(cars,r,h),pairs=value.pairings(cars,r,h);
 assert.equal(o.entries.length,count);assert.equal(o.minimum,minimum);
 assert.deepEqual(o.bases.map(e=>e.car.id),cheapest);
 for(const e of o.entries)assert.equal(e.extra,e.car.price-minimum,e.car.id);
 const configured=require("node:vm").runInNewContext(fs.readFileSync(path.join(root,"js/value.js"),"utf8")+"\nPAIRS");
 const active=Array.from(configured).filter(([a,b])=>by(a)&&by(b));
 assert.deepEqual(pairs.map(p=>p.title),active.map(p=>p[2]));
 for(const [i,p] of pairs.entries()){
  const [a,b]=active[i];assert.equal(p.a.id,a);assert.equal(p.b.id,b);
  assert.equal(p.delta,p.b.price-p.a.price);
  for(const key of ["reverseCamera","startButton","rearUsb"]){
   const known=[p.a,p.b].every(c=>r.vehicles[c.id].fields[key].status==="documentado"&&typeof c[key]==="boolean");
   assert.equal(p.rows.some(x=>x.key===key),known&&p.a[key]!==p.b[key]);
  }
  if(!p.a.trunkMethod||p.a.trunkMethod!==p.b.trunkMethod)assert.ok(!p.rows.some(x=>x.key==="trunk"));
 }
 const [a,b,c]=examples;
 assert.ok(value.buildPair(a,c,evidence,{}).rows.some(x=>x.key==="trunk"&&x.a===500&&x.b===390));
 assert.ok(!value.buildPair(a,{...b,trunkMethod:"SAE"},evidence,{}).rows.some(x=>x.key==="trunk"));
 const base=cars[0];
 for(const c of [{...base,priceType:"Crédito"},{...base,priceType:"Referencia de contado"},{...base,price:base.price-1},{...base,price:base.price+1},{...base,year:base.year+1},{...base,currency:"USD"}])assert.equal(value.publishedPrice(c,r,h),null);
 assert.equal(value.publishedPrice(base,r,{observations:{}}),null);
 assert.equal(value.buildOverview(cars,{},h).minimum,null);
 assert.equal(value.buildOverview(cars.map(c=>({...c,priceType:"Crédito"})),r,h).bases.length,0);
 const dupHistory=structuredClone(h);dupHistory.observations[base.id].push({...dupHistory.observations[base.id][0]});assert.equal(value.publishedPrice(base,r,dupHistory),null);
 for(const page of ["index.html","historico.html","analisis.html","costo-beneficio.html"])assert.match(fs.readFileSync(path.join(root,page),"utf8"),/href="costo-beneficio.html"/);
});
test("costo-beneficio: render de vehículos y contrastes activos; fallo de carga visible",async()=>{
 const vm=require("node:vm"),map=new Map(),errors=[];
 const node=tag=>({tag,textContent:"",className:"",children:[],append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},setAttribute(){}});
 const get=id=>{if(!map.has(id))map.set(id,node("div"));return map.get(id)};
 let fail=false;
 const ctx=vm.createContext({document:{getElementById:get,createElement:node},fetch:async url=>({ok:!fail,json:async()=>json(url.split("/").at(-1).replace(".json",""))}),Intl,console:{error:e=>errors.push(e)}});
 const script=fs.readFileSync(path.join(root,"js/value.js"),"utf8");vm.runInContext(script,ctx);
 await new Promise(r=>setImmediate(r));assert.equal(errors.length,0);
 const rootNode=get("value-root"),[overview,pairs]=rootNode.children;
 assert.equal(overview.children[2].children[0].children[1].children.length,count);
 const expected=value.pairings(cars,json("sources"),json("price-history"));
 assert.equal(pairs.children[2].children.length,expected.length);
 for(const [i,{delta}] of expected.entries()){
  const amount=new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(Math.abs(delta));
  assert.ok(pairs.children[2].children[i].children[2].textContent.startsWith(delta===0?"Mismo precio publicado":(delta<0?"−":"+")+amount));
 }
 const dates=cars.map(c=>c.priceCheckedAt).sort();
 for(const d of [dates[0],dates.at(-1)])assert.ok(get("value-date").textContent.includes(d.split("-").reverse().join("/")));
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
 for(const page of ["historico.html","costo-beneficio.html"])assert.match(fs.readFileSync(path.join(root,page),"utf8"),/styles\.css\?v=17\.1/);
 assert.match(fs.readFileSync(path.join(root,"analisis.html"),"utf8"),/styles\.css\?v=24\.1/);
 assert.match(fs.readFileSync(path.join(root,"index.html"),"utf8"),/styles\.css\?v=1\.0\.1/);
});

test("servicios documentados: perfiles y fichas, tarifas y fuentes preservadas",()=>{
 const m=json("maintenance"),r=json("sources"),get=id=>analysisHelpers.serviceProfile(by(id),m,r);
 assert.deepEqual(Object.keys(m.vehicles).sort(),cars.map(c=>c.id).sort());
 assert.deepEqual(new Set(Object.values(m.vehicles).map(v=>v.profileId)),new Set(Object.keys(m.profiles)));
 for(const c of cars)assert.equal(analysisHelpers.serviceProfile(c,m,r),m.profiles[m.vehicles[c.id].profileId]);
 for(const id of ["chevrolet-aveo-sedan","chevrolet-onix-ls"])if(by(id))assert.equal(get(id).kind,"pending");
 if(by("chevrolet-aveo-hb")){
  assert.equal(get("chevrolet-aveo-hb").services[0].amount,0);
  assert.equal(get("chevrolet-aveo-hb").services[0].included,true);
  assert.equal(get("chevrolet-aveo-hb").kind,"partial");
 }
 for(const [a,b] of [["nissan-versa-sense","nissan-versa-advance"],["kia-k3-sedan-l","kia-k3-hatch-ex"]])if(by(a)&&by(b))assert.equal(get(a),get(b));
 if(by("kia-sonet-lx"))assert.equal(get("kia-sonet-lx").services.length,15);
});
test("servicios documentados: versión, datos ausentes y fuentes no verificadas",()=>{
 const m=json("maintenance"),r=json("sources"),car=cars[0],profile=m.vehicles[car.id].profileId,get=(c,data=m,registry=r)=>analysisHelpers.serviceProfile(c,data,registry);
 assert.equal(get({...car,year:car.year+1}),null);assert.equal(get({...car,transmission:"otra"}),null);assert.equal(get({...car,id:""}),null);
 assert.equal(get(car,null),null);assert.equal(get(car,m,null),null);
 const invalid=structuredClone(m);
 invalid.profiles[profile].services=[{km:10000,amount:0,sourceId:m.profiles[profile].sourceIds[0]}];
 assert.equal(get(car,invalid),null);
 const stale=structuredClone(r);stale.sources[m.profiles[profile].sourceIds[0]].access="not_retrieved";assert.equal(get(car,m,stale),null);
});
test("servicios documentados: navegación retirada y fallo opcional sin perder el análisis",async()=>{
 for(const page of ["index.html","historico.html","analisis.html","costo-beneficio.html"])assert.doesNotMatch(fs.readFileSync(path.join(root,page),"utf8"),/href="costos-uso.html"/);
 const redirect=fs.readFileSync(path.join(root,"costos-uso.html"),"utf8");assert.match(redirect,/url=analisis.html/);assert.doesNotMatch(redirect,/cost-form|cost-root|costs.js/);
 assert.equal(fs.existsSync(path.join(root,"js/costs.js")),false);
 const vm=require("node:vm"),map=new Map(),errors=[];
 const node=tag=>({tag,textContent:"",className:"",children:[],append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},setAttribute(){}});
 const get=id=>{if(!map.has(id))map.set(id,node(id));return map.get(id)};
 vm.runInNewContext(fs.readFileSync(path.join(root,"js/analysis.js"),"utf8"),{document:{getElementById:get,createElement:node},fetch:async url=>({ok:!url.includes("maintenance"),json:async()=>json(url.split("/").at(-1).replace(".json",""))}),Intl,console:{error:e=>errors.push(e)}});
 await new Promise(r=>setImmediate(r));assert.equal(errors.length,0);
 const cards=get("analysis").children.filter(n=>n.className==="analysis-group").flatMap(g=>g.children.slice(1));
 assert.equal(cards.length,count);assert.ok(cards.every(c=>c.children[4].children[1].textContent.includes("no disponible")));
});

test("puntuación: una ventaja verde = un punto, empates, selección y catálogo dinámico",()=>{
 const r=json("sources");
 const expected=selection=>selection.map(c=>fields.filter(([key])=>fn.bestCells(selection,key,r).has(c.id)).length);
 const all=json("comparison-fields");
 assert.deepEqual(fn.advantagePoints(cars,all,r),expected(cars));
 const two=cars.slice(0,2);assert.deepEqual(fn.advantagePoints(two,all,r),expected(two));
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
 const original=fn.advantagePoints(cars,all,r),scores=new Map(cars.map((c,i)=>[c,original[i]]));
 assert.deepEqual(ordered,cars.slice().sort((a,b)=>scores.get(b)-scores.get(a)));
 assert.deepEqual([10,10,10,9].map((_,i)=>fn.scoreText([10,10,10,9],i,true)),["10 · 1.º","10 · 1.º","10 · 1.º","9 · 4.º"]);
 assert.equal(fn.scoreText([0,0],0,true),"0");assert.equal(fn.scoreText([0],0,true),"0");assert.equal(fn.scoreText([null,null],0,true),"—");
 assert.equal(fn.scoreText([10,10,9,0],3,true),"0 · 4.º");assert.equal(fn.scoreText([10,10],1,false),"10");
 assert.deepEqual(fn.rankByPoints(cars,all,null),cars);
 assert.deepEqual(fn.rankByPoints([],all,r),[]);
 const pair=cars.slice(0,2),changed=fn.rankByPoints(pair,all,r);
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
