import type { ChapterStepProps } from "../../registry/types";
import "./Openai.css";

export default function Openai({ step }: ChapterStepProps) {
  /* step 0: financial numbers */
  if (step === 0) {
    return (
      <div className="op-stage op-fin-scene">
        <div className="op-mesh" />
        <div className="op-fin-head">
          <span className="kicker">信号二 · OpenAI 财报泄露 · 2026.06.16</span>
          <h2 className="op-fin-title">每赚 1 美元，花掉 1.60 美元</h2>
        </div>
        <div className="op-fin-grid">
          <div className="op-fin-cell op-fin-anim1">
            <span className="op-fin-num hero-num">$130.7B</span>
            <span className="op-fin-label">2025 营收</span>
            <span className="op-fin-sub label-mono">+250% vs 2024</span>
          </div>
          <div className="op-fin-cell op-fin-anim2">
            <span className="op-fin-num op-fin-num-loss hero-num">$209.2B</span>
            <span className="op-fin-label">运营亏损</span>
            <span className="op-fin-sub label-mono">含 $415.5B 重组费</span>
          </div>
          <div className="op-fin-cell op-fin-anim3">
            <span className="op-fin-num hero-num">~$80B</span>
            <span className="op-fin-label">调整后真实亏损</span>
            <span className="op-fin-sub label-mono">剔除一次性费用</span>
          </div>
          <div className="op-fin-cell op-fin-anim4">
            <span className="op-fin-num hero-num">1.60</span>
            <span className="op-fin-label">花/赚比</span>
            <span className="op-fin-sub label-mono">2024: 2.37</span>
          </div>
        </div>
        <div className="op-fin-ratio">
          <span className="op-ratio-text">每赚 1 美元花掉</span>
          <span className="op-ratio-num hero-num">$1.60</span>
        </div>
      </div>
    );
  }

  /* step 1: Microsoft vs Anthropic */
  if (step === 1) {
    return (
      <div className="op-stage op-cmp-scene">
        <div className="op-mesh" />
        <div className="op-cmp-head">
          <span className="kicker">被捆绑供应商 vs 季度盈利</span>
          <h2 className="op-cmp-title">两边的故事完全不同</h2>
        </div>
        <div className="op-cmp-split">
          <div className="op-cmp-side op-cmp-anim1">
            <span className="op-cmp-name">OpenAI</span>
            <span className="op-cmp-stat hero-num">$172B</span>
            <span className="op-cmp-desc">向微软支付（含 105.9 亿研发成本）<br/>实质是微软最大号的"被捆绑供应商"</span>
          </div>
          <div className="op-cmp-side op-cmp-anim2">
            <span className="op-cmp-name op-cmp-name-win">Anthropic</span>
            <span className="op-cmp-stat op-cmp-stat-accent hero-num">$5.59B</span>
            <span className="op-cmp-desc">Q2 运营利润 · 年化营收 $300B<br/>首超 OpenAI $250B · 企业付费稳定</span>
          </div>
        </div>
      </div>
    );
  }

  /* step 2: what it means */
  return (
    <div className="op-stage op-mean-scene">
      <div className="op-mesh" />
      <span className="op-mean-kicker kicker">对你意味着什么</span>
      <h2 className="op-mean-title">工具变便宜的大方向成立<br/>但路径不是直线</h2>
      <div className="op-mean-path">
        <span className="op-mean-dir">烧钱越多</span>
        <span className="op-mean-arrow">→</span>
        <span className="op-mean-dir">竞争越激烈</span>
        <span className="op-mean-arrow">→</span>
        <span className="op-mean-dir"><em>定价权转向买方</em></span>
      </div>
      <p className="op-mean-ipo">
        但 OpenAI 已秘密提交 IPO 申请，目标估值最高 <strong>1 万亿美元</strong>。<br/>
        盈利压力可能推高 API 定价。方向对，路径有起伏。
      </p>
    </div>
  );
}
