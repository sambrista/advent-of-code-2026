import assert from "node:assert/strict";
import test from "node:test";
import { Barcode } from "./Barcode.ts";

test("calculateSequence encuentra la longitud mínima sin colisiones", () => {
    assert.equal(new Barcode("???r").calculateShortestSequenceLength(), 1);
    assert.equal(new Barcode("??rb").calculateShortestSequenceLength(), 2);
    assert.equal(new Barcode("?r?b").calculateShortestSequenceLength(), 3);
    assert.equal(new Barcode("rbg").calculateShortestSequenceLength(), 3);
});

test("calculateSequence maneja casos especiales", () => {
    assert.equal(new Barcode("").calculateShortestSequenceLength(), 0);
    assert.equal(new Barcode("?").calculateShortestSequenceLength(), 1);
    assert.equal(new Barcode("??").calculateShortestSequenceLength(), 1);
});

for (const [barcode, expected] of [
    ["bgybgybgyb", 3],
    ["?go", 2],
    ["r??b???g", 5],
    ["??ov?y??", 4],
    ["??g?????", 1],
    ["????", 1],
] as const) {
    test(`calculateSequence de ${barcode} devuelve ${expected}`, () => {
        assert.equal(new Barcode(barcode).calculateShortestSequenceLength(), expected);
    });
}
