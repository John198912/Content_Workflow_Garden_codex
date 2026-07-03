import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./GreatRepricing.css";

export default function GreatRepricing({ step }: ChapterStepProps) {
  /* Step 0 — four cards merge */
  if (step === 0) {
    return (
      <div className="gr-scene gr-center">
        <div className="gr-merge">
          <div className="gr-four-bars">
            <span className="gr-bar gr-b1" /><span className="gr-bar gr-b2" />
            <span className="gr-bar gr-b3" /><span className="gr-bar gr-b4" />
          </div>
          <h1 className="gr-main-h">
            <MaskReveal show duration={1000}>
              <span>四条独立的线索</span>
            </MaskReveal>
          </h1>
          <h1 className="gr-main-h">
            <MaskReveal show delay={400} duration={1000}>
              <span className="gr-accent">指向同一个核心命题</span>
            </MaskReveal>
          </h1>
        </div>
      </div>
    );
  }

  /* Step 1 — tokenizable knowledge */
  if (step === 1) {
    return (
      <div className="gr-scene">
        <header className="gr-masthead">
          <span className="gr-kicker">可被token化的知识</span>
        </header>
        <hr className="rule" />
        <div className="gr-column gr-col-down">
          <h2 className="gr-col-h">正在系统性贬值</h2>
          <div className="gr-item-list">
            <div className="gr-item gr-item-1">Excel透视表怎么做</div>
            <div className="gr-item gr-item-2">Python爬虫怎么写</div>
            <div className="gr-item gr-item-3">营销漏斗有几个阶段</div>
          </div>
          <div className="gr-down-arrow">
            <svg viewBox="0 0 40 60" className="gr-arrow-svg">
              <line x1="20" y1="0" x2="20" y2="45" stroke="var(--accent)" strokeWidth="4" />
              <polygon points="20,50 12,38 28,38" fill="var(--accent)" />
            </svg>
            <span className="gr-arrow-label">坍缩成"问AI一句话就够了"</span>
          </div>
          <p className="gr-note">自助书卖的就是这种知识。所以自助书-26.3%。</p>
        </div>
      </div>
    );
  }

  /* Step 2 — non-tokenizable judgment */
  if (step === 2) {
    return (
      <div className="gr-scene">
        <header className="gr-masthead">
          <span className="gr-kicker">不可被token化的判断力</span>
        </header>
        <hr className="rule" />
        <div className="gr-column gr-col-up">
          <h2 className="gr-col-h">正在系统性升值</h2>
          <div className="gr-item-list">
            <div className="gr-item gr-item-good gr-item-1">五年行业浸泡的直觉</div>
            <div className="gr-item gr-item-good gr-item-2">踩过的坑，见过的失败</div>
            <div className="gr-item gr-item-good gr-item-3">"这件事不对劲"的嗅觉</div>
          </div>
          <div className="gr-up-arrow">
            <svg viewBox="0 0 40 60" className="gr-arrow-svg">
              <line x1="20" y1="50" x2="20" y2="5" stroke="var(--accent)" strokeWidth="4" />
              <polygon points="20,0 12,12 28,12" fill="var(--accent)" />
            </svg>
            <span className="gr-arrow-label">无法总结成一段prompt</span>
          </div>
          <p className="gr-note">专家产出是新手2-5倍。——Anthropic 40万次数据</p>
        </div>
      </div>
    );
  }

  /* Step 3 — the lever metaphor */
  if (step === 3) {
    return (
      <div className="gr-scene gr-center">
        <div className="gr-lever-block">
          <div className="gr-lever-visual">
            <svg viewBox="0 0 400 200" className="gr-lever-svg">
              <polygon points="200,180 185,50 215,50" fill="var(--text)" opacity="0.3" />
              <rect x="100" y="170" width="200" height="10" rx="2" fill="var(--text)" />
              <polygon points="200,180 110,195 110,185" fill="var(--accent)" />
              <text x="200" y="30" textAnchor="middle" className="gr-lever-label">AI = 最长杠杆</text>
              <text x="200" y="160" textAnchor="middle" className="gr-lever-label" fill="var(--accent)">▲ 判断力 = 支点</text>
            </svg>
          </div>
          <h2 className="gr-lever-h">
            <MaskReveal show duration={900}>
              <span>杠杆需要支点</span>
            </MaskReveal>
          </h2>
          <p className="gr-lever-sub">那个支点，是你知道往哪撬。</p>
        </div>
      </div>
    );
  }

  /* Step 4 — the core truth */
  if (step === 4) {
    return (
      <div className="gr-scene gr-center">
        <div className="gr-truth-block">
          <h1 className="gr-truth-h">
            <MaskReveal show duration={1200}>
              <span>这不是AI替代人的故事</span>
            </MaskReveal>
          </h1>
          <h1 className="gr-truth-h gr-muted">
            <MaskReveal show delay={500} duration={1200}>
              <span>也不是AI赋能人的故事</span>
            </MaskReveal>
          </h1>
          <hr className="rule" />
          <h1 className="gr-truth-h">
            <MaskReveal show delay={1000} duration={1200}>
              <span className="gr-accent">这是AI在对你积累的一切重新定价</span>
            </MaskReveal>
          </h1>
        </div>
      </div>
    );
  }

  /* Step 5 — transition to delegation gap */
  return (
    <div className="gr-scene gr-center">
      <div className="gr-next-block">
        <div className="gr-kicker">BUT WAIT</div>
        <h2 className="gr-next-h">
          <MaskReveal show duration={900}>
            <span>论文里还有个<br />被多数人跳过的发现</span>
          </MaskReveal>
        </h2>
        <hr className="rule" />
        <p className="gr-next-sub">它比"专家比新手强"更值得你花几分钟想。</p>
      </div>
    </div>
  );
}
