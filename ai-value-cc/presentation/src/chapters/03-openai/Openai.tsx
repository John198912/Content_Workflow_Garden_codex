import type { ChapterStepProps } from "../../registry/types";
import "./Openai.css";

export default function Openai({ step }: ChapterStepProps) {
  /* ── step 0: financials + burn rate ── */
  if (step === 0) {
    return (
      <div className="op-stage op-fin-scene">
        <div className="op-fin-head">
          <span className="op-fin-kicker kicker op-anim-fade">信号二 · 财报泄露</span>
          <span className="op-fin-src label-mono op-anim-fade-d">FORTUNE · FINANCIAL TIMES · 2026.06.16</span>
        </div>
        <hr className="rule op-fin-rule op-anim-grow" />

        <div className="op-fin-body">
          {/* hero burn ratio + visual bars */}
          <div className="op-ratio-col">
            <span className="op-ratio-label kicker op-anim-fade-d2">每赚 $1，花掉</span>
            <div className="op-ratio-numwrap">
              <span className="op-ratio-num hero-num op-anim-scale">$1.60</span>
            </div>
            <span className="op-ratio-prev label-mono op-anim-fade-d3">2024 · $2.37 / 美元</span>

            {/* burn-rate visual: 横向条形对比烧钱速度 */}
            <div className="op-burn op-anim-burnwrap">
              <div className="op-burn-row">
                <span className="op-burn-cap label-mono">赚</span>
                <div className="op-burn-track">
                  <div className="op-burn-bar op-burn-earn op-anim-grow-earn" />
                </div>
                <span className="op-burn-val">$1.00</span>
              </div>
              <div className="op-burn-row">
                <span className="op-burn-cap label-mono">花</span>
                <div className="op-burn-track">
                  <div className="op-burn-bar op-burn-spend op-anim-grow-spend" />
                </div>
                <span className="op-burn-val op-burn-val-accent">$1.60</span>
              </div>
              <span className="op-burn-gap label-mono op-anim-fade-d4">每美元烧掉 $0.60</span>
            </div>
          </div>

          {/* financials ledger */}
          <div className="op-fin-col">
            <div className="op-fin-item op-anim-fin1">
              <span className="op-fin-key label-mono">营收 · 2025</span>
              <span className="op-fin-val hero-num">$130.7B</span>
              <span className="op-fin-delta label-mono">+250% vs 2024 · $37B</span>
            </div>
            <div className="op-fin-item op-anim-fin2">
              <span className="op-fin-key label-mono">运营亏损</span>
              <span className="op-fin-val hero-num op-fin-val-loss">$209.2B</span>
            </div>
            <div className="op-fin-item op-anim-fin3">
              <span className="op-fin-key label-mono">调整后真实亏损</span>
              <span className="op-fin-val hero-num">~$80B</span>
              <span className="op-fin-note">剔除一次性重组费用 $415.5B（非营利→营利转换）</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: microsoft + anthropic contrast ── */
  if (step === 1) {
    return (
      <div className="op-stage op-contrast-scene">
        <div className="op-contrast-head op-anim-fade">
          <span className="kicker">背景 · 谁在赚这笔钱</span>
        </div>
        <div className="op-contrast-grid">
          {/* left: openai -> microsoft */}
          <div className="op-ct-left">
            <span className="op-ct-tag label-mono op-anim-ct-l">OPENAI → MICROSOFT</span>
            <div className="op-ct-numwrap op-anim-ct-l2">
              <span className="op-ct-num hero-num">$172B</span>
              <span className="op-ct-cap">2025 向微软支付</span>
            </div>
            <div className="op-ct-sub op-anim-ct-l3">
              <span className="op-ct-sub-num hero-num">$105.9B</span>
              <span className="op-ct-sub-cap label-mono">其中研发成本</span>
            </div>

            {/* 资金流向 SVG */}
            <div className="op-payflow op-anim-payflow">
              <svg viewBox="0 0 480 56" aria-hidden>
                <line x1="10" y1="28" x2="455" y2="28" className="op-payflow-line" />
                <polyline points="442,16 460,28 442,40" className="op-payflow-arrow" />
                <text x="232" y="20" textAnchor="middle" className="op-payflow-label">资金流</text>
              </svg>
            </div>

            <p className="op-ct-quote pull-quote op-anim-ct-l4">
              "微软最大号的<br />被捆绑供应商"
            </p>
          </div>

          <div className="op-ct-divider op-anim-divider" />

          {/* right: anthropic vs openai revenue */}
          <div className="op-ct-right">
            <span className="op-ct-tag label-mono op-anim-ct-r">ANTHROPIC VS OPENAI · 年化营收</span>

            {/* 营收条形对比 */}
            <div className="op-rev-bars">
              <div className="op-rev-bar-col op-anim-rev1">
                <span className="op-rev-val hero-num">$300B</span>
                <div className="op-rev-bar op-rev-anthropic op-anim-grow-rev1" />
                <span className="op-rev-name">Anthropic</span>
                <span className="op-rev-flag label-mono">首超</span>
              </div>
              <div className="op-rev-bar-col op-anim-rev2">
                <span className="op-rev-val hero-num op-rev-val-mute">$250B</span>
                <div className="op-rev-bar op-rev-openai op-anim-grow-rev2" />
                <span className="op-rev-name">OpenAI</span>
              </div>
            </div>

            <div className="op-ct-profit op-anim-profit">
              <span className="op-ct-profit-num hero-num">$5.59B</span>
              <span className="op-ct-profit-cap">Anthropic Q2 运营利润</span>
            </div>
            <p className="op-ct-note op-anim-ct-r4">Claude Code 成开发者刚需 · 企业付费稳定</p>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: what it means for you ── */
  return (
    <div className="op-stage op-mean-scene">
      <div className="op-mean-inner op-anim-mean">
        <span className="kicker op-mean-kicker">对你意味着什么</span>
        <div className="pull-quote op-mean-quote">
          <p>方向对</p>
          <p className="op-mean-sub">路径不是直线</p>
        </div>

        {/* SVG 波浪下降趋势线 —— 方向对，路径有起伏 */}
        <div className="op-trend">
          <svg viewBox="0 0 900 220" aria-hidden className="op-trend-svg">
            <line x1="0" y1="200" x2="900" y2="200" className="op-trend-axis" />
            <path
              d="M20,42 Q130,4 240,64 T470,104 T700,158 T860,178"
              className="op-trend-path op-anim-draw"
            />
            <circle cx="20" cy="42" r="7" className="op-trend-dot op-anim-dot-start" />
            <circle cx="860" cy="178" r="7" className="op-trend-dot op-anim-dot-end" />
            <text x="20" y="28" className="op-trend-cap">工具成本</text>
            <text x="860" y="200" textAnchor="end" className="op-trend-cap op-trend-cap-low">更低</text>
          </svg>
        </div>

        <div className="op-mean-forces">
          <div className="op-force op-force-down op-anim-force1">
            <span className="op-force-arrow">↓</span>
            <span className="op-force-text">竞争 · 开源 · 中国模型<br />推低使用成本</span>
          </div>
          <div className="op-force op-force-up op-anim-force2">
            <span className="op-force-arrow">↑</span>
            <span className="op-force-text">OpenAI 秘密提交 IPO<br />目标估值最高 <span className="op-force-iponum">$1万亿</span></span>
          </div>
        </div>
        <p className="op-mean-tail op-anim-fade-d2">盈利压力可能推高 API 定价</p>
      </div>
    </div>
  );
}
