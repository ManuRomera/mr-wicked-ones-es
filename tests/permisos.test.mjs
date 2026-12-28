import test from "node:test";
import assert from "node:assert/strict";
import { cambioDeTarjetaValido as vale } from "../js/core/permisos.mjs";

const pj = { type: "character", system: { stress: { value: 2, max: 6 }, gold: { value: 3, max: 3 } } };

test("se permite lo que hacen las tarjetas", () => {
  assert.ok(vale(pj, { "system.stress.value": 3 }));
  assert.ok(vale(pj, { "system.gold.value": 3 }));   // ya estaba lleno
  assert.ok(vale(pj, { "system.attributes.guts.shocked": true }));
});

test("se rechaza todo lo demás", () => {
  for (const c of [{ "system.stress.value": 7 }, { "system.stress.value": 0 }, { "system.stress.value": "3" }, { "system.stress.max": 9 },
    { "ownership.default": 3 }, { "system.stress.value": 3, name: "x" }, { system: {} }, { "system.attributes.guts.shocked": false }, {}, null])
    assert.ok(!vale(pj, c), JSON.stringify(c));
  assert.ok(!vale({ ...pj, type: "faction" }, { "system.stress.value": 3 }));
  assert.ok(!vale(undefined, { "system.stress.value": 3 }));
});
