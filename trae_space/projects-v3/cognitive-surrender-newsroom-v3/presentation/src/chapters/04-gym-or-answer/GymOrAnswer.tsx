import type { ChapterStepProps } from "../../registry/types";
import "./GymOrAnswer.css";

export default function GymOrAnswer({ step }: ChapterStepProps) {

  if (step === 0) {
    return (
      <div className="ga-scene scene-pad ga-split">
        <div className="ga-machine">
          <span className="label-mono">ANSWER MACHINE</span>
          <strong>替你完成</strong>
        </div>
        <div className="ga-machine ga-trainer">
          <span className="label-mono">TRAINER</span>
          <strong>推动你完成</strong>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="ga-scene scene-pad ga-chart">
        <div className="hero-num">1000</div>
        <div className="ga-chart-card">
          <span className="label-mono">TURKEY · HOMEWORK</span>
          <i className="ga-line-up" />
          <strong>作业更快</strong>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="ga-scene scene-pad ga-bridge">
        <div className="ga-bridge-left">完成任务</div>
        <div className="ga-gap" />
        <div className="ga-bridge-right">学会能力</div>
        <h2>他们绕过了学习</h2>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="ga-scene scene-pad ga-zone">
        <div className="ga-zone-band">有点难，但够得着</div>
        <div className="ga-dot ga-dot-a" />
        <div className="ga-dot ga-dot-b" />
        <div className="ga-dot ga-dot-c" />
        <h2>导师模式不是给答案</h2>
      </div>
    );
  }

  if (step === 4) {
    return (
      <div className="ga-scene scene-pad ga-result">
        <div className="ga-result-card">
          <span className="label-mono">WITHOUT AI · AFTER 5 MONTHS</span>
          <strong>表现更好</strong>
        </div>
        <div className="ga-arrow">一个替你完成，一个推动你完成。</div>
      </div>
    );
  }

  if (step === 5) {
    return (
      <div className="ga-scene scene-pad ga-gym">
        <div className="ga-weight">
          <span />
          <i />
          <span />
        </div>
        <h2>AI 是健身器材</h2>
        <p>用它练，别让它替你举。</p>
        <div className="ga-prompts">
          <b>提示</b>
          <b>澄清</b>
          <b>反例</b>
          <b>解释</b>
        </div>
      </div>
    );
  }

  return null;
}
