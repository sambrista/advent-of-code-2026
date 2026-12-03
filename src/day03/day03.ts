import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { ForestMap } from "./ForestMap.ts";

const nombreArchivo = process.argv[2];
if (!nombreArchivo) {
  throw new Error("Indica el archivo de entrada: npm run day03 -- <archivo>");
}

const mapa = new ForestMap();
const lineas = createInterface({
  input: createReadStream(nombreArchivo),
  crlfDelay: Infinity,
});

for await (const linea of lineas) {
  mapa.addMapLine(linea);
}

console.log(`Cuadrados: ${mapa.countSquaresInMap()}`);
console.log(`Cuadrados Rotados: ${mapa.countLevelAndRotatedSquaresInMap()}`);