import { readFileSync } from "node:fs";
import { PasswordGenerator } from "./passwordGenerator.ts";

const filePath = process.argv[2];

if (!filePath) {
  throw new Error("Indica el archivo de entrada: npm run day08 -- <archivo>");
}

const fileContent = readFileSync(filePath, "utf-8");
const match = fileContent.match(
  /^\s*Seed:\s*(\S+)\s*\r?\n\s*Password start:\s*(\d+)\s*\r?\n\s*Password length:\s*(\d+)\s*$/,
);

if (!match) {
  throw new Error(
    "Formato de entrada no válido. Se esperaba Seed, Password start y Password length.",
  );
}

const [, seed, passwordStartText, passwordLengthText] = match;
const passwordStart = Number(passwordStartText);
const passwordLength = Number(passwordLengthText);

if (
  !seed ||
  !Number.isSafeInteger(passwordStart) ||
  passwordStart < 1 ||
  !Number.isSafeInteger(passwordLength) ||
  passwordLength < 1 ||
  !Number.isSafeInteger(passwordStart + passwordLength - 1)
) {
  throw new Error("El inicio y la longitud deben ser enteros positivos seguros.");
}

const generator = new PasswordGenerator(seed, passwordLength, passwordStart);
console.log(generator.getPassword());