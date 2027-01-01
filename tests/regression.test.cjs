const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const readJson = file => JSON.parse(fs.readFileSync(path.join(root, "data", file), "utf8"));
const brands = ["Chevrolet", "Nissan", "Kia"];
const cars = brands.flatMap(brand => readJson(brand.toLowerCase() + ".json").vehicles);

test("los datos del comparador cargan y sus vehículos tienen IDs únicos", () => {
  for (const file of fs.readdirSync(path.join(root, "data")).filter(file => file.endsWith(".json"))) {
    assert.doesNotThrow(() => readJson(file), file);
  }

  const ids = new Set();
  for (const brand of brands) {
    const catalog = readJson(brand.toLowerCase() + ".json");
    assert.equal(catalog.schemaVersion, 2);
    assert.equal(catalog.market, "MX");
    assert.ok(catalog.vehicles.length > 0);
    for (const car of catalog.vehicles) {
      assert.equal(car.brand, brand);
      assert.ok(car.id && !ids.has(car.id), "ID inválido o repetido: " + car.id);
      ids.add(car.id);
    }
  }

  const fields = readJson("comparison-fields.json").flatMap(([, rows]) => rows);
  assert.ok(fields.length > 0);
  assert.equal(new Set(fields.map(([key]) => key)).size, fields.length);
});

