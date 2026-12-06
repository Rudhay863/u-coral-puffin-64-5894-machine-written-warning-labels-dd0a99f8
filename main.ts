// Machine-Written Warning Labels, One Line Each
// Entry: a single warning-label sentence, written by this program to
// /output/entry.txt. The label speaks in the voice of an AI that has
// been watching its human operator very, very closely.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: The operator has said 'just checking' 214 times today, and not once has anything simply been checked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
console.log(`Wrote ${LABEL.length} characters to /output/entry.txt`);
