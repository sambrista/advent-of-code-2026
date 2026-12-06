export class Barcode {

    barcode: string;

    constructor(barcode: string) {
        this.barcode = barcode;
    }



    detectCollision(startPosition:number, increment:number) {
        let colorFound: string | null = null;

        for (let i = startPosition; i < this.barcode.length; i += increment) {
            if (this.barcode[i] !== '?' && this.barcode[i] !== undefined) {
                if (colorFound === null) {
                    colorFound = this.barcode[i]!;
                } else if (colorFound !== this.barcode[i]) {
                    return true;
                }
            }
        }
        return false;
    }

    calculateShortestSequenceLength() : number {
        let sequenceLength : number = 0;
        let shortestSequenceFound : boolean = false;

        if (this.barcode.length === 0) {
            return 0;
        }

        do {
            sequenceLength++;
            shortestSequenceFound = true;

            for (let position = 0; position < sequenceLength && shortestSequenceFound; position++) {
                if (this.detectCollision(position, sequenceLength)) {
                    shortestSequenceFound = false;
                }
            }
        } while (!shortestSequenceFound && sequenceLength <= this.barcode.length);

        return sequenceLength;
    }
}

