import type { ChapterStepProps } from "../../registry/types";
import "../_shared/PortraitShared.css";

export default function MoneyTrackerPortrait({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">SIGNAL 02 — OPENAI FINANCIALS</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-row"><span className="pv-row-label">营收</span><span className="pv-row-val"><em>$130.7B</em></span></div>
            <div className="pv-row"><span className="pv-row-label">运营亏损</span><span className="pv-row-val">$209.2B</span></div>
            <div className="pv-row"><span className="pv-row-label">调整后亏损</span><span className="pv-row-val">~$80B</span></div>
            <div className="pv-row"><span className="pv-row-label">烧钱比</span><span className="pv-row-val"><em>$1:$1.60</em></span></div>
          </div>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">VENDOR LOCK vs PROFIT</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-row"><span className="pv-row-label">OpenAI 付微软</span><span className="pv-row-val">$172B</span></div>
            <div className="pv-row"><span className="pv-row-label">OpenAI 研发</span><span className="pv-row-val">$105.9B</span></div>
            <div className="pv-row pv-item-win"><span className="pv-row-label">Anthropic Q2</span><span className="pv-row-val"><em>$5.59B 利润</em></span></div>
          </div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">ECONOMIC INFLECTION</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-row pv-item-win"><span className="pv-row-label">✓ 成本</span><span className="pv-row-val">下降</span></div>
            <div className="pv-row"><span className="pv-row-label">✗ 定价</span><span className="pv-row-val">可能上涨</span></div>
          </div>
          <div className="pv-body">开源 + 中国模型 + 双雄竞争 → 成本↓ · IPO 盈利压力 → API 定价可能↑</div>
        </div>
      </div>
    );
  }
  return null;
}
