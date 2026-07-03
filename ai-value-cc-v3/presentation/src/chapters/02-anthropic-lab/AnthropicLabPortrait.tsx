import type { ChapterStepProps } from "../../registry/types";
import "../_shared/PortraitShared.css";

export default function AnthropicLabPortrait({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">DATASET · 2025.10 — 2026.04</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-row"><span className="pv-row-label">会话</span><span className="pv-row-val"><em>40万</em></span></div>
            <div className="pv-row"><span className="pv-row-label">用户</span><span className="pv-row-val"><em>23.5万</em></span></div>
            <div className="pv-row"><span className="pv-row-label">周期</span><span className="pv-row-val"><em>7</em> 个月</span></div>
          </div>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">LAYER 1 — EXPERTISE LEVERAGE</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-row"><span className="pv-row-label">专家</span><span className="pv-row-val"><em>12</em> actions · <em>3200</em> words</span></div>
            <div className="pv-row"><span className="pv-row-label">新手</span><span className="pv-row-val">5 actions · 600 words</span></div>
            <div className="pv-row"><span className="pv-row-label">差距</span><span className="pv-row-val"><em>2—5x</em></span></div>
          </div>
          <div className="pv-body">每级 +13% (p&lt;0.001)</div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">LAYER 2 — OCCUPATION</div>
          <div className="pv-stack" style={{ gap: "24px" }}>
            <div className="pv-row"><span className="pv-row-label">软件工程师</span><span className="pv-row-val"><em>30%</em></span></div>
            <div className="pv-row"><span className="pv-row-label">律师</span><span className="pv-row-val">~28%</span></div>
            <div className="pv-row"><span className="pv-row-label">产品经理</span><span className="pv-row-val">~27%</span></div>
            <div className="pv-row"><span className="pv-row-label">销售</span><span className="pv-row-val">~26%</span></div>
          </div>
          <div className="pv-body">宽松定义差距仅 1pp</div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">LAYER 3 — UNEXPECTED</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-row"><span className="pv-row-label">工程师</span><span className="pv-row-val">30%</span></div>
            <div className="pv-row"><span className="pv-row-label">管理者</span><span className="pv-row-val pv-item-win"><em>31%</em></span></div>
          </div>
          <div className="pv-body">"may reflect management skills that transfer to directing an agent"</div>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">HUMAN-AI DIVISION</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-row"><span className="pv-row-label">人 · 规划</span><span className="pv-row-val"><em>70%</em></span></div>
            <div className="pv-row"><span className="pv-row-label">AI · 执行</span><span className="pv-row-val"><em>80%</em></span></div>
          </div>
          <div className="pv-quote" style={{ fontSize: "64px" }}>人决定建什么，AI 决定怎么建</div>
        </div>
      </div>
    );
  }
  if (step === 5) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">STRUCTURAL SHIFTS · 7 MONTHS</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-row"><span className="pv-row-label">调试</span><span className="pv-row-val">33%→19% <em>-42%</em></span></div>
            <div className="pv-row"><span className="pv-row-label">写作+数据</span><span className="pv-row-val pv-item-win">10%→20% <em>~2x</em></span></div>
            <div className="pv-row"><span className="pv-row-label">任务价值</span><span className="pv-row-val pv-item-win"><em>+27%</em></span></div>
          </div>
        </div>
      </div>
    );
  }
  if (step === 6) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">⚠ RESEARCH CAVEAT</div>
          <div className="pv-quote" style={{ fontSize: "56px" }}>
            如果专业知识的回报开始下降，那将意味着模型正在开始提供用户目前所带来的那种<em>关键判断力</em>。
          </div>
          <div className="pv-body">CURRENT SNAPSHOT · NOT PERMANENT</div>
        </div>
      </div>
    );
  }
  return null;
}
