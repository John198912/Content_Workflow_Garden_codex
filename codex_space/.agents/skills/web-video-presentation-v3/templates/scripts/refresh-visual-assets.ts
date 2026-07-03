/**
 * refresh-visual-assets.ts - populate file metadata in visual-assets.json.
 *
 * Reads image files referenced by variants and writes width/height/ratio/sha256
 * back to the manifest. No provider-specific image generation is performed.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const MANIFEST_PATH = resolve(ROOT, "visual-assets.json");

interface Variant {
  file: string;
  width?: number;
  height?: number;
  ratio?: string;
  sha256?: string;
}

interface Asset {
  id: string;
  type: string;
  variants?: Variant[];
}

interface Manifest {
  schemaVersion: number;
  defaults: Record<string, unknown>;
  assets: Asset[];
}

function imageSize(buffer: Buffer): { width: number; height: number } | null {
  if (
    buffer.length >= 24 &&
    buffer[0] === 0x89 &&
    buffer.toString("ascii", 1, 4) === "PNG"
  ) {
    return {
      width: buffer.readUInt32BE(16),
      height: buffer.readUInt32BE(20),
    };
  }

  if (buffer.length >= 10 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buffer.toString("ascii", 12, 16);
    if (chunk === "VP8X" && buffer.length >= 30) {
      const width = 1 + buffer.readUIntLE(24, 3);
      const height = 1 + buffer.readUIntLE(27, 3);
      return { width, height };
    }
  }

  if (buffer.length >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset < buffer.length) {
      if (buffer[offset] !== 0xff) break;
      const marker = buffer[offset + 1];
      const length = buffer.readUInt16BE(offset + 2);
      if (marker >= 0xc0 && marker <= 0xc3) {
        return {
          height: buffer.readUInt16BE(offset + 5),
          width: buffer.readUInt16BE(offset + 7),
        };
      }
      offset += 2 + length;
    }
  }

  return null;
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

function ratio(width: number, height: number): string {
  const d = gcd(width, height);
  return `${width / d}:${height / d}`;
}

function main() {
  if (!existsSync(MANIFEST_PATH)) {
    throw new Error(`${MANIFEST_PATH} not found`);
  }
  const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8")) as Manifest;
  let refreshed = 0;
  for (const asset of manifest.assets ?? []) {
    for (const variant of asset.variants ?? []) {
      if (!variant.file) continue;
      const file = resolve(ROOT, variant.file);
      if (!existsSync(file)) continue;
      const buffer = readFileSync(file);
      const size = imageSize(buffer);
      if (!size) continue;
      variant.width = size.width;
      variant.height = size.height;
      variant.ratio = ratio(size.width, size.height);
      variant.sha256 = createHash("sha256").update(buffer).digest("hex");
      refreshed++;
    }
  }
  writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`✓ refreshed ${refreshed} visual asset variant${refreshed === 1 ? "" : "s"}`);
}

main();
