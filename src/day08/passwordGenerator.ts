export class PasswordGenerator {
    private _seed : string;
    private _passwordLength : number;
    private _start : number;

    constructor(seed: string, passwordLength: number, start: number) {
        this._seed = seed;
        this._passwordLength = passwordLength;
        this._start = start;
    }

    getPassword(): string {
        if (this._seed.length === 1) {
            return this._seed.repeat(this._passwordLength);
        }

        let password = "";
        for (let index = this._start - 1; index < this._start + this._passwordLength - 1; index++) {
            password += this.getCharacterAt(index);
        }
        return password;
    }

    private getCharacterAt(position: number): string {
        if (position < this._seed.length) {
            return this._seed.charAt(position);
        }

        let low = 1;
        let high = 1;
        while (this.getGeneratedLength(high) <= position) {
            high *= 2;
        }

        while (low < high) {
            const middle = Math.floor((low + high) / 2);
            if (this.getGeneratedLength(middle) > position) {
                high = middle;
            } else {
                low = middle + 1;
            }
        }

        const previousLength = this.getGeneratedLength(low - 1);
        const offset = position - previousLength;
        const sourcePosition = 2 * low - 2 - offset;
        return this.getCharacterAt(sourcePosition);
    }

    private getGeneratedLength(iterations: number): number {
        const left = iterations % 2 === 0 ? iterations / 2 : iterations;
        const right = iterations % 2 === 0 ? iterations + 1 : (iterations + 1) / 2;
        return this._seed.length + left * right;
    }

}