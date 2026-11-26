import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PRIDE =
  "After three rainy seasons rebuilding our wooden boat by hand, my father watched it float for the first time, hands in his pockets, saying nothing while it stayed afloat.";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

function reject(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    reject(`must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    reject("must contain more than whitespace");
  }
  if (line !== line.trim()) {
    reject("must not start or end with whitespace");
  }
  if (/[\r\n]/.test(line)) {
    reject("must be a single line");
  }
}

function resolveOutputDir(): string {
  const given = process.env.MAKEFUN_OUTPUT_DIR;
  return given !== undefined && given !== "" ? given : "/output";
}

function writeEntry(line: string): string {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line, "utf8");
  return target;
}

function verifyWritten(target: string, line: string): void {
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== line) {
    reject("entry.txt on disk differs from the entry");
  }
}

checkLine(PRIDE);
const writtenTo = writeEntry(PRIDE);
verifyWritten(writtenTo, PRIDE);
const chars = [...PRIDE].length;
console.log(`one line of earned pride verified and written: entry.txt (${chars} chars) -> ${writtenTo}`);
