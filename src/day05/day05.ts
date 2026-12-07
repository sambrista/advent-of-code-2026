import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { FancyMicrowave } from "./FancyMicrowave.ts";

const nombreArchivo = process.argv[2];
if (!nombreArchivo) {
  throw new Error("Indica el archivo de entrada: npm run day05 -- <archivo>");
}

const lineas = createInterface({
  input: createReadStream(nombreArchivo),
  crlfDelay: Infinity,
});

let primeraLinea: string | undefined;
for await (const linea of lineas) {
  primeraLinea = linea;
  break;
}

if (primeraLinea === undefined) {
  throw new Error("El archivo de entrada está vacío");
}

const microwaveButtons = primeraLinea.split(" ");
const resultados: number[] = [];
const microwave = new FancyMicrowave();

for (let i = 0; i < microwaveButtons.length; i++) {
  let resultado = microwave.operate(microwaveButtons[i]!);
  if (!resultados.includes(resultado)) {
    resultados.push(resultado);
  }
  for (let j = 0; j < microwaveButtons.length; j++) {
    let resultado = microwave.operate(
      microwaveButtons[i]! + microwaveButtons[j]!,
    );
    if (!resultados.includes(resultado)) {
      resultados.push(resultado);
    }
    for (let k = 0; k < microwaveButtons.length; k++) {
      let resultado = microwave.operate(
        microwaveButtons[i]! + microwaveButtons[j]! + microwaveButtons[k]!,
      );
      if (!resultados.includes(resultado)) {
        resultados.push(resultado);
      }
    }
  }
}

console.log(resultados.reduce((acc, curr) => acc + curr, 0));

// Part 2

const exploredValues: number[] = [];

const pendingInstructions: string[] = [];

for (let button of microwaveButtons) {
  const result = microwave.operate(button);
  if (!exploredValues.includes(result) && result > 0 && result < 10000) {
    exploredValues.push(result);
    pendingInstructions.push(button);
  }
}

while (pendingInstructions.length > 0) {
  const instruction = pendingInstructions.shift()!;
  for (let i = 0; i < microwaveButtons.length; i++) {
    const newInstruction = instruction + microwaveButtons[i]!;
    const result = microwave.operate(newInstruction);
    if (!exploredValues.includes(result) && result > 0 && result < 10000) {
      exploredValues.push(result);
      pendingInstructions.push(newInstruction);
    }
  }
}

console.log(exploredValues.reduce((acc, curr) => acc + curr, 0));
