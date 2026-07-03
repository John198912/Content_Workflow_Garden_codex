#!/usr/bin/env node
/**
 * check-format-portrait.mjs — QA: verify format-presets consistency + portrait CSS scoping.
 *
 * Run from the skill root:
 *   node qa/check-format-portrait.mjs
 *
 * Checks:
 *   1. format-presets.json keys match formatPresets.ts exports
 *   2. All .pv-* CSS rules are scoped under [data-format="portrait"]
 *   3. No landscape CSS classes (.ex-*, .sr-*, etc.) appear under [data-format="portrait"]
 */
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const errors = [];

// ── 1. format-presets.json ↔ formatPresets.ts consistency ──
const jsonPath = join(ROOT, "templates", "format-presets.json");
const tsPath = join(ROOT, "templates", "src", "formatPresets.ts");

if (existsSync(jsonPath) && existsSync(tsPath)) {
  const json = JSON.parse(readFileSync(jsonPath, "utf8"));
  const jsonKeys = Object.keys(json).sort();

  const ts = readFileSync(tsPath, "utf8");
  // Extract the FORMAT_PRESETS object body
  const tsKeys = [];
  const presetMatch = ts.match(/FORMAT_PRESETS[^{]*\{([\s\S]*?)\};/);
  if (presetMatch) {
    const body = presetMatch[1];
    for (const m of body.matchAll(/^\s*(\w+):\s*\{/gm)) {
      tsKeys.push(m[1]);
    }
  }
  tsKeys.sort();

  if (jsonKeys.join(",") !== tsKeys.join(",")) {
    errors.push(
      `format-presets.json keys [${jsonKeys}] do not match formatPresets.ts keys [${tsKeys}]`,
    );
  } else {
    // Check each preset's width/height
    for (const key of jsonKeys) {
      const jsonPreset = json[key];
      const tsPresetRegex = new RegExp(
        `${key}:\\s*\\{[^}]*width:\\s*(\\d+)[^}]*height:\\s*(\\d+)`,
      );
      const tsMatch = ts.match(tsPresetRegex);
      if (tsMatch) {
        if (Number(tsMatch[1]) !== jsonPreset.width || Number(tsMatch[2]) !== jsonPreset.height) {
          errors.push(
            `format-presets.json ${key} (${jsonPreset.width}x${jsonPreset.height}) ` +
              `≠ formatPresets.ts (${tsMatch[1]}x${tsMatch[2]})`,
          );
        }
      }
    }
    console.log(`✓ format-presets: ${jsonKeys.length} presets, all match`);
  }
} else {
  console.log("⚠ format-presets.json or formatPresets.ts not found, skipping");
}

// ── 2. Portrait CSS scoping check ──
const cssFiles = [
  join(ROOT, "templates", "src", "styles", "base.css"),
  join(ROOT, "templates", "src", "chapters", "01-example", "ExamplePortrait.css"),
];

let portraitRules = 0;
let unscopedPvRules = 0;

for (const cssPath of cssFiles) {
  if (!existsSync(cssPath)) continue;
  const css = readFileSync(cssPath, "utf8");
  const lines = css.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Check for .pv- class usage
    if (line.includes(".pv-") && line.includes("{")) {
      portraitRules++;
      if (!line.includes('[data-format="portrait"]')) {
        // Check if the selector chain (possibly multi-line) includes data-format
        let fullSelector = line;
        let j = i;
        while (!fullSelector.includes("{") && j < lines.length - 1) {
          j++;
          fullSelector += " " + lines[j];
        }
        if (!fullSelector.includes('[data-format="portrait"]')) {
          unscopedPvRules++;
          errors.push(
            `${cssPath.split("/").pop()}:${i + 1} — .pv-* rule not scoped under [data-format="portrait"]`,
          );
        }
      }
    }
  }
}

if (portraitRules > 0 && unscopedPvRules === 0) {
  console.log(`✓ portrait CSS: ${portraitRules} .pv-* rules, all scoped under [data-format="portrait"]`);
} else if (portraitRules === 0) {
  console.log("⚠ no .pv-* rules found in checked CSS files");
}

// ── 3. Check landscape classes don't leak into portrait scope ──
const landscapePrefixes = [".ex-", ".sr-", ".al-", ".mt-", ".cr-", ".bc-", ".pe-", ".dg-", ".ap-"];
for (const cssPath of cssFiles) {
  if (!existsSync(cssPath)) continue;
  const css = readFileSync(cssPath, "utf8");
  const lines = css.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('[data-format="portrait"]')) {
      // Check this and next few lines for landscape prefixes
      for (let j = i; j < Math.min(i + 5, lines.length); j++) {
        for (const prefix of landscapePrefixes) {
          if (lines[j] && lines[j].includes(prefix) && !lines[j].includes(".pv-")) {
            errors.push(
              `${cssPath.split("/").pop()}:${j + 1} — landscape prefix ${prefix} found in portrait scope`,
            );
          }
        }
      }
    }
  }
}

// ── Result ──
if (errors.length > 0) {
  console.error(`\n✗ ${errors.length} QA issue(s) found:`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
} else {
  console.log("\n✓ All format/portrait QA checks passed");
}
