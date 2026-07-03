import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

export default function Coldopen({ step }: ChapterStepProps) {
  /* Step 0 — newspaper masthead: date + big headline hint */
  if (step === 0) {
    return (
      <div className="co-scene">
        <header className="co-masthead">
          <span className="co-banner">THE DAILY SIGNAL</span>
          <span className="co-date">Monday · June 16, 2026</span>
        </header>
        <hr className="rule" />
        <div className="co-cover-body">
          <h1 className="co-cover-h">
            <MaskReveal show duration={1000}>
              <span>四件事同时爆发</span>
            </MaskReveal>
          </h1>
          <p className="co-cover-sub">
            <MaskReveal show delay={600} duration={900}>
              <span>互不相识。却指向同一个命题。</span>
            </MaskReveal>
          </p>
        </div>
        <div className="co-fold-mark">
          <span className="co-dot-accent" />
          <span className="co-click-cue">点击任意位置推进</span>
        </div>
      </div>
    );
  }

  /* Step 1 — four cards fly in from four directions */
  if (step === 1) {
    return (
      <div className="co-scene">
        <header className="co-masthead">
          <span className="co-banner">SPECIAL REPORT</span>
        </header>
        <hr className="rule" />
        <div className="co-cards-grid">
          <div className="co-card co-card-tl">
            <div className="co-card-icon">📰</div>
            <span className="co-card-label">Anthropic 经济学论文</span>
            <span className="co-card-data">40万次Claude Code会话</span>
          </div>
          <div className="co-card co-card-tr">
            <div className="co-card-icon">📊</div>
            <span className="co-card-label">OpenAI 财报泄露</span>
            <span className="co-card-data">年亏损209.2亿美元</span>
          </div>
          <div className="co-card co-card-bl">
            <div className="co-card-icon">🎨</div>
            <span className="co-card-label">Adobe 创作者报告</span>
            <span className="co-card-data">16000+创作者 × 8国</span>
          </div>
          <div className="co-card co-card-br">
            <div className="co-card-icon">📖</div>
            <span className="co-card-label">Tim Ferriss 博客</span>
            <span className="co-card-data">五本畅销书自由落体</span>
          </div>
        </div>
        <div className="co-lead-line">
          <span className="co-dot-accent" /> 四件互不相识的事
        </div>
      </div>
    );
  }

  /* Step 2 — cards flip to show their core claims */
  if (step === 2) {
    return (
      <div className="co-scene">
        <header className="co-masthead">
          <span className="co-banner">THE EVIDENCE</span>
        </header>
        <hr className="rule" />
        <div className="co-cards-grid co-cards-flipped">
          <div className="co-card co-card-tl co-active">
            <span className="co-card-headline">编程能力可被AI补足</span>
            <span className="co-card-foot">成功率只差5个百分点</span>
          </div>
          <div className="co-card co-card-tr co-dim">
            <span className="co-card-headline">AI公司烧钱竞赛</span>
            <span className="co-card-foot">每赚1元花1.6元</span>
          </div>
          <div className="co-card co-card-bl co-dim">
            <span className="co-card-headline">视角·判断力·品味</span>
            <span className="co-card-foot">正在变成核心差异化</span>
          </div>
          <div className="co-card co-card-br co-dim">
            <span className="co-card-headline">信息市场在坍塌</span>
            <span className="co-card-foot">但转型市场在崛起</span>
          </div>
        </div>
      </div>
    );
  }

  /* Step 3 — cards merge into one big headline */
  if (step === 3) {
    return (
      <div className="co-scene">
        <div className="co-merge-title">
          <div className="co-four-stripes">
            <span className="co-stripe co-st-1" />
            <span className="co-stripe co-st-2" />
            <span className="co-stripe co-st-3" />
            <span className="co-stripe co-st-4" />
          </div>
          <h1 className="co-merge-h">
            <MaskReveal show duration={1200}>
              <span>四条信号指向同一件事</span>
            </MaskReveal>
          </h1>
        </div>
      </div>
    );
  }

  /* Step 4 — the big claim */
  if (step === 4) {
    return (
      <div className="co-scene co-claim-scene">
        <div className="co-claim-block">
          <div className="co-kicker">HEADLINE</div>
          <h1 className="co-claim-h">
            <MaskReveal show duration={1200}>
              <span>AI时代最值钱的</span>
            </MaskReveal>
            <br />
            <MaskReveal show delay={500} duration={1200}>
              <span className="co-accent">不是编程能力</span>
            </MaskReveal>
          </h1>
        </div>
      </div>
    );
  }

  /* Step 5 — counter-point */
  if (step === 5) {
    return (
      <div className="co-scene co-claim-scene">
        <div className="co-claim-block">
          <div className="co-kicker">REVELATION</div>
          <h1 className="co-claim-h">
            <MaskReveal show duration={1000}>
              <span>是</span>
            </MaskReveal>
            <br />
            <MaskReveal show delay={400} duration={1200}>
              <span className="co-accent">管理者的判断力</span>
            </MaskReveal>
          </h1>
          <p className="co-source-line">
            来源：Anthropic · 经济学论文 · 7个月真实数据
          </p>
        </div>
      </div>
    );
  }

  /* Step 6 — transition to next chapter */
  if (step === 6) {
    return (
      <div className="co-scene co-trans-scene">
        <div className="co-trans-block">
          <div className="co-kicker">NEXT</div>
          <h2 className="co-trans-h">
            <MaskReveal show duration={900}>
              <span>先看第一件事</span>
            </MaskReveal>
          </h2>
          <hr className="rule" />
          <p className="co-trans-sub">
            Anthropic 分析了约40万次真实的AI编程数据<br />
            23.5万个用户 · 跨度7个月<br />
            研究团队里有五位经济学家
          </p>
        </div>
      </div>
    );
  }

  /* Step 7 — chapter title card for signals-anthropic */
  return (
    <div className="co-scene co-title-scene">
      <div className="co-title-block">
        <div className="co-chapter-num hero-num">02</div>
        <h2 className="co-title-h">
          <MaskReveal show duration={900}>
            <span>信号一：Anthropic经济学论文</span>
          </MaskReveal>
        </h2>
        <hr className="rule" />
        <p className="co-title-sub">
          三个层次的核心发现。从40万次数据中浮现的真相。
        </p>
      </div>
    </div>
  );
}
