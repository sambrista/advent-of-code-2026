import assert from "node:assert/strict";
import test from "node:test";
import { FancyMicrowave } from "./FancyMicrowave.ts";

for (const [instructions, expected] of [
    ["[8][oct][bksp]", 1],
    ["[8][/3][/2]", 1],
    ["[8][/3]", 2],
    ["[8][oct][/3]", 3],
    ["[8][*7][bksp]", 5],
    ["[8]", 8],
    ["[8][oct]", 10],
    ["[8][oct][oct]", 12],
    ["[8][/3][*7]", 14],
    ["[8][*7][/3]", 18],
    ["[8][8][8->2]", 22],
    ["[8][*7][5->2]", 26],
    ["[8][8][/3]", 29],
    ["[8][*7]", 56],
    ["[8][*7][oct]", 70],
    ["[8][8]", 88],
    ["[8][oct][8]", 108],
    ["[8][8][oct]", 130],
    ["[8][*7][*7]", 392],
    ["[8][*7][8]", 568],
    ["[8][8][*7]", 616],
    ["[8][8][8]", 888],
] as const) {
    test(`parseInstructions de ${instructions || "(sin botones)"} devuelve ${expected}`, () => {
        const microwave = new FancyMicrowave();
        microwave.parseInstructions(instructions);
        assert.equal(microwave.getTime(), expected);
    });
}
