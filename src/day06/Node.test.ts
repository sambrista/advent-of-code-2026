import assert from "node:assert/strict";
import test from "node:test";
import { Node } from "./Node.ts";

test("countConnections retorna 0 para un nodo sin conexiones", () => {
  const node = new Node(1);
  assert.equal(node.countConnections(), 0);
});

test("addConnectionIfNotExists agrega una nueva conexión", () => {
  const node1 = new Node(1);
  const node2 = new Node(2);
  
  node1.addConnectionIfNotExists(node2);
  assert.equal(node1.countConnections(), 1);
});

test("addConnectionIfNotExists no agrega conexiones duplicadas", () => {
  const node1 = new Node(1);
  const node2 = new Node(2);
  
  node1.addConnectionIfNotExists(node2);
  node1.addConnectionIfNotExists(node2);
  
  assert.equal(node1.countConnections(), 1);
});

test("addConnectionIfNotExists agrega múltiples conexiones diferentes", () => {
  const node1 = new Node(1);
  const node2 = new Node(2);
  const node3 = new Node(3);
  const node4 = new Node(4);
  
  node1.addConnectionIfNotExists(node2);
  node1.addConnectionIfNotExists(node3);
  node1.addConnectionIfNotExists(node4);
  
  assert.equal(node1.countConnections(), 3);
});

test("addConnectionIfNotExists permite conexión a sí mismo", () => {
  const node = new Node(1);
  
  node.addConnectionIfNotExists(node);
  assert.equal(node.countConnections(), 1);
});

test("Node mantiene su valor después de agregar conexiones", () => {
  const node1 = new Node(42);
  const node2 = new Node(100);
  
  node1.addConnectionIfNotExists(node2);
  
  assert.equal(node1.value, 42);
  assert.equal(node2.value, 100);
});
