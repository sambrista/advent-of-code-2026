import { Node } from "./Node.js";

export class GridParser {
    private _nodes: Node[];

    constructor() {
        this._nodes = [];
    }

    getNodeByValue(value: number): Node | null {
        return this._nodes.find(node => node.value === value) || null;
    }

    parseInstruction(instruction: string): void {
        const [nodeAValue, connectedNodes] = instruction.split("-");
        let originNode = this.getNodeByValue(parseInt(nodeAValue!, 10));
        if (!originNode) {
            originNode = new Node(parseInt(nodeAValue!, 10));
            this._nodes.push(originNode);
        }
        const connectedNodeValues = connectedNodes!.split(",");
        for (const connectedNodeValue of connectedNodeValues) {
            let connectedNode = this.getNodeByValue(parseInt(connectedNodeValue, 10));
            if (!connectedNode) {
                connectedNode = new Node(parseInt(connectedNodeValue, 10));
                this._nodes.push(connectedNode);
            }

            originNode.addConnectionIfNotExists(connectedNode);
            connectedNode.addConnectionIfNotExists(originNode);
        }
    }

    getSideLength(): number {
        return Math.sqrt(this._nodes.length);
    }

    locateCornerNode(): Node | null {
        let cornerNode: Node | null = null;
        for (let i=0; i < this._nodes.length && cornerNode === null; i++) {
                if (this._nodes[i]!.countConnections() === 2) {
                cornerNode = this._nodes[i]!;
            }
        }
        return cornerNode;
    }

    locateCenterNode(): Node | null {
        let originNode: Node = this.locateCornerNode()!;
        let [downNode, rightNode] = originNode!.getConnections();
        let centerNode: Node | null = downNode!.getCommonConnections(rightNode!).filter(node => node.value !== originNode.value)[0]!;
        for (let i=2; i < Math.ceil(this.getSideLength()/2); i++) {
            originNode = centerNode!;
            let [newDownNode, newRightNode] = originNode!.getConnections().filter(node => node.value !== downNode!.value && node.value !== rightNode!.value) as [Node, Node];
            downNode = newDownNode;
            rightNode = newRightNode;
            centerNode = downNode!.getCommonConnections(rightNode!).filter(node => node.value !== originNode.value)[0]!;
        }
        return centerNode;
    }

    assignCoordinates(): void {
        let originNode: Node = this.locateCornerNode()!;
        let leftNode: Node | null = null;
        originNode.coordinates = { x: 0, y: 0 };
        let [downNode, rightNode] = originNode!.getConnections();
        leftNode = originNode;
        /*
        // First row
        while (rightNode!.countConnections() !== 2) {
            rightNode!.coordinates = { x: leftNode!.coordinates!.x + 1, y: leftNode!.coordinates!.y };
            const nextNode = rightNode!.getConnections().find(node => 
                node.countConnections() !== 4 && node.coordinates === null
            );
            leftNode = rightNode!;
            rightNode = nextNode;
        }
        downNode!.coordinates = { x: 0, y: 1 };
        Obtener nodo de derecha (4 vecinos)
        Obtener nodo de abajo (3 vecinos, sin coords)
        Bucle hacia la derecha (2 vecinos con coords)

        Luego: última fila
        */
    }
}