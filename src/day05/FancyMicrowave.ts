export class FancyMicrowave {
  value: number;

  constructor() {
    this.value = 0;
  }

  set(value: number): void {
    this.value = value;
  }

  multiply(factor: number): void {
    this.value *= factor;
  }

  divide(divisor: number): void {
    this.value = Math.floor(this.value / divisor);
  }

  getTime(): number {
    return this.value;
  }

  parseInstruction(instruction: string): void {
    const setRegExp = new RegExp(/^(\d)$/);
    const multiplyRegExp = new RegExp(/^\*(\d+)$/);
    const divideRegExp = new RegExp(/^\/(\d+)$/);
    const transformRegExp = new RegExp(/^(\d+)\-\>(\d+)$/);
    let newValue: number;
    if (setRegExp.test(instruction)) {
      if (this.value != 0) {
        newValue = this.value * 10 + parseInt(instruction, 10);
      } else {
        newValue = parseInt(instruction, 10);
      }
      this.set(newValue);
    } else if (multiplyRegExp.test(instruction)) {
      const factor = parseInt(instruction.substring(1), 10);
      this.multiply(factor);
    } else if (divideRegExp.test(instruction)) {
      const divisor = parseInt(instruction.substring(1), 10);
      this.divide(divisor);
    } else if (transformRegExp.test(instruction)) {
      const match = instruction.match(transformRegExp);
      if (match) {
        let searchRegExp = new RegExp(match[1]!, "g");
        let transformedValueString = this.value.toString().replace(searchRegExp, match[2]!);
        this.value = parseInt(transformedValueString, 10);
      }
    } else if (instruction === "oct") {
      this.value = parseInt(this.value.toString(8), 10);
    } else if (instruction === "bksp") {
      this.value = Math.floor(this.value / 10);
    }
  }

reset(): void {
    this.value = 0;
  } 
  
  
  parseInstructions(instructions: string): void {
    const instructionsRegExp = new RegExp(/\[([*\/\doctbksp\-\>]+)\]+/g);
    for (const match of instructions.matchAll(instructionsRegExp)) {
      if (match[1] !== undefined) {
        this.parseInstruction(match[1]);
      }
    }
  }

  operate(instructions: string): number {
    this.reset();
    this.parseInstructions(instructions);
    return this.getTime();
  }
}
