import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

export default function Coldopen({ step }: ChapterStepProps) {
  /* ── step 0: hero reversal ── */
  if (step === 0) {
    return (
      <div className="co-stage co-hero-scene">
        <div className="co-hero-inner">
          <span className="co-hero-label kicker co-anim-fade">Anthropic 经济学论文 · 2026.06.16</span>
          <div className="co-hero-num-wrap">
            <span className="co-hero-num hero-num co-anim-scale">40万</span>
            <span className="co-hero-unit co-anim-fade-d">次 AI 编程数据</span>
          </div>
          <div className="co-hero-twist co-anim-rise-d2">
            <p className="co-hero-line1">最擅长编程的人，不是程序员</p>
            <p className="co-hero-line2">是<em className="co-hero-em">管理者</em></p>
          </div>
        </div>
        <svg className="co-hero-deco" viewBox="0 0 400 40" aria-hidden>
          <line x1="0" y1="20" x2="170" y2="20" className="co-deco-line" />
          <text x="200" y="26" textAnchor="middle" className="co-deco-text">ECON</text>
          <line x1="230" y1="20" x2="400" y2="20" className="co-deco-line" />
        </svg>
      </div>
    );
  }

  /* ── step 1: authority + four signals ── */
  if (step === 1) {
    return (
      <div className="co-stage co-signals-scene">
        <div className="co-signals-head">
          <span className="co-sig-date co-anim-drop">2026.6.16</span>
          <span className="co-sig-auth kicker co-anim-fade-d">
            5 位经济学家 · 白宫经济顾问委员会
          </span>
        </div>
        <hr className="rule co-sig-rule co-anim-grow" />
        <div className="co-sig-grid">
          <div className="co-sig-item co-anim-sig1">
            <span className="co-sig-num hero-num">01</span>
            <p className="co-sig-title">经济学论文</p>
            <p className="co-sig-src label-mono">Anthropic · 40万次会话</p>
          </div>
          <div className="co-sig-item co-anim-sig2">
            <span className="co-sig-num hero-num">02</span>
            <p className="co-sig-title">泄露财报</p>
            <p className="co-sig-src label-mono">OpenAI · 亏损209亿</p>
          </div>
          <div className="co-sig-item co-anim-sig3">
            <span className="co-sig-num hero-num">03</span>
            <p className="co-sig-title">创作者调查</p>
            <p className="co-sig-src label-mono">Adobe · 8国16000人</p>
          </div>
          <div className="co-sig-item co-anim-sig4">
            <span className="co-sig-num hero-num">04</span>
            <p className="co-sig-title">销量自由落体</p>
            <p className="co-sig-src label-mono">Tim Ferriss · 五本书</p>
          </div>
        </div>
        <div className="co-sig-converge co-anim-converge">
          <span className="co-sig-converge-text">指向同一命题</span>
        </div>
      </div>
    );
  }

  /* ── step 2: article intent ── */
  return (
    <div className="co-stage co-intent-scene">
      <div className="co-intent-inner co-anim-intent">
        <div className="kicker co-intent-label">本文意图</div>
        <div className="pull-quote co-intent-quote">
          <p>把四件事放在一起</p>
          <p className="co-intent-sub">让你看到那个命题</p>
        </div>
        <p className="co-intent-tail co-anim-fade-d">
          然后聊聊，它对你意味着什么
        </p>
      </div>
    </div>
  );
}
