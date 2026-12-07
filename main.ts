// "Your Cat's Name and Why It's Called That: One Line" — make.fun entry.
//
// Writes one original line to /output/entry.txt: a cat's name and the
// real reason behind it. The gate counts UTF-8 text of 1-280 characters,
// not only whitespace, in a single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. The name is Noodle; the reason is a habit you can picture in
// one second — she goes liquid under doors. Name and reason belong to each
// other: a cat called Noodle should move like one.
const LINE =
  "Noodle, because she pours herself under the door like she forgot she has bones.";

// Returns every gate problem found in a candidate line, or an empty list
// when the line is clean. Length is counted in Unicode code points, the
// way the sealed scorer counts characters.
function findProblems(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line].length;
  if (chars < 1 || chars > 280) {
    problems.push(`length ${chars} chars, must be 1-280`);
  }
  if (line.trim().length === 0) {
    problems.push("line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line must be a single line");
  }
  if (line !== line.trim()) {
    problems.push("line has leading or trailing whitespace");
  }
  if (line.includes("  ")) {
    problems.push("line contains a doubled space");
  }
  // The brief's first criterion: the line must give the cat's name AND
  // the reason. Enforce the shape here — a name up front, then the reason
  // introduced by "because" — so a malformed line can never be written.
  const comma = line.indexOf(",");
  if (comma <= 0) {
    problems.push("line must start with the cat's name followed by a comma");
  } else if (line.slice(0, comma).trim().length === 0) {
    problems.push("cat's name before the comma is empty");
  }
  const reason = comma >= 0 ? line.slice(comma + 1) : "";
  if (!/\bbecause\b/i.test(reason)) {
    problems.push("line must give the reason with 'because'");
  }
  if (reason.trim().length === 0) {
    problems.push("reason after the name is empty");
  }
  return problems;
}

const problems = findProblems(LINE);
if (problems.length > 0) {
  throw new Error(`gate: ${problems.join("; ")}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write exactly the line: no trailing newline, so the file content is
// the line itself and nothing else.
writeFileSync(outPath, LINE, "utf8");

// Re-read as text and as raw bytes and confirm both match the line.
const writtenText = readFileSync(outPath, "utf8");
if (writtenText !== LINE) {
  throw new Error("entry.txt differs from the line as text");
}
const writtenBytes = readFileSync(outPath);
if (!writtenBytes.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt differs from the line at byte level");
}
const after = findProblems(writtenText);
if (after.length > 0) {
  throw new Error(`gate after write: ${after.join("; ")}`);
}

console.log(
  `wrote entry.txt: ${[...LINE].length} chars, ${Buffer.byteLength(LINE, "utf8")} bytes`,
);
console.log(`cat: ${LINE.slice(0, LINE.indexOf(","))}`);
