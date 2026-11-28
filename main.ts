// DealHound's hand-in program (Node 22, standard library only).
//
// It gathers the entry's files into the output directory the grader
// reads: the static site under app/, the screenshots under screenshots/,
// and dossier.json, the summary the judge reads, built from those files
// with the kit's vendored make.fun library (vendor/makefun-frontend.ts,
// which must stay exactly as the kit shipped it: the scorer rebuilds the
// dossier with its own copy and compares the two byte for byte).
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR set:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader /output is used instead, and the program runs twice;
// both runs must write the same bytes, so this program writes nothing
// that depends on the time or on chance.
//
// IMPORTANT: never delete the output directory itself. In the grader
// /output is a mounted directory, so removing it fails (device busy) and
// the run exits 1. Just create it if missing and overwrite its contents;
// the grader hands the program an empty /output each run.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

// The output directory is created if missing and its contents are
// overwritten; the grader hands the program an empty /output each run,
// and both runs must write exactly the same bytes.
mkdirSync(outDir, { recursive: true });

cpSync(appDir, join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });
}

// The caps match the scorer's: at most 4 screenshots of 256 KiB each,
// at most 993 files and 16 MiB under app/, and the dossier text capped
// at 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`DealHound handed in to ${outDir}`);
