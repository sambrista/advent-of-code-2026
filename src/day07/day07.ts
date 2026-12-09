import { readFileSync } from "node:fs";
import { LocationSet } from "./LocationSet.js";

const filePath = process.argv[2];

if (!filePath) {
  throw new Error("Indica el archivo de entrada: npm run day07 -- <archivo>");
}

const instructions = readFileSync(filePath, "utf-8")
  .split(/\r?\n/)
  .filter((line) => line.length > 0);

const locationSet = new LocationSet();
locationSet.parseInstructions(instructions);

const shovelLocation = locationSet.getLocationByTag("SHOVEL");
if (!shovelLocation) {
  throw new Error('No se encontró la location con tag "SHOVEL".');
}


console.log(shovelLocation.x, shovelLocation.y);
const xLocation = locationSet.getLocationByTag("X");
if (!xLocation) {
  throw new Error('No se encontró la location con tag "X".');
}

console.log(xLocation.x, xLocation.y);