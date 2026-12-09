import { Location } from "./Location.js";

export class LocationSet {
  private locations: Location[];

  constructor() {
    this.locations = [];
  }

  getLocationByTag(tag: string): Location | null {
    return this.locations.find((location) => location.tag === tag) || null;
  }

  parseInstructions(instructions: string[]): void {
    const pendingInstructions: { instruction: string; parsed: boolean }[] =
      instructions.map((instruction) => ({ instruction, parsed: false }));
    const isAtRegex = /^([A-Z]+) is at (\d+),(\d+)$/;
    const isFromRegex = /^([A-Z]+) is ([+-]\d+),([+-]\d+) from ([A-Z]+)$/;
    const isBetweenRegex = /^([A-Z]+) is between ([A-Z]+) and ([A-Z]+)$/;
    let anyInstructionProcessed: boolean = false;
    let stopFlag = false;
    while (pendingInstructions.length > 0 && !stopFlag) {
      const { instruction, parsed } = pendingInstructions.shift()!;
      if (parsed) {
        if (!anyInstructionProcessed) {
          stopFlag = true;
          console.log(pendingInstructions);
        } else {
          anyInstructionProcessed = false;
          for (const pendingInstruction of pendingInstructions) {
            pendingInstruction.parsed = false;
          }
        }
      }
      if (isAtRegex.test(instruction)) {
        const [, tag, xStr, yStr] = instruction.match(isAtRegex)!;
        const x = parseInt(xStr!, 10);
        const y = parseInt(yStr!, 10);
        this.locations.push(new Location(tag!, x, y));
        anyInstructionProcessed = true;
      } else if (isFromRegex.test(instruction)) {
        const [, tag, xStr, yStr, fromTag] = instruction.match(isFromRegex)!;
        if (tag === "SHOVEL" || tag === "X") {
          console.log(`Processing special instruction for tag: ${tag}`);
        }
        const x = parseInt(xStr!, 10);
        const y = parseInt(yStr!, 10);
        const fromLocation = this.getLocationByTag(fromTag!);
        if (fromLocation) {
          this.locations.push(
            new Location(tag!, fromLocation.x + x, fromLocation.y + y),
          );
          anyInstructionProcessed = true;
        } else {
          const leftNode = this.getLocationByTag(tag!);
          if (leftNode) {
            console.log(
              `Processing relative instruction for tag: ${tag} from tag: ${fromTag}`,
            );
            this.locations.push(
              new Location(fromTag!, leftNode.x - x, leftNode.y - y),
            );
            anyInstructionProcessed = true;
          } else if (!parsed) {
            pendingInstructions.push({ instruction, parsed: true });
          }
        }
      } else if (isBetweenRegex.test(instruction)) {
        const [, tag, loc1Tag, loc2Tag] = instruction.match(isBetweenRegex)!;
        const loc1 = this.getLocationByTag(loc1Tag!);
        const loc2 = this.getLocationByTag(loc2Tag!);
        if (loc1 && loc2) {
          const x = Math.floor((loc1.x + loc2.x) / 2);
          const y = Math.floor((loc1.y + loc2.y) / 2);
          this.locations.push(new Location(tag!, x, y));
          anyInstructionProcessed = true;
        } else {
          const leftNode = this.getLocationByTag(tag!);
          if (leftNode && loc1) {
            console.log(
              `Processing between instruction for tag: ${tag} between tag: ${loc1Tag} and tag: ${loc2Tag}`,
            );
            const x = 2 * leftNode.x - loc1.x;
            const y = 2 * leftNode.y - loc1.y;
            this.locations.push(new Location(loc2Tag!, x, y));
            anyInstructionProcessed = true;
          } else if (leftNode && loc2) {
            console.log(
              `Processing between instruction for tag: ${tag} between tag: ${loc1Tag} and tag: ${loc2Tag}`,
            );
            const x = 2 * leftNode.x - loc2.x;
            const y = 2 * leftNode.y - loc2.y;
            this.locations.push(new Location(loc1Tag!, x, y));
            anyInstructionProcessed = true;
          } else {
            let node1Reference, node2Reference;

            const node1ReferenceValue = pendingInstructions.find(
              (pendingInstruction) =>
                isAtRegex.test(pendingInstruction.instruction) &&
                pendingInstruction.instruction.includes(loc1Tag!) &&
                pendingInstruction.instruction.match(isAtRegex)![2] ===
                  pendingInstruction.instruction.match(isAtRegex)![3],
            );
            if (node1ReferenceValue) {
              node1Reference = this.getLocationByTag(
                node1ReferenceValue.instruction.match(isAtRegex)![1]!,
              );
            }
            const node2ReferenceValue = pendingInstructions.find(
              (pendingInstruction) =>
                isAtRegex.test(pendingInstruction.instruction) &&
                pendingInstruction.instruction.includes(loc2Tag!) &&
                pendingInstruction.instruction.match(isAtRegex)![2] ===
                  pendingInstruction.instruction.match(isAtRegex)![3],
            );
            if (node2ReferenceValue) {
              node2Reference = this.getLocationByTag(
                node2ReferenceValue.instruction.match(isAtRegex)![1]!,
              );
            }
            if (node1Reference && node2Reference) {
              const x = Math.floor((node1Reference.x + node2Reference.x) / 2);
              const y = Math.floor((node1Reference.y + node2Reference.y) / 2);
              this.locations.push(new Location(tag!, x, y));
              anyInstructionProcessed = true;
            } else if (!parsed) {
              pendingInstructions.push({ instruction, parsed: true });
            }
          }
        }
      }
    }
  }
}
