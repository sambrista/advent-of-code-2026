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

test("locateCenterNode retorna el nodo 6 como centro del grafo", () => {
  const parser = new GridParser();
  parser.parseInstruction("7-8");
  parser.parseInstruction("6-9,8");
  parser.parseInstruction("1-4,6");
  parser.parseInstruction("5-7,6,2");
  parser.parseInstruction("9-2,4");
  parser.parseInstruction("3-1");
  parser.parseInstruction("8-3");
  
  const centerNode = parser.locateCenterNode();
  assert.notStrictEqual(centerNode, null);
  assert.equal(centerNode!.value, 6);
});
