import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

const S1_DATE = { x: 240, y: 330, label: "5/22", event: "OpenAI 秘密提交 S-1", sub: "IPO 招股书草稿 · 高盛 & 摩根士丹利承销" };
const S2_DATE = { x: 240, y: 540, label: "5/26", event: "Sam Altman 当众认错", sub: "悉尼 · Accelerate AI Conference" };
const S3_DATE = { x: 240, y: 750, label: "5/28", event: "Anthropic 完成 H 轮融资", sub: "650 亿美元 · 估值 9,650 亿 · 反超 OpenAI" };

export default function Coldopen({ step }: ChapterStepProps) {
  return (
    <div className="co-scene">
      {/* Step 0: Hook + thesis */}
      {step === 0 && (
        <div className="co-center co-step0">
          <p className="co-hook co-rise-in">卷哥今天不灌鸡汤</p>
          <p className="co-thesis co-rise-in-delay">
            两位 AI 教父集体<span className="co-accent-text">改口</span>
          </p>
          <p className="co-subthesis co-fade-in-slow">不是因为他们想通了</p>
        </div>
      )}

      {/* Step 1: Timeline intro */}
      {step === 1 && (
        <div className="co-center">
          <p className="co-bridge co-fade-in">我带你看一组时间线</p>
          <p className="co-bridge-sub co-fade-in-delay">你自己品品这个"巧合"有多巧</p>
        </div>
      )}

      {/* Steps 2-7: Timeline visualization */}
      {step >= 2 && step <= 7 && (
        <svg className="co-timeline-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet">
          {/* Vertical line */}
          <line
            x1={S1_DATE.x} y1={S1_DATE.y}
            x2={S3_DATE.x} y2={S3_DATE.y}
            className={`co-timeline-line ${step >= 2 ? "co-drawn" : ""}`}
          />

          {/* S-1 node (step 2) */}
          <g className={`co-node ${step >= 2 ? "co-node-visible" : ""}`}>
            <circle cx={S1_DATE.x} cy={S1_DATE.y} r="8" className="co-node-dot" />
            <text x={S1_DATE.x + 44} y={S1_DATE.y - 8} className="co-node-label">{S1_DATE.label}</text>
            <text x={S1_DATE.x + 44} y={S1_DATE.y + 22} className="co-node-event">{S1_DATE.event}</text>
            {step >= 2 && (
              <text x={S1_DATE.x + 44} y={S1_DATE.y + 50} className="co-node-sub">{S1_DATE.sub}</text>
            )}
          </g>

          {/* Altman node (step 3) */}
          <g className={`co-node ${step >= 3 ? "co-node-visible" : ""}`}>
            <circle cx={S2_DATE.x} cy={S2_DATE.y} r="8" className="co-node-dot" />
            <text x={S2_DATE.x + 44} y={S2_DATE.y - 8} className="co-node-label">{S2_DATE.label}</text>
            <text x={S2_DATE.x + 44} y={S2_DATE.y + 22} className="co-node-event">{S2_DATE.event}</text>
            {step >= 3 && (
              <text x={S2_DATE.x + 44} y={S2_DATE.y + 50} className="co-node-sub">{S2_DATE.sub}</text>
            )}
          </g>

          {/* Anthropic node (step 4) */}
          <g className={`co-node ${step >= 4 ? "co-node-visible" : ""}`}>
            <circle cx={S3_DATE.x} cy={S3_DATE.y} r={step >= 4 ? 16 : 8} className={`co-node-dot ${step >= 4 ? "co-node-accent" : ""}`} />
            <text x={S3_DATE.x + 44} y={S3_DATE.y - 8} className="co-node-label">{S3_DATE.label}</text>
            <text x={S3_DATE.x + 44} y={S3_DATE.y + 22} className="co-node-event">{S3_DATE.event}</text>
            {step >= 4 && (
              <text x={S3_DATE.x + 44} y={S3_DATE.y + 50} className="co-node-sub co-accent-text">
                {S3_DATE.sub}
              </text>
            )}
          </g>

          {/* Step 5: 4-day highlight */}
          {step >= 5 && (
            <g className="co-highlight-segment">
              <line
                x1={S1_DATE.x + 22} y1={S1_DATE.y}
                x2={S2_DATE.x + 22} y2={S2_DATE.y}
                className="co-segment-accent"
              />
              <text x={S1_DATE.x + 42} y={(S1_DATE.y + S2_DATE.y) / 2 + 11} className="co-segment-label">
                4 天
              </text>
            </g>
          )}

          {/* Step 6: Headline cards */}
          {step >= 6 && (
            <g className={`co-headline-group ${step >= 6 ? "co-card-enter" : ""}`}>
              <rect x={780} y={380} width="480" height="110" rx="0" className="co-headline-card" />
              <text x={820} y={420} className="co-headline-source">Fortune · HR Executive</text>
              <text x={820} y={460} className="co-headline-text">"叙事软化" + "IPO 临近"并排标题</text>
            </g>
          )}

          {/* Step 7: Triangle + final conclusion */}
          {step >= 7 && (
            <g className="co-finale-group">
              <polygon
                points={`${S1_DATE.x},${S1_DATE.y} ${S2_DATE.x},${S2_DATE.y} ${S3_DATE.x},${S3_DATE.y}`}
                className="co-triangle"
              />
              <circle cx={S1_DATE.x} cy={S1_DATE.y} r="14" className="co-triangle-dot" />
              <circle cx={S2_DATE.x} cy={S2_DATE.y} r="14" className="co-triangle-dot" />
              <circle cx={S3_DATE.x} cy={S3_DATE.y} r="14" className="co-triangle-dot co-triangle-dot-accent" />
              {/* Final text overlay */}
              <rect x={840} y={300} width="860" height="480" rx="0" fill="var(--surface)" opacity="0.92" />
              <text x={1270} y={440} className="co-final-top">这不是阴谋论</text>
              <text x={1270} y={560} className="co-final-main">
                <tspan className="co-accent-svg">商业</tspan>的基本物理学
              </text>
              <line x1={1030} y1="600" x2="1510" y2="600" className="co-final-rule-svg" />
              <text x={1270} y={660} className="co-final-sub-svg">当你要把公司卖给公开市场</text>
              <text x={1270} y={700} className="co-final-sub-svg">你讲故事的方式必须变</text>
            </g>
          )}
        </svg>
      )}

      {/* Step 5 overlay: "4 days" callout */}
      {step === 5 && (
        <div className="co-overlay-right co-fade-in">
          <p className="co-highlight-label">S-1 提交后仅</p>
          <p className="co-highlight-num">4 天</p>
          <p className="co-highlight-label">Altman 公开发言转向</p>
        </div>
      )}
    </div>
  );
}
