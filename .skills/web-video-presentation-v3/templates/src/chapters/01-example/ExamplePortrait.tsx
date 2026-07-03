import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./ExamplePortrait.css";

/**
 * Portrait reference chapter for 1080x1920 short-video exports.
 *
 * It reuses the same narrations.ts as the landscape chapter, but each step is
 * recomposed for vertical viewing. Class names intentionally use the `pv-`
 * prefix and CSS is scoped under [data-format="portrait"].
 */
export default function ExamplePortraitChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pv-scene portrait-scene">
        <div className="portrait-safe pv-cover">
          <div className="pv-kicker">Chapter 01</div>
          <h1 className="portrait-hero pv-title">
            <MaskReveal show duration={850}>
              <span>这是</span>
            </MaskReveal>
            <MaskReveal show delay={260} duration={850}>
              <em>first step</em>
            </MaskReveal>
          </h1>
          <div className="pv-cue">Tap to advance</div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="pv-scene portrait-scene">
        <div className="portrait-safe portrait-stack pv-stack">
          <div className="pv-step-num">02</div>
          <div className="pv-card">
            <div className="pv-kicker">每一步</div>
            <h2>独占整个竖屏</h2>
            <p>
              Same narration timing, new vertical composition. The phone video
              version is designed, not cropped.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="pv-scene portrait-scene">
        <div className="portrait-safe portrait-proof pv-proof">
          <div className="pv-kicker">Now</div>
          <blockquote>
            <MaskReveal show duration={900}>
              <span>Replace this with</span>
            </MaskReveal>
            <MaskReveal show delay={300} duration={900}>
              <em>your portrait chapter.</em>
            </MaskReveal>
          </blockquote>
          <div className="pv-foot">1080 x 1920 · short-video layout</div>
        </div>
      </div>
    );
  }

  return null;
}
