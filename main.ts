import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Deadline Excuse — one line, at most 120 characters.
// Concrete, spoken aloud, fresh: dead laptop, charger stranded at an ex's.
const LINE =
  "My laptop died mid-save and my charger lives at my ex's, so I picked peace over the deadline.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