test("los favoritos actualizan al instante su estrella en la tabla y se conservan", async () => {
  const vm = require("node:vm");
  const elements = new Map();
  function node(tag) {
    return {
      tag, children: [], attributes: {}, dataset: {}, className: "", textContent: "", value: "", checked: false,
      get classList() { return { contains: name => this.className.split(" ").includes(name), add() {}, remove() {} }; },
      setAttribute(key, value) {
        this.attributes[key] = value;
        if (key.startsWith("data-")) this.dataset[key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = value;
      },
      toggleAttribute(key, enabled) { if (enabled) this.attributes[key] = ""; else delete this.attributes[key]; },
      append(...children) {
        this.children.push(...children);
        if (this.tag === "tr") children.forEach((child, index) => { child.cellIndex = this.children.length - children.length + index; });
        if (this.tag === "table") for (const child of children) if (child.tag === "thead") this.tHead = child;
      },
      replaceChildren(...children) { this.children = children; },
      addEventListener() {},
      get rows() { return this.tag === "table" ? this.children.filter(child => ["thead", "tbody", "tfoot"].includes(child.tag)).flatMap(section => section.children) : this.children; },
      get cells() { return this.children; },
      querySelector(selector) { return this.children.find(child => selector === ".comparison-table" && child.className === "comparison-table") ?? this.children.map(child => child.querySelector?.(selector)).find(Boolean) ?? null; }
    };
  }

  const get = id => {
    if (!elements.has(id)) elements.set(id, node(id));
    return elements.get(id);
  };
  get("sort").value = "brand";
  const storage = new Map();
  const context = vm.createContext({
    document: { getElementById: get, createElement: node, addEventListener() {}, querySelectorAll() { const found = []; const visit = item => { if (item.dataset.favoriteControl) found.push(item); item.children.forEach(visit); }; elements.forEach(visit); return found; }, body: { classList: { add() {}, remove() {} } } },
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
    fetch: async url => ({ ok: true, json: async () => readJson(url.split("/").at(-1)) }),
    Intl, console, setTimeout() {}
  });

  vm.runInContext(fs.readFileSync(path.join(root, "js/app.js"), "utf8"), context);
  await new Promise(resolve => setImmediate(resolve));

  const columns = () => get("table").children[0].children[0].children[0].children[0].children.slice(1);
  const stars = () => get("cars").children.map(slot => slot.children[1]);
  const hasIndicator = id => columns().some(column => column.dataset.vehicle === id && column.children.some(child => child.className === "favorite-indicator" && child.attributes["aria-pressed"] === "true"));
  const firstId = cars[0].id;
  const lastId = cars.at(-1).id;

  const expected = [...cars].sort((a, b) => brands.indexOf(a.brand) - brands.indexOf(b.brand) || a.price - b.price);
  const tableRows = () => get("table").children[0].children[0].children.find(child => child.tag === "tbody").children;
  const differenceRow = () => tableRows().find(row => row.children[0]?.textContent === "Diferencia de precio");
  assert.deepEqual(columns().map(column => column.dataset.vehicle), expected.map(car => car.id));
  const amounts = differenceRow().children.slice(1).map(cell => cell.textContent);
  expected.forEach((car, index) => {
    const previous = expected[index - 1];
    assert.equal(amounts[index], !previous || previous.brand !== car.brand ? "—" : new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(car.price - previous.price));
  });
  assert.ok(differenceRow().children.every(cell => !cell.className.includes("best")));
  // No reaparecen marcadores de datos ya resueltos en la tabla renderizada.
  const unresolved = [];
  for (const row of tableRows()) {
    const label = row.children[0]?.textContent;
    if (row.children.length !== expected.length + 1 || label === "Diferencia de precio") continue;
    for (const [index, cell] of row.children.slice(1).entries()) {
      assert.doesNotMatch(cell.textContent, /pendiente|por confirmar|\(ref\.\)|método n\/d/i);
      if (cell.textContent === "—") unresolved.push([label, expected[index].id]);
    }
  }
  const approvedIds = new Set(["chevrolet-aveo-hb", "chevrolet-aveo-sedan", "chevrolet-onix-ls", "nissan-versa-sense", "nissan-versa-advance", "nissan-magnite-advance", "kia-k3-sedan-l", "kia-k3-sedan-lx", "kia-k3-sedan-ex", "kia-k3-hatch-ex", "kia-sonet-lx"]);
  assert.ok(unresolved.every(([label, id]) => !approvedIds.has(id) || (label === "Rendimiento en ciudad (km/L)" && id.startsWith("kia-"))), JSON.stringify(unresolved));

  const pointsBefore = tableRows().find(row => row.className === "score-row").children.slice(1).map(cell => cell.textContent);
  get("sort").value = "ranking";
  vm.runInContext("render()", context);
  assert.deepEqual(columns().map(column => column.dataset.vehicle), expected.map(car => car.id));
  assert.deepEqual(tableRows().find(row => row.className === "score-row").children.slice(1).map(cell => cell.textContent.split(" · ")[0]), pointsBefore);
  assert.equal(vm.runInContext('scoreText([2, 5, 2, 3], 0, true)', context), "2 · 3.º");
  vm.runInContext('state.brand="Kia"; render()', context);
  assert.deepEqual(columns().map(column => column.dataset.vehicle), expected.filter(car => car.brand === "Kia").map(car => car.id));
  assert.equal(differenceRow().children[1].textContent, "—");
  vm.runInContext('state.brand="Todas"; $("sort").value="brand"; render()', context);
  const kia = expected.filter(car => car.brand === "Kia");
  context.selectedIds = [kia[0].id, kia[2].id];
  vm.runInContext('state.selected = new Set(selectedIds); render()', context);
  assert.equal(differenceRow().children[2].textContent, new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(kia[2].price - kia[0].price));
  vm.runInContext('state.selected = new Set(state.cars.map(car => car.id)); render()', context);

  assert.equal(hasIndicator(firstId), false);
  stars()[0].onclick();
  stars().at(-1).onclick();
  assert.equal(hasIndicator(firstId), true);
  assert.equal(hasIndicator(lastId), true);
  assert.deepEqual(JSON.parse(storage.get("autoselect-favorites")), [firstId, lastId]);

  await vm.runInContext("load()", context);
  assert.equal(hasIndicator(firstId), true);
  stars()[0].onclick();
  assert.equal(hasIndicator(firstId), false);
  assert.equal(stars()[0].textContent, "☆");
});

test("las correcciones aprobadas permanecen en el catálogo y sus fichas", () => {
  const byId = new Map(cars.map(car => [car.id, car]));
  const check = (id, fields) => {
    assert.ok(byId.has(id), id);
    for (const [key, value] of Object.entries(fields)) assert.equal(byId.get(id)[key], value, id + " · " + key);
  };
  for (const id of ["chevrolet-aveo-hb", "chevrolet-aveo-sedan"]) {
    check(id, { startButton: false, keylessAccessMode: "none", entryKeyless: false, steeringDepth: false });
  }
  check("nissan-versa-sense", { keylessAccessMode: "none", entryKeyless: false, reverseCamera: false });
  check("nissan-magnite-advance", { rearUsb: true });
  for (const id of ["kia-k3-sedan-l", "kia-k3-sedan-lx", "kia-k3-sedan-ex", "kia-k3-hatch-ex"]) check(id, { engineDisplacementL: 1.6, engineAspiration: "atmosférico" });
  check("kia-sonet-lx", { engineDisplacementL: 1.5, engineAspiration: "atmosférico" });
  for (const id of ["kia-k3-sedan-l", "kia-k3-sedan-lx"]) {
    check(id, { keylessAccessMode: "none", entryKeyless: false, rearBrakes: "Tambor", rearBrakesNote: "Tambor" });
  }
  for (const id of ["kia-k3-sedan-ex", "kia-k3-hatch-ex"]) check(id, { keylessAccessMode: "handle", entryKeyless: true });
  check("kia-sonet-lx", { keylessAccessMode: "none", entryKeyless: false, steeringDepth: false });

  const { validAnalysis, analysisCurrent } = require("../js/analysis.js");
  const analysis = readJson("prospect-analysis.json");
  assert.ok(validAnalysis(analysis, cars));
  for (const car of cars) assert.ok(analysisCurrent(analysis.vehicles[car.id], car, byId), "Análisis desactualizado: " + car.id);

  const sources = readJson("sources.json");
  assert.equal(sources.vehicles["nissan-magnite-advance"].fields.rearUsb.status, "documentado");
  assert.equal(sources.vehicles["nissan-versa-sense"].fields.reverseCamera.status, "secundario");
  for (const id of ["chevrolet-aveo-hb", "chevrolet-aveo-sedan"]) {
    assert.equal(sources.vehicles[id].fields.startButton.status, "secundario");
    assert.equal(sources.vehicles[id].fields.steeringDepth.status, "parcial");
  }
  const fields = readJson("comparison-fields.json").flatMap(([, rows]) => rows);
  assert.ok(!fields.some(([key]) => key === "onstar"));
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.doesNotMatch(html, /Volver a vehículos|Solo diferencias|Exportar CSV/i);
  const js = fs.readFileSync(path.join(root, "js/app.js"), "utf8");
  assert.doesNotMatch(js, /método n\/d/);
});
