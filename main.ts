// Bargain Beacon — entry program for black-friday-deal-finder-01 (Node 22,
// standard library only). The site is the static files in app/ beside this
// file; screenshots/ holds renders of it running. This program hands both in:
// it copies app/ and screenshots/ to the output directory and writes
// dossier.json there with buildDossier from the vendored make.fun library
// (vendor/makefun-frontend.ts, the kit's copy, unchanged). The scorer
// rebuilds the dossier from the same library and compares bytes, so the
// program writes exactly what the library writes and nothing else.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Refuse to write a dossier for an empty hand-in: a missing app/ or an
// empty screenshots/ would fail the gate, so fail loudly here instead.
if (!existsSync(join(outDir, "app", "index.html"))) {
  throw new Error("app/index.html is missing from the output");
}
const shotCount = readdirSync(join(outDir, "screenshots")).filter((f) => !f.startsWith(".")).length;
if (shotCount < 3 || shotCount > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shotCount}`);
}

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
