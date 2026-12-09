import assert from "node:assert/strict";
import test from "node:test";
import { Trace } from "./Trace.ts";

test("connection distingue conexión, desconexión y celda desconocida", () => {
  assert.equal(new Trace("F").connection("right"), true);
  assert.equal(new Trace("F").connection("left"), false);
  assert.equal(new Trace(".").connection("left"), undefined);
});

test("getMicroseconds devuelve el coste de impresión", () => {
  assert.equal(new Trace("|").getMicroseconds(), 2);
  assert.equal(new Trace("J").getMicroseconds(), 13);
  assert.equal(new Trace("#").getMicroseconds(), 0);
});
