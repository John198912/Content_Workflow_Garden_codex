import type { ChapterStepProps } from "../../registry/types";
import "./Action.css";

/**
 * Chapter 9 · action — 今晚可以做的事
 * CSS prefix: .ac-   ·   5 steps (0–4)   ·   theme: newsroom-v2
 *
 * v2 dynamic signatures per step:
 *   0 — typewriter (three lines typed out one by one) + mesh
 *   1 — stagger-gap (specific-scenario cards reveal in sequence)
 *   2 — counter / bar (10%→40% leverage conversion bars)
 *   3 — trace (two loop diagrams self-drawing: info vs judgment)
 *   4 — spotlight + gradient-text (finale punchline "你知道")
 */
export default function Action({ step }: ChapterStepProps) {
  /* ── step 0: Marcus / Lily + 写三行字 — typewriter ── */
  if (step === 0) {
    return (
      <div className="ac-stage ac-intro-scene">
        <div className="ac-mesh" />
        <div className="ac-intro-head">
          <span className="kicker">练习 · 对 Marcus 和 Lily 都适用</span>
        </div>
        <div className="ac-personas">
          <div className="ac-persona ac-anim-p1">
            <span className="ac-persona-name">Marcus</span>
            <span className="ac-persona-years label-mono">5年以上经验</span>
            <p className="ac-persona-q">
              我的经验还值钱吗？该继续深耕还是推倒重来？
            </p>
          </div>
          <div className="ac-persona-divider" />
          <div className="ac-persona ac-anim-p2">
            <span className="ac-persona-name">Lily</span>
            <span className="ac-persona-years label-mono">2–3年经验</span>
            <p className="ac-persona-q">
              我该把时间砸在学编程上，还是砸在某个领域上？
            </p>
          </div>
        </div>
        <div className="ac-paper ac-anim-paper">
          <div className="ac-paper-line ac-paper-line-1">
            <span className="ac-paper-bullet" />
            <span className="ac-paper-num">第一行</span>
            <span className="ac-paper-cursor" />
          </div>
          <div className="ac-paper-line ac-paper-line-2">
            <span className="ac-paper-bullet" />
            <span className="ac-paper-num">第二行</span>
            <span className="ac-paper-cursor" />
          </div>
          <div className="ac-paper-line ac-paper-line-3">
            <span className="ac-paper-bullet" />
            <span className="ac-paper-num">第三行</span>
            <span className="ac-paper-cursor" />
          </div>
        </div>
        <span className="ac-paper-hint ac-anim-hint">拿出一张纸，写三行字</span>
      </div>
    );
  }

  /* ── step 1: 第一行 — AI给不了的答案 — stagger-gap ── */
  if (step === 1) {
    return (
      <div className="ac-stage ac-line1-scene">
        <div className="ac-mesh" />
        <div className="ac-line-head">
          <span className="ac-line-num">第一行</span>
          <p className="ac-line-q">
            我在哪个具体场景下，别人问 AI、AI 给不了满意答案，但我知道答案？
          </p>
        </div>
        <div className="ac-line1-contrast">
          <span className="ac-line1-not">不是我擅长市场营销这种简历语言</span>
          <span className="ac-line1-arrow">→</span>
          <span className="ac-line1-but">是具体的</span>
        </div>
        <div className="ac-line1-examples">
          <div className="ac-line1-ex ac-anim-ex1">
            <span className="ac-line1-ex-scene">渠道气质判断</span>
            <div className="ac-line1-ex-body">
              <p className="ac-line1-ex-ai">
                <span className="ac-line1-ex-tag">AI</span>
                给你一堆 ROI 公式
              </p>
              <p className="ac-line1-ex-you">
                <span className="ac-line1-ex-tag ac-line1-ex-tag-accent">你</span>
                但你能感觉到这个渠道的气质跟品牌不对
              </p>
            </div>
          </div>
          <div className="ac-line1-ex ac-anim-ex2">
            <span className="ac-line1-ex-scene">客户需求判断</span>
            <div className="ac-line1-ex-body">
              <p className="ac-line1-ex-ai">
                <span className="ac-line1-ex-tag">AI</span>
                给你五种实现方案
              </p>
              <p className="ac-line1-ex-you">
                <span className="ac-line1-ex-tag ac-line1-ex-tag-accent">你</span>
                但你能判断这个需求做出来他会后悔
              </p>
            </div>
          </div>
        </div>
        <p className="ac-line1-coda ac-anim-coda1">
          你可能在低估它——因为它是你每天的默认状态
        </p>
      </div>
    );
  }

  /* ── step 2: 第二行 — 交出去了多少 — counter / bar ── */
  if (step === 2) {
    return (
      <div className="ac-stage ac-line2-scene">
        <div className="ac-mesh" />
        <div className="ac-line-head">
          <span className="ac-line-num">第二行</span>
          <p className="ac-line-q">
            我现在交给 AI 的事，占我工作中真正有杠杆的部分，有多少？
          </p>
        </div>
        <div className="ac-line2-hero">
          <div className="ac-line2-stat ac-line2-stat-now">
            <span className="ac-line2-stat-num hero-num">0–20%</span>
            <span className="ac-line2-stat-label">大多数人完全交给 AI 的比例</span>
          </div>
          <div className="ac-line2-hero-arrow ac-anim-arrow">→</div>
          <div className="ac-line2-stat ac-line2-stat-target">
            <span className="ac-line2-stat-num ac-line2-stat-num-accent hero-num">40%</span>
            <span className="ac-line2-stat-label">如果你把它提上去</span>
          </div>
        </div>
        <div className="ac-line2-bars">
          <div className="ac-line2-bar-row">
            <span className="ac-line2-bar-label">现在</span>
            <div className="ac-line2-bar-track">
              <div
                className="ac-line2-bar ac-line2-bar-now"
                style={{ "--bar-w": "10%" } as React.CSSProperties}
              />
            </div>
            <span className="ac-line2-bar-val">10%</span>
          </div>
          <div className="ac-line2-bar-row">
            <span className="ac-line2-bar-label">如果</span>
            <div className="ac-line2-bar-track">
              <div
                className="ac-line2-bar ac-line2-bar-target"
                style={{ "--bar-w": "40%" } as React.CSSProperties}
              />
            </div>
            <span className="ac-line2-bar-val ac-line2-bar-val-accent">40%</span>
          </div>
        </div>
        <p className="ac-line2-coda ac-anim-coda2">
          省下来的时间，够你做几件<em>只有你能做的事</em>？具体是哪几件？列出来。
        </p>
      </div>
    );
  }

  /* ── step 3: 第三行 — 两种循环对比 — trace ── */
  if (step === 3) {
    return (
      <div className="ac-stage ac-line3-scene">
        <div className="ac-mesh" />
        <div className="ac-line-head">
          <span className="ac-line-num">第三行</span>
          <p className="ac-line-q">
            我的学习方式，是在积累信息，还是在积累判断？
          </p>
        </div>
        <div className="ac-loops">
          {/* Left: 信息循环 */}
          <div className="ac-loop ac-loop-info">
            <span className="ac-loop-title">积累信息</span>
            <svg className="ac-loop-svg" viewBox="0 0 440 380" aria-hidden>
              <circle
                cx="220"
                cy="190"
                r="120"
                className="ac-loop-circle ac-loop-circle-info"
              />
              {/* 4 numbered nodes on the circle */}
              <circle cx="220" cy="70" r="15" className="ac-loop-node-bg ac-loop-node-info" />
              <text x="220" y="75" textAnchor="middle" className="ac-loop-node-num">1</text>
              <circle cx="340" cy="190" r="15" className="ac-loop-node-bg ac-loop-node-info" />
              <text x="340" y="195" textAnchor="middle" className="ac-loop-node-num">2</text>
              <circle cx="220" cy="310" r="15" className="ac-loop-node-bg ac-loop-node-info" />
              <text x="220" y="315" textAnchor="middle" className="ac-loop-node-num">3</text>
              <circle cx="100" cy="190" r="15" className="ac-loop-node-bg ac-loop-node-info" />
              <text x="100" y="195" textAnchor="middle" className="ac-loop-node-num">4</text>
              {/* labels outside the circle */}
              <text x="220" y="38" textAnchor="middle" className="ac-loop-label">遇到问题</text>
              <text x="395" y="195" textAnchor="middle" className="ac-loop-label">问 AI</text>
              <text x="220" y="350" textAnchor="middle" className="ac-loop-label">拿到答案</text>
              <text x="45" y="195" textAnchor="middle" className="ac-loop-label">用掉</text>
            </svg>
            <span className="ac-loop-note">信息 AI 比你积累得快</span>
          </div>
          {/* Right: 判断循环 */}
          <div className="ac-loop ac-loop-judge">
            <span className="ac-loop-title ac-loop-title-accent">积累判断</span>
            <svg className="ac-loop-svg" viewBox="0 0 440 380" aria-hidden>
              {/* growth ring — pulsing outer dashed circle */}
              <circle
                cx="220"
                cy="190"
                r="140"
                className="ac-loop-growth"
              />
              <circle
                cx="220"
                cy="190"
                r="120"
                className="ac-loop-circle ac-loop-circle-judge"
              />
              <circle cx="220" cy="70" r="15" className="ac-loop-node-bg ac-loop-node-judge" />
              <text x="220" y="75" textAnchor="middle" className="ac-loop-node-num">1</text>
              <circle cx="340" cy="190" r="15" className="ac-loop-node-bg ac-loop-node-judge" />
              <text x="340" y="195" textAnchor="middle" className="ac-loop-node-num">2</text>
              <circle cx="220" cy="310" r="15" className="ac-loop-node-bg ac-loop-node-judge" />
              <text x="220" y="315" textAnchor="middle" className="ac-loop-node-num">3</text>
              <circle cx="100" cy="190" r="15" className="ac-loop-node-bg ac-loop-node-judge" />
              <text x="100" y="195" textAnchor="middle" className="ac-loop-node-num">4</text>
              <text x="220" y="38" textAnchor="middle" className="ac-loop-label">遇到问题</text>
              <text x="395" y="195" textAnchor="middle" className="ac-loop-label">先自己判断</text>
              <text x="220" y="350" textAnchor="middle" className="ac-loop-label">对照 AI</text>
              <text x="45" y="195" textAnchor="middle" className="ac-loop-label">修正模型</text>
            </svg>
            <span className="ac-loop-note ac-loop-note-accent">
              差距 = 判断力在生长的证据
            </span>
          </div>
        </div>
        <p className="ac-line3-coda ac-anim-coda3">
          这三行字不需要一次写完。隔几周拿出来重看。答案变了，就是你在变了。
        </p>
      </div>
    );
  }

  /* ── step 4: finale — spotlight + gradient-text ── */
  return (
    <div className="ac-stage ac-finale-scene">
      <div className="ac-mesh" />
      <div className="ac-finale-spotlight" />
      <div className="ac-finale-inner">
        <div className="ac-finale-block ac-finale-anim1">
          <span className="ac-finale-kicker">最后说一句诚实的话</span>
          <p className="ac-finale-quote">
            “如果专业知识的回报开始下降，那将意味着模型正在开始提供用户目前所带来的那种关键判断力。”
          </p>
          <span className="ac-finale-src label-mono">— Anthropic 经济影响论文</span>
        </div>
        <p className="ac-finale-bridge ac-finale-anim2">
          我不知道那一天什么时候来。也许很久，也许很快。
          <br />
          但在那一天到来之前，有一件事是确定的。
        </p>
        <p className="ac-finale-build ac-finale-anim3">
          你此刻积累的判断力，比你以为的更值钱。
          <br />
          AI 能从 40 万次编程会话中学到代码修 bug 的常见模式，但它还没学会一个人在十年行业浸泡中长出来的那种<em>“这件事不对劲”</em>的直觉。
          <br />
          那不是模式，是体感。
        </p>
        <div className="ac-finale-punch">
          <p className="ac-finale-punch-pre ac-finale-anim4a">AI 是最强的杠杆。</p>
          <p className="ac-finale-punch-pre ac-finale-anim4b">但杠杆不知道往哪撬。</p>
          <p className="ac-finale-punch-final ac-finale-anim4c">你知道。</p>
        </div>
      </div>
    </div>
  );
}
