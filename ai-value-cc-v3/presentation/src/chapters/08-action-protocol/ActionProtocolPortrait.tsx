import type { ChapterStepProps } from "../../registry/types";
import "../_shared/PortraitShared.css";

export default function ActionProtocolPortrait({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">ACTION PROTOCOL — WRITE 3 LINES</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-card">
              <h2 style={{ fontSize: "48px" }}>Marcus</h2>
              <div className="pv-body">5 年+ 经验 · "我的经验还值钱吗？"</div>
            </div>
            <div className="pv-card">
              <h2 style={{ fontSize: "48px" }}>Lily</h2>
              <div className="pv-body">2-3 年 · "学编程还是学领域？"</div>
            </div>
          </div>
          <div className="pv-quote" style={{ fontSize: "56px" }}>拿出一张纸，写<em>三行字</em></div>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">LINE 1 — WHAT AI CAN'T ANSWER</div>
          <div className="pv-quote" style={{ fontSize: "56px" }}>
            我在哪个具体场景下，别人问 AI、AI 给不了满意答案——但<em>我知道答案</em>。
          </div>
          <div className="pv-body">✗ "我擅长市场营销"</div>
          <div className="pv-body pv-item-win">✓ "这个渠道的气质跟我们的品牌不对"</div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">LINE 2 — HOW MUCH DID YOU DELEGATE</div>
          <div className="pv-quote" style={{ fontSize: "56px" }}>
            我把什么<em>真正交出去了</em>？
          </div>
          <div className="pv-stack" style={{ gap: "32px", flexDirection: "row", alignItems: "center" }}>
            <div className="pv-row" style={{ flex: 1 }}><span className="pv-row-label">现在</span><span className="pv-row-val"><em>10%</em></span></div>
            <span className="pv-body">→</span>
            <div className="pv-row pv-item-win" style={{ flex: 1 }}><span className="pv-row-label">可以做到</span><span className="pv-row-val"><em>40%</em></span></div>
          </div>
          <div className="pv-body">省下来的时间，够做几件只有我能做的事？</div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">LINE 3 — INFO OR JUDGMENT</div>
          <div className="pv-stack" style={{ gap: "32px" }}>
            <div className="pv-row"><span className="pv-row-label">信息循环</span><span className="pv-body">问 AI → 拿到答案 → 用掉</span></div>
            <div className="pv-row pv-item-win"><span className="pv-row-label">判断循环</span><span className="pv-body">先判断 → 对照 AI → 看差距 → 修正</span></div>
          </div>
          <div className="pv-quote" style={{ fontSize: "48px" }}>"差距" = <em>判断力在生长</em></div>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">FINAL</div>
          <div className="pv-body">如果有一天 AI 开始具备"什么值得做"的判断力——也许很久，也许很快。</div>
          <div className="pv-quote" style={{ fontSize: "48px" }}>
            你此刻积累的判断力，比你以为的<em>更值钱</em>。
          </div>
          <div className="pv-stack" style={{ gap: "16px" }}>
            <div className="pv-quote" style={{ fontSize: "56px" }}>AI 是最强的<em>杠杆</em></div>
            <div className="pv-body">但杠杆不知道往哪撬</div>
            <div className="pv-quote" style={{ fontSize: "72px" }}><em>你知道。</em></div>
          </div>
        </div>
      </div>
    );
  }
  return null;
}
