import type { ChapterStepProps } from "../../registry/types";
import "./BookCrash.css";

export default function BookCrash({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="bc-stage">
        <div className="ambient-orbs" />
        <div className="label-mono bc-head">SIGNAL 04 — TIM FERRISS · BOOKSCAN SALES · 06.12</div>
        <div className="bc-chart-wrap">
          <svg className="bc-chart" viewBox="0 0 600 300">
            <line x1="60" y1="260" x2="560" y2="260" className="bc-axis" />
            <line x1="60" y1="40" x2="60" y2="260" className="bc-axis" />
            <polyline points="60,60 180,75 300,115 420,200 540,245" className="bc-line" />
            <circle cx="60" cy="60" r="5" className="bc-pt" />
            <circle cx="180" cy="75" r="5" className="bc-pt" />
            <circle cx="300" cy="115" r="5" className="bc-pt" />
            <circle cx="420" cy="200" r="5" className="bc-pt bc-pt-alert" />
            <circle cx="540" cy="245" r="5" className="bc-pt bc-pt-alert" />
            <text x="60" y="280" className="bc-year">2022</text>
            <text x="180" y="280" className="bc-year">2023</text>
            <text x="300" y="280" className="bc-year">2024</text>
            <text x="420" y="280" className="bc-year">2025</text>
            <text x="540" y="280" className="bc-year">2026</text>
            <text x="65" y="50" className="bc-label">基线</text>
            <text x="185" y="65" className="bc-label">-5%</text>
            <text x="305" y="105" className="bc-label">-13%</text>
            <text x="425" y="190" className="bc-label bc-label-alert">-46%</text>
            <text x="545" y="235" className="bc-label bc-label-alert">-57%</text>
          </svg>
          <div className="glow-card in bc-predict"><span className="bc-predict-text">预测：比 2022 少卖约 80%</span></div>
        </div>
        <div className="bc-agent"><span className="label-mono">经纪人原话：</span><span className="bc-agent-quote">"唯一真正改变的因素是 AI 的加速"</span></div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="bc-stage">
        <div className="ambient-orbs" />
        <div className="label-mono bc-head">INDUSTRY DATA + INTERFACE SHIFT</div>
        <div className="bc-industry">
          <div className="bc-ind-row bc-ind-down"><span className="bc-ind-name">自助类</span><span className="hero-num bc-ind-pct">-26.3%</span><span className="bc-ind-note">16 子类跌幅最大</span></div>
          <div className="bc-ind-row bc-ind-down"><span className="bc-ind-name">成人非虚构</span><span className="bc-ind-pct">-9%</span></div>
          <div className="bc-ind-row bc-ind-up"><span className="bc-ind-name">手工艺</span><span className="bc-ind-pct bc-pct-up">+9.6%</span></div>
          <div className="bc-ind-row bc-ind-up"><span className="bc-ind-name">宗教</span><span className="bc-ind-pct bc-pct-up">+1.6%</span></div>
        </div>
        <div className="bc-interface">
          <div className="bc-if-old"><span className="bc-if-label">2019</span><span className="bc-if-val">书 = 查找表 + 决策树</span></div>
          <span className="bc-if-arrow">→</span>
          <div className="bc-if-new"><span className="bc-if-label">2026</span><span className="bc-if-val">免费聊天机器人 · 15 秒个性化方案</span></div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="bc-stage">
        <div className="ambient-orbs" />
        <div className="label-mono bc-head">THE 608-PAGE STORY</div>
        <div className="window-frame is-mac in bc-story-win">
          <div className="wf-bar"><span className="wf-dots" /><span className="wf-title">messages — 2010</span></div>
          <div className="wf-body bc-story-body">
            <div className="bc-chat bc-chat-human"><span className="label-mono bc-chat-from">FRIEND</span><p className="bc-chat-msg">太忙了读不了 608 页，能不能发几条要点？</p></div>
            <div className="bc-chat bc-chat-result"><span className="label-mono bc-chat-from">RESULT</span><p className="bc-chat-msg bc-chat-zero">零人执行</p></div>
            <div className="bc-chat bc-chat-vs"><span className="label-mono bc-chat-from">VS</span><p className="bc-chat-msg bc-chat-win">沿路径阅读者 → 数千人减掉 100+ 磅</p></div>
          </div>
        </div>
        <div className="bc-insight">信息是免费的，但转化不是</div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="bc-stage">
        <div className="ambient-orbs" />
        <div className="label-mono bc-head">THE TRANSFORMATION MARKET</div>
        <div className="glow-card in bc-quote-card">
          <p className="bc-quote-line">信息市场在坍塌进聊天框</p>
          <p className="bc-quote-line bc-quote-but">但转型市场——</p>
          <p className="bc-quote-line bc-quote-final">一个人对你讲述他流过血的故事——</p>
          <p className="bc-quote-line bc-quote-tag">变得越小、越怪、越有趣</p>
        </div>
      </div>
    );
  }

  return null;
}
