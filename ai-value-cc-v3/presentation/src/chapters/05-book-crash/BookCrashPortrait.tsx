import type { ChapterStepProps } from "../../registry/types";
import "../_shared/PortraitShared.css";

export default function BookCrashPortrait({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">SIGNAL 04 — TIM FERRISS · BOOKSCAN</div>
          <div className="pv-stack" style={{ gap: "28px" }}>
            <div className="pv-row"><span className="pv-row-label">2022</span><span className="pv-row-val">基线</span></div>
            <div className="pv-row"><span className="pv-row-label">2023</span><span className="pv-row-val">-5%</span></div>
            <div className="pv-row"><span className="pv-row-label">2024</span><span className="pv-row-val">-13%</span></div>
            <div className="pv-row pv-item-win"><span className="pv-row-label">2025</span><span className="pv-row-val"><em>-46%</em></span></div>
          </div>
          <div className="pv-body">经纪人原话："唯一真正改变的因素是 AI 的加速"</div>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">INDUSTRY DATA + INTERFACE SHIFT</div>
          <div className="pv-stack" style={{ gap: "28px" }}>
            <div className="pv-row pv-item-win"><span className="pv-row-label">自助类</span><span className="pv-row-val"><em>-26.3%</em></span></div>
            <div className="pv-row"><span className="pv-row-label">成人非虚构</span><span className="pv-row-val">-9%</span></div>
            <div className="pv-row"><span className="pv-row-label">手工艺</span><span className="pv-row-val pv-item-win">+9.6%</span></div>
          </div>
          <div className="pv-body">2019: 书 = 查找表 → 2026: 免费聊天机器人 · 15 秒个性化方案</div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">THE 608-PAGE STORY</div>
          <div className="pv-body">朋友："太忙了读不了 608 页，能不能发几条要点？"</div>
          <div className="pv-body">结果：零人执行</div>
          <div className="pv-quote" style={{ fontSize: "56px" }}>沿路径阅读者 → 数千人<em>减掉 100+ 磅</em></div>
          <div className="pv-body">信息是免费的，但转化不是</div>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="pv-stage portrait-scene">
        <div className="portrait-safe pv-center" style={{ gap: "48px" }}>
          <div className="pv-kicker">THE TRANSFORMATION MARKET</div>
          <div className="pv-quote" style={{ fontSize: "64px" }}>
            信息市场在坍塌进聊天框
          </div>
          <div className="pv-quote" style={{ fontSize: "64px" }}>
            但转型市场——
          </div>
          <div className="pv-quote" style={{ fontSize: "64px" }}>
            一个人对你讲述他<em>流过血的故事</em>——
          </div>
          <div className="pv-body">变得越小、越怪、越有趣</div>
        </div>
      </div>
    );
  }
  return null;
}
