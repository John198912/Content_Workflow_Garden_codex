import { createElement, type CSSProperties } from "react";
import manifest from "../visual-assets.json";
import type { PresentationFormat } from "./formatPresets";

export type VisualAssetType =
  | "source"
  | "generated"
  | "programmatic"
  | "placeholder";

export type VisualAssetStatus =
  | "planned"
  | "prompted"
  | "generated"
  | "ready"
  | "placeholder"
  | "blocked";

export interface VisualAssetVariant {
  format: PresentationFormat | "shared";
  file: string;
  width?: number;
  height?: number;
  ratio?: string;
  sha256?: string;
  safeCrop?: boolean;
  focalPoint?: { x: number; y: number };
  cropBox?: { x: number; y: number; width: number; height: number };
}

export interface VisualAsset {
  id: string;
  type: VisualAssetType;
  status: VisualAssetStatus;
  purpose: string;
  role: string;
  storyKind: string;
  truthPolicy: string;
  emotionIntent: string;
  alt: string;
  fallback: string;
  variants?: VisualAssetVariant[];
}

export interface VisualAssetsManifest {
  schemaVersion: number;
  defaults: {
    density: "light" | "balanced" | "image-led";
    storyKind: string;
    truthPolicy: string;
  };
  assets: VisualAsset[];
}

export interface VisualImageProps {
  assetId: string;
  format: PresentationFormat;
  fit?: "cover" | "contain";
  className?: string;
  style?: CSSProperties;
}

export const VISUAL_ASSETS = manifest as VisualAssetsManifest;

export function visualAssetById(assetId: string): VisualAsset | undefined {
  return VISUAL_ASSETS.assets.find((asset) => asset.id === assetId);
}

export function publicVisualPathToUrl(file: string): string {
  if (!file.startsWith("public/visuals/")) {
    throw new Error(`Visual asset path must start with public/visuals/: ${file}`);
  }
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return `${base}${file.slice("public/".length)}`;
}

export function pickVisualVariant(
  asset: VisualAsset,
  format: PresentationFormat,
): VisualAssetVariant | undefined {
  const variants = asset.variants ?? [];
  return (
    variants.find((variant) => variant.format === format) ??
    variants.find((variant) => variant.format === "shared")
  );
}

function objectPositionFor(variant: VisualAssetVariant): string | undefined {
  if (variant.cropBox) {
    const x = variant.cropBox.x + variant.cropBox.width / 2;
    const y = variant.cropBox.y + variant.cropBox.height / 2;
    return `${Math.round(x * 100)}% ${Math.round(y * 100)}%`;
  }
  if (variant.focalPoint) {
    return `${Math.round(variant.focalPoint.x * 100)}% ${Math.round(
      variant.focalPoint.y * 100,
    )}%`;
  }
  return undefined;
}

export function VisualImage({
  assetId,
  format,
  fit = "cover",
  className,
  style,
}: VisualImageProps) {
  const asset = visualAssetById(assetId);
  if (!asset) {
    console.warn(`Unknown visual asset "${assetId}".`);
    return createElement(
      "div",
      {
        className,
        style,
        "data-visual-asset-id": assetId,
        "data-visual-asset-missing": "asset",
      },
      `image pending: ${assetId}`,
    );
  }

  if (asset.type === "programmatic") {
    return createElement(
      "div",
      {
        className,
        style,
        "data-visual-asset-id": asset.id,
        "data-visual-asset-kind": "programmatic",
      },
      asset.fallback || asset.purpose,
    );
  }

  const variant = pickVisualVariant(asset, format);
  if (!variant) {
    console.warn(`Visual asset "${asset.id}" has no ${format} or shared variant.`);
    return createElement(
      "div",
      {
        className,
        style,
        "data-visual-asset-id": asset.id,
        "data-visual-asset-missing": "variant",
      },
      asset.fallback || `image pending: ${asset.id}`,
    );
  }

  const objectPosition = objectPositionFor(variant);
  return createElement("img", {
    className,
    src: publicVisualPathToUrl(variant.file),
    alt: asset.alt || asset.purpose,
    loading: "eager",
    decoding: "async",
    "data-visual-asset-id": asset.id,
    "data-visual-asset-format": variant.format,
    style: {
      display: "block",
      width: "100%",
      height: "100%",
      objectFit: fit,
      ...(objectPosition ? { objectPosition } : {}),
      ...style,
    } satisfies CSSProperties,
  });
}

export function visualAssetMarkerProps(assetId: string) {
  return { "data-visual-asset-id": assetId };
}
