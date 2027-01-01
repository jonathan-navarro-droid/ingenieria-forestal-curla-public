"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const proj4 = require("../assets/vendor/proj4/proj4.js");

function setupConverter() {
  const listeners = {};
  const names = ["format", "latitude", "longitude", "latDegrees", "latMinutes", "latSeconds", "latHemisphere", "lonDegrees", "lonMinutes", "lonSeconds", "lonHemisphere", "zone", "utmHemisphere", "easting", "northing"];
  const elements = Object.fromEntries(names.map((name) => [name, { value: "", addEventListener(type, callback) { listeners[`${name}:${type}`] = callback; } }]));
  elements.format.value = "decimal";
  const groups = ["decimal", "dms", "utm"].map((format) => ({ dataset: { coordinateFormat: format } }));
  const output = { textContent: "", dataset: {} };
  const form = {
    elements,
    querySelector: () => output,
    querySelectorAll: () => groups,
    reportValidity: () => true,
    addEventListener(type, callback) { listeners[type] = callback; }
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../coordinates.js"), "utf8"), {
    document: { querySelector: () => form },
    proj4
  });
  return {
    elements, groups, output,
    set(values) { for (const [name, value] of Object.entries(values)) elements[name].value = String(value); },
    format(value) { elements.format.value = value; listeners["format:change"](); },
    submit() { listeners.submit({ preventDefault() {} }); return output.textContent; }
  };
}

test("converts decimal and UTM coordinates in both hemispheres", () => {
  const converter = setupConverter();
  converter.set({ latitude: 40, longitude: -75 });
  assert.match(converter.submit(), /zona 18 N · Este 500000\.00 m · Norte 4427757\.22 m/);
  converter.set({ latitude: -33, longitude: -75 });
  assert.match(converter.submit(), /zona 18 S · Este 500000\.00 m · Norte 6348713\.06 m/);
  converter.format("utm");
  converter.set({ zone: 18, utmHemisphere: "N", easting: 500000, northing: 4427757.2187 });
  assert.match(converter.submit(), /Grados decimales: 40\.0000000°, -75\.0000000°/);
});

test("converts DMS and rejects invalid boundary values", () => {
  const converter = setupConverter();
  converter.format("dms");
  converter.set({ latDegrees: 40, latMinutes: 0, latSeconds: 0, latHemisphere: "N", lonDegrees: 75, lonMinutes: 0, lonSeconds: 0, lonHemisphere: "W" });
  assert.match(converter.submit(), /40\.0000000°, -75\.0000000°/);
  converter.set({ latDegrees: 90, latMinutes: 1 });
  assert.match(converter.submit(), /minutos y segundos deben ser cero/);
  converter.set({ latDegrees: 40, latMinutes: 0, latSeconds: 60 });
  assert.match(converter.submit(), /segundos deben ser menores que 60/);
});

test("handles polar coordinates and exceptional UTM zones", () => {
  const converter = setupConverter();
  converter.set({ latitude: 85, longitude: 0 });
  assert.match(converter.submit(), /UTM: no disponible/);
  converter.set({ latitude: 60, longitude: 6 });
  assert.match(converter.submit(), /zona 32 N/);
  converter.set({ latitude: 78, longitude: 20 });
  assert.match(converter.submit(), /zona 33 N/);
});

test("switches the active fields and clears stale results", () => {
  const converter = setupConverter();
  converter.set({ latitude: 40, longitude: -75 });
  converter.submit();
  converter.format("utm");
  assert.deepEqual(converter.groups.map((group) => group.disabled), [true, true, false]);
  assert.match(converter.output.textContent, /Selecciona un formato/);
});
