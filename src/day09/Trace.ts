export class Trace {
    character: string;

    constructor(character: string) {
        this.character = character;
    }

    isWritable(): boolean {
        return this.character === '.';
    }
    canConnectUp(): boolean | undefined {
        if (this.character === '.') return undefined;
        return this.character === '|' || this.character === 'F' || this.character === '7';
    }
    canConnectDown(): boolean | undefined {
        if (this.character === '.') return undefined;
        return this.character === '|' || this.character === 'L' || this.character === 'J';
    }
    canConnectLeft(): boolean | undefined {
        if (this.character === '.') return undefined;
        return this.character === '|' || this.character === 'J' || this.character === '7';
    }
    canConnectRight(): boolean | undefined {
        if (this.character === '.') return undefined;
        return this.character === '|' || this.character === 'L' || this.character === 'F';
    }
}