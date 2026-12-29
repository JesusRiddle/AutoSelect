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
      get rows() { return this.children.filter(child => ["thead", "tbody", "tfoot"].includes(child.tag)).flatMap(section => section.children); },
      querySelector(selector) { return selector === ".comparison-table" ? this.children.find(child => child.className === "comparison-table") ?? null : null; }
    };
  }

  const get = id => {
    if (!elements.has(id)) elements.set(id, node(id));
    return elements.get(id);
  };
  get("table").querySelector = selector => selector === ".comparison-table" ? get("table").children.find(child => child.className === "comparison-table") ?? null : null;
  get("sort").value = "brand";
  const storage = new Map();
  const context = vm.createContext({
    document: { getElementById: get, createElement: node, addEventListener() {}, body: { classList: { add() {}, remove() {} } } },
    localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
    fetch: async url => ({ ok: true, json: async () => readJson(url.split("/").at(-1)) }),
    Intl, console, setTimeout() {}
  });

  vm.runInContext(fs.readFileSync(path.join(root, "js/app.js"), "utf8"), context);
  await new Promise(resolve => setImmediate(resolve));

  const columns = () => get("table").children[0].children[0].children[0].children[0].children.slice(1);
  const stars = () => get("cars").children.map(slot => slot.children[1]);
  const hasIndicator = id => columns().some(column => column.dataset.vehicle === id && column.children.some(child => child.className === "favorite-indicator"));
  const firstId = cars[0].id;
  const lastId = cars.at(-1).id;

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
