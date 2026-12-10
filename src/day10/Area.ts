export class Area {
    private _map: string[][];
    constructor(map: string[][]) {
        this._map = map;
    }

    print(): void {
        console.log(this._map.map(row => row.join("")).join("\n"));
    }
}