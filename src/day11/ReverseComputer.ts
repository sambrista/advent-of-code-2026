export class ReverseComputer {
  private readonly statementRegex = /^acc = (acc|-?\d+) ([+-]) (acc|-?\d+)$/;
  private readonly conditionalStatementRegex =
    /^acc = (acc|-?\d+) ([+-]) (acc|-?\d+) if acc ([><]) (-?\d+)$/;
  accumulatorValues: Set<number>;

  constructor(finalValue: number) {
    this.accumulatorValues = new Set([finalValue]);
  }

  reverseParseInstruction(instruction: string): void {
    const conditionalMatch = instruction.match(this.conditionalStatementRegex);
    if (conditionalMatch) {
      const [, leftOperator, operator, rightOperator, greaterOrLess, value] =
        conditionalMatch;
      this.reverseOperateAccumulatorConditionally(
        operator!,
        leftOperator!,
        rightOperator!,
        greaterOrLess!,
        value!,
      );
    } else if (instruction.match(this.statementRegex)) {
      const [, leftOperator, operator, rightOperator] = instruction.match(
        this.statementRegex,
      )!;
      this.reverseOperateAccumulator(operator!, leftOperator!, rightOperator!);
    } else {
      throw new Error(`Invalid instruction: ${instruction}`);
    }
  }

  reverseOperateAccumulator(
    operator: string,
    leftOperator: string,
    rightOperator: string,
  ): void {
    const newValues = new Set<number>();
    for (const value of this.accumulatorValues) {
      if (leftOperator === "acc") {
        const rightValue: number = parseInt(rightOperator, 10);
        newValues.add(this.deduceLeftMember(value, rightValue, operator));
      } else if (rightOperator === "acc") {
        const leftValue: number = parseInt(leftOperator, 10);
        newValues.add(this.deduceRightMember(value, leftValue, operator));
      } else {
        throw new Error(
          `Invalid instruction: ${operator} ${leftOperator} ${rightOperator}`,
        );
      }
    }
    this.accumulatorValues = newValues;
  }

  reverseOperateAccumulatorConditionally(
    operator: string,
    leftOperator: string,
    rightOperator: string,
    greaterOrLess: string,
    value: string,
  ): void {
    const numericalValue: number = parseInt(value, 10);
    const leftParsed = leftOperator !== "acc" ? parseInt(leftOperator, 10) : NaN;
    const rightParsed = rightOperator !== "acc" ? parseInt(rightOperator, 10) : NaN;

    const newValues = new Set<number>();
    for (const accValue of this.accumulatorValues) {
      let previousValue: number;
      if (leftOperator === "acc") {
        previousValue = this.deduceLeftMember(accValue, rightParsed, operator);
      } else if (rightOperator === "acc") {
        previousValue = this.deduceRightMember(accValue, leftParsed, operator);
      } else {
        throw new Error(
          `Invalid instruction: ${operator} ${leftOperator} ${rightOperator}`,
        );
      }

      if (greaterOrLess === ">" && previousValue! > numericalValue) {
        newValues.add(previousValue);
      } else if (greaterOrLess === "<" && previousValue! < numericalValue) {
        newValues.add(previousValue);
      }
      if (greaterOrLess === ">" && accValue <= numericalValue) {
        newValues.add(accValue);
      } else if (greaterOrLess === "<" && accValue >= numericalValue) {
        newValues.add(accValue);
      }
    }
    this.accumulatorValues = newValues;
  }

  deduceRightMember(result: number, leftMember: number, operator: string): number {
    if (operator === "+") {
      return result - leftMember;
    } else if (operator === "-") {
      return leftMember - result;
    } else {
      throw new Error(`Invalid operator: ${operator}`);
    }
  }

  deduceLeftMember(result: number, rightMember: number, operator: string): number {
    if (operator === "+") {
      return result - rightMember;
    } else if (operator === "-") {
      return result + rightMember;
    } else {
      throw new Error(`Invalid operator: ${operator}`);
    }
  }

  getValues(): Set<number> {
    return this.accumulatorValues;
  }
}
