import assert from "node:assert/strict";
import test from "node:test";
import { ForestMap } from "./ForestMap.ts";

type Position = { x: number; y: number };

function createMap(lines: string[]): ForestMap {
  const map = new ForestMap();
  for (const line of lines) {
    map.addMapLine(line);
  }
  return map;
}

const squareExamples: {
  name: string;
  lines: string[];
  topLeft: Position;
  topRight: Position;
}[] = [
  {
    name: "cuadrado de lado dos",
    lines: [".#.#.", ".....", ".#.#.", "....."],
    topLeft: { x: 1, y: 0 },
    topRight: { x: 3, y: 0 },
  },
  {
    name: "cuadrado de lado uno",
    lines: ["....", "##..", "##..", "...."],
    topLeft: { x: 0, y: 1 },
    topRight: { x: 1, y: 1 },
  },
  {
    name: "cuadrado de lado tres",
    lines: ["......", ".#..#.", "......", "......", ".#..#."],
    topLeft: { x: 1, y: 1 },
    topRight: { x: 4, y: 1 },
  },
];

for (const { name, lines, topLeft, topRight } of squareExamples) {
  test(`addMapLine convierte las líneas y detecta el ${name}`, () => {
    const map = createMap(lines);

    for (let y = 0; y < lines.length; y++) {
      for (let x = 0; x < lines[y]!.length; x++) {
        assert.equal(
          map.isThereATree({ x, y }),
          lines[y]![x] === "#",
          `carácter en (${x}, ${y})`,
        );
      }
    }
    assert.equal(map.areTopSideOfSquare(topLeft, topRight), true);
  });
}

test("addMapLine rechaza caracteres distintos de punto y almohadilla", () => {
  const map = new ForestMap();
  map.addMapLine("..#");

  assert.throws(() => map.addMapLine(".x#"), /Carácter no válido/);
  assert.equal(map.isThereATree({ x: 2, y: 0 }), true);
  assert.equal(map.isThereATree({ x: 0, y: 1 }), false);
});
const squareCountExamples: { lines: string[]; expectedCount: number }[] = [
  {
    lines: ["#....", "....#", "....."],
    expectedCount: 0,
  },
  {
    lines: ["##..", "##..", "...."],
    expectedCount: 1,
  },
  {
    lines: ["##..##.#.#", "##..##....", ".......#.#"],
    expectedCount: 3,
  },
];

for (const { lines, expectedCount } of squareCountExamples) {
  test(`countSquaresInMap cuenta ${expectedCount} cuadrados`, () => {
    const map = createMap(lines);

    assert.equal(map.countSquaresInMap(), expectedCount);
  });
}

test("getSquaresRightTopperedBy cuenta los cuadrados desde cada esquina superior", () => {
  const map = createMap(["......", "...##.", "...##.", "......"]);

  assert.equal(map.getSquaresRightTopperedBy({ x: 3, y: 1 }), 1);
  assert.equal(map.getSquaresRightTopperedBy({ x: 4, y: 1 }), 0);
});
test("isThereATree distingue árboles y espacios vacíos", () => {
  const map = createMap(["..#..", ".#..."]);

  assert.equal(map.isThereATree({ x: 2, y: 0 }), true);
  assert.equal(map.isThereATree({ x: 1, y: 1 }), true);
  assert.equal(map.isThereATree({ x: 0, y: 0 }), false);
  assert.equal(map.isThereATree({ x: 5, y: 0 }), false);
  assert.equal(map.isThereATree({ x: 0, y: 2 }), false);
});

test("getTreesRightOf devuelve los árboles posteriores de la misma fila", () => {
  const map = createMap(["..#.#.."]);

  assert.deepEqual(
    map.getTreesAlignedRightOf({ x: 1, y: 0 }),
    [{ x: 2, y: 0 }, { x: 4, y: 0 }],
  );
  assert.deepEqual(map.getTreesAlignedRightOf({ x: 4, y: 0 }), []);
});

test("getTreesRightDownOf devuelve los árboles a la derecha y abajo", () => {
  const map = createMap([
    "...#.....",
    ".........",
    ".#.......",
    ".........",
    "......#..",
    ".........",
    "..#......",
  ]);

  assert.deepEqual(
    map.getTreesRightDownOf({ x: 3, y: 0 }),
    [{ x: 6, y: 4 }],
  );
  assert.deepEqual(
    map.getTreesRightDownOf({ x: 1, y: 2 }),
    [{ x: 6, y: 4 }, { x: 2, y: 6 }],
  );
  assert.deepEqual(map.getTreesRightDownOf({ x: 6, y: 4 }), []);
  assert.deepEqual(map.getTreesRightDownOf({ x: 2, y: 6 }), []);
});

const rotatedSquareLines = ["...#...", ".......", ".#...#.", ".......", "...#..."];

test("areSideOfSquare reconoce los lados de un cuadrado girado", () => {
  const map = createMap(rotatedSquareLines);

  assert.equal(
    map.areSideOfSquare({ x: 3, y: 0 }, { x: 5, y: 2 }),
    true,
  );
});

test("getLevelAndRotatedSquaresTopCorneredBy cuenta cuadrados desde un árbol", () => {
  const map = createMap(rotatedSquareLines);

  assert.equal(
    map.getLevelAndRotatedSquaresTopCorneredBy({ x: 3, y: 0 }),
    1,
  );
  assert.equal(
    map.getLevelAndRotatedSquaresTopCorneredBy({ x: 1, y: 2 }),
    0,
  );
});

test("countLevelAndRotatedSquaresInMap cuenta cuadrados girados", () => {
  const map = createMap(rotatedSquareLines);

  assert.equal(map.countLevelAndRotatedSquaresInMap(), 1);
});

test("areTopSideOfSquare devuelve false si falta una esquina", () => {
  const map = createMap(["#..#.", ".....", ".....", "#...."]);

  assert.equal(
    map.areTopSideOfSquare({ x: 0, y: 0 }, { x: 3, y: 0 }),
    false,
  );
});
