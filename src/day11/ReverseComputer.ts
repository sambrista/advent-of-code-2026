export class ReverseComputer {
  private readonly statementRegex = /^acc = (acc|-?\d+) ([+-]) (acc|-?\d+)$/;
  private readonly conditionalStatementRegex =
    /^acc = (acc|-?\d+) ([+-]) (acc|-?\d+) if acc ([><]) (-?\d+)$/;
  accumulatorValues: number[] = [];

  constructor(finalValue: number) {
    this.accumulatorValues.push(finalValue);
  }

  reverseParseInstruction(instruction: string): void {
    console.log(`Reversing instruction: ${instruction}`);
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
      this.accumulatorValues = [...new Set([...this.accumulatorValues])]; // Remove duplicates
    } else if (instruction.match(this.statementRegex)) {
      const [, leftOperator, operator, rightOperator] = instruction.match(
        this.statementRegex,
      )!;
      this.reverseOperateAccumulator(operator!, leftOperator!, rightOperator!);
      return;
    } else {
      throw new Error(`Invalid instruction: ${instruction}`);
    }
  }

  reverseOperateAccumulator(
    operator: string,
    leftOperator: string,
    rightOperator: string,
  ): void {
    this.accumulatorValues = this.accumulatorValues.map((value) => {
      if (leftOperator === "acc") {
        let rightValue: number = parseInt(rightOperator, 10);
        return this.deduceLeftMember(value, rightValue, operator);
      } else if (rightOperator === "acc") {
        let leftValue: number = parseInt(leftOperator, 10);
        return this.deduceRightMember(value, leftValue, operator);
      } else {
        throw new Error(
          `Invalid instruction: ${operator} ${leftOperator} ${rightOperator}`,
        );
      }
    });
  }

  reverseOperateAccumulatorConditionally(
    operator: string,
    leftOperator: string,
    rightOperator: string,
    greaterOrLess: string,
    value: string,
  ): void {
    this.accumulatorValues = this.accumulatorValues
      .map((accValue) => {
        let previousValue: number;
        let numericalValue: number = parseInt(value, 10);
        if (leftOperator === "acc") {
          previousValue = this.deduceLeftMember(accValue, parseInt(rightOperator, 10), operator);
        } else if (rightOperator === "acc") {
          previousValue = this.deduceRightMember(accValue, parseInt(leftOperator, 10), operator);
        } else {
          throw new Error(
            `Invalid instruction: ${operator} ${leftOperator} ${rightOperator}`,
          );
        }

        if (greaterOrLess === ">" && previousValue! > numericalValue) {
          console.log(`Previous value ${previousValue} is greater than ${numericalValue}`);
          return previousValue;
        } else if (greaterOrLess === "<" && previousValue! < numericalValue) {
          console.log(`Previous value ${previousValue} is less than ${numericalValue}`);
          return previousValue;
        } else {
          console.log(`Previous value ${previousValue} does not satisfy the condition ${greaterOrLess} ${numericalValue}`);
          return accValue;
        }
      })
      .filter((v): v is number => !!v);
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

  getValues(): number[] {
    return this.accumulatorValues;
  }
}
