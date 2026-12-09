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

  private isCorner(
    trace1: Trace | null | undefined,
    trace2: Trace | null | undefined,
  ): boolean {
    return trace1 === null && trace2 === null;
  }

  guessTrace(
    leftTrace: Trace | null | undefined,
    rightTrace: Trace | null | undefined,
    upTrace: Trace | null | undefined,
    downTrace: Trace | null | undefined,
  ): string | undefined {
    // Corners
    if (this.isCorner(leftTrace, upTrace)) {
      return "F";
    } else if (this.isCorner(leftTrace, downTrace)) {
      return "L";
    } else if (this.isCorner(rightTrace, upTrace)) {
      return "7";
    } else if (this.isCorner(rightTrace, downTrace)) {
      return "J";
    }

    // Corner needed

    if (
      rightTrace != null &&
      rightTrace!.canConnectLeft() === true &&
      downTrace != null &&
      downTrace!.canConnectUp() === true
    ) {
      return "F";
    } else if (
      rightTrace != null &&
      rightTrace!.canConnectLeft() === true &&
      upTrace != null &&
      upTrace!.canConnectDown() === true
    ) {
      return "L";
    } else if (
      leftTrace != null &&
      leftTrace!.canConnectRight() === true &&
      downTrace != null &&
      downTrace!.canConnectUp() === true
    ) {
      return "7";
    } else if (
      leftTrace != null &&
      leftTrace!.canConnectRight() === true &&
      upTrace != null &&
      upTrace!.canConnectDown() === true
    ) {
      return "J";
    }

    // Straight lines
    if (
      upTrace !== null &&
      upTrace!.canConnectDown() === true &&
      downTrace !== null &&
      downTrace!.canConnectUp() === true
    ) {
      return "|";
    } else if (
      leftTrace !== null &&
      leftTrace!.canConnectRight() === true &&
      rightTrace !== null &&
      rightTrace!.canConnectLeft() === true
    ) {
      return "-";
    }
    if ((leftTrace == null || leftTrace.canConnectRight() === false) && (rightTrace == null || rightTrace.canConnectLeft() === false)) {
      return "|";
    } else if ((upTrace == null || upTrace.canConnectDown() === false) && (downTrace == null || downTrace.canConnectUp() === false)) {
      return "-";
    }

    // Must be straight line
    // Straight lines
    if (
      (leftTrace === null || leftTrace!.canConnectRight() === false) &&
      (rightTrace === null || rightTrace!.canConnectLeft() === false) &&
      ((upTrace !== null &&
        upTrace!.canConnectDown() === true &&
        downTrace !== null &&
        downTrace!.isWritable() === true) ||
        (downTrace !== null &&
          downTrace!.canConnectUp() === true &&
          upTrace !== null &&
          upTrace!.isWritable() === true))
    ) {
      return "|";
    }

    if (
      (upTrace === null || upTrace!.canConnectDown() === false) &&
      (downTrace === null || downTrace!.canConnectUp() === false) &&
      ((leftTrace !== null &&
        leftTrace!.canConnectRight() === true &&
        rightTrace !== null &&
        rightTrace!.isWritable() === true) ||
        (rightTrace !== null &&
          rightTrace!.canConnectLeft() === true &&
          leftTrace !== null &&
          leftTrace!.isWritable() === true))
    ) {
      return "-";
    }

    // Must be corner
    if (
      (leftTrace === null || leftTrace!.canConnectRight() === false) &&
      (upTrace === null || upTrace!.canConnectDown() === false) &&
      ((rightTrace !== null &&
        rightTrace!.canConnectLeft() === true &&
        downTrace !== null &&
        downTrace!.isWritable()) ||
        (downTrace !== null &&
          downTrace!.canConnectUp() === true &&
          rightTrace !== null &&
          rightTrace!.isWritable()) ||
        (downTrace !== null &&
          downTrace!.isWritable() &&
          rightTrace !== null &&
          rightTrace!.isWritable()))
    ) {
      return "F";
    }

    if (
      (leftTrace === null || leftTrace!.canConnectRight() === false) &&
      (downTrace === null || downTrace!.canConnectUp() === false) &&
      ((rightTrace !== null &&
        rightTrace!.canConnectLeft() === true &&
        upTrace !== null &&
        upTrace!.isWritable()) ||
        (upTrace !== null &&
          upTrace!.canConnectDown() === true &&
          rightTrace !== null &&
          rightTrace!.isWritable()) ||
        (upTrace !== null &&
          upTrace!.isWritable() &&
          rightTrace !== null &&
          rightTrace!.isWritable()))
    ) {
      return "L";
    }

    if (
      (rightTrace === null || rightTrace!.canConnectLeft() === false) &&
      (upTrace === null || upTrace!.canConnectDown() === false) &&
      ((leftTrace !== null &&
        leftTrace!.canConnectRight() === true &&
        downTrace !== null &&
        downTrace!.isWritable()) ||
        (downTrace !== null &&
          downTrace!.canConnectUp() === true &&
          leftTrace !== null &&
          leftTrace!.isWritable()) ||
        (downTrace !== null &&
          downTrace!.isWritable() &&
          leftTrace !== null &&
          leftTrace!.isWritable()))
    ) {
      return "7";
    }

    if (
      (rightTrace === null || rightTrace!.canConnectLeft() === false) &&
      (downTrace === null || downTrace!.canConnectUp() === false) &&
      ((leftTrace !== null &&
        leftTrace!.canConnectRight() === true &&
        upTrace !== null &&
        upTrace!.isWritable()) ||
        (upTrace !== null &&
          upTrace!.canConnectDown() === true &&
          leftTrace !== null &&
          leftTrace!.isWritable()) ||
        (upTrace !== null &&
          upTrace!.isWritable() &&
          leftTrace !== null &&
          leftTrace!.isWritable()))
    ) {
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
  microsecondsToPrint(): number {
    let totalMicroseconds = 0;
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const trace = this.traces[y]![x];
        totalMicroseconds += trace!.getMicrosecons() * (1 + 1000*x + y);
      }
    }
    return totalMicroseconds;
  }
}
