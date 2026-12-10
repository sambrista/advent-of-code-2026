import type { Coords } from "./Coords.ts";
import type { MapElement } from "./MapElement.ts";

export class Node {
    coords: Coords;
    element: MapElement;
    parent: Node | null;
    nextNodes: Node[];
    distance: number;

    constructor(coords: Coords, element: MapElement, parent: Node | null = null) {
        this.coords = coords;
        this.element = element;
        this.parent = parent;
        this.nextNodes = [];
        this.distance = (parent ? parent.distance + 1 : 0);
    }

    addNextNode(node: Node): void {
        this.nextNodes.push(node);
    }
}