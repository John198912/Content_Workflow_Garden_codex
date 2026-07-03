import type { ChapterStepProps } from "../../registry/types";
import "./ActionProtocol.css";

export default function ActionProtocol({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ap-stage">
        <div className="ambient-orbs" />
        <div className="label-mono ap-head">ACTION PROTOCOL — WRITE 3 LINES</div>
        <div className="ap-profiles">
          <div className="ap-profile">
            <div className="ap-profile-name">Marcus</div>
            <div className="ap-profile-bg">5 年+ 经验</div>
            <div className="ap-profile-q">"我的经验还值钱吗？"</div>
          </div>
          <div className="ap-profile">
            <div className="ap-profile-name">Lily</div>
            <div className="ap-profile-bg">2-3 年</div>
            <div className="ap-profile-q">"学编程还是学领域？"</div>
          </div>
        </div>
        <div className="ap-cta">拿出一张纸，写三行字</div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="ap-stage">
        <div className="ambient-orbs" />
        <div className="label-mono ap-head">LINE 1 — WHAT AI CAN'T ANSWER</div>
        <div className="window-frame is-mac in ap-editor">
          <div className="wf-bar"><span className="wf-dots" /><span className="wf-title">my-audit.md</span></div>
          <div className="wf-body ap-editor-body">
            <div className="ap-line-num">1</div>
            <div className="ap-line-content">
              <span className="ap-line-text">我在哪个具体场景下，别人问 AI、AI 给不了满意答案——但我知道答案。</span>
            </div>
          </div>
        </div>
        <div className="ap-contrast">
          <div className="ap-bad"><span className="ap-bad-label">✗ 简历语言</span><span className="ap-bad-val">"我擅长市场营销"</span></div>
          <div className="ap-good"><span className="ap-good-label">✓ 具体场景</span><span className="ap-good-val">"这个渠道的气质跟我们的品牌不对"</span></div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="ap-stage">
        <div className="ambient-orbs" />
        <div className="label-mono ap-head">LINE 2 — HOW MUCH DID YOU DELEGATE</div>
        <div className="window-frame is-mac in ap-editor">
          <div className="wf-bar"><span className="wf-dots" /><span className="wf-title">my-audit.md</span></div>
          <div className="wf-body ap-editor-body">
            <div className="ap-line-num">2</div>
            <div className="ap-line-content"><span className="ap-line-text">我把什么真正交出去了？</span></div>
          </div>
        </div>
        <div className="ap-lever-shift">
          <div className="ap-shift-from"><span className="hero-num ap-shift-num">10%</span><span className="ap-shift-label">现在</span></div>
          <span className="ap-shift-arrow">→</span>
          <div className="glow-card in ap-shift-to"><span className="hero-num ap-shift-num ap-num-win">40%</span><span className="ap-shift-label">可以做到</span></div>
        </div>
        <div className="ap-shift-note">省下来的时间，够做几件只有我能做的事？</div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="ap-stage">
        <div className="ambient-orbs" />
        <div className="label-mono ap-head">LINE 3 — INFO OR JUDGMENT</div>
        <div className="ap-cycles">
          <div className="ap-cycle ap-cycle-info">
            <div className="ap-cycle-title">信息循环</div>
            <div className="ap-cycle-chain"><span>问 AI</span><span>→</span><span>拿到答案</span><span>→</span><span>用掉</span></div>
            <div className="ap-cycle-note">AI 比你积累得快</div>
          </div>
          <div className="ap-cycle ap-cycle-judge">
            <div className="ap-cycle-title">判断循环</div>
            <div className="ap-cycle-chain"><span>先判断</span><span>→</span><span>对照 AI</span><span>→</span><span>看差距</span><span>→</span><span>修正</span></div>
            <div className="ap-cycle-note ap-cycle-win">"差距" = 判断力在生长</div>
          </div>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="ap-stage">
        <div className="ambient-orbs" />
        <div className="window-frame is-mac in ap-final-win">
          <div className="wf-bar"><span className="wf-dots" /><span className="wf-title">final-output.txt</span><span className="status-dot" /></div>
          <div className="wf-body ap-final-body">
            <p className="ap-final-if">如果有一天 AI 开始具备"什么值得做"的判断力——</p>
            <p className="ap-final-maybe">也许很久，也许很快</p>
            <div className="ap-final-sep">─────────────────────</div>
            <p className="ap-final-body-text">你此刻积累的判断力，比你以为的更值钱。它长在一个真实的人、流过的汗、踩过的坑、做过的错误决定里。AI 能学到模式，但它还没学会体感。</p>
            <div className="ap-final-sep">─────────────────────</div>
            <div className="glow-card in ap-final-quote">
              <p className="ap-quote-1">AI 是最强的杠杆</p>
              <p className="ap-quote-2">但杠杆不知道往哪撬</p>
              <p className="ap-quote-final">你知道。</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
