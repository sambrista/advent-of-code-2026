export type Direction = "left" | "right" | "up" | "down";
export type PipeCharacter = "|" | "-" | "F" | "7" | "L" | "J";

const PIPE_CONNECTIONS: Record<string, readonly Direction[] | undefined> = {
  "|": ["up", "down"],
  "-": ["left", "right"],
  F: ["right", "down"],
  "7": ["left", "down"],
  L: ["right", "up"],
  J: ["left", "up"],
};

const PRINT_MICROSECONDS: Record<string, number | undefined> = {
  "|": 2,
  "-": 3,
  F: 5,
  "7": 7,
  L: 11,
  J: 13,
};

export class Trace {
  character: string;

  constructor(character: string) {
    this.character = character;
  }

  isWritable(): boolean {
    return this.character === ".";
  }

  connection(direction: Direction): boolean | undefined {
    if (this.isWritable()) {
      return undefined;
    }
    return PIPE_CONNECTIONS[this.character]?.includes(direction) ?? false;
  }

  getMicroseconds(): number {
    return PRINT_MICROSECONDS[this.character] ?? 0;
  }
}