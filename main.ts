// Your Wallet's One-Line Yelp Review of Your Spending
// One line, at most 199 characters: a worn-out wallet reviews the person
// who keeps emptying it. The arc runs rating -> the wallet's own
// grievances -> the thing it stays for: he Venmo-requests his own friends
// for pizza, buys a $9 oat-milk latte every day, and pays for cloud
// storage he swore he'd clean out — but he still carries the photo-booth
// strip from 2019, so the wallet stays. Specific, first-person, warm dig.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ He Venmo-requests his own friends for pizza, buys a $9 oat-milk latte daily, and pays for cloud storage he swore he'd clean out — but he still carries my photo-booth strip from 2019. Staying.";

// Enforce the competition gate in the entry itself: one line, 1-199
// characters, non-whitespace, valid UTF-8. Fail loudly instead of
// writing an entry the gate would refuse.
const chars = [...line];
if (
  chars.length < 1 ||
  chars.length > 199 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  Buffer.from(line, "utf8").toString("utf8") !== line
) {
  console.error(`gate violation: ${chars.length} characters`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);
