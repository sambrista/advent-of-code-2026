import assert from "node:assert/strict";
import test from "node:test";
import { Area } from "./Area.ts";
import { Region } from "./Region.ts";

test("Region imprime su mapa por filas", (t) => {
    const log = t.mock.method(console, "log");
    const region = new Region([["#", "."], [".", "#"]]);

    region.print();

    assert.equal(log.mock.calls.length, 1);
    assert.deepEqual(log.mock.calls[0]!.arguments, ["#.\n.#"]);
});

test("Area imprime el mapa extraído de una región", (t) => {
    const log = t.mock.method(console, "log");
    const region = new Region([["#", ".", "#"], ["#", "x", "#"]]);
    const area: Area = region.extractArea(1, 2);

    area.print();

    assert.equal(log.mock.calls.length, 1);
    assert.deepEqual(log.mock.calls[0]!.arguments, [".#\nx#"]);
});

test("Region imprime todas las áreas extraídas", (t) => {
    const log = t.mock.method(console, "log", () => {});
    const region = new Region([
        "###################",
        "#@#...#@....#@....#",
        "#.#.#.#.###.#.#####",
        "#...#.#.#.#.#.#...#",
        "#.#####.#.#.#.#.#.#",
        "#....S#...#S#...#S#",
        "###################",
    ].map(row => [...row]));

    region.printAreas();

    assert.deepEqual(log.mock.calls.map(call => call.arguments), [
        ["#######\n#@#...#\n#.#.#.#\n#...#.#\n#.#####\n#....S#\n#######"],
        [""],
        ["#######\n#@....#\n#.###.#\n#.#.#.#\n#.#.#.#\n#...#S#\n#######"],
        [""],
        ["#######\n#@....#\n#.#####\n#.#...#\n#.#.#.#\n#...#S#\n#######"],
        [""],
    ]);
});
