import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./SignalsOpenaiAdobe.css";

function FinanceNumbers() {
  return (
    <div className="soa-fin-grid">
      <div className="soa-fin-card">
        <span className="soa-fin-label">2025营收</span>
        <span className="soa-fin-num">$130.7亿</span>
        <span className="soa-fin-change soa-up">+250%</span>
      </div>
      <div className="soa-fin-card soa-fin-bad">
        <span className="soa-fin-label">运营亏损</span>
        <span className="soa-fin-num">$209.2亿</span>
        <span className="soa-fin-change soa-down">调整后~$80亿</span>
      </div>
      <div className="soa-fin-card soa-fin-wide">
        <span className="soa-fin-label">每赚$1花掉</span>
        <span className="soa-fin-num soa-accent-text">$1.60</span>
        <span className="soa-fin-change">改善自2024的$2.37</span>
      </div>
    </div>
  );
}

function AdobeStats() {
  const stats = [
    { pct: "87%", label: "加速业务增长", delay: 0 },
    { pct: "93%", label: "更快产出内容", delay: 120 },
    { pct: "57%", label: "需中度以上编辑", delay: 240, accent: true },
    { pct: "81%", label: "人工判断至关重要", delay: 360 },
    { pct: "85%", label: "反映个人声音", delay: 480 },
    { pct: "58%", label: "能与大团队竞争", delay: 600 },
  ];
  return (
    <div className="soa-stats-grid">
      {stats.map((s, i) => (
        <div key={i} className={`soa-stat-item ${s.accent ? "soa-stat-accent" : ""}`}
          style={{ animationDelay: `${s.delay}ms` }}>
          <span className="soa-stat-pct">{s.pct}</span>
          <span className="soa-stat-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function SignalsOpenaiAdobe({ step }: ChapterStepProps) {
  /* Step 0 — OpenAI finance */
  if (step === 0) {
    return (
      <div className="soa-scene">
        <header className="soa-masthead">
          <span className="soa-banner">Fortune · Financial Times</span>
          <span className="soa-date">2026-06-16</span>
        </header>
        <hr className="rule" />
        <div className="soa-hero">
          <h2 className="soa-h">
            <MaskReveal show duration={900}>
              <span>信号二：OpenAI财报泄露</span>
            </MaskReveal>
          </h2>
          <FinanceNumbers />
          <p className="soa-note">
            向微软支付172亿美元，其中105.9亿为研发成本。OpenAI在财务结构上，实质是微软最大号的被捆绑供应商。
          </p>
        </div>
      </div>
    );
  }

  /* Step 1 — Anthropic contrast */
  if (step === 1) {
    return (
      <div className="soa-scene">
        <header className="soa-masthead">
          <span className="soa-banner">CONTRAST</span>
        </header>
        <hr className="rule" />
        <div className="soa-contrast">
          <div className="soa-contrast-card soa-bad-card">
            <span className="soa-contrast-name">OpenAI</span>
            <span className="soa-contrast-val soa-red">运营亏损<br/>$209.2亿</span>
          </div>
          <div className="soa-contrast-vs">
            <span>VS</span>
          </div>
          <div className="soa-contrast-card soa-good-card">
            <span className="soa-contrast-name">Anthropic</span>
            <span className="soa-contrast-val soa-green">Q2运营利润<br/>$5.59亿</span>
            <span className="soa-contrast-extra">年化营收$300亿首超OpenAI</span>
          </div>
        </div>
        <p className="soa-note">
          Claude Code成了开发者刚需，企业付费意愿稳定。
        </p>
      </div>
    );
  }

  /* Step 2 — tool pricing tension */
  if (step === 2) {
    return (
      <div className="soa-scene soa-center">
        <div className="soa-tension-block">
          <h2 className="soa-h">
            <MaskReveal show duration={1000}>
              <span>工具变便宜的大方向成立</span>
            </MaskReveal>
          </h2>
          <div className="soa-zigzag">
            <svg viewBox="0 0 400 80" className="soa-zigzag-line">
              <polyline points="20,60 120,15 220,55 320,25 380,35"
                fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
              <circle cx="380" cy="35" r="6" fill="var(--accent)" />
              <text x="380" y="20" textAnchor="middle" className="soa-zigzag-label">IPO→?</text>
            </svg>
          </div>
          <p className="soa-note soa-center-text">
            OpenAI秘密IPO，目标估值最高1万亿美元。<br />盈利压力可能推高API定价。
          </p>
        </div>
      </div>
    );
  }

  /* Step 3 — Adobe intro */
  if (step === 3) {
    return (
      <div className="soa-scene">
        <header className="soa-masthead">
          <span className="soa-banner">Adobe Creators' Toolkit Report</span>
        </header>
        <hr className="rule" />
        <div className="soa-hero">
          <h2 className="soa-h">
            <MaskReveal show duration={900}>
              <span>信号三：Adobe创作者报告</span>
            </MaskReveal>
          </h2>
          <p className="soa-subtitle">
            Harris Poll调查 · 16000+创作者 · 8个国家 · 2026年5月
          </p>
        </div>
      </div>
    );
  }

  /* Step 4 — Adobe stats grid */
  if (step === 4) {
    return (
      <div className="soa-scene">
        <AdobeStats />
      </div>
    );
  }

  /* Step 5 — the quote */
  if (step === 5) {
    return (
      <div className="soa-scene soa-quote-scene">
        <div className="soa-quote-block">
          <div className="soa-quote-stripe" />
          <h2 className="soa-quote-h">
            <MaskReveal show duration={1200}>
              <span>"视角、判断力和品味</span>
            </MaskReveal>
            <br />
            <MaskReveal show delay={500} duration={1200}>
              <span className="soa-accent-text">正在变得更有价值</span>
            </MaskReveal>
            <span>"</span>
          </h2>
          <div className="soa-quote-byline">
            <span>— Mike Polner</span>
            <span className="soa-quote-role">Adobe 副总裁</span>
          </div>
          <p className="soa-note">方法论限制：调查对象限定为"social-first creators"</p>
        </div>
      </div>
    );
  }

  /* Step 6 — 85% control */
  if (step === 6) {
    return (
      <div className="soa-scene soa-center">
        <div className="soa-control-block">
          <div className="soa-control-num hero-num">85%</div>
          <h2 className="soa-control-h">
            创作者坚持最终创意决策<br />应该永远留在人手里
          </h2>
          <p className="soa-control-sub">
            44%需要随时查看、编辑或撤销。<br />
            <span className="soa-accent-text">控制不是采纳的障碍，是采纳的前提。</span>
          </p>
        </div>
      </div>
    );
  }

  /* Step 7 — transition: Tim Ferriss */
  return (
    <div className="soa-scene soa-next-scene">
      <div className="soa-next-block">
        <div className="soa-kicker">NEXT</div>
        <h2 className="soa-next-h">
          <MaskReveal show duration={900}>
            <span>四天前，Tim Ferriss发了篇让人头皮发麻的文章</span>
          </MaskReveal>
        </h2>
        <hr className="rule" />
      </div>
    </div>
  );
}
