export class Robot {
  private pattern = "roygbv";
  private initalPosition = "r";
  private position = this.initalPosition;
  private steps: Record<string, Record<string, number>> = {};

  constructor() {
    const length = this.pattern.length;

    for (const origin of this.pattern) {
      const originPosition = this.pattern.indexOf(origin);
      const suffix = this.pattern.slice(originPosition);
      const row: Record<string, number> = {};

      for (const destination of this.pattern) {
        const suffixPosition = suffix.indexOf(destination);
        const destinationPosition = this.pattern.indexOf(destination);

        row[destination] =
          origin === destination
            ? length
            : suffixPosition >= 0
              ? suffixPosition
              : length - originPosition + destinationPosition;
      }

      this.steps[origin] = row;
    }
  }

  reset(): void {
    this.position = this.initalPosition;
  }

  travelTo(newPosition: string): number {
    const steps = this.steps[this.position]?.[newPosition];
    if (steps === undefined) {
      throw new Error(`Posición no válida: ${newPosition}`);
    }
    this.position = newPosition;
    return steps;
  }

  run(program: string): number {
    this.reset();
    let total = 0;
    for (const character of program) {
      total += this.travelTo(character);
    }
    return total;
  }

  farRun(program: string): number {
    this.reset();
    const distanceFrom = (origin: string, label: string): number => {
      const value = this.steps[origin]?.[label];
      if (value === undefined) {
        throw new Error(`Posición no válida: ${label}`);
      }
      return value;
    };
    const byFarthest = (a: { value: number }, b: { value: number }) => b.value - a.value;

    const distances = [...program].map((label) => ({
      label,
      value: distanceFrom(this.position, label),
    }));
    distances.sort(byFarthest);
    let steps = 0;

    while (distances.length > 0) {
      const first = distances.shift()!;
      if (first.label !== this.position) {
        for (const record of distances) {
          record.value = distanceFrom(first.label, record.label);
        }
        distances.sort(byFarthest);
      }
      steps += this.travelTo(first.label);
    }

    return steps;
  }
}
