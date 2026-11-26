import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// What the Elevator Would Say — one line, in the elevator's own voice.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters.
const LINE =
  "I've watched CEOs cry in here. Relax — what happens between floors stays between floors.";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
