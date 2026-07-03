import type { ChapterStepProps } from "../../registry/types";
import "./PricingEngine.css";

export default function PricingEngine({ step }: ChapterStepProps) {
  if (step === 0) {
    const signals = [["Anthropic","编程可补足 · 判断力不可替代"],["OpenAI","工具成本 ↓"],["Adobe","视角 · 判断力 · 品味"],["Ferriss","信息型知识 ↓ · 血写的故事 ↑"]];
    return (
      <div className="pe-stage">
        <div className="ambient-orbs" />
        <div className="label-mono pe-head">SYNTHESIS — 4 SIGNALS · 1 THESIS</div>
        <div className="pe-signals">
          {signals.map(([src, msg], i) => (
            <div key={i} className="pe-sig-row">
              <span className="pe-sig-src">{src}</span>
              <span className="pe-sig-msg">{msg}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="pe-stage">
        <div className="ambient-orbs" />
        <div className="label-mono pe-head">CORE THESIS — THE REPRICING</div>
        <div className="pe-thesis">
          <div className="pe-thesis-down"><span className="pe-thesis-label">可被 token 化的知识</span><span className="pe-thesis-arrow">↓</span><span className="pe-thesis-val">压低</span></div>
          <div className="pe-thesis-up"><span className="pe-thesis-label">不可被 token 化的判断力</span><span className="pe-thesis-arrow pe-arrow-up">↑</span><span className="pe-thesis-val pe-val-win">抬升</span></div>
        </div>
        <div className="pe-examples">
          <span className="pe-ex-label">可 token 化 = 三秒可答：</span>
          <span className="pe-ex-item">Excel 透视表</span>
          <span className="pe-ex-item">Python 爬虫</span>
          <span className="pe-ex-item">营销漏斗</span>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="pe-stage">
        <div className="ambient-orbs" />
        <div className="label-mono pe-head">NON-TOKENIZABLE JUDGMENT</div>
        <div className="pe-judgment">
          <div className="pe-jud-list">
            <span className="pe-jud-item">5-10 年行业浸泡</span>
            <span className="pe-jud-item">踩过的坑</span>
            <span className="pe-jud-item">失败模式</span>
            <span className="pe-jud-item">肌肉直觉</span>
            <span className="pe-jud-item">"这件事不对劲"的嗅觉</span>
          </div>
          <div className="pe-jud-note">不是信息，是判断。信息可以被 token 化。判断不行。</div>
        </div>
        <div className="glow-card in pe-lever">
          <span className="pe-lever-text">AI = 越来越强的杠杆</span>
          <span className="pe-lever-sub">支点 = 你知道往哪撬</span>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="pe-stage">
        <div className="ambient-orbs" />
        <div className="label-mono pe-head">CAPABILITY INFLECTION — SELF-AUDIT</div>
        <div className="pe-question">
          <p className="pe-q-line">你现在花最多时间精进的那项能力——</p>
          <p className="pe-q-choices">
            <span className="pe-q-opt pe-opt-token">可以被三秒钟回答</span>
            <span className="pe-q-or">还是</span>
            <span className="pe-q-opt pe-opt-judge">需要一个泡了五年的人来判断</span>
          </p>
          <p className="pe-q-prompt">？</p>
        </div>
      </div>
    );
  }

  return null;
}
