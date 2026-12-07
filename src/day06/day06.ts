import { readFileSync } from "node:fs";
import { GridParser } from "./GridParser.js";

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
