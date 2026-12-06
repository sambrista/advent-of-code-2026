export class FancyMicrowave {
    value: number;
    valueSet: string | null;

    constructor() {
        this.value = 0;
        this.valueSet = null;
    }

    set(value: number): void {
        this.value = value;
    }

    multiply(factor: number): void {
        this.value *= factor;
    }

    divide(divisor: number): void {
        this.value /= divisor;
    }

    getTime(): number {
        return this.value;
    }

    parseInstruction(instruction: string): void {
        const setRegExp = new RegExp(/^(\d)$/);
        let newValue: number;
        if (setRegExp.test(instruction)) {
            if (this.valueSet === instruction) {
                newValue = this.value * 10 + parseInt(instruction, 10);
            } else {
                newValue = parseInt(instruction, 10);
            }
            this.set(newValue);
            this.valueSet = instruction;
        } else {
            this.valueSet = null;
        }
    }

    parseInstructions(instructions: string): void {
        const instructionsRegExp = new RegExp(/\[([*\/\doctbksp]+)\]+/g);
        for (const match of instructions.matchAll(instructionsRegExp)) {
            console.log(match[1]);
        }
    }
}