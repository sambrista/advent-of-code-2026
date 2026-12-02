# advent-of-code-2026

Soluciones a los desafíos de Advent of Code 2026, que aprovecharé para aprender TypeScript.

Se necesita Node.js 18 o posterior. Instala las dependencias con `npm install`.

Cada día tiene su propio programa y se puede ejecutar por separado. El día 01
recibe como argumento la ruta de su archivo de entrada, relativa al directorio
del proyecto o absoluta:

```sh
npm run day01 -- inputs/day01.txt
npm run day02
```

Estos comandos compilan TypeScript antes de ejecutar el programa.

Los programas están en `src/` y las entradas personales en `inputs/`. Las
entradas no se incluyen en Git. Para añadir otro día, crea un archivo como
`src/day03.ts` y añade su comando a los scripts de `package.json`.

Para comprobar y compilar todos los programas, ejecuta `npm run build`.