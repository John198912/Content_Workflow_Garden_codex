import type { ChapterStepProps } from "../../registry/types";
import "./MoneyTracker.css";

export default function MoneyTracker({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="mt-stage">
        <div className="ambient-orbs" />
        <div className="label-mono mt-head">SIGNAL 02 — OPENAI FINANCIALS · 2026.06.16</div>
        <div className="mt-dash">
          <div className="mt-dash-card"><span className="mt-dash-label">营收</span><span className="hero-num mt-dash-num">$130.7B</span><span className="mt-dash-sub">+250% vs 2024</span></div>
          <div className="mt-dash-card"><span className="mt-dash-label">运营亏损</span><span className="hero-num mt-dash-num mt-num-loss">$209.2B</span><span className="mt-dash-sub">含 $415.5B 重组费</span></div>
          <div className="mt-dash-card"><span className="mt-dash-label">调整后亏损</span><span className="hero-num mt-dash-num">~$80B</span><span className="mt-dash-sub">剔除一次性费用</span></div>
          <div className="mt-dash-card"><span className="mt-dash-label">烧钱比</span><span className="hero-num mt-dash-num">$1:$1.60</span><span className="mt-dash-sub">2024: $1:$2.37</span></div>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="mt-stage">
        <div className="ambient-orbs" />
        <div className="label-mono mt-head">VENDOR LOCK vs PROFIT ENGINE</div>
        <div className="mt-versus">
          <div className="mt-versus-col mt-versus-openai">
            <div className="mt-versus-name">OpenAI</div>
            <div className="mt-versus-tag">被捆绑供应商</div>
            <div className="mt-versus-data"><span className="mt-versus-label">付微软</span><span className="hero-num mt-versus-num">$172B</span></div>
            <div className="mt-versus-data"><span className="mt-versus-label">研发成本</span><span className="mt-versus-num">$105.9B</span></div>
          </div>
          <div className="mt-versus-div" />
          <div className="glow-card in mt-versus-col mt-versus-anthropic">
            <div className="mt-versus-name">Anthropic</div>
            <div className="mt-versus-tag mt-tag-win">季度盈利</div>
            <div className="mt-versus-data"><span className="mt-versus-label">Q2 利润</span><span className="hero-num mt-versus-num mt-num-win">$5.59B</span></div>
            <div className="mt-versus-data"><span className="mt-versus-label">年化营收</span><span className="mt-versus-num">$300B &gt; $250B</span></div>
          </div>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="mt-stage">
        <div className="ambient-orbs" />
        <div className="label-mono mt-head">ECONOMIC INFLECTION — DIRECTION ✓ · PATH ✗</div>
        <div className="mt-trend">
          <svg className="mt-trend-svg" viewBox="0 0 600 280">
            <line x1="40" y1="240" x2="560" y2="240" className="mt-trend-axis" />
            <line x1="40" y1="40" x2="40" y2="240" className="mt-trend-axis" />
            <path d="M 40 60 Q 200 100 350 140 T 560 200" className="mt-trend-line" />
            <text x="300" y="270" textAnchor="middle" className="mt-trend-label">工具成本 →</text>
            <text x="20" y="150" textAnchor="middle" className="mt-trend-label" transform="rotate(-90 20 150)">$ ↓</text>
            <circle cx="500" cy="180" r="6" className="mt-trend-ipo" />
            <text x="500" y="165" textAnchor="middle" className="mt-trend-ipo-label">IPO $1T</text>
          </svg>
          <div className="mt-trend-note">
            <span className="mt-trend-bullet">✓ 开源 + 中国模型 + 双雄竞争 → 成本下降</span>
            <span className="mt-trend-bullet mt-bullet-warn">✗ IPO 盈利压力 → API 定价可能上涨</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
