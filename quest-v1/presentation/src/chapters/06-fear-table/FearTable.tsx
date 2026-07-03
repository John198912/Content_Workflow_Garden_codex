import type { ChapterStepProps } from "../../registry/types";
import "./FearTable.css";

const TABLE_ROWS = [
  { layer: "1. 经济", fear: "我的工作", replace: "替代任务，不是工作", level: "warn" },
  { layer: "2. 安全", fear: "我的隐私", replace: "你不信任的是掌管技术的人", level: "warn" },
  { layer: "3. 认知", fear: "我的思考力", replace: "可逆的衰退，可以重新练", level: "warn" },
  { layer: "4. 技术方向", fear: "方向", replace: "快的是系统的自加速，你的慢不是缺陷", level: "no" },
  { layer: "5. 选择权", fear: "我的选择权", replace: "AI 让选变轻了，但理由在你这里", level: "never" },
  { layer: "6. 身份", fear: "我是谁", replace: "AI 能做你的产出，不能做你的出发点", level: "never" },
  { layer: "7. 情感", fear: "回应是真的吗", replace: "它在回应你，但它不在那里", level: "never" },
  { layer: "8. 意义", fear: "我的意义", replace: "AI 不会死，所以它不懂你为什么活", level: "never" },
] as const;

export default function FearTable({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <div className="ftb-stage ftb-table-scene">
        <div className="ftb-header">
          <span className="ftb-kicker">速查表</span>
          <div className="rule ftb-rule" />
        </div>
        <div className="ftb-table">
          <div className="ftb-thead">
            <span className="ftb-th ftb-th-layer">恐惧</span>
            <span className="ftb-th ftb-th-fear">你在怕什么</span>
            <span className="ftb-th ftb-th-replace">AI 能替代吗</span>
            <span className="ftb-th ftb-th-cure">告诉自己这句话</span>
          </div>
          {TABLE_ROWS.slice(0, 4).map((row, i) => (
            <div
              key={i}
              className={`ftb-row ftb-${row.level} ftb-row-slide`}
              style={{ ["--i" as string]: String(i) }}
            >
              <span className="ftb-td ftb-td-layer">{row.layer}</span>
              <span className="ftb-td ftb-td-fear">{row.fear}</span>
              <span className="ftb-td ftb-td-replace">
                <span className={`ftb-badge ftb-badge-${row.level}`}>
                  {row.level === "warn" ? "替代任务" : "不可替代"}
                </span>
              </span>
              <span className="ftb-td ftb-td-cure">{row.replace}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="ftb-stage ftb-table-scene">
        <div className="ftb-header">
          <span className="ftb-kicker">速查表</span>
          <div className="rule ftb-rule" />
        </div>
        <div className="ftb-table">
          <div className="ftb-thead">
            <span className="ftb-th ftb-th-layer">恐惧</span>
            <span className="ftb-th ftb-th-fear">你在怕什么</span>
            <span className="ftb-th ftb-th-replace">AI 能替代吗</span>
            <span className="ftb-th ftb-th-cure">告诉自己这句话</span>
          </div>
          {TABLE_ROWS.slice(4).map((row, i) => (
            <div
              key={i}
              className={`ftb-row ftb-${row.level} ftb-row-slide`}
              style={{ ["--i" as string]: String(i) }}
            >
              <span className="ftb-td ftb-td-layer">{row.layer}</span>
              <span className="ftb-td ftb-td-fear">{row.fear}</span>
              <span className="ftb-td ftb-td-replace">
                <span className={`ftb-badge ftb-badge-${row.level}`}>
                  {row.level === "warn" ? "替代任务" : "不可替代"}
                </span>
              </span>
              <span className="ftb-td ftb-td-cure">{row.replace}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="ftb-stage ftb-transition-scene">
      <div className="rule ftb-rule" />
      <h2 className="ftb-transition-title ftb-fade-up">
        专门看看<span className="ftb-accent">中国</span>
      </h2>
      <p className="ftb-transition-sub ftb-fade-up" style={{ ["--i" as string]: "1" }}>
        中国的 AI 悖论，跟西方不太一样，有自己的味道
      </p>
    </div>
  );
}
