import assert from "node:assert/strict";
import test from "node:test";
import { GridParser } from "./GridParser.ts";

test("GridParser inicializa sin nodos", () => {
  const parser = new GridParser();
  assert.strictEqual(parser.getNodeByValue(1), null);
});

test("getNodeByValue retorna null para valor inexistente", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2");
  
  assert.strictEqual(parser.getNodeByValue(999), null);
});

test("parseInstruction crea un nodo origen si no existe", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2");
  
  const node1 = parser.getNodeByValue(1);
  assert.notStrictEqual(node1, null);
  assert.equal(node1!.value, 1);
});

test("parseInstruction crea nodos conectados si no existen", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2");
  
  const node2 = parser.getNodeByValue(2);
  assert.notStrictEqual(node2, null);
  assert.equal(node2!.value, 2);
});

test("parseInstruction conecta el nodo origen con los nodos conectados", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2");
  
  const node1 = parser.getNodeByValue(1)!;
  assert.equal(node1.countConnections(), 1);
});

test("parseInstruction conecta bidireccional (nodo conectado apunta a origen)", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2");
  
  const node2 = parser.getNodeByValue(2)!;
  assert.equal(node2.countConnections(), 1);
});

test("parseInstruction maneja múltiples nodos conectados (separados por coma)", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2,3,4");
  
  const node1 = parser.getNodeByValue(1)!;
  assert.equal(node1.countConnections(), 3);
});

test("parseInstruction crea todos los nodos conectados", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2,3,4");
  
  assert.notStrictEqual(parser.getNodeByValue(2), null);
  assert.notStrictEqual(parser.getNodeByValue(3), null);
  assert.notStrictEqual(parser.getNodeByValue(4), null);
});

test("parseInstruction maneja nodos reutilizados", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2");
  parser.parseInstruction("2-3");
  
  const node2 = parser.getNodeByValue(2)!;
  assert.equal(node2.countConnections(), 2);
});

test("parseInstruction no crea duplicados de nodos", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2");
  const firstNode2 = parser.getNodeByValue(2);
  
  parser.parseInstruction("3-2");
  const secondNode2 = parser.getNodeByValue(2);
  
  assert.strictEqual(firstNode2, secondNode2);
});

test("parseInstruction maneja valores grandes de nodos", () => {
  const parser = new GridParser();
  parser.parseInstruction("100-200,300");
  
  const node100 = parser.getNodeByValue(100);
  assert.notStrictEqual(node100, null);
  assert.equal(node100!.countConnections(), 2);
});

test("parseInstruction procesa instrucciones secuenciales correctamente", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2");
  parser.parseInstruction("2-3");
  parser.parseInstruction("3-4");
  
  const node1 = parser.getNodeByValue(1)!;
  const node2 = parser.getNodeByValue(2)!;
  const node3 = parser.getNodeByValue(3)!;
  const node4 = parser.getNodeByValue(4)!;
  
  assert.equal(node1.countConnections(), 1);
  assert.equal(node2.countConnections(), 2);
  assert.equal(node3.countConnections(), 2);
  assert.equal(node4.countConnections(), 1);
});

test("parseInstruction con conexiones múltiples desde un nodo", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-2,3,4,5");
  
  const node1 = parser.getNodeByValue(1)!;
  const node2 = parser.getNodeByValue(2)!;
  const node3 = parser.getNodeByValue(3)!;
  const node4 = parser.getNodeByValue(4)!;
  const node5 = parser.getNodeByValue(5)!;
  
  assert.equal(node1.countConnections(), 4);
  assert.equal(node2.countConnections(), 1);
  assert.equal(node3.countConnections(), 1);
  assert.equal(node4.countConnections(), 1);
  assert.equal(node5.countConnections(), 1);
});

test("parseInstruction permite auto-conexión (nodo conectado a sí mismo)", () => {
  const parser = new GridParser();
  parser.parseInstruction("1-1");
  
  const node1 = parser.getNodeByValue(1)!;
  assert.equal(node1.countConnections(), 1);
});

test("getNodeByValue encuentra nodos después de múltiples parseInstruction", () => {
  const parser = new GridParser();
  parser.parseInstruction("10-20,30");
  parser.parseInstruction("20-40");
  
  const node10 = parser.getNodeByValue(10);
  const node20 = parser.getNodeByValue(20);
  const node30 = parser.getNodeByValue(30);
  const node40 = parser.getNodeByValue(40);
  
  assert.notStrictEqual(node10, null);
  assert.notStrictEqual(node20, null);
  assert.notStrictEqual(node30, null);
  assert.notStrictEqual(node40, null);
});


test("crea una rejilla de 3x3 y localiza el nodo 5 como centro", () => {
  const parser = new GridParser();
  for (const instruction of ["1-2,4", "2-3,5", "3-6", "4-5,7", "5-6,8", "6-9", "7-8", "8-9"]) {
    parser.parseInstruction(instruction);
  }

  const expectedConnections = [
    [2, 4], [1, 3, 5], [2, 6],
    [1, 5, 7], [2, 4, 6, 8], [3, 5, 9],
    [4, 8], [5, 7, 9], [6, 8],
  ];

  assert.equal(parser.getSideLength(), 3);
  for (const [index, expected] of expectedConnections.entries()) {
    const node = parser.getNodeByValue(index + 1);
    assert.notStrictEqual(node, null);
    assert.deepEqual(node!.getConnections().map(connection => connection.value).sort((a, b) => a - b), expected);
  }
  assert.strictEqual(parser.locateCenterNode(), parser.getNodeByValue(5));

  parser.assignCoordinates();
  const topLeft = parser.getNodeByValue(1)!;
  assert.deepEqual(topLeft.coordinates, { x: 0, y: 0 });

  const right = topLeft.getConnections().find(node =>
    node.coordinates?.x === 1 && node.coordinates.y === 0
  );
  assert.ok(right, "Un vecino de la esquina superior izquierda debe estar en (1, 0)");

  const topRight = right.getConnections().find(node => node !== topLeft && node.countConnections() === 2);
  assert.ok(topRight, "La primera fila debe terminar en otra esquina");
  assert.deepEqual(topRight.coordinates, { x: 2, y: 0 });
});
