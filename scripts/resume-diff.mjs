#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const pdfPath =
  process.argv[2] ??
  path.join(process.cwd(), "public/documents/Siddharth-Shah-Resume.pdf");
const snapshotPath = path.join(process.cwd(), "scripts/.resume-snapshot.txt");

function extractText(file) {
  const mutool = spawnSync("mutool", ["draw", "-F", "txt", file], {
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
  if (mutool.status === 0 && mutool.stdout?.trim()) {
    return mutool.stdout;
  }

  const pdfToText = spawnSync("pdftotext", ["-layout", file, "-"], {
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
  if (pdfToText.status === 0 && pdfToText.stdout?.trim()) {
    return pdfToText.stdout;
  }

  console.error(
    "Could not extract PDF text. Install mutool or poppler-utils (pdftotext), or paste text into scripts/.resume-snapshot.txt manually."
  );
  process.exit(1);
}

if (!existsSync(pdfPath)) {
  console.error(`PDF not found: ${pdfPath}`);
  process.exit(1);
}

const nextText = extractText(pdfPath);
const lines = nextText
  .split("\n")
  .map((l) => l.trim())
  .filter(Boolean);

if (!existsSync(snapshotPath)) {
  writeFileSync(snapshotPath, nextText, "utf8");
  console.log("Created baseline snapshot at scripts/.resume-snapshot.txt");
  process.exit(0);
}

const prevText = readFileSync(snapshotPath, "utf8");
const prevLines = new Set(
  prevText
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
);

const added = lines.filter((l) => !prevLines.has(l));
const removed = [...prevLines].filter((l) => !lines.includes(l));

console.log("--- Lines likely added (review manually) ---");
added.forEach((l) => console.log(`+ ${l}`));
console.log("\n--- Lines likely removed (review manually) ---");
removed.forEach((l) => console.log(`- ${l}`));
console.log(
  "\nSnapshot not auto-updated. After content files are edited, copy the new extract to scripts/.resume-snapshot.txt"
);