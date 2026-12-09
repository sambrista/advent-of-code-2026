import { Trace } from "./Trace.js";

export class Mainboard {
  traces: Trace[][];
  width: number;
  height: number;

  constructor(lines: string[]) {
    this.traces = lines.map((line) =>
      [...line].map((character) => new Trace(character)),
    );
    this.width = lines[0]?.length || 0;
    this.height = lines.length;
  }

  print(): void {
    console.log(
      this.traces
        .map((row) => row.map((trace) => trace.character).join(""))
        .join("\n"),
    );
  }

  guessTrace(
    leftTrace: Trace | null | undefined,
    rightTrace: Trace | null | undefined,
    upTrace: Trace | null | undefined,
    downTrace: Trace | null | undefined,
  ): string | undefined {
    // Corners
    if (leftTrace === null && upTrace === null) {
      return "F";
    } else if (leftTrace === null && downTrace === null) {
      return "L";
    } else if (rightTrace === null && upTrace === null) {
      return "7";
    } else if (rightTrace === null && downTrace === null) {
      return "J";
    } else if ((leftTrace === null || leftTrace!.canConnectRight() == false) && (upTrace === null || upTrace!.canConnectDown() == false) && (rightTrace !== null && rightTrace!.canConnectLeft() === true) && (downTrace !== null && downTrace!.canConnectUp() === true)) {
      return "F";
    } else if ((leftTrace === null || leftTrace!.canConnectRight() == false) && (downTrace === null || downTrace!.canConnectUp() == false) && (rightTrace !== null && rightTrace!.canConnectLeft() === true) && (upTrace !== null && upTrace!.canConnectDown() === true)) {
      return "L";
    } else if ((rightTrace === null || rightTrace!.canConnectLeft() == false) && (upTrace === null || upTrace!.canConnectDown() == false) && (leftTrace !== null && leftTrace!.canConnectRight() === true) && (downTrace !== null && downTrace!.canConnectUp() === true)) {
      return "7";
    } else if ((rightTrace === null || rightTrace!.canConnectLeft() == false) && (downTrace === null || downTrace!.canConnectUp() == false) && (leftTrace !== null && leftTrace!.canConnectRight() === true) && (upTrace !== null && upTrace!.canConnectDown() === true)) {
      return "J";
    }
    return undefined;
  }

  recover() {
    let anyTraceRecovered: boolean;
    do {
      anyTraceRecovered = false;
      for (let y = 0; y < this.height; y++) {
        for (let x = 0; x < this.width; x++) {
          const trace = this.traces[y]![x];
          if (trace!.isWritable()) {
            const leftTrace = x > 0 ? this.traces[y]![x - 1] : null;
            const rightTrace =
              x < this.width - 1 ? this.traces[y]![x + 1] : null;
            const upTrace = y > 0 ? this.traces[y - 1]![x] : null;
            const downTrace =
              y < this.height - 1 ? this.traces[y + 1]![x] : null;

            const guessedCharacter = this.guessTrace(
              leftTrace,
              rightTrace,
              upTrace,
              downTrace,
            );
            if (guessedCharacter !== undefined) {
              trace!.character = guessedCharacter;
              anyTraceRecovered = true;
            }
          }
        }
      }
    } while (anyTraceRecovered);
  }
}
