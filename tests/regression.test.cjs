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
const fn = new Function("document",source.slice(0,source.indexOf('$("finalists").onchange=render;'))+";return {cashPrice,cellText,valueFor,hasDifference,bestIndex};")({});
const by = id=>cars.find(c=>c.id===id);
test("catálogo: 11 versiones, 9 finalistas, 31 filas, IDs únicos",()=>{
 assert.equal(cars.length,11);assert.equal(cars.filter(c=>c.finalist).length,9);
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
 assert.ok(fn.cellText(sense,"cashPrice","cash").endsWith("(lista, por confirmar)"));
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
 assert.equal(fn.bestIndex([magnite,kia],"trunk"),null);
 assert.equal(fn.hasDifference([kia,kh],"trunk"),true);
 assert.equal(fn.bestIndex([kia,kh],"trunk"),544);
 assert.equal(fn.hasDifference([kia,kh],"rearBrakes"),false);
 assert.equal(fn.cellText(onix,"screenIn","screen"),"Sin pantalla táctil");
});

test("integración del DOM simulado: filtros, selección y CSV", async()=>{
 const vm=require("node:vm");
 const elements=new Map();
 function node(tag){
  return {tag,children:[],textContent:"",className:"",checked:false,disabled:false,value:"",setAttribute(){},append(...n){this.children.push(...n)},replaceChildren(...n){this.children=n},click(){}};
 }
 const get=id=>{if(!elements.has(id))elements.set(id,node(id));return elements.get(id)};
 get("finalists").checked=true;get("sort").value="brand";
 let blob,stored="{}",saved;const errors=[];
 const ctx=vm.createContext({document:{getElementById:get,createElement:node},localStorage:{getItem:()=>stored,setItem:(_,s)=>{saved=s}},fetch:async url=>({ok:true,json:async()=>json(url.split("/").at(-1).replace(".json",""))}),Intl,console:{error:e=>errors.push(e)},Blob,URL:{createObjectURL:b=>{blob=b;return "blob:mock"},revokeObjectURL(){}},setTimeout:()=>{}});
 vm.runInContext(source,ctx);
 await new Promise(r=>setImmediate(r));
 assert.equal(errors.length,0);assert.equal(get("cars").children.length,9);
 assert.equal(vm.runInContext("compared().length",ctx),9);
 get("finalists").checked=false;get("finalists").onchange();get("all").onclick();
 assert.equal(vm.runInContext("compared().length",ctx),11);
 get("sort").value="price";get("sort").onchange();
 assert.equal(vm.runInContext("compared()[0].id",ctx),"kia-k3-sedan-l");
 get("csv").onclick();let csv=await blob.text();
 assert.equal(csv.split("\r\n").length,32);assert.match(csv,/\$384,600/);assert.match(csv,/lista, por confirmar/);assert.doesNotMatch(csv,/\*/);
 get("different").checked=true;get("different").onchange();
 get("csv").onclick();csv=await blob.text();
 assert.equal(csv.split("\r\n").length,1+vm.runInContext("comparisonGroups(compared()).reduce((n,g)=>n+g[1].length,0)",ctx));
 vm.runInContext('state.brand="Kia";render()',ctx);get("none").onclick();
 assert.equal(vm.runInContext("compared().length",ctx),0);assert.equal(get("csv").disabled,true);
 get("cars").children[0].children[0].checked=true;get("cars").children[0].children[0].onchange();
 assert.equal(vm.runInContext("compared().length",ctx),1);assert.equal(get("different").disabled,true);
 assert.equal(vm.runInContext("comparisonGroups(compared()).reduce((n,g)=>n+g[1].length,0)",ctx),31);
 assert.equal(JSON.parse(saved).length,7);
 vm.runInContext('state.brand="Todas";render()',ctx);
 assert.equal(vm.runInContext("compared().length",ctx),7);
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
