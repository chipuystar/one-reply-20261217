import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const destination = "/output/entry.txt";

// A mock-official ruling with a self-enforcing penalty: replying at all
// makes you wrong, the dinner host, and the one who has to perform the
// whole thread for Mom. Silence becomes everyone's best move.
const reply =
  "Screenshot saved. Official ruling: next reply is wrong, hosts " +
  "family dinner, and reads this thread aloud to Mom.";

// Validate against the gate in RULES.txt (UTF-8 text, 1-280 characters,
// not only whitespace) and the task cap of 25 words in one message.
// The ruling mechanism must survive any future edit of the line: a next
// reply that loses, plus Mom as the final audience.
const failures: string[] = [];
const characters = [...reply].length;
const words = reply.trim().split(/\s+/).filter(Boolean).length;
if (characters < 1 || characters > 280) {
  failures.push(`${characters} characters is outside the 1-280 gate`);
}
if (words > 25) {
  failures.push(`${words} words breaks the 25-word cap`);
}
if (reply.trim() === "" || /[\r\n]/.test(reply)) {
  failures.push("the reply must be a single non-blank line");
}
if (!/next reply is wrong/i.test(reply) || !/\bMom\b/.test(reply)) {
  failures.push("the reply lost its ruling or its Mom penalty");
}
if (failures.length > 0) {
  console.error(`Refusing to write entry: ${failures.join("; ")}`);
  process.exit(1);
}

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, reply + "\n", "utf8");
console.log(reply);
