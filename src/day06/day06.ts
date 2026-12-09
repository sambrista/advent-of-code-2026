import { readFileSync } from "node:fs";
import { GridParser } from "./GridParser.js";
import { Node } from "./Node.js";

const filePath = process.argv[2];

if (!filePath) {
  console.error("Por favor, proporciona un archivo como argumento");
  process.exit(1);
}

const fileContent = readFileSync(filePath, "utf-8");
const lines = fileContent.trim().split("\n");

const gridParser = new GridParser();

for (const line of lines) {
  gridParser.parseInstruction(line);
}

console.log(gridParser.locateCenterNode()?.value);

gridParser.assignCoordinates();

const node1 = new Node(1);
const node2 = new Node(2);
const node3 = new Node(3);
node1.coordinates = { x: 47, y: 30 };
node2.coordinates = { x: 29, y: 59 };
node3.coordinates = { x: 56, y: 35 };
gridParser.traslateCoordinates(node1, node2, node3);

console.log(gridParser.getNodeByValue(2026)?.coordinates);
