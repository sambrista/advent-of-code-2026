import assert from "node:assert/strict";
import test from "node:test";
import { Mainboard } from "./Mainboard.ts";

test("recover reconstruye el tablero de ejemplo sin cambiar el resultado", () => {
  const mainboard = new Mainboard([
    "...#..",
    "......",
    "F...F.",
    "L..7..",
    "......",
    "...#..",
  ]);

  mainboard.recover();

  assert.deepEqual(
    mainboard.traces.map((row) => row.map((trace) => trace.character).join("")),
    ["F-7#F7", "L.....", "F..JF.", "L..7..", "F.....", "L-J#LJ"],
  );
  assert.equal(mainboard.microsecondsToPrint(), 290521);
});

test("rechaza filas de distinta anchura", () => {
  assert.throws(
    () => new Mainboard(["...", ".."]),
    /misma anchura/,
  );
});
