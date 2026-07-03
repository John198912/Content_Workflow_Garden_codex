import type { ChapterStepProps } from "../../registry/types";
import "./SignalRoomPortrait.css";

export default function SignalRoomPortrait({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="pv-sr-stage portrait-scene">
        <div className="portrait-safe pv-sr-cover">
          <div className="pv-sr-kicker">RESEARCH BRIEF · 2026.06.16</div>
          <div className="pv-sr-hero">
            最擅长用 AI 编程的人
            <br />
            不是程序员
            <br />
            是<em>管理者</em>
          </div>
          <div className="pv-sr-meta">
            <span>5 economists</span>
            <span>·</span>
            <span>White House CEA</span>
          </div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    const feeds = [
      { date: "06.16", tag: "PAPER", headline: "Anthropic 经济学论文", detail: "40万次会话 · 23.5万用户 · 7个月" },
      { date: "06.16", tag: "LEAK", headline: "OpenAI 财报泄露", detail: "营收130.7亿 · 亏损209.2亿 · 1:1.60" },
      { date: "06.16", tag: "SURVEY", headline: "Adobe 创作者调查", detail: "8国 · 16000人 · 81% 认为人工判断至关重要" },
      { date: "06.12", tag: "CRASH", headline: "Tim Ferriss 书籍销量", detail: "五本书 · 2025年-46% · 自助类-26.3%" },
    ];
    return (
      <div className="pv-sr-stage portrait-scene">
        <div className="portrait-safe pv-sr-feed">
          <div className="pv-sr-feed-header">
            <span className="status-dot" />
            <span>SIGNAL FEED — 2026.06.12 ~ 06.16</span>
          </div>
          {feeds.map((f, i) => (
            <div key={i} className="pv-sr-feed-entry">
              <span className="pv-sr-feed-date">{f.date}</span>
              <div>
                <span className="pv-sr-feed-tag">{f.tag}</span>
                <p className="pv-sr-feed-headline">{f.headline}</p>
                <p className="pv-sr-feed-detail">{f.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="pv-sr-stage portrait-scene">
        <div className="portrait-safe pv-sr-decode">
          <div className="pv-sr-kicker">DECODE — 4 SIGNALS → 1 THESIS</div>
          <div className="pv-sr-decode-cmd">$ decode --signals 4 --cross-reference</div>
          <div className="pv-sr-decode-result">
            把四件事放在一起
            <br />
            <span className="pv-sr-decode-em">让你看到那个命题</span>
          </div>
          <div className="pv-sr-cue">then: what it means for you</div>
        </div>
      </div>
    );
  }

  return null;
}
