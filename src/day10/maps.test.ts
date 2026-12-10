import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { Area } from "./Area.ts";
import type { MapElement } from "./MapElement.ts";
import { Region } from "./Region.ts";

const day10 = fileURLToPath(new URL("./day10.js", import.meta.url));

test("day10 lee y procesa cada región separada por líneas en blanco", () => {
    const dir = mkdtempSync(join(tmpdir(), "day10-test-"));
    try {
        const input = join(dir, "input.txt");
        writeFileSync(input, "\r\n#####\r\n#@S.#\r\n#####\r\n\r\n\r\n######\r\n#@.S.#\r\n######");

        const result = spawnSync(process.execPath, [day10, input], { encoding: "utf8" });

        assert.equal(result.status, 0, result.stderr);
        assert.equal(result.stdout, "#####\n#@S.#\n#####\n\n1\n######\n#@.S.#\n######\n\n2\n");
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
});

test("day10 informa de entradas ausentes o caracteres inválidos", () => {
    const missing = spawnSync(process.execPath, [day10], { encoding: "utf8" });
    assert.notEqual(missing.status, 0);
    assert.match(missing.stderr, /Indica el archivo de entrada/);

    const dir = mkdtempSync(join(tmpdir(), "day10-test-"));
    try {
        const input = join(dir, "input.txt");
        writeFileSync(input, "#x#\n");
        const invalid = spawnSync(process.execPath, [day10, input], { encoding: "utf8" });
        assert.notEqual(invalid.status, 0);
        assert.match(invalid.stderr, /Elemento de mapa no válido: x/);

        writeFileSync(input, "\r\n\r\n");
        const empty = spawnSync(process.execPath, [day10, input], { encoding: "utf8" });
        assert.notEqual(empty.status, 0);
        assert.match(empty.stderr, /no contiene mapas/);
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
});

test("Area localiza el robot por sus coordenadas", () => {
    const area = new Area([
        [".", ".", "."],
        [".", "@", "."],
        [".", ".", "S"],
    ]);

    assert.deepEqual(area.locateRobot(), { coords: { x: 1, y: 1 } });
});

test("Area localiza el refugio por sus coordenadas", () => {
    const area = new Area([
        [".", ".", "."],
        [".", "@", "."],
        [".", ".", "S"],
    ]);

    assert.deepEqual(area.locateShelter(), { coords: { x: 2, y: 2 } });
});

test("Area devuelve null si no encuentra el robot ni el refugio", () => {
    const area = new Area([
        [".", ".", "."],
        [".", "#", "."],
    ]);

    assert.equal(area.locateRobot(), null);
    assert.equal(area.locateShelter(), null);
});

test("Region imprime su mapa por filas", (t) => {
    const log = t.mock.method(console, "log");
    const region = new Region([["#", "."], [".", "#"]]);

    region.print();

    assert.equal(log.mock.calls.length, 1);
    assert.deepEqual(log.mock.calls[0]!.arguments, ["#.\n.#"]);
});

test("Area imprime el mapa extraído de una región", (t) => {
    const log = t.mock.method(console, "log");
    const region = new Region([["#", ".", "#"], ["#", ".", "#"]]);
    const area: Area = region.extractArea(1, 2);

    area.print();

    assert.equal(log.mock.calls.length, 1);
    assert.deepEqual(log.mock.calls[0]!.arguments, [".#\n.#"]);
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
    ].map(row => [...row] as MapElement[]));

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
