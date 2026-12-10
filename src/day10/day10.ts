import { readFileSync } from "node:fs";
import { Region } from "./Region.ts";
import type { MapElement } from "./MapElement.ts";

const filePath = process.argv[2];
if (!filePath) {
    throw new Error("Indica el archivo de entrada: npm run day10 -- <archivo>");
}

const regions: Region[] = [];
let map: MapElement[][] = [];

for (const line of readFileSync(filePath, "utf-8").split(/\r?\n/)) {
    if (line.trim().length === 0) {
        if (map.length > 0) {
            regions.push(new Region(map));
            map = [];
        }
        continue;
    }

    const row: MapElement[] = [];
    for (const element of line) {
        if (element !== "#" && element !== "@" && element !== "S" && element !== ".") {
            throw new Error(`Elemento de mapa no válido: ${element}`);
        }
        row.push(element);
    }
    map.push(row);
}

if (map.length > 0) {
    regions.push(new Region(map));
}
if (regions.length === 0) {
    throw new Error("El archivo de entrada no contiene mapas");
}

for (const region of regions) {
    region.printAreas();
    console.log(region.fewerInstructionsRequiredToShelterRobots());
}
console.log(regions.reduce((acc, region) => acc * region.fewerInstructionsRequiredToShelterRobots()!, 1));