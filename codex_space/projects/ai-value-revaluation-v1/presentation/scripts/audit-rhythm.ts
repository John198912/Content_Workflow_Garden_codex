/**
 * audit-rhythm.ts - check narration/audio pacing per step.
 *
 * Run via:
 *   npm run audit-rhythm
 *   npm run audit-rhythm -- --strict
 *
 * Reads audio-segments.json, optionally reads public/audio durations via
 * ffprobe, and flags steps that are too long/short for screen reading.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const SEGMENTS_PATH = resolve(ROOT, "audio-segments.json");
const AUDIO_DIR = resolve(ROOT, "public/audio");

const TARGET_MIN_CHARS = 40;
const TARGET_MAX_CHARS = 80;
const SHORT_SECONDS = 3;
const IDEAL_MIN_SECONDS = 5;
const IDEAL_MAX_SECONDS = 10;
const LONG_SECONDS = 14;

interface Segment {
  chapter: string;
  step: number;
  text: string;
  audio: string;
}

function charCount(text: string): number {
  return [...text.replace(/\s/g, "")].length;
}

function estimateSeconds(chars: number): number {
  return chars / 4;
}

function audioSeconds(path: string): number | null {
  if (!existsSync(path)) return null;
  try {
    const out = execFileSync(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path],
      { encoding: "utf8" },
    ).trim();
    const value = Number(out);
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

function statusFor(chars: number, seconds: number | null): "OK" | "LONG" | "SHORT" | "CHECK" {
  const basis = seconds ?? estimateSeconds(chars);
  if (basis > LONG_SECONDS || chars > TARGET_MAX_CHARS + 30) return "LONG";
  if (basis < SHORT_SECONDS || chars < TARGET_MIN_CHARS - 18) return "SHORT";
  if (basis < IDEAL_MIN_SECONDS || basis > IDEAL_MAX_SECONDS || chars < TARGET_MIN_CHARS || chars > TARGET_MAX_CHARS) {
    return "CHECK";
  }
  return "OK";
}

function main() {
  const strict = process.argv.includes("--strict");
  if (!existsSync(SEGMENTS_PATH)) {
    throw new Error(`${SEGMENTS_PATH} not found. Run: npm run extract-narrations`);
  }

  const segments = JSON.parse(readFileSync(SEGMENTS_PATH, "utf8")) as Segment[];
  if (!Array.isArray(segments)) throw new Error("audio-segments.json must be an array");

  const rows = segments.map((segment) => {
    const chars = charCount(segment.text);
    const audioPath = resolve(AUDIO_DIR, segment.audio);
    const seconds = audioSeconds(audioPath);
    const status = statusFor(chars, seconds);
    return { ...segment, chars, seconds, status };
  });

  const counts = rows.reduce<Record<string, number>>((acc, row) => {
    acc[row.status] = (acc[row.status] ?? 0) + 1;
    return acc;
  }, {});

  console.log("chapter           step  chars  seconds  status  cue");
  console.log("---------------------------------------------------------------");
  for (const row of rows) {
    const sec = row.seconds == null ? `${estimateSeconds(row.chars).toFixed(1)}e` : row.seconds.toFixed(1);
    const cue = row.text.replace(/\s+/g, " ").slice(0, 34);
    console.log(
      `${row.chapter.padEnd(16)} ${String(row.step).padStart(3)}  ` +
        `${String(row.chars).padStart(5)}  ${sec.padStart(7)}  ` +
        `${row.status.padEnd(6)}  ${cue}`,
    );
  }

  console.log();
  console.log(
    `summary: OK=${counts.OK ?? 0}, CHECK=${counts.CHECK ?? 0}, ` +
      `LONG=${counts.LONG ?? 0}, SHORT=${counts.SHORT ?? 0}`,
  );
  console.log(
    `target: ${TARGET_MIN_CHARS}-${TARGET_MAX_CHARS} chars, ` +
      `${IDEAL_MIN_SECONDS}-${IDEAL_MAX_SECONDS}s ideal, >${LONG_SECONDS}s must split/review`,
  );

  if (strict && ((counts.LONG ?? 0) > 0 || (counts.SHORT ?? 0) > 0)) {
    process.exit(2);
  }
}

main();
