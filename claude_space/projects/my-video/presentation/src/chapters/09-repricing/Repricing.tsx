import type { ChapterStepProps } from "../../registry/types";
import "./Repricing.css";

export default function Repricing({ step }: ChapterStepProps) {
  return (
    <div className="rp-scene">
      {/* Step 0: Threads gathering */}
      {step === 0 && (
        <div className="rp-center">
          <div className="rp-threads rp-fade-in">
            <span className="rp-thread rp-thread-1">四天改口</span>
            <span className="rp-thread rp-thread-2">Altman 认错</span>
            <span className="rp-thread rp-thread-3">Amodei 软化</span>
            <span className="rp-thread rp-thread-4">11.5万人裁员</span>
            <span className="rp-thread rp-thread-5">99% vs 32%</span>
            <span className="rp-thread rp-thread-6">tokenmaxxing</span>
          </div>
          <p className="rp-subtitle rp-rise-in">收拢所有线索</p>
        </div>
      )}

      {/* Step 1: Core thesis */}
      {step === 1 && (
        <div className="rp-center">
          <p className="rp-thesis rp-rise-in">AI 真正干的事</p>
          <p className="rp-thesis-main rp-rise-in-delay">
            不是让岗位<span className="rp-accent">消失</span>
          </p>
          <p className="rp-thesis-sub rp-fade-in-slow">
            而是给人力重新<span className="rp-accent">定价</span>
          </p>
        </div>
      )}

      {/* Step 2: Four tiers */}
      {step === 2 && (
        <div className="rp-center">
          <div className="rp-tiers">
            <div className="rp-tier rp-tier-bottom rp-rise-in">
              <span className="rp-tier-label">流程执行</span>
              <span className="rp-tier-arrow rp-arrow-down">↓</span>
              <span className="rp-tier-result rp-accent">被压价</span>
            </div>
            <div className="rp-tier rp-tier-mid rp-rise-in-delay">
              <span className="rp-tier-label">可标准化知识</span>
              <span className="rp-tier-arrow rp-arrow-flat">→</span>
              <span className="rp-tier-result">被工具化</span>
            </div>
            <div className="rp-tier rp-tier-high rp-fade-in-slow">
              <span className="rp-tier-label">中间层协调</span>
              <span className="rp-tier-arrow rp-arrow-partial">⇢</span>
              <span className="rp-tier-result">agent 部分接管</span>
            </div>
            <div className="rp-tier rp-tier-top rp-fade-in-slower">
              <span className="rp-tier-label rp-accent">定义问题 + 整合系统 + 承担责任</span>
              <span className="rp-tier-result rp-tier-gold">空前稀缺</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
