import {
  Trace,
  type Direction,
  type PipeCharacter,
} from "./Trace.js";

type Neighbors = Record<Direction, Trace | null>;

type Shape = {
  character: PipeCharacter;
  connections: readonly [Direction, Direction];
};

type Corner = Shape & {
  blocked: readonly [Direction, Direction];
};

const CORNERS: readonly Corner[] = [
  {
    character: "F",
    connections: ["right", "down"],
    blocked: ["left", "up"],
  },
  {
    character: "L",
    connections: ["right", "up"],
    blocked: ["left", "down"],
  },
  {
    character: "7",
    connections: ["left", "down"],
    blocked: ["right", "up"],
  },
  {
    character: "J",
    connections: ["left", "up"],
    blocked: ["right", "down"],
  },
];

const STRAIGHTS: readonly Shape[] = [
  { character: "|", connections: ["up", "down"] },
  { character: "-", connections: ["left", "right"] },
];

const OPPOSITE: Record<Direction, Direction> = {
  left: "right",
  right: "left",
  up: "down",
  down: "up",
};

export class Mainboard {
  readonly traces: Trace[][];
  readonly width: number;
  readonly height: number;

  constructor(lines: string[]) {
    this.width = lines[0]?.length ?? 0;
    if (lines.some((line) => line.length !== this.width)) {
      throw new Error("Todas las filas del tablero deben tener la misma anchura.");
    }

    this.traces = lines.map((line) =>
      [...line].map((character) => new Trace(character)),
    );
    this.height = lines.length;
  }

  print(): void {
    console.log(
      this.traces
        .map((row) => row.map((trace) => trace.character).join(""))
        .join("\n"),
    );
  }

  guessTrace(neighbors: Neighbors): PipeCharacter | undefined {
    const boundaryCorner = CORNERS.find(({ blocked }) =>
      blocked.every((direction) => neighbors[direction] === null),
    );
    if (boundaryCorner) {
      return boundaryCorner.character;
    }

    const connectedShape = [...CORNERS, ...STRAIGHTS].find((shape) =>
      this.hasConnections(neighbors, shape.connections),
    );
    if (connectedShape) {
      return connectedShape.character;
    }

    if (this.areBlocked(neighbors, ["left", "right"])) {
      return "|";
    }
    if (this.areBlocked(neighbors, ["up", "down"])) {
      return "-";
    }

    const inferredCorner = CORNERS.find(
      (corner) =>
        this.areBlocked(neighbors, corner.blocked) &&
        this.canCompleteCorner(neighbors, corner.connections),
    );
    return inferredCorner?.character;
  }

  recover(): void {
    let recoveredAnyTrace: boolean;
    do {
      recoveredAnyTrace = false;
      for (let y = 0; y < this.height; y++) {
        for (let x = 0; x < this.width; x++) {
          const trace = this.traces[y]![x]!;
          if (!trace.isWritable()) {
            continue;
          }

          const guessedCharacter = this.guessTrace(this.getNeighbors(x, y));
          if (guessedCharacter !== undefined) {
            trace.character = guessedCharacter;
            recoveredAnyTrace = true;
          }
        }
      }
    } while (recoveredAnyTrace);
  }

  microsecondsToPrint(): number {
    let totalMicroseconds = 0;
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const trace = this.traces[y]![x]!;
        totalMicroseconds += trace.getMicroseconds() * (1 + 1000 * x + y);
      }
    }
    return totalMicroseconds;
  }

  private getNeighbors(x: number, y: number): Neighbors {
    return {
      left: x > 0 ? this.traces[y]![x - 1]! : null,
      right: x < this.width - 1 ? this.traces[y]![x + 1]! : null,
      up: y > 0 ? this.traces[y - 1]![x]! : null,
      down: y < this.height - 1 ? this.traces[y + 1]![x]! : null,
    };
  }

  private hasConnections(
    neighbors: Neighbors,
    directions: readonly [Direction, Direction],
  ): boolean {
    return directions.every((direction) =>
      this.isConnected(neighbors[direction], OPPOSITE[direction]),
    );
  }

  private isConnected(
    trace: Trace | null,
    direction: Direction,
  ): boolean {
    return trace?.connection(direction) === true;
  }

  private isBlocked(trace: Trace | null, direction: Direction): boolean {
    return trace === null || trace.connection(OPPOSITE[direction]) === false;
  }

  private areBlocked(
    neighbors: Neighbors,
    directions: readonly [Direction, Direction],
  ): boolean {
    return directions.every((direction) =>
      this.isBlocked(neighbors[direction], direction),
    );
  }

  private canCompleteCorner(
    neighbors: Neighbors,
    directions: readonly [Direction, Direction],
  ): boolean {
    const [firstDirection, secondDirection] = directions;
    const firstTrace = neighbors[firstDirection];
    const secondTrace = neighbors[secondDirection];
    return (
      this.canSupplyConnection(firstTrace, OPPOSITE[firstDirection]) &&
      this.canSupplyConnection(secondTrace, OPPOSITE[secondDirection]) &&
      (firstTrace?.isWritable() === true ||
        secondTrace?.isWritable() === true)
    );
  }

  private canSupplyConnection(
    trace: Trace | null,
    direction: Direction,
  ): boolean {
    return (
      trace !== null &&
      (trace.isWritable() || this.isConnected(trace, direction))
    );
  }
}
