/**
 * validate-chapters.ts - verify that registered chapters, visual steps,
 * narrations, and audio segment metadata stay in lockstep.
 *
 * Run via:
 *   npm run validate-chapters
 *
 * The rule is intentionally strict: every rendered step must be visible in
 * chapter code as `step === N`, and narrations.length must match exactly.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const REGISTRY_PATH = resolve(ROOT, "src/registry/chapters.ts");
const CHAPTERS_DIR = resolve(ROOT, "src/chapters");
const SEGMENTS_PATH = resolve(ROOT, "audio-segments.json");

interface ChapterInfo {
  id: string;
  title: string;
  narrationAlias: string;
  folder: string;
}

interface Segment {
  chapter: string;
  step: number;
  text: string;
  audio: string | null;
  silent?: boolean;
  durationMs?: number;
}

function fail(errors: string[]): never {
  console.error("✗ validate-chapters failed");
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

function parseRegistry(): ChapterInfo[] {
  if (!existsSync(REGISTRY_PATH)) {
    fail([`missing registry: ${REGISTRY_PATH}`]);
  }
  const src = readFileSync(REGISTRY_PATH, "utf8");
  const narrationImports = new Map<string, string>();

  for (const match of src.matchAll(
    /import\s+\{\s*narrations\s+as\s+([A-Za-z_$][\w$]*)\s*\}\s+from\s+["']\.\.\/chapters\/([^"']+)\/narrations["'];?/g,
  )) {
    narrationImports.set(match[1]!, match[2]!);
  }

  const chapters: ChapterInfo[] = [];
  for (const match of src.matchAll(
    /\{\s*id:\s*["']([^"']+)["']\s*,\s*title:\s*["']([^"']*)["']\s*,\s*narrations:\s*([A-Za-z_$][\w$]*)[\s\S]*?\}/g,
  )) {
    const id = match[1]!;
    const title = match[2]!;
    const narrationAlias = match[3]!;
    const folder = narrationImports.get(narrationAlias);
    if (!folder) {
      chapters.push({ id, title, narrationAlias, folder: "" });
    } else {
      chapters.push({ id, title, narrationAlias, folder });
    }
  }

  if (chapters.length === 0) {
    fail(["no chapters found in src/registry/chapters.ts"]);
  }

  return chapters;
}

async function loadNarrations(folder: string): Promise<string[]> {
  const file = join(CHAPTERS_DIR, folder, "narrations.ts");
  const mod = await import(pathToFileURL(file).href);
  if (!Array.isArray(mod.narrations)) {
    throw new Error(`${file} must export an array named "narrations"`);
  }
  for (const [index, entry] of mod.narrations.entries()) {
    if (typeof entry !== "string") {
      throw new Error(`${file} step ${index + 1}: narration must be a string`);
    }
  }
  return mod.narrations;
}

function chapterComponentPath(folder: string): string | null {
  const dir = join(CHAPTERS_DIR, folder);
  if (!existsSync(dir)) return null;
  const candidates = readdirSync(dir)
    .filter((name) => name.endsWith(".tsx"))
    .filter((name) => !name.endsWith(".test.tsx"))
    .sort();
  if (candidates.length === 0) return null;
  if (candidates.length === 1) return join(dir, candidates[0]!);
  const preferred = candidates.find((name) => name.toLowerCase().includes(folder.replace(/^\d+-/, "").toLowerCase()));
  return join(dir, preferred ?? candidates[0]!);
}

function explicitStepNumbers(componentPath: string): number[] {
  const src = readFileSync(componentPath, "utf8");
  const numbers = new Set<number>();
  for (const match of src.matchAll(/\bstep\s*===\s*(\d+)\b/g)) {
    numbers.add(Number(match[1]));
  }
  for (const match of src.matchAll(/\bcase\s+(\d+)\s*:/g)) {
    numbers.add(Number(match[1]));
  }
  return [...numbers].sort((a, b) => a - b);
}

function expectedSteps(length: number): number[] {
  return Array.from({ length }, (_, index) => index);
}

function sameNumbers(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function readSegments(): Segment[] | null {
  if (!existsSync(SEGMENTS_PATH)) return null;
  const parsed = JSON.parse(readFileSync(SEGMENTS_PATH, "utf8"));
  if (!Array.isArray(parsed)) {
    throw new Error("audio-segments.json must contain an array");
  }
  return parsed as Segment[];
}

function validateSegments(chapters: ChapterInfo[], narrationsById: Map<string, string[]>, errors: string[]) {
  const segments = readSegments();
  if (!segments) return;

  const expected = new Map<string, { text: string; silent: boolean }>();
  for (const chapter of chapters) {
    const narrations = narrationsById.get(chapter.id) ?? [];
    narrations.forEach((text, index) => {
      expected.set(`${chapter.id}:${index + 1}`, { text, silent: text.trim() === "" });
    });
  }

  const seen = new Set<string>();
  for (const [index, segment] of segments.entries()) {
    const key = `${segment.chapter}:${segment.step}`;
    const want = expected.get(key);
    if (!want) {
      errors.push(`audio-segments.json segment ${index + 1} references unknown step ${key}`);
      continue;
    }
    seen.add(key);
    if (segment.text !== want.text) {
      errors.push(`audio-segments.json ${key} text differs from narrations.ts`);
    }
    if (want.silent) {
      if (segment.silent !== true || segment.audio !== null) {
        errors.push(`audio-segments.json ${key} must be silent:true with audio:null`);
      }
      if (!Number.isFinite(Number(segment.durationMs)) || Number(segment.durationMs) <= 0) {
        errors.push(`audio-segments.json ${key} silent step needs positive durationMs`);
      }
    } else if (segment.silent === true || segment.audio !== `${segment.chapter}/${segment.step}.mp3`) {
      errors.push(`audio-segments.json ${key} must point to ${segment.chapter}/${segment.step}.mp3`);
    }
  }

  for (const key of expected.keys()) {
    if (!seen.has(key)) errors.push(`audio-segments.json is missing ${key}`);
  }
}

async function main() {
  const errors: string[] = [];
  const chapters = parseRegistry();
  const ids = new Set<string>();
  const narrationsById = new Map<string, string[]>();

  for (const chapter of chapters) {
    if (ids.has(chapter.id)) errors.push(`duplicate chapter id "${chapter.id}"`);
    ids.add(chapter.id);

    if (!chapter.folder) {
      errors.push(`chapter "${chapter.id}" uses unrecognized narration alias ${chapter.narrationAlias}`);
      continue;
    }

    const narrationPath = join(CHAPTERS_DIR, chapter.folder, "narrations.ts");
    if (!existsSync(narrationPath)) {
      errors.push(`chapter "${chapter.id}" missing narrations.ts at ${narrationPath}`);
      continue;
    }

    let narrations: string[] = [];
    try {
      narrations = await loadNarrations(chapter.folder);
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err));
      continue;
    }
    narrationsById.set(chapter.id, narrations);

    const componentPath = chapterComponentPath(chapter.folder);
    if (!componentPath) {
      errors.push(`chapter "${chapter.id}" missing .tsx component in ${join(CHAPTERS_DIR, chapter.folder)}`);
      continue;
    }

    const actual = explicitStepNumbers(componentPath);
    const expected = expectedSteps(narrations.length);
    if (!sameNumbers(actual, expected)) {
      errors.push(
        `chapter "${chapter.id}" step coverage mismatch: code has [${actual.join(", ")}], ` +
          `narrations.ts expects [${expected.join(", ")}]`,
      );
    }
  }

  try {
    validateSegments(chapters, narrationsById, errors);
  } catch (err) {
    errors.push(err instanceof Error ? err.message : String(err));
  }

  if (errors.length > 0) fail(errors);

  const stepCount = [...narrationsById.values()].reduce((sum, arr) => sum + arr.length, 0);
  console.log(`✓ validate-chapters passed (${chapters.length} chapters, ${stepCount} steps)`);
}

main().catch((err) => {
  fail([err instanceof Error ? err.message : String(err)]);
});
