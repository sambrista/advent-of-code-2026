import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const programa = fileURLToPath(new URL("./day11.js", import.meta.url));

function ejecutarConEntrada(entrada: string) {
  const directorio = mkdtempSync(join(tmpdir(), "day11-"));
  try {
    const archivo = join(directorio, "entrada.txt");
    writeFileSync(archivo, entrada);
    return spawnSync(process.execPath, [programa, archivo], { encoding: "utf8" });
  } finally {
    rmSync(directorio, { recursive: true, force: true });
  }
}

test("ejecuta las instrucciones en orden y muestra el acumulador", () => {
  const resultado = ejecutarConEntrada(
    "acc = acc + 4\r\nacc = acc - 10 if acc > 2026\r\n\r\nacc = acc + 100 if acc < 2000\r\n",
  );

  assert.equal(resultado.status, 0);
  assert.equal(resultado.stdout, "2020\n");
});

test("un archivo vacío conserva el valor inicial", () => {
  const resultado = ejecutarConEntrada("");

  assert.equal(resultado.status, 0);
  assert.equal(resultado.stdout, "2026\n");
});

test("informa de una instrucción inválida sin imprimir un resultado", () => {
  const resultado = ejecutarConEntrada("acc = acc + 1\ninstrucción inválida\n");

  assert.notEqual(resultado.status, 0);
  assert.match(resultado.stderr, /Invalid instruction: instrucción inválida/);
  assert.equal(resultado.stdout, "");
});

test("requiere un archivo de entrada", () => {
  const resultado = spawnSync(process.execPath, [programa], { encoding: "utf8" });

  assert.notEqual(resultado.status, 0);
  assert.match(resultado.stderr, /Indica el archivo de entrada/);
});
