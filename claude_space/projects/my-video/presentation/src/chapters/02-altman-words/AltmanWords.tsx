import type { ChapterStepProps } from "../../registry/types";
import "./AltmanWords.css";

export default function AltmanWords({ step }: ChapterStepProps) {
  return (
    <div className="aw-scene">
      {/* Step 0: First quote — the headline quote */}
      {step === 0 && (
        <div className="aw-center">
          <div className="aw-quote-card aw-rise-in">
            <p className="aw-quote-en">"I'm delighted to be wrong about this."</p>
            <div className="aw-rule" />
            <p className="aw-quote-cn">我很高兴自己错了</p>
            <p className="aw-attribution">— Sam Altman · 悉尼 · 2026.5.26</p>
          </div>
        </div>
      )}

      {/* Step 1: Second quote */}
      {step === 1 && (
        <div className="aw-center">
          <div className="aw-quote-card aw-rise-in">
            <p className="aw-quote-cn-lg">"我以为到现在，初级白领岗位被淘汰的情况，会比实际发生的严重得多。"</p>
          </div>
        </div>
      )}

      {/* Step 2: Third quote */}
      {step === 2 && (
        <div className="aw-center">
          <div className="aw-quote-card aw-rise-in">
            <p className="aw-quote-cn-lg">"在更广泛的社会和经济影响上，我的判断相当错误。"</p>
          </div>
        </div>
      )}

      {/* Step 3: Before/After contrast */}
      {step === 3 && (
        <div className="aw-split">
          <div className="aw-before aw-slide-left">
            <p className="aw-period">2025 年 6 月</p>
            <p className="aw-statement aw-accent-text">"初级岗位面临即时淘汰风险"</p>
            <p className="aw-statement-sub">"大量客服岗位将消失"</p>
          </div>
          <div className="aw-divider" />
          <div className="aw-after aw-slide-right">
            <p className="aw-period">2026 年 5 月</p>
            <p className="aw-statement">"我很高兴自己错了"</p>
            <p className="aw-statement-sub aw-text-mute">"我的判断相当错误"</p>
          </div>
        </div>
      )}

      {/* Step 4: Slack anecdote */}
      {step === 4 && (
        <div className="aw-center">
          <div className="aw-slack-mock aw-rise-in">
            <div className="aw-slack-header">
              <span className="aw-slack-dot" />
              <span className="aw-slack-dot" />
              <span className="aw-slack-dot" />
              <span className="aw-slack-channel"># direct-messages</span>
            </div>
            <div className="aw-slack-msg">
              <p className="aw-slack-sender">Sam (via AI)</p>
              <p className="aw-slack-body">Hey, following up on the Q3 projections...</p>
            </div>
            <div className="aw-slack-msg aw-slack-reply">
              <p className="aw-slack-sender">Recipient</p>
              <p className="aw-slack-body">...is this AI? 🤔</p>
            </div>
          </div>
          <p className="aw-caption aw-fade-in">他试过用 AI 替自己回 Slack 和邮件</p>
          <p className="aw-caption-sub aw-fade-in-delay">对方一发现是 AI，反应就变差了</p>
        </div>
      )}

      {/* Step 5: Insight — "makes it look like personal reflection" */}
      {step === 5 && (
        <div className="aw-center">
          <p className="aw-insight aw-rise-in">这个细节很妙</p>
          <div className="aw-insight-cols aw-fade-in-slow">
            <div className="aw-insight-col">
              <p className="aw-col-label">看起来像</p>
              <p className="aw-col-main">个人感悟</p>
            </div>
            <div className="aw-insight-vs">vs</div>
            <div className="aw-insight-col aw-col-dim">
              <p className="aw-col-label">实际上是</p>
              <p className="aw-col-main aw-accent-text">财报需要</p>
            </div>
          </div>
        </div>
      )}

      {/* Step 6: Final punch */}
      {step === 6 && (
        <div className="aw-center">
          <div className="aw-valuation aw-rise-in">
            <div className="aw-val-item">
              <p className="aw-val-num">$9,650 亿</p>
              <p className="aw-val-label">Anthropic H 轮估值</p>
            </div>
            <div className="aw-val-vs">≈</div>
            <div className="aw-val-item">
              <p className="aw-val-num">$1 万亿+</p>
              <p className="aw-val-label">OpenAI IPO 目标</p>
            </div>
          </div>
          <p className="aw-final aw-rise-in-delay">
            CEO 在 IPO 前的每一句公开发言
          </p>
          <p className="aw-final-accent aw-accent-text aw-fade-in-slow">
            都是经过定价的
          </p>
        </div>
      )}
    </div>
  );
}
