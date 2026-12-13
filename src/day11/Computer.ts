export class Computer {
  accumulator: number = 0;
  private readonly statementRegex = /^acc = (acc|-?\d+) ([+-]) (acc|-?\d+)$/
  private readonly conditionalStatementRegex = /^acc = (acc|-?\d+) ([+-]) (acc|-?\d+) if acc ([><]) (-?\d+)$/


  constructor(initialValue: number) {
    this.accumulator = initialValue;
  }

  parseInstruction(instruction: string): void {
    const conditionalMatch = instruction.match(this.conditionalStatementRegex);
    if (conditionalMatch) {
      const [, leftOperator, operator, rightOperator, greaterOrLess, value] = conditionalMatch;
      if (this.checkCondition(greaterOrLess!, value!)) {
        this.operateAccumulator(operator!, leftOperator!, rightOperator!);
      }
      return;
    } else if (instruction.match(this.statementRegex)) {
      const [, leftOperator, operator, rightOperator] = instruction.match(this.statementRegex)!;
      this.operateAccumulator(operator!, leftOperator!, rightOperator!);
      return;
    }
    throw new Error(`Invalid instruction: ${instruction}`);
    
  }

  checkCondition(greaterOrLess: string, value: string): boolean {
    const numericalValue: number = parseInt(value, 10);
    if (greaterOrLess === ">") {
      return this.accumulator > numericalValue;
    } else if (greaterOrLess === "<") {
      return this.accumulator < numericalValue;
    }
    return false;
  }

  operateAccumulator(operator: string, leftOperator: string, rightOperator: string): void {
    const leftValue: number = leftOperator === "acc" ? this.accumulator : parseInt(leftOperator, 10);
    const rightValue: number = rightOperator === "acc" ? this.accumulator : parseInt(rightOperator, 10);

    if (operator === "+") {
      this.accumulator = leftValue + rightValue;
    } else if (operator === "-") {
      this.accumulator = leftValue - rightValue;
    }
  }

  getValue(): number {
    return this.accumulator;
  }
}
