export type PresentationFormat = "landscape" | "portrait";

export interface FormatPreset {
  id: PresentationFormat;
  width: number;
  height: number;
}

// Generated from ../format-presets.json by scaffold.sh. Keep the JSON as
// the source of truth so browser/runtime and Node export scripts agree.
export const FORMAT_PRESETS: Record<PresentationFormat, FormatPreset> = {
  landscape: { id: "landscape", width: 1920, height: 1080 },
  portrait: { id: "portrait", width: 1080, height: 1920 },
};

export const DEFAULT_FORMAT: PresentationFormat = "landscape";

export function parsePresentationFormat(
  raw: string | null | undefined,
): FormatPreset {
  if (raw && raw in FORMAT_PRESETS) {
    return FORMAT_PRESETS[raw as PresentationFormat];
  }
  if (raw) {
    console.warn(
      `Unknown presentation format "${raw}", falling back to landscape.`,
    );
  }
  return FORMAT_PRESETS[DEFAULT_FORMAT];
}

export function readPresentationFormat(): FormatPreset {
  if (typeof window === "undefined") return FORMAT_PRESETS[DEFAULT_FORMAT];
  const raw = new URLSearchParams(window.location.search).get("format");
  return parsePresentationFormat(raw);
}
