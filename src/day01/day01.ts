import { readFileSync } from "node:fs";

const nombreArchivo = process.argv[2];
if (!nombreArchivo) {
  throw new Error("Indica el archivo de entrada: npm run day01 -- <archivo>");
}

const contenido = readFileSync(nombreArchivo, "utf8");
const apariciones = Array.from({ length: 1000 }, (_, id) => ({ id, cantidad: 0 }));
const lineas = contenido.split(/\r?\n/);
if (lineas.at(-1) === "") lineas.pop();

for (const linea of lineas) {
  const aparicion = apariciones[Number(linea)];
  if (!aparicion) {
    throw new Error(`ID fuera de rango: ${linea}`);
  }
  aparicion.cantidad++;
}

apariciones.sort((a, b) => b.cantidad - a.cantidad);
mostrarTres(apariciones);

const menores = apariciones.filter(({ cantidad }) => cantidad > 0);
if (menores.length < 3) {
  throw new Error("Hay menos de tres ID con apariciones");
}
menores.sort((a, b) => a.cantidad - b.cantidad);

console.log("ID menos frecuentes:");
mostrarTres(menores);

function mostrarTres(apariciones: { id: number; cantidad: number }[]) {
  let producto = 1;
  for (const { id, cantidad } of apariciones.slice(0, 3)) {
    console.log(`${String(id).padStart(3, "0")}: ${cantidad} apariciones`);
    producto *= id;
  }
  console.log(`Producto de los ID: ${producto}`);
}
