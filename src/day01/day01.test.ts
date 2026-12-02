import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const programa = fileURLToPath(new URL("./day01.js", import.meta.url));
const entrada = fileURLToPath(new URL("../../src/day01/input.test.txt", import.meta.url));

test("el producto de los tres ID más frecuentes es 186276", () => {
  const salida = execFileSync(process.execPath, [programa, entrada], { encoding: "utf8" });

  assert.match(salida, /^Producto de los ID: 186276$/m);
});
