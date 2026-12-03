import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one group-chat name for the chat with the judge AI (gate: 1-140 chars).
const ENTRY = "Judge, Jury & My Rent Money";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
