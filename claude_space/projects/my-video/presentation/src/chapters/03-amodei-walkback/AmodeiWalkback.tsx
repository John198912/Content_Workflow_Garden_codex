import type { ChapterStepProps } from "../../registry/types";
import "./AmodeiWalkback.css";

export default function AmodeiWalkback({ step }: ChapterStepProps) {
  return (
    <div className="am-scene">
      {/* Step 0: Fortune headline */}
      {step === 0 && (
        <div className="am-center">
          <div className="am-headline-card am-rise-in">
            <p className="am-source">Fortune</p>
            <div className="am-rule" />
            <p className="am-headline-en">Walking back AI jobs</p>
            <p className="am-headline-en">apocalypse prophecies</p>
            <p className="am-attribution">— Dario Amodei</p>
          </div>
        </div>
      )}

      {/* Step 1: 2025 prediction */}
      {step === 1 && (
        <div className="am-center">
          <span className="am-year-badge am-rise-in">2025 年预言</span>
          <div className="am-prediction-box am-rise-in-delay">
            <div className="am-stat-row">
              <span className="am-stat-num">50%</span>
              <span className="am-stat-label">初级白领工作将被消灭</span>
            </div>
            <div className="am-stat-row">
              <span className="am-stat-num">10–20%</span>
              <span className="am-stat-label">全球失业率</span>
            </div>
          </div>
          <p className="am-timeline am-fade-in">五年内</p>
        </div>
      )}

      {/* Step 2: Huang quote */}
      {step === 2 && (
        <div className="am-center">
          <div className="am-quote-bubble am-rise-in">
            <p className="am-quote-text">"他说的话我几乎全部不同意。"</p>
            <p className="am-quote-by">— 黄仁勋</p>
          </div>
        </div>
      )}

      {/* Step 3: New 2026 statement */}
      {step === 3 && (
        <div className="am-center">
          <span className="am-year-badge am-year-new am-rise-in">2026 年新说法</span>
          <div className="am-formula am-rise-in-delay">
            <div className="am-formula-part">
              <span className="am-formula-num">90%</span>
              <span className="am-formula-label">被自动化</span>
            </div>
            <span className="am-formula-arrow">→</span>
            <div className="am-formula-part">
              <span className="am-formula-num">10%</span>
              <span className="am-formula-label">由人来做</span>
            </div>
            <span className="am-formula-arrow">→</span>
            <div className="am-formula-part">
              <span className="am-formula-num">100%</span>
              <span className="am-formula-label">膨胀放大</span>
            </div>
          </div>
          <p className="am-result am-fade-in-delay">
            生产力放大 <span className="am-accent-text">十倍</span>
          </p>
        </div>
      )}

      {/* Step 4: Jevons Paradox */}
      {step === 4 && (
        <div className="am-center">
          <p className="am-reveal am-rise-in">卷哥拆给你听</p>
          <div className="am-jevons am-fade-in-delay">
            <div className="am-jevons-left">
              <p className="am-jevons-label">成本</p>
              <span className="am-arrow-down">↓</span>
            </div>
            <span className="am-jevons-arrow">→</span>
            <div className="am-jevons-right">
              <p className="am-jevons-label">需求</p>
              <span className="am-arrow-up am-accent-text">↑</span>
            </div>
          </div>
          <p className="am-jevons-caption am-fade-in-slow">
            杰文斯悖论 · Jevons Paradox · 1865
          </p>
          <p className="am-jevons-desc am-fade-in-slow">
            当一件事的成本下降，需求不但不萎缩，还会膨胀
          </p>
        </div>
      )}

      {/* Step 5: Same logic, different package */}
      {step === 5 && (
        <div className="am-center">
          <div className="am-compare-row am-rise-in">
            <div className="am-compare-item am-compare-old">
              <p className="am-compare-label">旧叙事</p>
              <p className="am-compare-text">AI 要灭掉一半白领</p>
            </div>
            <span className="am-compare-arrow">→</span>
            <div className="am-compare-item am-compare-new">
              <p className="am-compare-label">新叙事</p>
              <p className="am-compare-text">AI 让生产力翻十倍</p>
            </div>
          </div>
          <p className="am-compare-bridge am-fade-in-delay">同一套逻辑骨架</p>
        </div>
      )}

      {/* Step 6: Final metaphor */}
      {step === 6 && (
        <div className="am-center">
          <div className="am-final-group">
            <p className="am-final-line am-rise-in">故事的骨架没变</p>
            <p className="am-final-line-accent am-accent-text am-rise-in-delay">
              只是换了一身更适合上市的衣服
            </p>
            <div className="am-suit-visual am-fade-in-slow">
              <div className="am-suit-left">
                <span className="am-suit-tag am-tag-old">末日预言</span>
              </div>
              <span className="am-suit-arrow">→</span>
              <div className="am-suit-right">
                <span className="am-suit-tag am-tag-new">增强叙事</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
