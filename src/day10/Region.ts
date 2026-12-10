import { Area } from "./Area.ts";
import type { MapElement } from "./MapElement.ts";

export class Region {
    private _map: MapElement[][];
    private _areas: Area[];
    constructor(map: MapElement[][]) {
        this._map = map;
        this._areas = [];
        this.extractAreas();
    }

    print(): void {
        console.log(this._map.map(row => row.join("")).join("\n"));
    }

    printAreas(): void {
        for (const area of this._areas) {
            area.print();
            console.log("");
        }
    }

    extractAreas() :void {
        const dividers = this.locateAreaDividers();
        for (let i = 0; i < dividers.length-1; i++) {
            this._areas.push(this.extractArea(dividers[i]!, dividers[i+1]!));
        }

    }

    extractArea(startX: number, endX: number) : Area {
        const areaMap: MapElement[][] = [];
        for (let y = 0; y < this._map.length; y++) {
            const row: MapElement[] = [];
            for (let x = startX; x <= endX; x++) {
                row.push(this._map[y]![x]!);
            }
            areaMap.push(row);
        }
        return new Area(areaMap);
    }

    private locateAreaDividers() : number[] {
        const positions = [];
        if (this._map.length > 0 && this._map[0] && this._map[0]!.length > 0) {
        for (let x = 0; x < this._map[0].length; x++) {
            let hashCount = 0;
            for (let y = 0; y < this._map.length; y++) {
                if (this._map[y]![x] === "#") {
                    hashCount++;
                }
            }
            if (hashCount === this._map.length) {
                positions.push(x);
            }
        }
        }
        return positions;
    }

    getDistancesToShelters(): (number | null)[] {
        return this._areas.map(area => area.getDistanceToShelter());
    }

    fewerInstructionsRequiredToShelterRobots(): number | null {
        return this.getDistancesToShelters().reduce((acc, distance) => acc! + distance!, 0);  
    }
}