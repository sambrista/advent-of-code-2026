import assert from "node:assert/strict";
import test from "node:test";
import { Robot } from "./Robot.ts";

for (const [program, expected] of [
  ["roygbv", 11],
  ["vbgyor", 30],
  ["vvvvvv", 35],
] as const) {
  test(`run de ${program} recorre ${expected} pasos`, () => {
    assert.equal(new Robot().run(program), expected);
  });
}

for (const [program, expected] of [
  ["rybryb", 32],
  ["vrvbvg", 33],
  ["groovyyoyo", 55],
  ["roygbvroygbvroygbv", 103],
] as const) {
  test(`farRun de ${program} recorre ${expected} pasos`, () => {
    assert.equal(new Robot().farRun(program), expected);
  });
}
