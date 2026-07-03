const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "..");
const segments = JSON.parse(
  fs.readFileSync(path.join(root, "audio-segments.json"), "utf8"),
);
const outDir = path.join(root, "rendered");
const frameDir = path.join(outDir, "frames");
const clipDir = path.join(outDir, "clips");
const finalPath = path.join(outDir, "ai-value-revaluation-v1.mp4");
const url = process.env.PRESENTATION_URL || "http://127.0.0.1:5175/";
const storageKey = "presentation-cursor-ai-value-v1";

fs.mkdirSync(frameDir, { recursive: true });
fs.mkdirSync(clipDir, { recursive: true });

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
  return Number(raw.toString().trim());
}

function runFfmpeg(args) {
  execFileSync("ffmpeg", ["-y", ...args], { stdio: "ignore" });
}

function slug(segment, index) {
  return `${String(index + 1).padStart(3, "0")}-${segment.chapter}-${segment.step}`;
}

function chapterIndex(id) {
  const order = [
    "coldopen",
    "skill-gap",
    "repricing",
    "three-stamps",
    "delegation",
    "action",
  ];
  const index = order.indexOf(id);
  if (index < 0) throw new Error(`unknown chapter: ${id}`);
  return index;
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
  });

  for (let i = 0; i < segments.length; i += 1) {
    const segment = segments[i];
    const id = slug(segment, i);
    const framePath = path.join(frameDir, `${id}.png`);
    const audioPath = path.join(root, "public", "audio", segment.audio);
    const clipPath = path.join(clipDir, `${id}.mp4`);

    if (!fs.existsSync(audioPath)) {
      throw new Error(`missing audio: ${audioPath}`);
    }

    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(
      ({ key, chapter, step }) => {
        window.localStorage.setItem(key, JSON.stringify({ chapter, step }));
      },
      { key: storageKey, chapter: chapterIndex(segment.chapter), step: segment.step - 1 },
    );
    await page.reload({ waitUntil: "networkidle" });
    await page.addStyleTag({
      content: `
        .pb-hover, .at, .auto-toggle, .asg, .auto-start-gate { display: none !important; }
        .stage-fitter { width: 1920px !important; height: 1080px !important; }
        .stage-frame { transform: scale(1) !important; box-shadow: none !important; }
        .app-shell { background: var(--shell) !important; }
      `,
    });
    await page.waitForTimeout(180);
    await page.screenshot({ path: framePath, fullPage: false });

    const duration = ffprobeDuration(audioPath);
    runFfmpeg([
      "-loop",
      "1",
      "-framerate",
      "30",
      "-t",
      String(duration + 0.18),
      "-i",
      framePath,
      "-i",
      audioPath,
      "-vf",
      "scale=1920:1080,format=yuv420p",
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
    ]);
    process.stdout.write(`[${i + 1}/${segments.length}] ${id}\n`);
  }

  await browser.close();

  const listPath = path.join(outDir, "concat.txt");
  fs.writeFileSync(
    listPath,
    segments
      .map((segment, index) => `file '${path.join(clipDir, `${slug(segment, index)}.mp4`)}'`)
      .join("\n"),
  );

  runFfmpeg(["-f", "concat", "-safe", "0", "-i", listPath, "-c", "copy", finalPath]);
  console.log(`rendered ${finalPath}`);
})();
