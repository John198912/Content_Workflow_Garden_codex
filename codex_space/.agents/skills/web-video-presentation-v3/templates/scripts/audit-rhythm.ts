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
const VISUAL_ASSETS_PATH = resolve(ROOT, "visual-assets.json");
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
  audio: string | null;
  silent?: boolean;
  durationMs?: number;
}

interface VisualPlacement {
  chapter: string;
  step: number;
  format: "landscape" | "portrait" | "both" | "shared";
  durationPolicy: "main-3-7s" | "brief-ok" | "multi-step-hold" | "background";
}

interface VisualAsset {
  id: string;
  placements?: VisualPlacement[];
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

function statusFor(
  chars: number,
  seconds: number | null,
  silent = false,
): "OK" | "LONG" | "SHORT" | "CHECK" | "SILENT" {
  if (silent) return "SILENT";
  if (chars > TARGET_MAX_CHARS + 30) return "LONG";
  if (chars < TARGET_MIN_CHARS - 18) return "SHORT";
  if (chars < TARGET_MIN_CHARS || chars > TARGET_MAX_CHARS) return "CHECK";
  if (seconds == null) return "OK";
  if (seconds > LONG_SECONDS) return "LONG";
  if (seconds < SHORT_SECONDS) return "SHORT";
  if (seconds < IDEAL_MIN_SECONDS || seconds > IDEAL_MAX_SECONDS) {
    return "CHECK";
  }
  return "OK";
}

function readVisualPlacements(): Map<string, string[]> {
  const byStep = new Map<string, string[]>();
  if (!existsSync(VISUAL_ASSETS_PATH)) return byStep;
  const manifest = JSON.parse(readFileSync(VISUAL_ASSETS_PATH, "utf8")) as {
    assets?: VisualAsset[];
  };
  for (const asset of manifest.assets ?? []) {
    for (const placement of asset.placements ?? []) {
      const key = `${placement.chapter}:${placement.step}`;
      const value = `${asset.id}/${placement.durationPolicy}`;
      byStep.set(key, [...(byStep.get(key) ?? []), value]);
    }
  }
  return byStep;
}

function imagePolicyStatus(
  seconds: number | null,
  policies: string[],
): "OK" | "CHECK" {
  if (!policies.some((policy) => policy.endsWith("/main-3-7s"))) return "OK";
  if (seconds == null) return "OK";
  return seconds >= 3 && seconds <= 7 ? "OK" : "CHECK";
}

function main() {
  const strict = process.argv.includes("--strict");
  if (!existsSync(SEGMENTS_PATH)) {
    throw new Error(`${SEGMENTS_PATH} not found. Run: npm run extract-narrations`);
  }

  const segments = JSON.parse(readFileSync(SEGMENTS_PATH, "utf8")) as Segment[];
  if (!Array.isArray(segments)) throw new Error("audio-segments.json must be an array");
  const visualPlacements = readVisualPlacements();

  const rows = segments.map((segment) => {
    const chars = charCount(segment.text);
    const audioPath = segment.audio ? resolve(AUDIO_DIR, segment.audio) : null;
    const seconds = segment.silent
      ? (segment.durationMs ?? 1500) / 1000
      : audioPath
        ? audioSeconds(audioPath)
        : null;
    const policies = visualPlacements.get(`${segment.chapter}:${segment.step}`) ?? [];
    const rhythmStatus = statusFor(chars, seconds, Boolean(segment.silent));
    const imageStatus = imagePolicyStatus(seconds ?? estimateSeconds(chars), policies);
    const status = rhythmStatus === "OK" && imageStatus === "CHECK" ? "CHECK" : rhythmStatus;
    return { ...segment, chars, seconds, status, policies };
  });

  const counts = rows.reduce<Record<string, number>>((acc, row) => {
    acc[row.status] = (acc[row.status] ?? 0) + 1;
    return acc;
  }, {});

  console.log("chapter           step  chars  seconds  status  visuals              cue");
  console.log("------------------------------------------------------------------------------------");
  for (const row of rows) {
    const sec = row.silent
      ? `${(row.seconds ?? 1.5).toFixed(1)}s`
      : row.seconds == null
      ? `${estimateSeconds(row.chars).toFixed(1)}s*`
      : `${row.seconds.toFixed(1)}s`;
    const cue = row.silent
      ? "(silent step)"
      : row.text.replace(/\s+/g, " ").slice(0, 34);
    const visuals =
      row.policies.length === 0 ? "-" : row.policies.join(",").slice(0, 18);
    console.log(
      `${row.chapter.padEnd(16)} ${String(row.step).padStart(3)}  ` +
        `${String(row.chars).padStart(5)}  ${sec.padStart(7)}  ` +
        `${row.status.padEnd(6)}  ${visuals.padEnd(18)}  ${cue}`,
    );
  }

  console.log();
  console.log(
    `summary: OK=${counts.OK ?? 0}, CHECK=${counts.CHECK ?? 0}, ` +
      `LONG=${counts.LONG ?? 0}, SHORT=${counts.SHORT ?? 0}, ` +
      `SILENT=${counts.SILENT ?? 0}`,
  );
  console.log(
    `target: ${TARGET_MIN_CHARS}-${TARGET_MAX_CHARS} chars, ` +
      `${IDEAL_MIN_SECONDS}-${IDEAL_MAX_SECONDS}s ideal, >${LONG_SECONDS}s must split/review`,
  );
  console.log("* estimated from text length when no audio file is present; pre-audio status is character-count based");
  console.log("* visual asset main-3-7s placements are CHECK outside the 3-7s range");

  if (strict && ((counts.LONG ?? 0) > 0 || (counts.SHORT ?? 0) > 0)) {
    process.exit(2);
  }
}

main();
