import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Closing.css";

export default function ClosingChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="cl-scene scene-pad cl-center">
        <MaskReveal show duration={800}><div className="cl-not">我不是你的导师</div></MaskReveal>
        <MaskReveal show delay={700} duration={900}>
          <div className="cl-am">我是走在前面半步<br />回头跟你说"这儿有个坑"的<span className="cl-accent">同路人</span></div>
        </MaskReveal>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="cl-scene scene-pad cl-center">
        <MaskReveal show duration={1000}>
          <h2 className="cl-echo">AI 能说一切<br />但不知道说什么</h2>
        </MaskReveal>
        <MaskReveal show delay={1000} duration={800}>
          <div className="cl-you"><span className="cl-accent">你知道。</span></div>
        </MaskReveal>
      </div>
    );
  }
  /* Step 2 — Final */
  return (
    <div className="cl-scene scene-pad cl-center">
      <div className="cl-final-wrap">
        <MaskReveal show duration={900}>
          <h2 className="cl-final-word">这一关<br />我们一起过</h2>
        </MaskReveal>
        <div className="cl-final-rule rule" />
        <MaskReveal show delay={1000} duration={600}>
          <div className="cl-brand">
            <img className="cl-brand-logo" src="/images/logo-avatar.jpg" alt="Logo" />
            <div className="cl-brand-name">江小马</div>
            <div className="cl-brand-tag">SOUL · 在迷雾中点过灯的旅人</div>
          </div>
        </MaskReveal>
        <MaskReveal show delay={1600} duration={600}>
          <div className="cl-cta">评论区留下你的答案——那四个问题，你答哪一个最难？</div>
        </MaskReveal>
      </div>
    </div>
  );
}
