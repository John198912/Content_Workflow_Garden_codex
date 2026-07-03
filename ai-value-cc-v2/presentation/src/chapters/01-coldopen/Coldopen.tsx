import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

/**
 * Chapter 1 · coldopen — 四件事同一天
 * CSS prefix: .co-   ·   3 steps (0–2)   ·   theme: newsroom-v2
 *
 * v2 dynamic signatures:
 *   step 0 — pulse (breaking dot) + typewriter + gradient-text + mesh + particles
 *   step 1 — trace (rule draw) + block-stagger (column reveal)
 *   step 2 — shimmer (warm light sweep)
 */
export default function Coldopen({ step }: ChapterStepProps) {
  /* ── step 0: hero reversal — 40万次数据 + 管理者反转 ── */
  if (step === 0) {
    return (
      <div className="co-stage co-hero-scene">
        <div className="co-mesh" />
        <div className="co-particles" />
        <div className="co-hero-inner">
          <span className="co-hero-label kicker">Anthropic 经济学论文 · 2026.06.16</span>
          <div className="co-hero-num-wrap">
            <span className="co-hero-num hero-num">40万</span>
            <span className="co-hero-unit">次 AI 编程数据</span>
          </div>
          <div className="co-hero-twist">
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

  /* ── step 1: authority + four signals — 分栏印刷揭示 ── */
  if (step === 1) {
    return (
      <div className="co-stage co-signals-scene">
        <div className="co-mesh" />
        <div className="co-signals-head">
          <span className="co-sig-date hero-num">2026.6.16</span>
          <span className="co-sig-auth kicker">
            5 位经济学家 · 白宫经济顾问委员会
          </span>
        </div>
        <hr className="co-sig-rule" />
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
        <div className="co-sig-converge">
          <span className="co-sig-converge-text">指向同一命题</span>
        </div>
      </div>
    );
  }

  /* ── step 2: article intent — shimmer 暖光扫过 ── */
  return (
    <div className="co-stage co-intent-scene">
      <div className="co-mesh" />
      <div className="co-intent-inner">
        <div className="co-intent-label kicker">本文意图</div>
        <div className="co-intent-quote pull-quote">
          <p>把四件事放在一起</p>
          <p className="co-intent-sub">让你看到那个命题</p>
        </div>
        <p className="co-intent-tail">
          然后聊聊，它对你意味着什么
        </p>
      </div>
    </div>
  );
}
