import { mkdirSync, writeFileSync } from "node:fs";

// Candidate angles considered: calendar in spam, alarms unionising,
// remembering as archaeology, arriving on the wrong Tuesday, and a chair
// attending alone. The rehearsal loop won: it is sayable to a boss, the
// twist is causal rather than random, and the punch word lands last.
const excuse =
  "Sorry, I was outside rehearsing my apology for being late, then accidentally made it true.";

const words = excuse.trim().split(/\s+/).length;
if (words > 20) throw new Error(`excuse has ${words} words, limit is 20`);
if (excuse.length > 150) throw new Error("excuse exceeds 150 characters");
if (!/^[^.!?]+[.!?]$/.test(excuse)) throw new Error("excuse must be one sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(`${words} words, ${excuse.length} characters: ${excuse}`);
