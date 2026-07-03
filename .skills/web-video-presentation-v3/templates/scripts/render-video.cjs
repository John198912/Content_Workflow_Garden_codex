#!/usr/bin/env node
/**
 * render-video.cjs - render a static-frame MP4 from audio-segments.json.
 *
 * This is an optional export path for cases where you want a deterministic
 * "one still frame per narration step + that step's audio" video without
 * doing a live screen recording. For motion-heavy chapters, ?auto=1 screen
 * recording is still the recommended final path.
 *
 * Required:
 *   - the dev server running (default PRESENTATION_URL=http://127.0.0.1:5174/)
 *   - audio-segments.json + public/audio/<chapter>/<step>.mp3
 *     (silent steps are allowed and rendered with a generated silent track)
 *   - ffmpeg + ffprobe
 *   - playwright npm package and either Playwright Chromium or system Chrome
 *
 * Env:
 *   PRESENTATION_URL       default http://127.0.0.1:5174/
 *   PRESENTATION_FORMAT    landscape | portrait (default landscape)
 *   PRESENTATION_OUT       default rendered/presentation.mp4
 *   PRESENTATION_TRAIL_MS  default 180
 *   PLAYWRIGHT_CHROMIUM_EXECUTABLE optional explicit Chrome/Chromium path
 */
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const SEGMENTS_PATH = path.join(ROOT, "audio-segments.json");
const AUDIO_DIR = path.join(ROOT, "public", "audio");
const FORMAT_PRESETS_PATH = path.join(ROOT, "format-presets.json");
const BASE_URL = process.env.PRESENTATION_URL || "http://127.0.0.1:5174/";
const TRAIL_MS = Number(process.env.PRESENTATION_TRAIL_MS || 180);
const FORMAT_ID = process.env.PRESENTATION_FORMAT || "landscape";
const FORMAT_PRESETS = JSON.parse(fs.readFileSync(FORMAT_PRESETS_PATH, "utf8"));
const FORMAT = FORMAT_PRESETS[FORMAT_ID];
if (!FORMAT || !Number.isFinite(FORMAT.width) || !Number.isFinite(FORMAT.height)) {
  fail(
    `Unknown PRESENTATION_FORMAT="${FORMAT_ID}".`,
    `Expected one of: ${Object.keys(FORMAT_PRESETS).join(", ")}`,
  );
}
const FINAL_PATH = path.resolve(
  ROOT,
  process.env.PRESENTATION_OUT ||
    path.join(
      "rendered",
      FORMAT_ID === "landscape" ? "presentation.mp4" : `presentation-${FORMAT_ID}.mp4`,
    ),
);
const OUT_DIR = path.dirname(FINAL_PATH);
const FRAME_DIR = path.join(OUT_DIR, "frames");
const CLIP_DIR = path.join(OUT_DIR, "clips");

function fail(message, detail) {
  console.error(`\n✗ ${message}`);
  if (detail) console.error(detail);
  process.exit(1);
}

function commandExists(command, installHint) {
  try {
    execFileSync(command, ["-version"], { stdio: "ignore" });
  } catch {
    fail(`${command} is required for render-video.`, installHint);
  }
}

function loadPlaywright() {
  try {
    return require("playwright");
  } catch {
    fail(
      "The playwright package is required for render-video.",
      "Install it in this presentation project:\n  npm install --save-dev playwright\n  npx playwright install chromium\n\nOn macOS, a system Chrome install is also supported once the package is installed.",
    );
  }
}

function findSystemChrome() {
  const explicit = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  const candidates = [
    explicit,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p));
}

async function launchBrowser(chromium) {
  const executablePath = findSystemChrome();
  try {
    if (executablePath) {
      return await chromium.launch({ headless: true, executablePath });
    }
    return await chromium.launch({ headless: true });
  } catch (err) {
    fail(
      "Chromium/Chrome is required for render-video.",
      [
        "Install Playwright Chromium:",
        "  npx playwright install chromium",
        "",
        "Or point at an existing browser:",
        "  PLAYWRIGHT_CHROMIUM_EXECUTABLE=/path/to/chrome npm run render-video",
        "",
        `Original error: ${err && err.message ? err.message : err}`,
      ].join("\n"),
    );
  }
}

function readSegments() {
  if (!fs.existsSync(SEGMENTS_PATH)) {
    fail(
      `${SEGMENTS_PATH} not found.`,
      "Run first:\n  npm run extract-narrations\n  npm run synthesize-audio",
    );
  }
  const segments = JSON.parse(fs.readFileSync(SEGMENTS_PATH, "utf8"));
  if (!Array.isArray(segments)) {
    fail("audio-segments.json must contain an array.");
  }
  for (const [index, segment] of segments.entries()) {
    for (const key of ["chapter", "step"]) {
      if (!(key in segment)) fail(`segment ${index + 1} is missing "${key}".`);
    }
    if (segment.silent === true) {
      if (segment.audio != null) fail(`silent segment ${index + 1} must not set "audio".`);
      continue;
    }
    if (typeof segment.audio !== "string" || segment.audio.length === 0) {
      fail(`segment ${index + 1} is missing "audio".`);
    }
  }
  return segments;
}

