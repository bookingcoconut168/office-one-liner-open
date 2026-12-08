// The Office One-Liner Open — u-anhtan7d123-the-office-one-liner-open-0f603e8f
// Writes one joke about office life: a standup that outlasts an internship.
// Deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our standup ran so long the intern aged out of the internship, got hired elsewhere, and came back as our manager.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
