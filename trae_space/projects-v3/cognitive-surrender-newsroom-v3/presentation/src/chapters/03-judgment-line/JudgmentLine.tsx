import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../registry/types";
import "./JudgmentLine.css";

export default function JudgmentLine({ step }: ChapterStepProps) {

  if (step === 0) {
    return (
      <div className="jl-scene scene-pad jl-tools">
        {["计算器", "GPS", "笔记本"].map((item) => (
          <div className="jl-tool" key={item}>
            <span className="label-mono">COGNITIVE TOOL</span>
            <strong>{item}</strong>
          </div>
        ))}
        <h2>外包认知，不是错。</h2>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="jl-scene scene-pad jl-line">
        <div className="jl-side">
          <span className="label-mono">TASK</span>
          <strong>任务</strong>
        </div>
        <div className="jl-center-line" />
        <div className="jl-side jl-side-hot">
          <span className="label-mono">JUDGMENT</span>
          <strong>判断</strong>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="jl-scene scene-pad jl-calc">
        <div className="jl-formula">237 × 49</div>
        <div className="jl-equals">=</div>
        <div className="jl-result">11613</div>
        <div className="jl-range">你仍知道：它应该是一万多。</div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="jl-scene scene-pad jl-risk">
        {["商业判断", "人生建议", "文章观点"].map((item, i) => (
          <div className="jl-risk-card" style={{ "--i": i } as CSSProperties} key={item}>
            {item}
          </div>
        ))}
        <div className="jl-risk-zone">不能只因为顺，就接管成“我的”。</div>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="jl-scene scene-pad jl-map">
        <svg viewBox="0 0 920 520" aria-hidden="true">
          <path className="jl-map-grid" d="M70 80H850M70 200H850M70 320H850M70 440H850M160 40V480M340 40V480M520 40V480M700 40V480" />
          <path className="jl-route-a" d="M120 420C250 280 330 430 450 250S720 110 820 250" />
          <path className="jl-route-b" d="M120 420C260 390 350 280 460 340S650 420 820 250" />
          <circle cx="120" cy="420" r="18" />
          <circle cx="820" cy="250" r="22" />
        </svg>
        <h2>路线可以外包，目的地不行。</h2>
      </div>
    );
  }

  return null;
}
