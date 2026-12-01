import { mkdirSync, writeFileSync } from "node:fs";

// Your fridge's worst advice: it earnestly misreads its own door alarm
// as applause and encourages the very behaviour that set it off.
const entry =
  "The beeping isn't a warning, it's applause — keep the door open, you're doing great.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
