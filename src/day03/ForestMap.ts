interface Tree {
  x: number;
  y: number;
}

export class ForestMap {
  private theMap: number[][];
  constructor() {
    this.theMap = [];
  }

  addMapLine(mapLine: string): void {
    const row = [...mapLine].map((character) => {
      if (character === ".") {
        return 0;
      }
      if (character === "#") {
        return 1;
      }
      throw new Error(`Carácter no válido en el mapa: ${character}`);
    });

    this.theMap.push(row);
  }
  isThereATree(tree: Tree): boolean {
    const { x, y } = tree;
    if (y >= this.theMap.length || x >= this.theMap[y]!.length) {
      return false
    }
    return this.theMap[y]![x] === 1;
  }

  getTreesAlignedRightOf(tree: Tree): Tree[] {
    const trees: Tree[] = [];
    for (let i = tree.x + 1; i < this.theMap[tree.y]!.length; i++) {
      if (this.isThereATree({x: i, y: tree.y})) {
        trees.push({x: i, y: tree.y});
      }
    }
    return trees;
  }

  getTreesRightDownOf(tree: Tree): Tree[] {
    const trees: Tree[] = [];
    for (let row = tree.y; row < this.theMap.length; row++) {
    for (let i = tree.x + 1; i < this.theMap[row]!.length; i++) {
      if (this.isThereATree({x: i, y: row})) {
        trees.push({x: i, y: row});
      }
    }
  }
    return trees;
  }

  areTopSideOfSquare(topLeftTree: Tree, topRightTree: Tree): boolean {
    const xDistance = topRightTree.x - topLeftTree.x;
    return topLeftTree.y === topRightTree.y &&
        topLeftTree.x < topRightTree.x && 
        this.isThereATree(topLeftTree) &&
        this.isThereATree(topRightTree) && 
        this.isThereATree({x: topLeftTree.x, y: topLeftTree.y + xDistance}) &&
        this.isThereATree({x: topLeftTree.x + xDistance, y: topLeftTree.y + xDistance});
    
  }

  areSideOfSquare(leftTree: Tree, rightTree: Tree): boolean {
    const yDistance = rightTree.y - leftTree.y;
    const xDistance = rightTree.x - leftTree.x;
    return leftTree.x < rightTree.x &&
           leftTree.y <= rightTree.y &&
           this.isThereATree({x: leftTree.x-yDistance, y: leftTree.y + xDistance}) &&
           this.isThereATree({x: rightTree.x-yDistance, y: rightTree.y + xDistance})
  }
  getSquaresRightTopperedBy(tree: Tree): number {
    let count = 0;
    const rightTrees = this.getTreesAlignedRightOf(tree);
    for (const rightTree of rightTrees) {
      if (this.areTopSideOfSquare(tree, rightTree)) {
        count++;
      }
    }   
    return count;
  }

  getLevelAndRotatedSquaresTopCorneredBy(tree: Tree): number {
    let count = 0;
    const rightTrees = this.getTreesRightDownOf(tree);
    for (const rightTree of rightTrees) {
      if (this.areSideOfSquare(tree, rightTree)) {
        count++;
      }
    }   
    return count;
  }
  countSquaresInMap(): number {
    let count = 0;
    for (let y = 0; y < this.theMap.length-1; y++) {
      for (let x = 0; x < this.theMap[y]!.length; x++) {
        if (this.isThereATree({x, y})) {
          count += this.getSquaresRightTopperedBy({x, y});
        }
      }
    }
    return count;
  }

  countLevelAndRotatedSquaresInMap(): number {
    let count = 0;
    for (let y = 0; y < this.theMap.length-1; y++) {
      for (let x = 0; x < this.theMap[y]!.length; x++) {
        if (this.isThereATree({x, y})) {
          count += this.getLevelAndRotatedSquaresTopCorneredBy({x, y});
        }
      }
    }
    return count;

  }
}