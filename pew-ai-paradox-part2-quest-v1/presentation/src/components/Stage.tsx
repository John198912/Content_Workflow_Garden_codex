import type { CSSProperties, ReactNode } from "react";
import type { FormatPreset } from "../formatPresets";
import { useStageScale } from "../hooks/useStageScale";

interface Props {
  format: FormatPreset;
  captureMode?: boolean;
  onAdvance(): void;
  children: ReactNode;
}

/**
 * The fixed-format stage. Click anywhere except interactive children = advance.
 *
 * Layout structure (3 nested elements):
 *   .app-shell    ← full viewport, flex-centers the fitter
 *   .stage-fitter ← sized to ACTUAL VISIBLE px (format.width*scale × format.height*scale)
 *                   so the layout system honestly sees what's on screen
 *                   and centers it bulletproof on every viewport / DPR.
 *   .stage-frame  ← raw format box, scaled from top-left into the fitter.
 *
 * Surface colors come from the active theme's CSS custom properties
 * (var(--shell), var(--surface)) generated from themes/all-themes.css.
 */
export function Stage({ format, captureMode = false, onAdvance, children }: Props) {
  const scale = useStageScale(format.width, format.height, {
    forceScale: captureMode ? 1 : undefined,
  });
  const fitterStyle: CSSProperties = {
    width: format.width * scale,
    height: format.height * scale,
  };
  const frameStyle: CSSProperties = {
    width: format.width,
    height: format.height,
    transform: `scale(${scale})`,
  };
  return (
    <div className="app-shell">
      <div className="stage-fitter" style={fitterStyle}>
        <div
          className="stage-frame"
          data-format={format.id}
          style={frameStyle}
          onClick={(e) => {
            const t = e.target as HTMLElement;
            if (t.closest("button, a, input, [data-no-advance]")) return;
            onAdvance();
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
