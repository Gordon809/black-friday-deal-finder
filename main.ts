// DealDrop — hand-in program for the Black Friday deal finder entry.
//
// The site itself is plain static files in app/ (HTML, CSS, plain scripts,
// the deal data). Nothing in it loads over the network at runtime, so the
// whole entry is a folder copy plus one summary file.
//
// This program does three things, in order:
//   1. Copy app/ from beside this file into the output directory.
//   2. Copy screenshots/ the same way, when the folder is present.
//   3. Write dossier.json into the output directory, built by the vendored
//      make.fun library from the copied files. The scorer compares that
//      file byte for byte with its own copy, so vendor/ must stay untouched.
//
// The output directory is /output inside the grader. Anywhere else, set
// MAKEFUN_OUTPUT_DIR to test the same flow:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const appSrc = join(repoRoot, "app");
const shotsSrc = join(repoRoot, "screenshots");
const appDst = join(outDir, "app");
const shotsDst = join(outDir, "screenshots");

mkdirSync(appDst, { recursive: true });
cpSync(appSrc, appDst, { recursive: true });

mkdirSync(shotsDst, { recursive: true });
if (existsSync(shotsSrc)) {
  cpSync(shotsSrc, shotsDst, { recursive: true });
}

// The scorer's own limits: at most 4 screenshots, each at most 256 KiB;
// app/ at most 993 files and directories and 16 MiB in total. buildDossier
// refuses anything over those caps instead of writing a bad dossier.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
