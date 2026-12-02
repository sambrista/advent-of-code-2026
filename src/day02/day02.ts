import { readFileSync } from "node:fs";
import { Robot } from "./Robot.ts";

const nombreArchivo = process.argv[2];
if (!nombreArchivo) {
  throw new Error("Indica el archivo de entrada: npm run day02 -- <archivo>");
}

const programa = readFileSync(nombreArchivo, "utf8").trim();
const robot :Robot = new Robot();
console.log("Part 1 steps:" + robot.run(programa));
console.log("Part 2 steps:" + robot.farRun(programa));
