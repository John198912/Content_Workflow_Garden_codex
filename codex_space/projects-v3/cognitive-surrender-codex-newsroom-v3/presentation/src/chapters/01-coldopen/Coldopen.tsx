import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

const STATUS_ITEMS = ["复制", "修改", "提交", "理由？"];

export default function ColdopenChapter({ step }: ChapterStepProps) {
  if (step === 0) {
    return (
      <section className="cd-scene cd-step-one scene-pad">
        <div className="cd-edition-label label-mono">Cognitive Surrender · Codex v3</div>

        <div className="cd-answer-layout">
          <article className="cd-answer-doc" aria-label="AI answer document">
            <div className="cd-doc-topline">
              <span className="status-dot is-live" />
              <span>AI ANSWER / READY</span>
            </div>
            <h1>一份完整答案</h1>
            <div className="cd-doc-lines" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="cd-doc-footer">
              <span>confidence</span>
              <strong>looks complete</strong>
            </div>
          </article>

          <div className="cd-status-rail" aria-label="workflow status">
            {STATUS_ITEMS.map((item, index) => (
              <div className={`cd-status-item cd-status-${index}`} key={item}>
                <span className="cd-status-index">0{index + 1}</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cd-question-card">
          <span className="label-mono">QUESTION</span>
          <p>这份判断的理由是什么？</p>
        </div>
      </section>
    );
  }

  if (step === 1) {
    return (
      <section className="cd-scene cd-step-two scene-pad">
        <div className="masthead">
          <span className="brand">Wharton note</span>
          <span className="issue">not an error · a handoff</span>
        </div>
        <hr className="rule" />

        <div className="cd-concept-grid">
          <div className="cd-side-note">
            <span className="label-mono">WRONG QUESTION</span>
            <strong>AI 会不会犯错</strong>
          </div>

          <div className="cd-headline-block">
            <div className="cd-red-tab label-mono">NAMED PHENOMENON</div>
            <h1>
              认知
              <br />
              投降
            </h1>
            <p>它没有骗你。它只是太像答案。</p>
          </div>

          <aside className="cd-clipping card">
            <span className="label-mono">SOURCE THREAD</span>
            <p>输出变成判断。</p>
            <p>检查被跳过。</p>
            <p>补充感消失。</p>
          </aside>
        </div>
      </section>
    );
  }

  if (step === 2) {
    return (
      <section className="cd-scene cd-step-three scene-pad">
        <div className="cd-control-copy">
          <span className="kicker">CONTROL POINT</span>
          <h1>方向盘还在你手里吗？</h1>
          <p>输出可以来自 AI。判断不能直接交给它。</p>
        </div>

        <div className="cd-wheel-stage" aria-label="steering control diagram">
          <svg className="cd-wheel" viewBox="0 0 680 500" role="img">
            <title>Direction control shifts from human to AI output</title>
            <circle className="cd-wheel-ring" cx="250" cy="250" r="150" />
            <circle className="cd-wheel-core" cx="250" cy="250" r="48" />
            <path className="cd-wheel-spoke" d="M250 250 L150 350" />
            <path className="cd-wheel-spoke" d="M250 250 L350 350" />
            <path className="cd-wheel-spoke" d="M250 250 L250 105" />
            <path className="cd-hand-line" d="M72 372 C130 330 162 314 208 302" />
            <path className="cd-hand-line" d="M432 118 C392 146 364 166 334 205" />
            <path className="cd-shift-line" d="M250 250 C344 210 410 188 524 174" />
            <circle className="cd-human-dot" cx="250" cy="250" r="11" />
            <circle className="cd-ai-dot" cx="524" cy="174" r="18" />
          </svg>

          <div className="cd-control-tag cd-human-tag">
            <span className="label-mono">HUMAN</span>
            <strong>以为自己在开车</strong>
          </div>
          <div className="cd-control-tag cd-ai-tag">
            <span className="label-mono">AI OUTPUT</span>
            <strong>已经接过控制点</strong>
          </div>
        </div>
      </section>
    );
  }

  return null;
}
