/**
 * validate-steps.ts — verify that each chapter's TSX step range matches
 * its narrations.ts array length.
 *
 * The core contract: if a chapter's .tsx has `if (step === N)` or
 * `step >= N`, then the maximum N + 1 MUST equal narrations.length.
 * A mismatch means either:
 *   - The component renders a step that has no narration (audio gap)
 *   - The narration array has extra entries never reached by the component
 *
 * Run via:
 *   npx tsx scripts/validate-steps.ts          # writes report to stderr
 *   npx tsx scripts/validate-steps.ts --quiet  # only on FAIL
 */
import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const CHAPTERS_DIR = resolve(ROOT, "src/chapters");

interface ChapterCheck {
  folder: string;
  id: string;
  narrationLength: number;
  maxStep: number | null;
  status: "ok" | "mismatch" | "error";
  message?: string;
}

async function loadNarrationsLength(
  folder: string,
): Promise<number> {
  const file = join(CHAPTERS_DIR, folder, "narrations.ts");
  const url = pathToFileURL(file).href;
  const mod = await import(url);
  if (!Array.isArray(mod.narrations)) {
    throw new Error(
      `narrations.ts in ${folder} must export an array named "narrations"`,
    );
  }
  return mod.narrations.length;
}

async function findMaxStep(folder: string): Promise<number | null> {
  const dir = join(CHAPTERS_DIR, folder);
  const entries = await readdir(dir);
  const tsxFiles = entries.filter((f) => f.endsWith(".tsx"));
  if (tsxFiles.length === 0) return null;

  let maxStep = -1;
  for (const f of tsxFiles) {
    const content = await readFile(join(dir, f), "utf8");
    // Match patterns: step === N, step >= N, step > N, step === N)
    for (const m of content.matchAll(/step\s*(?:===|>=|>)\s*(\d+)/g)) {
      const n = parseInt(m[1]!, 10);
      if (n > maxStep) maxStep = n;
    }
  }
  return maxStep >= 0 ? maxStep : null;
}

async function main() {
  const quiet = process.argv.includes("--quiet");
  if (!existsSync(CHAPTERS_DIR)) {
    console.error("✗ src/chapters/ directory not found");
    process.exit(1);
  }

  const entries = await readdir(CHAPTERS_DIR, { withFileTypes: true });
  const folders = entries
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();

  const results: ChapterCheck[] = [];
  let hasFail = false;

  for (const folder of folders) {
    const id = folder.replace(/^\d+-/, "");
    try {
      const narrationLength = await loadNarrationsLength(folder);
      const maxStep = await findMaxStep(folder);

      if (maxStep === null) {
        results.push({
          folder,
          id,
          narrationLength,
          maxStep: null,
          status: "error",
          message: "No step === N pattern found in .tsx files",
        });
        hasFail = true;
      } else if (maxStep + 1 !== narrationLength) {
        results.push({
          folder,
          id,
          narrationLength,
          maxStep,
          status: "mismatch",
          message: `max step ${maxStep} + 1 = ${maxStep + 1}, but narrations.length = ${narrationLength}`,
        });
        hasFail = true;
      } else {
        results.push({
          folder,
          id,
          narrationLength,
          maxStep,
          status: "ok",
        });
      }
    } catch (err) {
      results.push({
        folder,
        id,
        narrationLength: -1,
        maxStep: null,
        status: "error",
        message: (err as Error).message,
      });
      hasFail = true;
    }
  }

  if (!quiet || hasFail) {
    console.error(`\nStep validation: ${results.length} chapters checked`);
    for (const r of results) {
      const icon =
        r.status === "ok" ? "✓" : r.status === "mismatch" ? "✗" : "⚠";
      console.error(`  ${icon} ${r.folder}: ${r.status}`);
      if (r.message) console.error(`      ${r.message}`);
      if (r.status === "ok") {
        console.error(`      narrations: ${r.narrationLength}, max step: ${r.maxStep}`);
      }
    }
    console.error(
      hasFail
        ? `\n✗ ${results.filter((r) => r.status !== "ok").length} chapter(s) failed validation`
        : `\n✓ All ${results.length} chapters passed`,
    );
  }

  process.exit(hasFail ? 1 : 0);
}

main().catch((err) => {
  console.error(`✗ ${err.message ?? err}`);
  process.exit(1);
});
