import { readFileSync } from "node:fs";
import { Mainboard } from "./Mainboard.ts";

const filePath = process.argv[2];

if (!filePath) {
  throw new Error("Indica el archivo de entrada: npm run day09 -- <archivo>");
}

const lines = readFileSync(filePath, "utf-8").split(/\r?\n/).filter((line) => line.length > 0);
const mainboard = new Mainboard(lines);
mainboard.print();
mainboard.recover();
console.log("After recovery:");
mainboard.print();
console.log(`Microseconds to print: ${mainboard.microsecondsToPrint()}`);