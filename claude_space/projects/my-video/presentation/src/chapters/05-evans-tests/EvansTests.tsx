import type { ChapterStepProps } from "../../registry/types";
import "./EvansTests.css";

export default function EvansTests({ step }: ChapterStepProps) {
  return (
    <div className="et-scene">
      {/* Step 0: Benedict Evans silhouette card */}
      {step === 0 && (
        <div className="et-center">
          <div className="et-silhouette et-rise-in">
            <div className="et-avatar">
              <div className="et-avatar-inner" />
            </div>
            <p className="et-name">Benedict Evans</p>
            <span className="et-label-mono">前 a16z 合伙人</span>
            <div className="et-date-line et-fade-in-delay">
              <span className="et-date">2026.05.24</span>
            </div>
          </div>
        </div>
      )}

      {/* Step 1: Full-screen quote — "almost entirely bullshit" */}
      {step === 1 && (
        <div className="et-center">
          <div className="et-quote-block et-fade-in-up">
            <p className="et-quote-en">
              <span className="et-quote-italic">"almost entirely</span>
              <br />
              <span className="et-quote-italic et-accent">bullshit"</span>
            </p>
            <div className="et-quote-rule" />
            <p className="et-quote-cn">
              那些给 AI 就业冲击打分的努力，
              <br />
              <span className="et-accent">几乎全是扯淡</span>
            </p>
          </div>
        </div>
      )}

      {/* Step 2: Three test cards in a row */}
      {step === 2 && (
        <div className="et-center">
          <p className="et-section-title et-rise-in">三个测试，打脸所有预测模型</p>
          <div className="et-three-cards">
            <div className="et-test-card et-slide-left">
              <span className="et-test-icon">NEWSPAPER</span>
              <p className="et-test-name">报纸测试</p>
              <p className="et-test-line">互联网会摧毁新闻业吗？</p>
            </div>
            <div className="et-test-card et-rise-in">
              <span className="et-test-icon">UBER</span>
              <p className="et-test-name">Uber 测试</p>
              <p className="et-test-line">1995年能预测颠覆吗？</p>
            </div>
            <div className="et-test-card et-slide-right">
              <span className="et-test-icon">CPA</span>
              <p className="et-test-name">注册会计师测试</p>
              <p className="et-test-line">自动化一世纪，为什么更多？</p>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Newspaper test card expands — question mark */}
      {step === 3 && (
        <div className="et-center">
          <div className="et-expand-card et-scale-in">
            <span className="et-expand-kicker">报纸测试</span>
            <p className="et-expand-q et-accent">？</p>
            <p className="et-expand-text">
              你的模型能预测出
              <br />
              互联网会摧毁
              <br />
              新闻业的商业模式吗？
            </p>
          </div>
        </div>
      )}

      {/* Step 4: Uber test card expands — question mark */}
      {step === 4 && (
        <div className="et-center">
          <div className="et-expand-card et-slide-up">
            <span className="et-expand-kicker">Uber 测试</span>
            <p className="et-expand-q et-accent">？</p>
            <p className="et-expand-text">
              1995 年的互联网暴露度分析，
              <br />
              能预测出租车行业
              <br />
              被颠覆吗？
            </p>
          </div>
        </div>
      )}

      {/* Step 5: CPA test card expands — question mark */}
      {step === 5 && (
        <div className="et-center">
          <div className="et-expand-card et-rise-in">
            <span className="et-expand-kicker">注册会计师测试</span>
            <p className="et-expand-q et-accent">？</p>
            <p className="et-expand-text">
              一个世纪的财务自动化，
              <br />
              为什么 CPA 的数量
              <br />
              反而越来越多？
            </p>
          </div>
        </div>
      )}

      {/* Step 6: Three checkmarks + Jevons Paradox + connection to Amodei */}
      {step === 6 && (
        <div className="et-center">
          <div className="et-check-row et-rise-in">
            <div className="et-check-item">
              <span className="et-check-wrap et-draw-check"><span className="et-checkmark" /></span>
              <span className="et-check-label">报纸测试</span>
            </div>
            <div className="et-check-item">
              <span className="et-check-wrap et-draw-check et-check-delay-1"><span className="et-checkmark" /></span>
              <span className="et-check-label">Uber 测试</span>
            </div>
            <div className="et-check-item">
              <span className="et-check-wrap et-draw-check et-check-delay-2"><span className="et-checkmark" /></span>
              <span className="et-check-label">CPA 测试</span>
            </div>
          </div>
          <div className="et-jevons-tag et-fade-in-delay">
            <span className="et-jevons-label">杰文斯悖论</span>
            <span className="et-jevons-year">Jevons Paradox · 1865</span>
          </div>
          <p className="et-amodei-link et-fade-in-slow">
            与 Amodei <span className="et-accent">撞了车</span>
          </p>
        </div>
      )}
    </div>
  );
}
