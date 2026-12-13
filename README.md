# advent-of-code-2026

Soluciones a los desafíos de Advent of Code 2026.

Se necesita Node.js 18 o posterior. Instala las dependencias con `npm install`.

Cada día tiene su propio programa y se puede ejecutar por separado. Los programas
reciben como argumento la ruta de su archivo de entrada, relativa al directorio
del proyecto o absoluta:

```sh
npm run day01 -- inputs/day01.txt
npm run day02 -- inputs/day02.txt
npm run day03 -- inputs/day03.txt
npm run day04 -- inputs/day04.txt
npm run day05 -- inputs/day05.txt
npm run day08 -- inputs/day08.txt
npm run day10 -- inputs/day10.txt
npm run day11 -- inputs/day11.txt
```

Los programas están en `src/` y las entradas personales en `inputs/`. Las
entradas no se incluyen en Git.

Para comprobar y compilar todos los programas, ejecuta `npm run build`.