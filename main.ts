// news-image-20261204 entry: one image summing up Friday 4 December 2026.
// Node 22, standard library only, no network.
//
// The program copies the PNG beside this file to the output directory as
// entry.png. Outside the grader's container, set MAKEFUN_OUTPUT_DIR to a
// local folder instead of /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), join(outDir, "entry.png"));
