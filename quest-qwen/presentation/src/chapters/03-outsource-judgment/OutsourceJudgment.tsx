import type { ChapterStepProps } from "../../registry/types";
import "./OutsourceJudgment.css";

/**
 * Chapter 3 · outsource-judgment — 外包判断
 * CSS prefix: .qoj-   ·   5 steps (0–4)   ·   theme: newsroom-v2
 *
 * 设计理念：社论专栏 — 观点文章风格，首字下沉 + 侧边栏
 * Step 0: 大标题 + 4 工具卡片 + Andy Clark 引言
 * Step 1: 认知卸载 vs 认知投降 双栏对比
 * Step 2: GPS 地图 + 编辑文字
 * Step 3: GPS 边界 双卡片 + 全宽编辑框
 * Step 4: "主体性" 社论大标题
 */
export default function OutsourceJudgment({ step }: ChapterStepProps) {
  /* ── Step 0: 大标题 + 工具卡片 ── */
  if (step === 0) {
    return (
      <div className="qoj-stage qoj-opener-scene">
        <div className="qoj-opener-layout">
          <div className="qoj-opener-head">
            <h1 className="qoj-opener-q in">少用 AI 才安全？</h1>
            <p className="qoj-opener-ans in">
              我不这么看。人类一直在外包认知。计算器帮我们算数，GPS 帮我们导航，笔记本帮我们记忆，搜索引擎帮我们找信息。这不是退化——这是人类心智的本质。
            </p>
          </div>

          <div className="qoj-tools-row cascade in v2-stagger">
            {/* Calculator */}
            <div className="qoj-tool-card v2-stagger-item v2-breathe in" style={{ ["--i" as string]: "0" }}>
              <div className="qoj-tool-icon">
                <svg viewBox="0 0 44 44" fill="none">
                  <rect x="8" y="4" width="28" height="36" rx="0" stroke="var(--text)" strokeWidth="1.5" />
                  <rect x="12" y="8" width="20" height="8" rx="0" fill="var(--surface-3)" stroke="var(--rule)" strokeWidth="0.8" />
                  <rect x="12" y="20" width="5" height="4" rx="0" fill="var(--text-mute)" />
                  <rect x="20" y="20" width="5" height="4" rx="0" fill="var(--text-mute)" />
                  <rect x="28" y="20" width="5" height="4" rx="0" fill="var(--text-mute)" />
                  <rect x="12" y="27" width="5" height="4" rx="0" fill="var(--text-mute)" />
                  <rect x="20" y="27" width="5" height="4" rx="0" fill="var(--text-mute)" />
                  <rect x="28" y="27" width="5" height="4" rx="0" fill="var(--text-mute)" />
                  <rect x="12" y="34" width="13" height="4" rx="0" fill="var(--text-mute)" />
                  <rect x="28" y="34" width="5" height="4" rx="0" fill="var(--accent)" />
                </svg>
              </div>
              <div className="qoj-tool-name">计算器</div>
              <div className="qoj-tool-desc">外包运算</div>
            </div>

            {/* GPS */}
            <div className="qoj-tool-card v2-stagger-item v2-breathe in" style={{ ["--i" as string]: "1" }}>
              <div className="qoj-tool-icon">
                <svg viewBox="0 0 44 44" fill="none">
                  <circle cx="22" cy="18" r="12" stroke="var(--text)" strokeWidth="1.5" fill="none" />
                  <circle cx="22" cy="18" r="3" fill="var(--accent)" />
                  <path d="M22 30 L22 40" stroke="var(--text)" strokeWidth="1.5" />
                  <path d="M18 36 L26 36" stroke="var(--rule)" strokeWidth="1" />
                  <path d="M22 6 L22 2" stroke="var(--text)" strokeWidth="1" />
                  <path d="M10 18 L6 18" stroke="var(--text)" strokeWidth="1" />
                  <path d="M34 18 L38 18" stroke="var(--text)" strokeWidth="1" />
                </svg>
              </div>
              <div className="qoj-tool-name">GPS</div>
              <div className="qoj-tool-desc">外包导航</div>
            </div>

            {/* Notebook */}
            <div className="qoj-tool-card v2-stagger-item v2-breathe in" style={{ ["--i" as string]: "2" }}>
              <div className="qoj-tool-icon">
                <svg viewBox="0 0 44 44" fill="none">
                  <rect x="10" y="4" width="24" height="36" rx="0" stroke="var(--text)" strokeWidth="1.5" />
                  <line x1="16" y1="4" x2="16" y2="40" stroke="var(--rule)" strokeWidth="0.8" />
                  <line x1="20" y1="12" x2="30" y2="12" stroke="var(--text-mute)" strokeWidth="1" />
                  <line x1="20" y1="18" x2="30" y2="18" stroke="var(--text-mute)" strokeWidth="1" />
                  <line x1="20" y1="24" x2="28" y2="24" stroke="var(--text-mute)" strokeWidth="1" />
                  <line x1="20" y1="30" x2="26" y2="30" stroke="var(--text-mute)" strokeWidth="1" />
                </svg>
              </div>
              <div className="qoj-tool-name">笔记本</div>
              <div className="qoj-tool-desc">外包记忆</div>
            </div>

            {/* Search */}
            <div className="qoj-tool-card v2-stagger-item v2-breathe in" style={{ ["--i" as string]: "3" }}>
              <div className="qoj-tool-icon">
                <svg viewBox="0 0 44 44" fill="none">
                  <circle cx="20" cy="20" r="12" stroke="var(--text)" strokeWidth="1.5" fill="none" />
                  <line x1="29" y1="29" x2="38" y2="38" stroke="var(--text)" strokeWidth="2" strokeLinecap="square" />
                  <line x1="14" y1="18" x2="26" y2="18" stroke="var(--rule)" strokeWidth="1" />
                  <line x1="14" y1="22" x2="24" y2="22" stroke="var(--rule)" strokeWidth="1" />
                </svg>
              </div>
              <div className="qoj-tool-name">搜索引擎</div>
              <div className="qoj-tool-desc">外包检索</div>
            </div>
          </div>

          <div className="qoj-clark-quote cascade in">
            <span className="qoj-clark-attr" style={{ ["--i" as string]: "0" }}>
              Andy Clark
            </span>
            <span className="qoj-clark-text v2-gradient-text in" style={{ ["--i" as string]: "1" }}>
              "人类本来就是用工具扩展心智的生物。"
            </span>
          </div>
        </div>
      </div>
    );
  }

  /* ── Step 1: 任务 vs 判断 ── */
  if (step === 1) {
    return (
      <div className="qoj-stage qoj-compare-scene">
        <div className="qoj-compare-layout">
          <div className="qoj-compare-header">
            <h2 className="qoj-compare-title in v2-trace-outline in">问题不是外包，是外包了什么</h2>
          </div>
          <div className="qoj-compare-cols cascade in">
            {/* 左栏：认知卸载 (blue) */}
            <div className="qoj-compare-col qoj-compare-col--blue v2-glow-border in" style={{ ["--i" as string]: "0" }}>
              <div className="qoj-col-label qoj-col-label--blue">认知卸载</div>
              <div className="qoj-col-hero">
                <div className="qoj-col-hero-eq v2-breathe in">
                  237 <span className="qoj-accent-blue">&times;</span> 49
                </div>
              </div>
              <div className="qoj-col-body">
                <p>用计算器算乘法。你知道自己要算什么，也大概知道结果该在什么范围。</p>
                <p>工具替你省了时间，判断还是你的。</p>
              </div>
              <div className="qoj-col-mark">
                <div className="qoj-col-mark-item">
                  <span className="qoj-col-mark-check qoj-mark-pop in">[+]</span>
                  目标由你设定
                </div>
                <div className="qoj-col-mark-item">
                  <span className="qoj-col-mark-check qoj-mark-pop in">[+]</span>
                  结果你能验证
                </div>
                <div className="qoj-col-mark-item">
                  <span className="qoj-col-mark-check qoj-mark-pop in">[+]</span>
                  控制点在你手中
                </div>
              </div>
            </div>

            <div className="qoj-compare-divider" style={{ ["--i" as string]: "1" }} />

            {/* 右栏：认知投降 (red) */}
            <div className="qoj-compare-col qoj-compare-col--red v2-glow-border in" style={{ ["--i" as string]: "2" }}>
              <div className="qoj-col-label qoj-col-label--red">认知投降</div>
              <div className="qoj-col-quote">
                "AI 给了份商业判断，说得挺顺的，就这样吧。"
              </div>
              <div className="qoj-col-body">
                <p>AI 给你一段分析、一个建议，你因为它表述流畅就当成自己的。</p>
                <p>判断悄悄从你这里溜走了。</p>
              </div>
              <div className="qoj-col-mark">
                <div className="qoj-col-mark-item">
                  <span className="qoj-col-mark-cross qoj-mark-pop in">[x]</span>
                  目标可能被模型框架定义
                </div>
                <div className="qoj-col-mark-item">
                  <span className="qoj-col-mark-cross qoj-mark-pop in">[x]</span>
                  结果你难以独立验证
                </div>
                <div className="qoj-col-mark-item">
                  <span className="qoj-col-mark-cross qoj-mark-pop in">[x]</span>
                  控制点已转移到算法
                </div>
              </div>
            </div>
          </div>
          <div className="qoj-compare-verdict in v2-gradient-text in">
            区别不在工具，而在控制点。
          </div>
        </div>
      </div>
    );
  }

  /* ── Step 2: GPS 地图 ── */
  if (step === 2) {
    return (
      <div className="qoj-stage qoj-gps-scene">
        <div className="qoj-gps-layout">
          <div className="qoj-gps-map-wrap in v2-ripple in">
            <svg className="qoj-gps-svg" viewBox="0 0 400 360" fill="none">
              {/* Grid lines */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <line key={`h${i}`} x1="0" y1={i * 45 + 22} x2="400" y2={i * 45 + 22}
                  stroke="var(--rule)" strokeWidth="0.4" />
              ))}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <line key={`v${i}`} x1={i * 45 + 20} y1="0" x2={i * 45 + 20} y2="360"
                  stroke="var(--rule)" strokeWidth="0.4" />
              ))}
              {/* Route path */}
              <path d="M 65 310 L 65 240 L 110 240 L 110 180 L 200 180 L 200 120 L 290 120 L 290 70"
                stroke="var(--accent-2)" strokeWidth="2.5" fill="none"
                strokeLinejoin="miter" className="qoj-gps-route-draw in" />
              {/* Current position */}
              <circle cx="200" cy="180" r="8" fill="var(--accent)" className="qoj-gps-pos-pulse" />
              <circle cx="200" cy="180" r="14" stroke="var(--accent)" strokeWidth="1" opacity="0.3" />
              {/* Destination */}
              <rect x="280" y="58" width="20" height="24" fill="none" stroke="var(--text)" strokeWidth="1.5" />
              <line x1="290" y1="58" x2="290" y2="48" stroke="var(--text)" strokeWidth="1.5" />
              <polygon points="285,48 295,48 290,42" fill="var(--accent)" className="qoj-gps-flag-wave" />
              {/* Arrow indicator at current */}
              <polygon points="200,164 195,172 205,172" fill="var(--accent)" />
              {/* Block labels */}
              <text x="30" y="340" fontFamily="var(--font-mono)" fontSize="9" fill="var(--text-faint)">
                START
              </text>
              <text x="270" y="40" fontFamily="var(--font-mono)" fontSize="9" fill="var(--text-faint)">
                DEST
              </text>
            </svg>
            <div className="v2-orbit in" style={{ ["--orbit-size" as string]: "24px", ["--orbit-dot" as string]: "4px", ["--orbit-dur" as string]: "3000ms" }} />
          </div>

          <div className="qoj-gps-text">
            <h2 className="qoj-gps-hero-line in">
              每次走路只盯着箭头
            </h2>
            <p className="qoj-gps-sub in">
              你去一个陌生地方，用 GPS 没问题。但如果你每次走路都只盯着箭头，你会慢慢不再问自己——
            </p>
            <div className="qoj-gps-questions cascade in">
              <div className="qoj-gps-q-item v2-breathe in" style={{ ["--i" as string]: "0" }}>
                我在哪里？
              </div>
              <div className="qoj-gps-q-item v2-breathe in" style={{ ["--i" as string]: "1" }}>
                我朝哪个方向？
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Step 3: GPS 边界 ── */
  if (step === 3) {
    return (
      <div className="qoj-stage qoj-bound-scene">
        <div className="qoj-bound-layout v2-mesh in">
          <div className="qoj-bound-cards cascade in">
            {/* GPS 可以 */}
            <div className="qoj-bound-card qoj-bound-card--blue v2-trace-outline in" style={{ ["--i" as string]: "0" }}>
              <div className="qoj-bound-card-label qoj-bound-card-label--blue">GPS 可以</div>
              <ul className="qoj-bound-card-list v2-stagger">
                <li className="v2-stagger-item" style={{ ["--i" as string]: "0" }}>告诉你往哪走</li>
                <li className="v2-stagger-item" style={{ ["--i" as string]: "1" }}>规划最短路线</li>
                <li className="v2-stagger-item" style={{ ["--i" as string]: "2" }}>避开拥堵路段</li>
                <li className="v2-stagger-item" style={{ ["--i" as string]: "3" }}>实时更新方向</li>
              </ul>
            </div>

            {/* GPS 不能 */}
            <div className="qoj-bound-card qoj-bound-card--red v2-trace-outline in" style={{ ["--i" as string]: "1" }}>
              <div className="qoj-bound-card-label qoj-bound-card-label--red">GPS 不能</div>
              <ul className="qoj-bound-card-list v2-stagger">
                <li className="v2-stagger-item" style={{ ["--i" as string]: "0" }}>替你决定你要去哪里</li>
                <li className="v2-stagger-item" style={{ ["--i" as string]: "1" }}>判断这趟行程值不值得</li>
                <li className="v2-stagger-item" style={{ ["--i" as string]: "2" }}>体会你到达时的感受</li>
                <li className="v2-stagger-item" style={{ ["--i" as string]: "3" }}>为你选择出发的理由</li>
              </ul>
            </div>
          </div>

          <div className="qoj-bound-full in v2-slide-in in">
            <div className="qoj-bound-full-title">AI 也是一样</div>
            <div className="qoj-bound-full-body">
              它可以帮你改写、总结、推演、找反例。但它不能替你决定这件事值不值得做。
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Step 4: "主体性" — 社论大标题 ── */
  return (
    <div className="qoj-stage qoj-agency-scene v2-particles in">
      <div className="qoj-agency-layout">
        <div className="ambient-orbs" />
        <h1 className="qoj-agency-headline in v2-gradient-text in">
          这些问题<br />
          没法真正外包。<br />
          或者说，一旦外包，<br />
          代价不是效率，<br />
          而是<span className="qoj-accent">主体性</span>。
        </h1>
        <div className="qoj-agency-rule in qoj-rule-center in v2-glow-breathe in" />
        <div className="qoj-agency-body in qoj-body-breathe">
          <p className="qoj-agency-body-text">
            你不再是你自己判断的作者。
          </p>
          <p className="qoj-agency-body-sub">
            当工具替你完成组织、表达和判断，你可能并没有完整参与那件事。不是效率的问题——是你和自己的想法之间，多了一层不属于你的滤镜。
          </p>
        </div>
      </div>
    </div>
  );
}
