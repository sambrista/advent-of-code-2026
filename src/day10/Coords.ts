export type Coords = {
    x: number;
    y: number;
};

export function areCoordsEqual(a: Coords, b: Coords): boolean {
    return a.x === b.x && a.y === b.y;
}