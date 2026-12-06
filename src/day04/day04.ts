import * as fs from "node:fs";
import { Barcode } from "./Barcode.ts";

const nombreArchivo = process.argv[2];
if (!nombreArchivo) {
  throw new Error("Indica el archivo de entrada: npm run day04 -- <archivo>");
}

const contenido = fs.readFileSync(nombreArchivo, "utf-8");
const lineas = contenido.split(/\r?\n/);

let suma = 0;
for await (const linea of lineas) {
  suma += new Barcode(linea).calculateShortestSequenceLength();
}

console.log(suma);

const totalBarcode = new Barcode(lineas.join(""));

console.log("Total Barcode:", totalBarcode.calculateShortestSequenceLength());