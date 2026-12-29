// Reverse the lines of a text file.
// Usage: node main.ts <input-file>  (result goes to stdout)
// With no argument (how the grader runs it): reads the single
// /input/<id>.in file and writes /output/<id>.out.
// Lines are separated by LF (U+000A) only; a trailing LF ends the
// last line instead of starting an extra empty one. Every other
// character, CR included, is part of its line and kept as-is.
const { readFileSync, writeFileSync, readdirSync, mkdirSync } = require("node:fs");

const LF = 0x0a;

// Work on raw bytes, never decoded text: decoding could drop a
// leading U+FEFF or mangle a character split across pieces, while
// the answer must keep every byte of every line exactly. LF never
// occurs inside a multi-byte UTF-8 sequence, so scanning bytes for
// LF finds exactly the line boundaries.
function reversed(data) {
  const len = data.length;
  if (len === 0) return data;
  // The answer is the same size, plus one LF when the file does not
  // end with one (the last line still gets its terminating LF).
  const endsWithLf = data[len - 1] === LF;
  const out = Buffer.allocUnsafe(len + (endsWithLf ? 0 : 1));
  let write = 0;
  // `end` is the exclusive end of the line being copied: the last
  // line first. A trailing LF terminates that line, so it is not
  // part of it and no empty line follows it.
  let end = endsWithLf ? len - 1 : len;
  for (;;) {
    const lf = end === 0 ? -1 : data.lastIndexOf(LF, end - 1);
    const start = lf + 1;
    if (end > start) write += data.copy(out, write, start, end);
    out[write++] = LF;
    if (lf === -1) break;
    end = lf;
  }
  return out;
}

const argPath = process.argv[2];
if (argPath !== undefined) {
  process.stdout.write(reversed(readFileSync(argPath)));
} else {
  const names = readdirSync("/input").filter((name) => name.endsWith(".in"));
  const inputName = names[0];
  const id = inputName.slice(0, -".in".length);
  const answer = reversed(readFileSync("/input/" + inputName));
  mkdirSync("/output", { recursive: true });
  // One synchronous write of the gathered answer: the file is
  // complete before the program ends, even for an empty answer.
  writeFileSync("/output/" + id + ".out", answer);
}
