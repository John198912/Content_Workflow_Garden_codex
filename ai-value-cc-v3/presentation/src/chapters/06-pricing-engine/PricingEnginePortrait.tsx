import type { ChapterStepProps } from "../../registry/types";
import "../_shared/PortraitShared.css";

export default function PricingEnginePortrait({ step }: ChapterStepProps) {
  if (step === 0) {
    const signals = [["Anthropic","编程可补足 · 判断力不可替代"], ["OpenAI","工具成本 ↓"], ["Adobe","视角 · 判断力 · 品味"], ["Ferriss","信息型知识 ↓ · 血写的故事 ↑"]];
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">SYNTHESIS — 4 SIGNALS · 1 THESIS</div>
          <div className="pv-stack" style={{ gap: "28px" }}>
            {signals.map(([src, msg], i) => (
              <div key={i} className="pv-row">
                <span className="pv-row-label">{src}</span>
                <span className="pv-body">{msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">CORE THESIS — THE REPRICING</div>
          <div className="pv-row"><span className="pv-row-label">可 token 化</span><span className="pv-row-val">↓ 压低</span></div>
          <div className="pv-row pv-item-win"><span className="pv-row-label">不可 token 化</span><span className="pv-row-val"><em>↑ 抬升</em></span></div>
          <div className="pv-body">三秒可答：Excel 透视表 · Python 爬虫 · 营销漏斗</div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">NON-TOKENIZABLE JUDGMENT</div>
          <div className="pv-stack" style={{ gap: "20px" }}>
            <div className="pv-item">5-10 年行业浸泡</div>
            <div className="pv-item">踩过的坑</div>
            <div className="pv-item">失败模式</div>
            <div className="pv-item">肌肉直觉</div>
            <div className="pv-item pv-item-win">"这件事不对劲"的嗅觉</div>
          </div>
          <div className="pv-body">不是信息，是判断。信息可以被 token 化。判断不行。</div>
          <div className="pv-quote" style={{ fontSize: "48px" }}>AI = 杠杆 · <em>支点 = 你知道往哪撬</em></div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">SELF-AUDIT</div>
          <div className="pv-quote" style={{ fontSize: "64px" }}>
            你花最多时间精进的那项能力——
          </div>
          <div className="pv-body">可以被三秒钟回答</div>
          <div className="pv-body">还是需要<em style={{ color: "var(--accent)" }}>泡了五年的人</em>来判断？</div>
        </div>
      </div>
    );
  }
  return null;
}
