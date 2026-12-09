export class Trace {
    character: string;

    constructor(character: string) {
        this.character = character;
    }

    isWritable(): boolean {
        return this.character === '.';
    }
    canConnectDown(): boolean | undefined {
        if (this.character === '.') return undefined;
        return this.character === '|' || this.character === 'F' || this.character === '7';
    }
    canConnectUp(): boolean | undefined {
        if (this.character === '.') return undefined;
        return this.character === '|' || this.character === 'L' || this.character === 'J';
    }
    canConnectLeft(): boolean | undefined {
        if (this.character === '.') return undefined;
        return this.character === '-' || this.character === 'J' || this.character === '7';
    }
    canConnectRight(): boolean | undefined {
        if (this.character === '.') return undefined;
        return this.character === '-' || this.character === 'L' || this.character === 'F';
    }

    getMicrosecons(): number {
        switch (this.character) {
            case '|':
                return 2;
            case '-':
                return 3;
            case 'F':
                return 5;
            case '7':
                return 7;
            case 'L':
                return 11;
            case 'J':
                return 13;
            default:
                return 0;
        }
    }
}