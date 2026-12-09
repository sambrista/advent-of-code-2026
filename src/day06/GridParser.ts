import { Node } from "./Node.js";

export class GridParser {
  private _nodes: Node[];
  private topLeftNode: Node | null = null;

  constructor() {
    this._nodes = [];
  }

  getNodeByValue(value: number): Node | null {
    return this._nodes.find((node) => node.value === value) || null;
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

  assignTopLeftNode(): void {
    this.topLeftNode = this.locateCornerNode();
  }

  locateCornerNode(): Node | null {
    let cornerNode: Node | null = null;
    for (let i = 0; i < this._nodes.length && cornerNode === null; i++) {
      if (this._nodes[i]!.countConnections() === 2) {
        cornerNode = this._nodes[i]!;
      }
    }
    return cornerNode;
  }

  locateCenterNode(): Node | null {
    if (!this.topLeftNode) {
      this.assignTopLeftNode();
    }
    let originNode: Node = this.topLeftNode!;
    let [downNode, rightNode] = originNode!.getConnections();
    let centerNode: Node | null = downNode!
      .getCommonConnections(rightNode!)
      .filter((node) => node.value !== originNode.value)[0]!;
    for (let i = 2; i < Math.ceil(this.getSideLength() / 2); i++) {
      originNode = centerNode!;
      let [newDownNode, newRightNode] = originNode!
        .getConnections()
        .filter(
          (node) =>
            node.value !== downNode!.value && node.value !== rightNode!.value,
        ) as [Node, Node];
      downNode = newDownNode;
      rightNode = newRightNode;
      centerNode = downNode!
        .getCommonConnections(rightNode!)
        .filter((node) => node.value !== originNode.value)[0]!;
    }
    return centerNode;
  }

  assignCoordinates(): void {
    if (!this.topLeftNode) {
      this.assignTopLeftNode();
    }
    let originNode: Node = this.topLeftNode!;
    let leftNode: Node | null = null;
    originNode.coordinates = { x: 0, y: 0 };
    let [downNode, rightNode] = originNode!.getConnections();
    leftNode = originNode;

    // First row
    while (rightNode!.countConnections() !== 2) {
      rightNode!.coordinates = {
        x: leftNode!.coordinates!.x + 1,
        y: leftNode!.coordinates!.y,
      };
      const nextNode = rightNode!
        .getConnections()
        .find(
          (node) => node.countConnections() !== 4 && node.coordinates === null,
        );
      leftNode = rightNode!;
      rightNode = nextNode;
    }
    rightNode!.coordinates = { x: this.getSideLength() - 1, y: 0 };
    downNode!.coordinates = { x: 0, y: 1 };

    //Middle
    for (let i = 1; i < this.getSideLength() - 1; i++) {
      originNode = downNode!;
      leftNode = downNode!;
      rightNode = downNode!
        .getConnections()
        .find(
          (node) =>
            node.coordinates === null &&
            node
              .getConnections()
              .filter((connection) => connection.coordinates !== null)
              .length === 2,
        )!;

      while (rightNode!.countConnections() !== 3) {
        rightNode!.coordinates = {
          x: leftNode!.coordinates!.x + 1,
          y: leftNode!.coordinates!.y,
        };
        leftNode = rightNode!;
        rightNode = leftNode!
          .getConnections()
          .find(
            (node) =>
              node.coordinates === null &&
              node
                .getConnections()
                .filter((connection) => connection.coordinates !== null)
                .length === 2,
          )!;
        if (rightNode == null) {
            rightNode = leftNode!
          .getConnections()
          .find(
            (node) =>
              node.coordinates === null &&
              node
                .getConnections().length === 3
          )!;
        }
      }

      rightNode!.coordinates = {
        x: this.getSideLength() - 1,
        y: leftNode!.coordinates!.y,
      };
      downNode = originNode!
        .getConnections()
        .find((node) => node.coordinates === null)!;
      downNode!.coordinates = { x: 0, y: leftNode!.coordinates!.y + 1 };
    }
    // Last Row
    rightNode = downNode!.getConnections().find((node) => node.coordinates === null)!;
    leftNode = downNode!;
    while (rightNode !== null && rightNode !== undefined) {
        rightNode!.coordinates = {
          x: leftNode!.coordinates!.x + 1,
          y: leftNode!.coordinates!.y,
        };
        leftNode = rightNode!;
        rightNode = rightNode!.getConnections().find((node) => node.coordinates === null)!;
    }
  }

  traslateCoordinates(node1 : Node, node2 : Node, node3: Node) : void {
    const gridNode1 = this.getNodeByValue(node1.value);
    const gridNode2 = this.getNodeByValue(node2.value);
    const gridNode3 = this.getNodeByValue(node3.value);
    const source1 = gridNode1?.coordinates;
    const source2 = gridNode2?.coordinates;
    const source3 = gridNode3?.coordinates;
    const target1 = node1.coordinates;
    const target2 = node2.coordinates;
    const target3 = node3.coordinates;

    if (!source1 || !source2 || !source3 || !target1 || !target2 || !target3) {
      throw new Error("Los tres nodos deben existir y tener coordenadas asignadas.");
    }

    const { x: x1, y: y1 } = source1;
    const { x: x2, y: y2 } = source2;
    const { x: x3, y: y3 } = source3;
    const { x: X1, y: Y1 } = target1;
    const { x: X2, y: Y2 } = target2;
    const { x: X3, y: Y3 } = target3;
    const D = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1);

    if (D === 0) {
      throw new Error("Las coordenadas de los nodos de referencia no pueden ser colineales.");
    }

    const a = ((X2 - X1) * (y3 - y1) - (X3 - X1) * (y2 - y1)) / D;
    const b = ((x2 - x1) * (X3 - X1) - (x3 - x1) * (X2 - X1)) / D;
    const c = X1 - a * x1 - b * y1;
    const d = ((Y2 - Y1) * (y3 - y1) - (Y3 - Y1) * (y2 - y1)) / D;
    const e = ((x2 - x1) * (Y3 - Y1) - (x3 - x1) * (Y2 - Y1)) / D;
    const f = Y1 - d * x1 - e * y1;

    for (const node of this._nodes) {
      if (!node.coordinates) {
        throw new Error(`El nodo ${node.value} no tiene coordenadas asignadas.`);
      }

      const { x, y } = node.coordinates;
      node.coordinates = {
        x: a * x + b * y + c,
        y: d * x + e * y + f,
      };
    }
  }
}
