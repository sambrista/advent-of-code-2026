export class Node {
    private _value: number;
    private connections: Node[];
    private _coordinates: { x: number; y: number } | null = null;

    constructor(value: number) {
        this._value = value;
        this.connections = [];
    }

    get value(): number {
        return this._value;
    }

    get coordinates(): { x: number; y: number } | null {
        return this._coordinates;
    }

    set coordinates(coords: { x: number; y: number } | null) {
        this._coordinates = coords;
    }

    addConnectionIfNotExists(node: Node): void {
        if (!this.connections.includes(node)) {
            this.connections.push(node);
        }
    }

    countConnections(): number {
        return this.connections.length;
    }

    getConnections(): Node[] {
        return this.connections;
    }

    getCommonConnections(otherNode: Node): Node[] {
        return this.connections.filter(connection => otherNode.connections.includes(connection));
    }
}