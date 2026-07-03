import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../registry/types";
import "./FluentTrap.css";

export default function FluentTrap({ step }: ChapterStepProps) {
  const systems: Array<[string, string, boolean]> = [
    ["系统一", "直觉", true],
    ["系统二", "慢思考", false],
    ["系统三", "外部算法", true],
  ];

  if (step === 0) {
    return (
      <div className="ft-scene scene-pad ft-answer">
        <div className="kicker">危险不来自欺骗</div>
        <h1>它只是太像答案</h1>
        <div className="ft-answer-box">
          <span>完整</span>
          <span>专业</span>
          <span>顺滑</span>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="ft-scene scene-pad ft-study">
        <div className="hero-num">758</div>
        <div className="ft-study-copy">
          <div className="label-mono">BCG CONSULTANTS · GPT-4</div>
          <h2>咨询任务里的亮眼成绩</h2>
        </div>
        <div className="ft-index-card">HBS · Wharton · MIT</div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="ft-scene scene-pad ft-bars">
        {["速度", "质量", "完成量"].map((label, i) => (
          <div className="ft-bar" key={label}>
            <span>{label}</span>
            <i style={{ "--h": `${58 + i * 14}%` } as CSSProperties} />
            <b>AI 组更高</b>
          </div>
        ))}
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="ft-scene scene-pad ft-redline">
        <div className="ft-report">
          <span className="label-mono">CONSULTING REPORT</span>
          <h2>看起来很专业</h2>
          <p>但题目刚好落在模型不擅长的区域。</p>
        </div>
        <div className="ft-slash" />
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="ft-scene scene-pad ft-bias">
        <div className="ft-meter">
          <span>流畅度</span>
          <i />
        </div>
        <div className="ft-link-line" />
        <div className="ft-meter ft-meter-hot">
          <span>可信感</span>
          <i />
        </div>
        <h2>错答案被包装成了判断</h2>
      </div>
    );
  }

  if (step === 5) {
    return (
      <div className="ft-scene scene-pad ft-compare">
        <div className="ft-rough">
          <span className="label-mono">HUMAN DRAFT</span>
          <strong>磕磕绊绊</strong>
          <p>你会检查。</p>
        </div>
        <div className="ft-polished">
          <span className="label-mono">MODEL ANSWER</span>
          <strong>严丝合缝</strong>
          <p>你会放松。</p>
        </div>
      </div>
    );
  }

  if (step === 6) {
    return (
      <div className="ft-scene scene-pad ft-systems">
        {systems.map(([name, desc, on]) => (
          <div className={`ft-system ${on ? "ft-system-on" : ""}`} key={name}>
            <span>{name}</span>
            <strong>{desc}</strong>
          </div>
        ))}
        <div className="ft-off">系统二提前下班</div>
      </div>
    );
  }

  if (step === 7) {
    return (
      <div className="ft-scene scene-pad ft-close">
        <div className="ft-eeg">
          {Array.from({ length: 15 }).map((_, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties} />
          ))}
        </div>
        <h2>你跳过了被说服的过程</h2>
        <p>被交出去的，是犹豫、选择和承担。</p>
      </div>
    );
  }

  return null;
}
