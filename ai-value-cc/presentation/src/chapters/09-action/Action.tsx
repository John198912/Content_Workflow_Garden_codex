import type { ChapterStepProps } from "../../registry/types";
import "./Action.css";

export default function Action({ step }: ChapterStepProps) {
  /* ── step 0: Marcus / Lily archetypes ── */
  if (step === 0) {
    return (
      <div className="ac-stage ac-intro-scene">
        <div className="ac-intro-head ac-anim-fade">
          <span className="kicker">今晚可以做的事 · 一个练习</span>
        </div>

        <div className="ac-personas">
          {/* Marcus */}
          <div className="ac-persona ac-persona-marcus ac-anim-slide-l">
            <div className="ac-persona-top">
              <span className="ac-persona-name">Marcus</span>
              <span className="ac-persona-years hero-num">5年+</span>
            </div>
            <hr className="rule ac-persona-rule" />
            <p className="ac-persona-skill">实打实的领域经验</p>
            <div className="ac-persona-q">
              <span className="ac-persona-q-label label-mono">在纠结</span>
              <p className="ac-persona-q-text">继续深耕，还是推倒重来？</p>
            </div>
          </div>

          {/* Lily */}
          <div className="ac-persona ac-persona-lily ac-anim-slide-r">
            <div className="ac-persona-top">
              <span className="ac-persona-name">Lily</span>
              <span className="ac-persona-years hero-num">2–3年</span>
            </div>
            <hr className="rule ac-persona-rule" />
            <p className="ac-persona-skill">刚起步，有点焦虑</p>
            <div className="ac-persona-q">
              <span className="ac-persona-q-label label-mono">在纠结</span>
              <p className="ac-persona-q-text">学编程，还是学领域？</p>
            </div>
          </div>
        </div>

        {/* paper guidance */}
        <div className="ac-paper-cue ac-anim-paper-in">
          <svg viewBox="0 0 120 80" className="ac-paper-icon" aria-hidden>
            <rect x="20" y="8" width="80" height="64" className="ac-paper-rect" />
            <line x1="32" y1="24" x2="88" y2="24" className="ac-paper-line" />
            <line x1="32" y1="36" x2="88" y2="36" className="ac-paper-line" />
            <line x1="32" y1="48" x2="72" y2="48" className="ac-paper-line" />
          </svg>
          <div className="ac-paper-cue-text">
            <span className="ac-paper-cue-action">拿出一张纸，写三行字</span>
            <span className="ac-paper-cue-sub">对你们两个都适用 · 区别不在答案，在答案会不一样</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: line 1 — specific scene vs resume language ── */
  if (step === 1) {
    return (
      <div className="ac-stage ac-line1-scene">
        <div className="ac-line1-head ac-anim-fade">
          <span className="ac-line-num hero-num">第一行</span>
          <p className="ac-line-prompt">
            别人问 AI 给不了满意答案，<br />但你知道答案的具体场景
          </p>
        </div>

        <div className="ac-line1-compare">
          {/* 反例 — resume language */}
          <div className="ac-cmp ac-cmp-bad ac-anim-bad-in">
            <span className="ac-cmp-label label-mono">简历语言</span>
            <p className="ac-cmp-text ac-cmp-strike">我擅长市场营销</p>
            <span className="ac-cmp-note">AI 三秒就能答</span>
          </div>

          <div className="ac-cmp-divider ac-anim-divider-in">
            <span className="ac-cmp-vs">vs</span>
          </div>

          {/* 正例 — specific scene */}
          <div className="ac-cmp ac-cmp-good ac-anim-good-in">
            <span className="ac-cmp-label label-mono ac-cmp-label-accent">具体场景</span>
            <div className="ac-cmp-examples">
              <p className="ac-cmp-text">
                <span className="ac-cmp-quote">“</span>这个渠道的气质跟品牌不对
              </p>
              <p className="ac-cmp-text">
                <span className="ac-cmp-quote">“</span>这个需求做出来他会后悔
              </p>
            </div>
            <span className="ac-cmp-note ac-cmp-note-accent">只有泡了五年的人才知道</span>
          </div>
        </div>

        <p className="ac-line1-tail ac-anim-tail-in">
          它是你每天的默认状态 —— 你只是在低估它
        </p>
      </div>
    );
  }

  /* ── step 2: line 2 — delegation bar 10% → 40% ── */
  if (step === 2) {
    return (
      <div className="ac-stage ac-line2-scene">
        <div className="ac-line2-head ac-anim-fade">
          <span className="ac-line-num hero-num">第二行</span>
          <p className="ac-line-prompt">
            不是"用了什么" —— 是"交出去了什么"
          </p>
        </div>

        <div className="ac-bar-wrap ac-anim-bar-rise">
          <div className="ac-bar-row">
            <span className="ac-bar-label">当前委派</span>
            <div className="ac-bar-track">
              <div className="ac-bar-fill ac-bar-current ac-anim-bar-now" />
              <span className="ac-bar-val ac-bar-val-now hero-num">10%</span>
            </div>
            <span className="ac-bar-sub label-mono">大多数人 0–20%</span>
          </div>

          <div className="ac-bar-row">
            <span className="ac-bar-label ac-bar-label-goal">如果提到</span>
            <div className="ac-bar-track">
              <div className="ac-bar-fill ac-bar-goal ac-anim-bar-goal" />
              <span className="ac-bar-val ac-bar-val-goal hero-num">40%</span>
            </div>
            <span className="ac-bar-sub ac-bar-sub-accent">省下的时间 →</span>
          </div>
        </div>

        <div className="ac-line2-tail ac-anim-tail-in">
          <span className="ac-tail-key">够我做几件</span>
          <span className="ac-tail-accent">只有我能做</span>
          <span className="ac-tail-key">的事？列出来。</span>
        </div>
      </div>
    );
  }

  /* ── step 3: line 3 — two loops compared ── */
  if (step === 3) {
    return (
      <div className="ac-stage ac-line3-scene">
        <div className="ac-line3-head ac-anim-fade">
          <span className="ac-line-num hero-num">第三行</span>
          <p className="ac-line-prompt">积累信息，还是积累判断？</p>
        </div>

        <div className="ac-loops">
          {/* 信息循环 — linear, flat */}
          <div className="ac-loop ac-loop-info ac-anim-loop-l">
            <span className="ac-loop-label label-mono">信息循环</span>
            <svg viewBox="0 0 420 200" className="ac-loop-svg" aria-hidden>
              <line x1="30" y1="100" x2="370" y2="100" className="ac-loop-line-info" />
              <path d="M 370,90 L 390,100 L 370,110" fill="none" className="ac-loop-arrow-info" />
              <circle cx="40" cy="100" r="9" className="ac-loop-node-info" />
              <circle cx="170" cy="100" r="9" className="ac-loop-node-info" />
              <circle cx="300" cy="100" r="9" className="ac-loop-node-info" />
              <text x="40" y="74" textAnchor="middle" className="ac-loop-node-label">遇到问题</text>
              <text x="170" y="74" textAnchor="middle" className="ac-loop-node-label">问 AI</text>
              <text x="300" y="74" textAnchor="middle" className="ac-loop-node-label">拿到答案</text>
              <text x="210" y="142" textAnchor="middle" className="ac-loop-note">用掉 —— AI 比你积累得快</text>
            </svg>
          </div>

          {/* 判断循环 — circular, growing */}
          <div className="ac-loop ac-loop-judge ac-anim-loop-r">
            <span className="ac-loop-label ac-loop-label-accent">判断循环</span>
            <svg viewBox="0 0 420 240" className="ac-loop-svg" aria-hidden>
              <circle cx="210" cy="120" r="80" fill="none" className="ac-loop-circle" />
              <path d="M 296,110 L 304,120 L 296,130" fill="none" className="ac-loop-arrow" />
              <path d="M 124,110 L 116,120 L 124,130" fill="none" className="ac-loop-arrow" />
              <circle cx="210" cy="40" r="10" className="ac-loop-node" />
              <circle cx="290" cy="120" r="10" className="ac-loop-node" />
              <circle cx="210" cy="200" r="10" className="ac-loop-node" />
              <circle cx="130" cy="120" r="10" className="ac-loop-node ac-loop-node-accent" />
              <text x="210" y="22" textAnchor="middle" className="ac-loop-node-label-j">遇到问题</text>
              <text x="306" y="125" textAnchor="start" className="ac-loop-node-label-j">先判断</text>
              <text x="210" y="226" textAnchor="middle" className="ac-loop-node-label-j">对照 AI</text>
              <text x="114" y="125" textAnchor="end" className="ac-loop-node-label-j ac-loop-node-label-j-accent">修正模型</text>
            </svg>
          </div>
        </div>

        <div className="ac-line3-tail ac-anim-tail-in">
          <span className="ac-tail-accent">差距</span>
          <span className="ac-tail-key"> —— 不管谁更准 —— 都是判断力在生长的证据</span>
        </div>
      </div>
    );
  }

  /* ── step 4: cautious ending — final pull-quote ── */
  return (
    <div className="ac-stage ac-end-scene">
      {/* "如果" warning */}
      <div className="ac-if-warn ac-anim-if-in">
        <span className="ac-if-mark">如果</span>
        <p className="ac-if-text">
          专业知识的回报开始下降 ——<br />
          模型正在开始提供你带来的那种判断力
        </p>
      </div>

      {/* 体感 vs 模式 */}
      <div className="ac-contrast ac-anim-contrast-in">
        <div className="ac-contrast-item ac-contrast-ai">
          <span className="ac-contrast-label label-mono">AI 学到的</span>
          <p className="ac-contrast-val">模式</p>
          <span className="ac-contrast-sub">40 万次会话 · 代码修 bug</span>
        </div>
        <span className="ac-contrast-sep">≠</span>
        <div className="ac-contrast-item ac-contrast-human">
          <span className="ac-contrast-label ac-contrast-label-accent">人长出来的</span>
          <p className="ac-contrast-val ac-contrast-val-accent">体感</p>
          <span className="ac-contrast-sub">十年浸泡 · "这件事不对劲"</span>
        </div>
      </div>

      {/* final pull-quote */}
      <div className="ac-final-quote ac-anim-quote-in">
        <p className="ac-final-line1">AI 是最强的杠杆。</p>
        <p className="ac-final-line2">但杠杆不知道往哪撬。</p>
        <p className="ac-final-line3"><em className="ac-final-em">你知道。</em></p>
      </div>
    </div>
  );
}
