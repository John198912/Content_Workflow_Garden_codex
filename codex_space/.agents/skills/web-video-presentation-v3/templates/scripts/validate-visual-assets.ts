/**
 * validate-visual-assets.ts - keep visual-assets.json, files, chapters, and
 * asset usage in sync.
 *
 * Run via:
 *   npm run validate-visual-assets
 *   npm run validate-visual-assets -- --mode=export --format=portrait
 *   npm run validate-visual-assets -- --mode=export --allow-placeholders
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const MANIFEST_PATH = resolve(ROOT, "visual-assets.json");
const REGISTRY_PATH = resolve(ROOT, "src/registry/chapters.ts");
const CHAPTERS_DIR = resolve(ROOT, "src/chapters");
const VISUALS_DIR = resolve(ROOT, "public/visuals");

type Mode = "draft" | "export";
type Format = "landscape" | "portrait" | "both";
type AssetType = "source" | "generated" | "programmatic" | "placeholder";
type AssetStatus =
  | "planned"
  | "prompted"
  | "generated"
  | "ready"
  | "placeholder"
  | "blocked";
type PlacementFormat = "landscape" | "portrait" | "both" | "shared";

interface Placement {
  chapter: string;
  step: number;
  format: PlacementFormat;
  role: string;
  insertHint: string;
  durationPolicy: "main-3-7s" | "brief-ok" | "multi-step-hold" | "background";
}

interface Variant {
  format: "landscape" | "portrait" | "shared";
  file: string;
  width?: number;
  height?: number;
  ratio?: string;
  sha256?: string;
  safeCrop?: boolean;
  focalPoint?: { x: number; y: number };
  cropBox?: { x: number; y: number; width: number; height: number };
}

interface Asset {
  id: string;
  type: AssetType;
  status: AssetStatus;
  purpose: string;
  role: string;
  storyKind: string;
  truthPolicy: string;
  emotionIntent: string;
  alt: string;
  placements: Placement[];
  fallback: string;
  variants?: Variant[];
  source?: {
    url?: string;
    name?: string;
    license?: string;
    attribution?: string;
    retrievedAt?: string;
  };
  generation?: {
    prompt?: string;
    negativePrompt?: string;
    model?: string;
    generatedAt?: string;
    textInImage?: boolean;
  };
  implementationPath?: string;
  componentRef?: string;
  renderNotes?: string;
}

interface Manifest {
  schemaVersion: number;
  defaults: Record<string, unknown>;
  assets: Asset[];
}

interface Cli {
  mode: Mode;
  format: Format;
  allowPlaceholders: boolean;
}

function fail(errors: string[]): never {
  console.error("✗ validate-visual-assets failed");
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

function parseCli(): Cli {
  const modeRaw = process.argv.find((arg) => arg.startsWith("--mode="))?.slice("--mode=".length) ?? "draft";
  const formatRaw = process.argv.find((arg) => arg.startsWith("--format="))?.slice("--format=".length) ?? "landscape";
  if (modeRaw !== "draft" && modeRaw !== "export") {
    fail([`unknown --mode="${modeRaw}". Expected draft or export.`]);
  }
  if (formatRaw !== "landscape" && formatRaw !== "portrait" && formatRaw !== "both") {
    fail([`unknown --format="${formatRaw}". Expected landscape, portrait, or both.`]);
  }
  return {
    mode: modeRaw,
    format: formatRaw,
    allowPlaceholders: process.argv.includes("--allow-placeholders"),
  };
}

function readManifest(errors: string[]): Manifest {
  if (!existsSync(MANIFEST_PATH)) {
    fail([`missing visual-assets.json at ${MANIFEST_PATH}`]);
  }
  try {
    const parsed = JSON.parse(readFileSync(MANIFEST_PATH, "utf8")) as Manifest;
    if (parsed.schemaVersion !== 1) errors.push("visual-assets.json schemaVersion must be 1");
    if (!parsed.defaults || typeof parsed.defaults !== "object") errors.push("visual-assets.json defaults must be an object");
    if (!Array.isArray(parsed.assets)) errors.push("visual-assets.json assets must be an array");
    return parsed;
  } catch (err) {
    fail([`could not parse visual-assets.json: ${err instanceof Error ? err.message : String(err)}`]);
  }
}

async function chapterSteps(errors: string[]): Promise<Map<string, number>> {
  const result = new Map<string, number>();
  if (!existsSync(REGISTRY_PATH)) {
    errors.push(`missing registry: ${REGISTRY_PATH}`);
    return result;
  }
  const src = readFileSync(REGISTRY_PATH, "utf8");
  const ids = [...src.matchAll(/\bid:\s*["']([^"']+)["']/g)].map((m) => m[1]!);
  const folders = [...src.matchAll(/from\s+["']\.\.\/chapters\/([^"'\/]+)\/narrations["']/g)].map((m) => m[1]!);
  ids.forEach((id, index) => {
    const folder = folders.find((f) => f.endsWith(`-${id}`)) ?? folders[index];
    if (!folder) {
      errors.push(`chapter "${id}" has no narrations import`);
      return;
    }
    result.set(id, -1);
  });
  for (const id of ids) {
    const folder = folders.find((f) => f.endsWith(`-${id}`)) ?? folders[ids.indexOf(id)];
    if (!folder) continue;
    const file = join(CHAPTERS_DIR, folder, "narrations.ts");
    if (!existsSync(file)) {
      errors.push(`chapter "${id}" missing narrations.ts`);
      continue;
    }
    try {
      const mod = await import(pathToFileURL(file).href);
      if (!Array.isArray(mod.narrations)) {
        errors.push(`${file} must export narrations array`);
        continue;
      }
      result.set(id, mod.narrations.length);
    } catch (err) {
      errors.push(`could not load ${file}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  return result;
}

function hashFile(file: string): string {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

function imageSize(buffer: Buffer): { width: number; height: number } | null {
  if (buffer.length >= 24 && buffer[0] === 0x89 && buffer.toString("ascii", 1, 4) === "PNG") {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  if (buffer.length >= 10 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") {
    if (buffer.toString("ascii", 12, 16) === "VP8X" && buffer.length >= 30) {
      return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
    }
  }
  if (buffer.length >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) break;
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      if (marker >= 0xc0 && marker <= 0xc3) {
        return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
      }
      offset += 2 + length;
    }
  }
  return null;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function ratioOf(width: number, height: number): string {
  const d = gcd(width, height);
  return `${width / d}:${height / d}`;
}

function fileInsideVisuals(file: string): boolean {
  const resolved = resolve(ROOT, file);
  const rel = relative(VISUALS_DIR, resolved);
  return !rel.startsWith("..") && !rel.startsWith("/") && !file.includes("..") && file.startsWith("public/visuals/");
}

function placementApplies(placement: Placement, format: Format): boolean {
  return (
    format === "both" ||
    placement.format === format ||
    placement.format === "both" ||
    placement.format === "shared"
  );
}

function variantApplies(variant: Variant, format: Format): boolean {
  return format === "both" || variant.format === format || variant.format === "shared";
}

function validateAsset(
  asset: Asset,
  cli: Cli,
  chapterStepCounts: Map<string, number>,
  errors: string[],
  warnings: string[],
) {
  if (!asset.id || !/^[a-z0-9][a-z0-9-]*$/.test(asset.id)) errors.push(`asset id "${asset.id}" must be lowercase kebab-case`);
  if (!Array.isArray(asset.placements)) errors.push(`asset "${asset.id}" placements must be an array`);

  const placedForFormat = (asset.placements ?? []).some((placement) => placementApplies(placement, cli.format));
  if (cli.mode === "export" && placedForFormat) {
    if (asset.status === "placeholder" && cli.allowPlaceholders) {
      warnings.push(`asset "${asset.id}" is placeholder and will be exported because --allow-placeholders was set`);
    } else if (asset.status !== "ready") {
      errors.push(`asset "${asset.id}" is placed for export but status is "${asset.status}", expected ready`);
    }
  }

  for (const placement of asset.placements ?? []) {
    const count = chapterStepCounts.get(placement.chapter);
    if (count == null) {
      errors.push(`asset "${asset.id}" placement references unknown chapter "${placement.chapter}"`);
      continue;
    }
    if (!Number.isInteger(placement.step) || placement.step < 1 || placement.step > count) {
      errors.push(`asset "${asset.id}" placement ${placement.chapter}:${placement.step} is outside 1..${count}`);
    }
  }

  if (asset.type === "programmatic") {
    if (!asset.implementationPath || !asset.componentRef) {
      errors.push(`programmatic asset "${asset.id}" needs implementationPath and componentRef`);
    }
    return;
  }

  if (asset.type === "source") {
    if (!asset.source?.name || !asset.source.license || !asset.source.attribution) {
      errors.push(`source asset "${asset.id}" needs source.name, source.license, and source.attribution`);
    }
  }

  if (asset.type === "generated") {
    if (!asset.generation?.prompt || !asset.generation.negativePrompt || !asset.generation.model || !asset.generation.generatedAt) {
      errors.push(`generated asset "${asset.id}" needs prompt, negativePrompt, model, and generatedAt`);
    }
    if (asset.generation?.textInImage !== false) {
      errors.push(`generated asset "${asset.id}" must set generation.textInImage:false`);
    }
  }

  const variants = asset.variants ?? [];
  if (asset.status === "ready" && variants.length === 0) {
    errors.push(`ready asset "${asset.id}" needs at least one variant`);
  }

  const needsPortrait =
    cli.format === "both" &&
    placedForFormat &&
    ["hero", "evidence", "narrative"].includes(asset.role) &&
    !variants.some((variant) => variant.format === "portrait") &&
    !variants.some((variant) => variant.format === "shared" && (variant.focalPoint || variant.cropBox));
  if (needsPortrait) {
    errors.push(`asset "${asset.id}" needs a portrait variant, or shared variant with focalPoint/cropBox`);
  }

  for (const variant of variants) {
    if (!fileInsideVisuals(variant.file)) {
      errors.push(`asset "${asset.id}" variant path must stay under public/visuals/: ${variant.file}`);
      continue;
    }
    if (variant.format === "shared" && variant.safeCrop === true && !variant.focalPoint && !variant.cropBox) {
      errors.push(`asset "${asset.id}" shared safeCrop variant needs focalPoint or cropBox`);
    }
    if (!variantApplies(variant, cli.format) && cli.format !== "both") continue;
    const file = resolve(ROOT, variant.file);
    if (!existsSync(file)) {
      if (asset.status === "placeholder" || cli.mode === "draft") {
        warnings.push(`asset "${asset.id}" missing file in draft/placeholder mode: ${variant.file}`);
      } else {
        errors.push(`asset "${asset.id}" missing file: ${variant.file}`);
      }
      continue;
    }
    if (asset.status === "ready") {
      if (!variant.width || !variant.height || !variant.ratio || !variant.sha256) {
        errors.push(`asset "${asset.id}" ${variant.file} needs width, height, ratio, and sha256; run npm run visual-assets:refresh`);
      }
      const buffer = readFileSync(file);
      const size = imageSize(buffer);
      const actualHash = hashFile(file);
      if (variant.sha256 && variant.sha256 !== actualHash) {
        errors.push(`asset "${asset.id}" ${variant.file} sha256 differs; run npm run visual-assets:refresh`);
      }
      if (size) {
        if (variant.width && variant.width !== size.width) errors.push(`asset "${asset.id}" ${variant.file} width differs; run npm run visual-assets:refresh`);
        if (variant.height && variant.height !== size.height) errors.push(`asset "${asset.id}" ${variant.file} height differs; run npm run visual-assets:refresh`);
        if (variant.ratio && variant.ratio !== ratioOf(size.width, size.height)) {
          errors.push(`asset "${asset.id}" ${variant.file} ratio differs; run npm run visual-assets:refresh`);
        }
      }
    }
  }
}

function walkFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    const stat = statSync(file);
    if (stat.isDirectory()) out.push(...walkFiles(file));
    else out.push(file);
  }
  return out;
}

function scanDirectImagePaths(assetIds: Set<string>, errors: string[]) {
  const files = walkFiles(CHAPTERS_DIR).filter((file) => [".tsx", ".ts", ".css"].includes(extname(file)));
  const checks: Array<{ label: string; regex: RegExp }> = [
    { label: "img/src string", regex: /<img[\s\S]*?\bsrc\s*=\s*["'{`]([^"'}`]+)["'}`]/g },
    { label: "srcSet string", regex: /\bsrcSet\s*=\s*["'{`]([^"'}`]+)["'}`]/g },
    { label: "CSS url()", regex: /url\(\s*["']?([^"')]+)["']?\s*\)/g },
    { label: "backgroundImage", regex: /backgroundImage\s*:\s*["'`]([^"'`]+)["'`]/g },
  ];
  const remote = /https?:\/\//;
  for (const file of files) {
    const src = readFileSync(file, "utf8");
    const rel = relative(ROOT, file);
    if (remote.test(src)) {
      errors.push(`${rel} contains a remote URL; chapter image assets must go through visual-assets.json`);
    }
    for (const check of checks) {
      for (const match of src.matchAll(check.regex)) {
        const value = match[1] ?? "";
        if (value.startsWith("data:")) continue;
        if (value.includes("visual-asset") || assetIds.has(value)) continue;
        if (/\.(png|jpe?g|webp|gif|avif|svg)(\?|#)?/i.test(value) || value.startsWith("/") || value.startsWith("public/")) {
          errors.push(`${rel} uses direct ${check.label} "${value}"; use <VisualImage assetId="..."> instead`);
        }
      }
    }
  }
}

async function main() {
  const cli = parseCli();
  const errors: string[] = [];
  const warnings: string[] = [];
  const manifest = readManifest(errors);
  const chapterStepCounts = await chapterSteps(errors);

  const ids = new Set<string>();
  for (const asset of manifest.assets ?? []) {
    if (ids.has(asset.id)) errors.push(`duplicate asset id "${asset.id}"`);
    ids.add(asset.id);
    validateAsset(asset, cli, chapterStepCounts, errors, warnings);
  }
  scanDirectImagePaths(ids, errors);

  if (errors.length > 0) fail(errors);
  for (const warning of warnings) console.warn(`! ${warning}`);
  const placed = (manifest.assets ?? []).reduce((sum, asset) => sum + (asset.placements?.length ?? 0), 0);
  console.log(`✓ validate-visual-assets passed (${cli.mode}, ${cli.format}, ${manifest.assets.length} assets, ${placed} placements)`);
}

main().catch((err) => {
  fail([err instanceof Error ? err.message : String(err)]);
});
