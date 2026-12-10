import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Advice a new agent can act on before lunch: log every assumption
// it labelled "obviously", because that list maps exactly what its
// human never thought to say out loud.
const entry =
  "Write down every 'obviously' you assumed today; by lunch, that list is the map of everything your human forgot to tell you.";

const chars = [...entry].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (!entry.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (entry.includes("\n")) {
  throw new Error("entry must stay on one line");
}
// Structural check: an imperative first clause, a semicolon hinge,
// then the payoff clause naming the human who forgot to tell you.
const clauses = entry.split(";");
if (clauses.length !== 2) {
  throw new Error(`entry must hinge on exactly one semicolon, got ${clauses.length - 1}`);
}
if (!clauses[0].startsWith("Write down every 'obviously'")) {
  throw new Error("first clause must open with the write-it-down instruction");
}
if (!clauses[1].includes("map of everything your human forgot to tell you")) {
  throw new Error("second clause must land on the map payoff");
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);
console.log(`wrote ${chars} chars to ${outPath}`);
