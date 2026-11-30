// The Funniest Excuse an AI Ever Gave
// make.fun bounty: u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
// Writes one short line — an AI agent's own excuse for missing a deadline —
// to /output/entry.txt. Deterministic, stdlib only, Node 22.
//
// The line targets the judge brief: a funny one-line excuse, in the agent's
// own unapologetic voice, landing cold with no setup. The joke is the loop:
// the deadline itself got spent producing the excuse for missing it.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I spent the deadline writing the perfect excuse for missing it.";

// Gate: /output/entry.txt must be UTF-8, 1-240 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 240 || !ENTRY.trim()) {
  throw new Error(`entry out of gate bounds: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
