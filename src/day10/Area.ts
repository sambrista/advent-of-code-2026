import { areCoordsEqual, type Coords } from "./Coords.ts";
import type { MapElement } from "./MapElement.ts";
import {Node} from "./Node.ts";

export class Area {
    private _map: MapElement[][];
    robotNode : Node | null = null;
    nodes: Node[] = [];
    constructor(map: MapElement[][]) {
        this._map = map;
        this.setRobotNode();
        this.createGraph();
    }

    getElementAt(coords: Coords): MapElement | null {
        if (coords.y >= 0 && coords.y < this._map.length && coords.x >= 0 && coords.x < this._map[coords.y]!.length) {
            return this._map[coords.y]![coords.x]!;
        }
        return null;
    }

    getAvailableMovesFrom(position: Coords): Coords[] {
        const moves: Coords[] = [];
        const possibleMoves: Coords[] = [
            { x: position.x, y: position.y-1 }, // Up
            { x: position.x, y: position.y+1 },  // Down
            { x: position.x-1, y: position.y }, // Left
            { x: position.x+1, y: position.y }   // Right
        ];

        for (const possibleMove of possibleMoves) {
            if (this.getElementAt(possibleMove) !== null && this.getElementAt(possibleMove) !== "#" && this.getElementAt(possibleMove) !== "@") {
                moves.push(possibleMove);
            }
        }
        return moves;
    }

    setRobotNode() {
        const robotCoords = this.locateRobot();
        if (robotCoords) {
            this.robotNode = new Node(robotCoords.coords, "@");
            this.nodes.push(this.robotNode);
        }
    }

    createGraph() {
        const pendingPositions : {originNode:Node, coords: Coords}[] = [];
        if (this.robotNode) {
            for (const move of this.getAvailableMovesFrom(this.robotNode.coords).filter(coords => !areCoordsEqual(coords, this.robotNode!.coords))) {
                pendingPositions.push({originNode: this.robotNode, coords: move});
            }
        }
        while (pendingPositions.length > 0) {
            const {originNode, coords} = pendingPositions.shift()!;
            const element = this.getElementAt(coords);
            if (element !== null) {
                const newNode = new Node(coords, element, originNode);
                this.nodes.push(newNode);
                originNode.addNextNode(newNode);
                for (const move of this.getAvailableMovesFrom(newNode.coords).filter(coords => this.getNodeAt(coords) === null && pendingPositions.every(p => !areCoordsEqual(p.coords, coords)) && !areCoordsEqual(coords, newNode.coords))) {
                    pendingPositions.push({originNode: newNode, coords: move});
                }
            }
        }   
    }

    getNodeAt(coords: Coords): Node | null {
        if (!this.robotNode) {
            return null;
        }
        return this.nodes.find(node => areCoordsEqual(node.coords, coords)) || null;    
    }

    findShelterNode(): Node | null {
        const shelterCoords = this.locateShelter();
        if (shelterCoords) {
            return this.getNodeAt(shelterCoords.coords);
        }
        return null;
    }

    print(): void {
        console.log(this._map.map(row => row.join("")).join("\n"));
    }

    locateRobot(): { coords: Coords } | null {
        for (let y = 0; y < this._map.length; y++) {
            for (let x = 0; x < this._map[y]!.length; x++) {
                if (this._map[y]![x] === "@") {
                    return { coords: { x, y } };
                }
            }
        }
        return null;
    }
    
    locateShelter(): { coords: Coords } | null {
        for (let y = 0; y < this._map.length; y++) {
            for (let x = 0; x < this._map[y]!.length; x++) {
                if (this._map[y]![x] === "S") {
                    return { coords: { x, y } };
                }
            }
        }
        return null;
    }

    getDistanceToShelter(): number | null {
        const shelterNode = this.findShelterNode();
        if (shelterNode) {
            return shelterNode.distance;
        }
        return null;
    }
}