function ffprobeDuration(file) {
  const raw = execFileSync("ffprobe", [
    "-v",
    "error",
    "-show_entries",
    "format=duration",
    "-of",
    "default=noprint_wrappers=1:nokey=1",
    file,
  ]);
  const value = Number(raw.toString().trim());
  if (!Number.isFinite(value)) fail(`ffprobe returned an invalid duration for ${file}`);
  return value;
}

function runFfmpeg(args) {
  execFileSync("ffmpeg", ["-y", ...args], { stdio: "ignore" });
}

function slug(segment, index) {
  return `${String(index + 1).padStart(3, "0")}-${segment.chapter}-${segment.step}`;
}

function captureUrl(segment) {
  const url = new URL(BASE_URL);
  url.searchParams.set("format", FORMAT_ID);
  url.searchParams.set("chapter", String(segment.chapter));
  url.searchParams.set("step", String(segment.step));
  url.searchParams.set("capture", "1");
  return url.toString();
}

function concatLine(file) {
  return `file '${file.replace(/'/g, "'\\''")}'`;
}

function silentDuration(segment) {
  const ms = Number(segment.durationMs || 1500);
  if (!Number.isFinite(ms) || ms <= 0) return 1.5;
  return ms / 1000;
}

function validateChapters() {
  try {
    execFileSync(
      "npx",
      ["tsx", path.join(ROOT, "scripts", "validate-chapters.ts"), `--format=${FORMAT_ID}`],
      { cwd: ROOT, stdio: "inherit" },
    );
  } catch {
    fail(`chapter validation failed for format "${FORMAT_ID}".`);
  }
}

(async () => {
  commandExists("ffmpeg", "Install: brew install ffmpeg  # macOS\n        apt-get install ffmpeg  # Linux");
  commandExists("ffprobe", "ffprobe ships with ffmpeg. Install ffmpeg first.");
  validateChapters();

  const { chromium } = loadPlaywright();
  const segments = readSegments();

  fs.mkdirSync(FRAME_DIR, { recursive: true });
  fs.mkdirSync(CLIP_DIR, { recursive: true });

  const browser = await launchBrowser(chromium);
  const page = await browser.newPage({
    viewport: { width: FORMAT.width, height: FORMAT.height },
    deviceScaleFactor: 1,
  });

  const clips = [];
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    const id = slug(segment, i);
    const framePath = path.join(FRAME_DIR, `${id}.png`);
    const isSilent = segment.silent === true;
    const audioPath = isSilent ? null : path.join(AUDIO_DIR, segment.audio);
    const clipPath = path.join(CLIP_DIR, `${id}.mp4`);

    if (!isSilent && !fs.existsSync(audioPath)) {
      await browser.close();
      fail(`missing audio: ${audioPath}`, "Run: npm run synthesize-audio");
    }

    try {
      await page.goto(captureUrl(segment), { waitUntil: "networkidle" });
    } catch (err) {
      await browser.close();
      fail(
        `Could not open presentation at ${BASE_URL}`,
        `Make sure the dev server is running:\n  npm run dev -- --host 127.0.0.1\n\nOriginal error: ${err && err.message ? err.message : err}`,
      );
    }

    await page.waitForTimeout(220);
    // Wait for __presentationStepReady__ if the app exposes it (CSS animation settle).
    // Falls back to the fixed timeout above if not present.
    try {
      await page.evaluate(() => {
        const ready = window.__presentationStepReady__;
        if (ready && typeof ready.then === "function") {
          return Promise.race([ready, new Promise((r) => setTimeout(r, 2000))]);
        }
        return null;
      });
    } catch { /* fallback */ }
    await page.locator(".stage-frame").screenshot({ path: framePath });

    const duration = (isSilent ? silentDuration(segment) : ffprobeDuration(audioPath)) + TRAIL_MS / 1000;
    const commonOutput = [
      "-vf",
      `scale=${FORMAT.width}:${FORMAT.height},format=yuv420p`,
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-tune",
      "stillimage",
      "-c:a",
      "aac",
      "-b:a",
      "192k",
      "-shortest",
      clipPath,
    ];
    if (isSilent) {
      runFfmpeg([
        "-loop",
        "1",
        "-framerate",
        "30",
        "-t",
        String(duration),
        "-i",
        framePath,
        "-f",
        "lavfi",
        "-t",
        String(duration),
        "-i",
        "anullsrc=channel_layout=stereo:sample_rate=44100",
        ...commonOutput,
      ]);
    } else {
      runFfmpeg([
        "-loop",
        "1",
        "-framerate",
        "30",
        "-t",
        String(duration),
        "-i",
        framePath,
        "-i",
        audioPath,
        ...commonOutput,
      ]);
    }
    clips.push(clipPath);
    process.stdout.write(`[${i + 1}/${segments.length}] ${id}${isSilent ? " (silent)" : ""}\n`);
  }

  await browser.close();

  const listPath = path.join(OUT_DIR, "concat.txt");
  fs.writeFileSync(listPath, clips.map(concatLine).join("\n") + "\n");

  runFfmpeg(["-f", "concat", "-safe", "0", "-i", listPath, "-c", "copy", FINAL_PATH]);
  console.log(`\n✓ rendered ${FINAL_PATH}`);
})();
