import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { Computer } from "./Computer.ts";
import { ReverseComputer } from "./ReverseComputer.ts";

const filePath = process.argv[2];
if (!filePath) {
  throw new Error("Indica el archivo de entrada: npm run day11 -- <archivo>");
}

const computer = new Computer(2026);
const lines = createInterface({
  input: createReadStream(filePath),
  crlfDelay: Infinity,
});

for await (const line of lines) {
  if (line.trim().length > 0) {
    computer.parseInstruction(line);
  }
}

console.log(computer.getValue());

const reverseComputer = new ReverseComputer(2026);
const reverseLines = createInterface({
  input: createReadStream(filePath),
  crlfDelay: Infinity,
});

const reversedLines: string[] = [];
for await (const line of reverseLines) {
  if (line.trim().length > 0) {
    reversedLines.unshift(line);
  }
}


for (let line of reversedLines) {
  reverseComputer.reverseParseInstruction(line);
}

console.log(reverseComputer.getValues());

for (let value of reverseComputer.getValues()) {
    const testComputer = new Computer(value);
    const testLines = createInterface({
        input: createReadStream(filePath),
        crlfDelay: Infinity,
    });
    for await (const line of testLines) {
        if (line.trim().length > 0) {
            testComputer.parseInstruction(line);
        }
    }
    console.log(`Starting with ${value} results in ${testComputer.getValue()}`);
}