import { Region } from "./Region.ts";

const map = [
    "###################",
    "#@#...#@....#@....#",
    "#.#.#.#.###.#.#####",
    "#...#.#.#.#.#.#...#",
    "#.#####.#.#.#.#.#.#",
    "#....S#...#S#...#S#",
    "###################",
].map(row => [...row]);

const region = new Region(map);
region.printAreas();