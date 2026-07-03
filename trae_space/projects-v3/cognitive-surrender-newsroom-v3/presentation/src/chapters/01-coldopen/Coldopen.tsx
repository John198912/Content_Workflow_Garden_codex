import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

export default function Coldopen({ step }: ChapterStepProps) {

  if (step === 0) {
    return (
      <div className="co-scene scene-pad">
        <div className="co-kicker label-mono">Cognitive Surrender · Codex v3</div>
        <div className="co-doc">
          <div className="co-doc-top">
            <span />
            <span />
            <span />
          </div>
          <div className="co-doc-title">AI 给了你一份完整答案</div>
          <div className="co-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="co-actions">
            <b>copy</b>
            <b>edit</b>
            <b>submit</b>
          </div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="co-scene scene-pad co-question">
        <div className="co-doc co-dim">
          <div className="co-doc-title">交付已完成</div>
          <div className="co-lines">
            <i />
            <i />
            <i />
          </div>
        </div>
        <h1>
          <MaskReveal show>这份判断的</MaskReveal>
          <MaskReveal show delay={260}>
            理由是什么？
          </MaskReveal>
        </h1>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="co-scene scene-pad co-break">
        <div className="hero-num">03</div>
        <div>
          <div className="kicker">回答只剩一句</div>
          <h2>它是这么写的。</h2>
          <div className="co-chain">
            <span>观点</span>
            <i />
            <span>理由</span>
            <i className="co-chain-broken" />
            <span>承担</span>
          </div>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="co-scene scene-pad co-split">
        <div className="co-track">
          <span className="label-mono">USING AI</span>
          <strong>把任务交给工具</strong>
        </div>
        <div className="co-track co-track-hot">
          <span className="label-mono">SURRENDER</span>
          <strong>把判断交给工具</strong>
        </div>
        <div className="co-divider">不是同一件事</div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="co-scene scene-pad co-wheel-shot">
        <div className="co-wheel">
          <div className="co-wheel-ring" />
          <div className="co-wheel-spoke co-spoke-a" />
          <div className="co-wheel-spoke co-spoke-b" />
          <div className="co-wheel-hub">AI</div>
        </div>
        <div className="co-hand">你的手还在这里</div>
        <div className="co-control">控制权已经偏移</div>
        <h2>方向盘还在手里吗？</h2>
      </div>
    );
  }

  return null;
}
