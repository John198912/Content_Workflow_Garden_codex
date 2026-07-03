import type { ChapterStepProps } from "../../registry/types";
import "./TooSmooth.css";

/**
 * Chapter 2 · too-smooth — 流畅陷阱
 * CSS prefix: .qts-   ·   6 steps (0–5)   ·   theme: newsroom-v2
 *
 * 设计理念：报纸研究信息图 — 数据驱动编辑排版
 * Step 0: 社论大字声明
 * Step 1: BCG 实验数据信息图
 * Step 2: 陷阱任务文档卡片
 * Step 3: 流畅≠可信 双栏对比
 * Step 4: 三系统理论
 * Step 5: MIT Media Lab 脑连接研究
 */
export default function TooSmooth({ step }: ChapterStepProps) {
  /* ── Step 0: 社论大字声明 ── */
  if (step === 0) {
    return (
      <div className="qts-stage qts-hero-scene">
        <div className="ambient-orbs" />
        <div className="qts-hero-layout">
          <div className="qts-hero-kicker in v2-glow-breathe in">认知投降 · 反直觉</div>
          <h1 className="qts-hero-headline in v2-trace-outline in">
            不是能力差的人<br />才犯的错
          </h1>
          <div className="qts-hero-rule in" />
          <p className="qts-hero-sub in">
            认知投降最反直觉的地方在于——它专挑聪明人下手。越擅长处理信息的人，越容易在流畅中放松警惕。
          </p>
        </div>
      </div>
    );
  }

  /* ── Step 1: BCG 实验数据 — 报纸信息图 ── */
  if (step === 1) {
    return (
      <div className="qts-stage qts-bcg-scene">
        <div className="qts-bcg-layout">
          <div className="qts-bcg-header cascade in">
            <h2 className="qts-bcg-title" style={{ ["--i" as string]: "0" }}>
              BCG 咨询顾问实验
            </h2>
            <div className="qts-bcg-badges" style={{ ["--i" as string]: "1" }}>
              <span className="qts-bcg-badge">Harvard</span>
              <span className="qts-bcg-badge">Wharton</span>
              <span className="qts-bcg-badge">MIT</span>
              <span className="qts-bcg-badge">BCG</span>
            </div>
          </div>

          <div className="qts-bcg-body">
            <div className="qts-bcg-stats cascade in v2-stagger in">
              <div className="qts-bcg-stat v2-stagger-item v2-glow-breathe in v2-breathe in" style={{ ["--i" as string]: "0" }}>
                <div className="qts-bcg-stat-num qts-num-pop in">758</div>
                <div className="qts-bcg-stat-label">波士顿咨询顾问参与</div>
              </div>
              <div className="qts-bcg-stat v2-stagger-item v2-glow-breathe in v2-breathe in" style={{ ["--i" as string]: "1" }}>
                <div className="qts-bcg-stat-num">GPT-4</div>
                <div className="qts-bcg-stat-label">使用的 AI 模型</div>
              </div>
            </div>

            <div className="qts-bcg-bars cascade in">
              <div className="qts-bcg-bar-row qts-bcg-bar-row--animated" style={{ ["--i" as string]: "0" }}>
                <div className="qts-bcg-bar-label qts-bar-label-stagger">
                  <span className="qts-bcg-bar-task">速度</span>
                  <span className="qts-bcg-bar-vals">AI 组显著更快</span>
                </div>
                <div className="qts-bcg-bar-track">
                  <div className="qts-bcg-bar-fill qts-bcg-bar-fill--ai qts-bcg-bar-fill--high in v2-bar in" style={{ ["--v2-bar-target" as string]: "88%" }} />
                </div>
                <div className="qts-bcg-bar-track">
                  <div className="qts-bcg-bar-fill qts-bcg-bar-fill--human qts-bcg-bar-fill--mid in v2-bar in" style={{ ["--v2-bar-target" as string]: "58%", animationDelay: "0.2s" }} />
                </div>
              </div>
              <div className="qts-bcg-bar-row qts-bcg-bar-row--animated" style={{ ["--i" as string]: "1" }}>
                <div className="qts-bcg-bar-label qts-bar-label-stagger">
                  <span className="qts-bcg-bar-task">质量</span>
                  <span className="qts-bcg-bar-vals">AI 组评分更高</span>
                </div>
                <div className="qts-bcg-bar-track">
                  <div className="qts-bcg-bar-fill qts-bcg-bar-fill--ai qts-bcg-bar-fill--high in v2-bar in" style={{ ["--v2-bar-target" as string]: "82%", animationDelay: "0.15s" }} />
                </div>
                <div className="qts-bcg-bar-track">
                  <div className="qts-bcg-bar-fill qts-bcg-bar-fill--human qts-bcg-bar-fill--mid in v2-bar in" style={{ ["--v2-bar-target" as string]: "55%", animationDelay: "0.35s" }} />
                </div>
              </div>
              <div className="qts-bcg-bar-row qts-bcg-bar-row--animated" style={{ ["--i" as string]: "2" }}>
                <div className="qts-bcg-bar-label qts-bar-label-stagger">
                  <span className="qts-bcg-bar-task">任务完成量</span>
                  <span className="qts-bcg-bar-vals">AI 组完成更多</span>
                </div>
                <div className="qts-bcg-bar-track">
                  <div className="qts-bcg-bar-fill qts-bcg-bar-fill--ai qts-bcg-bar-fill--high in v2-bar in" style={{ ["--v2-bar-target" as string]: "90%", animationDelay: "0.3s" }} />
                </div>
                <div className="qts-bcg-bar-track">
                  <div className="qts-bcg-bar-fill qts-bcg-bar-fill--human qts-bcg-bar-fill--mid in v2-bar in" style={{ ["--v2-bar-target" as string]: "60%", animationDelay: "0.5s" }} />
                </div>
              </div>
              <div className="qts-bcg-bar-legend" style={{ ["--i" as string]: "3" }}>
                <div className="qts-bcg-legend-item">
                  <span className="qts-bcg-legend-dot qts-bcg-legend-dot--ai status-dot" />
                  AI 辅助组
                </div>
                <div className="qts-bcg-legend-item">
                  <span className="qts-bcg-legend-dot qts-bcg-legend-dot--human status-dot" />
                  纯人工组
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Step 2: 陷阱任务 — 文档卡片 ── */
  if (step === 2) {
    return (
      <div className="qts-stage qts-trap-scene">
        <div className="qts-trap-layout">
          <div className="qts-trap-card v2-shimmer in v2-trace-outline in">
            <div className="qts-trap-card-header">
              <span className="qts-trap-card-badge">AI 输出</span>
              <h3 className="qts-trap-card-title">市场进入策略分析报告</h3>
            </div>
            <div className="qts-trap-card-body">
              <p>
                基于对目标市场的深入分析，建议采取差异化进入策略。市场规模预估达
                <span className="qts-trap-error v2-breathe in">42 亿美元</span>
                年复合增长率约 12.3%。
              </p>
              <p>
                竞争对手在该领域的市场份额呈现下降趋势，主要原因包括供应链重组和技术迭代。
                我方应抓住窗口期，通过<span className="qts-trap-error v2-breathe in">渠道下沉</span>实现快速渗透。
              </p>
              <p>
                预计 18 个月内可实现盈亏平衡，投资回报率在
                <span className="qts-trap-error v2-breathe in">第三年达到 240%</span>
                风险评估显示下行风险可控。
              </p>
            </div>
            <div className="qts-trap-warning">
              <span className="qts-trap-warning-icon">[!]</span>
              <span className="qts-trap-warning-text">
                标注数据为模型杜撰——市场规模、增长率、回报率均为虚构数字，但表述方式极具说服力
              </span>
            </div>
          </div>
          <div className="qts-trap-verdict in v2-slide-in in">
            用 AI 的顾问反而更容易被带偏
          </div>
        </div>
      </div>
    );
  }

  /* ── Step 3: 流畅≠可信 — 双栏对比 ── */
  if (step === 3) {
    return (
      <div className="qts-stage qts-compare-scene">
        <div className="qts-compare-layout">
          <div className="qts-compare-header">
            <h2 className="qts-compare-title in v2-gradient-text in">
              流畅<span className="qts-accent">{"\u2260"}</span>可信
            </h2>
          </div>
          <div className="qts-compare-cols cascade in">
            {/* 左栏：人类写作 */}
            <div className="qts-compare-card v2-ripple in" style={{ ["--i" as string]: "0" }}>
              <div className="qts-compare-card-label">人类写作</div>
              <div className="qts-compare-card-body">
                <p className="qts-typing-line" style={{ ["--typing-delay" as string]: "0s" }}>嗯，我觉得这个方案……可能有一定可行性。</p>
                <p className="qts-typing-line" style={{ ["--typing-delay" as string]: "0.8s" }}>虽然数据方面我不太确定，但基于我之前做过类似项目的经验，大概方向应该没问题。</p>
              </div>
              <div className="qts-compare-verdict">
                结结巴巴 → 你会检查
              </div>
            </div>

            <div className="qts-compare-divider" style={{ ["--i" as string]: "1" }} />

            {/* 右栏：AI 写作 */}
            <div className="qts-compare-card v2-ripple in" style={{ ["--i" as string]: "2" }}>
              <div className="qts-compare-card-label">AI 写作</div>
              <div className="qts-compare-card-body">
                <p className="qts-typing-line qts-typing-cursor" style={{ ["--typing-delay" as string]: "1.6s" }}>综合考量市场动态与竞争格局，该方案在以下三个维度展现出显著优势：第一，供应链整合效率提升 37%；第二，渠道覆盖率预计增长 2.4 倍……</p>
              </div>
              <div className="qts-compare-verdict">
                严丝合缝 → 你反而放松
              </div>
            </div>
          </div>
          <div className="qts-compare-insight-wrap v2-spotlight in">
            <div className="qts-compare-insight in">
              AI 不需要骗你。<br />它只需要像一个答案。
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Step 4: 三系统理论 ── */
  if (step === 4) {
    return (
      <div className="qts-stage qts-system-scene">
        <div className="qts-system-layout">
          <div className="qts-system-header">
            <div className="qts-system-kicker cascade in" style={{ ["--i" as string]: "0" }}>
              Shaw & Nave · 三系统理论
            </div>
            <h2 className="qts-system-title in">当系统三太流畅，系统二提前下班</h2>
          </div>
          <div className="qts-system-row cascade in v2-stagger in">
            <div className="qts-system-box qts-system-box--active v2-breathe v2-stagger-item" style={{ ["--i" as string]: "0" }}>
              <div className="qts-system-num">S1</div>
              <h3 className="qts-system-name">直觉</h3>
              <p className="qts-system-desc">
                快速、自动化的反应。看到 2+2 就知道是 4。
              </p>
              <div className="v2-orbit in" style={{ ["--orbit-size" as string]: "24px", ["--orbit-dot" as string]: "4px" }} />
            </div>
            <div className="qts-system-arrow v2-stagger-item qts-arrow-slide in" style={{ ["--i" as string]: "1" }}>
              &rarr;
            </div>
            <div className="qts-system-box qts-system-box--dimmed v2-stagger-item" style={{ ["--i" as string]: "2" }}>
              <div className="qts-system-num">S2</div>
              <h3 className="qts-system-name">慢思考</h3>
              <p className="qts-system-desc">
                审慎、费力的推理。需要集中注意力、检查逻辑。
              </p>
            </div>
            <div className="qts-system-arrow v2-stagger-item qts-arrow-slide in" style={{ ["--i" as string]: "3" }}>
              &rarr;
            </div>
            <div className="qts-system-box qts-system-box--highlight v2-glow-border in v2-stagger-item" style={{ ["--i" as string]: "4" }}>
              <div className="qts-system-num">S3</div>
              <h3 className="qts-system-name">外部算法认知</h3>
              <p className="qts-system-desc">
                AI 的输出——看起来像思考，实际是模式匹配。
              </p>
            </div>
          </div>
          <div className="qts-system-conclusion in">
            <p className="qts-system-conclusion-text v2-gradient-text in">
              你没有被说服。你只是跳过了被说服的过程。
            </p>
            <p className="qts-system-conclusion-sub">
              当 S3 的输出过于流畅和自信，你的 S2 便开始偷懒——不是被论证说服，而是默认接受了"看起来对"的表象。
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ── Step 5: MIT Media Lab — 脑连接研究 ── */
  return (
    <div className="qts-stage qts-brain-scene v2-particles in">
      <div className="qts-brain-layout">
        <div className="qts-brain-header cascade in">
          <h2 className="qts-brain-title" style={{ ["--i" as string]: "0" }}>
            MIT Media Lab · EEG 写作研究
          </h2>
          <span className="qts-brain-source" style={{ ["--i" as string]: "1" }}>
            预印本 · 样本有限
          </span>
        </div>

        <div className="qts-brain-row cascade in">
          {/* 纯大脑 */}
          <div className="qts-brain-col" style={{ ["--i" as string]: "0" }}>
            <div className="qts-brain-svg-wrap">
              <svg className="qts-brain-svg" viewBox="0 0 120 120" fill="none">
                <ellipse cx="60" cy="58" rx="38" ry="42" stroke="var(--text)" strokeWidth="2" className="qts-brain-outline-draw in" />
                <path d="M60 16 C60 16 42 30 42 58 C42 86 60 100 60 100" stroke="var(--rule)" strokeWidth="1" />
                <path d="M60 16 C60 16 78 30 78 58 C78 86 60 100 60 100" stroke="var(--rule)" strokeWidth="1" />
                <path d="M26 48 Q42 52 60 48 Q78 44 94 48" stroke="var(--rule)" strokeWidth="0.8" />
                <path d="M28 68 Q44 72 60 68 Q76 64 92 68" stroke="var(--rule)" strokeWidth="0.8" />
                <circle cx="48" cy="50" r="3" fill="var(--accent-2)" className="qts-brain-dot-pulse" />
                <circle cx="72" cy="50" r="3" fill="var(--accent-2)" className="qts-brain-dot-pulse" />
                <circle cx="55" cy="68" r="2.5" fill="var(--accent-2)" className="qts-brain-dot-pulse" />
                <circle cx="68" cy="65" r="2.5" fill="var(--accent-2)" className="qts-brain-dot-pulse" />
                <line x1="48" y1="50" x2="72" y2="50" stroke="var(--accent-2)" strokeWidth="1" opacity="0.4" />
                <line x1="55" y1="68" x2="68" y2="65" stroke="var(--accent-2)" strokeWidth="1" opacity="0.4" />
                <line x1="48" y1="50" x2="55" y2="68" stroke="var(--accent-2)" strokeWidth="0.8" opacity="0.3" />
              </svg>
            </div>
            <div className="qts-brain-label">纯大脑写作</div>
            <div className="qts-brain-bar-wrap">
              <div className="qts-brain-bar-label-row">
                <span className="qts-brain-bar-name">脑区连接</span>
                <span className="qts-brain-bar-val">强</span>
              </div>
              <div className="qts-brain-bar-track">
                <div className="qts-brain-bar-fill qts-brain-bar-fill--high in v2-bar in" style={{ ["--v2-bar-target" as string]: "88%" }} />
              </div>
            </div>
          </div>

          {/* 搜索引擎 */}
          <div className="qts-brain-col" style={{ ["--i" as string]: "1" }}>
            <div className="qts-brain-svg-wrap">
              <svg className="qts-brain-svg" viewBox="0 0 120 120" fill="none">
                <ellipse cx="60" cy="58" rx="38" ry="42" stroke="var(--text)" strokeWidth="2" className="qts-brain-outline-draw in" />
                <path d="M60 16 C60 16 42 30 42 58 C42 86 60 100 60 100" stroke="var(--rule)" strokeWidth="1" />
                <path d="M60 16 C60 16 78 30 78 58 C78 86 60 100 60 100" stroke="var(--rule)" strokeWidth="1" />
                <circle cx="48" cy="50" r="3" fill="var(--accent-2)" className="qts-brain-dot-pulse" />
                <circle cx="72" cy="50" r="3" fill="var(--accent-2)" className="qts-brain-dot-pulse" />
                <circle cx="55" cy="68" r="2.5" fill="var(--accent-2)" className="qts-brain-dot-pulse" />
                <line x1="48" y1="50" x2="72" y2="50" stroke="var(--accent-2)" strokeWidth="0.8" opacity="0.3" />
                {/* 搜索图标 */}
                <circle cx="96" cy="28" r="10" stroke="var(--accent-2)" strokeWidth="1.5" fill="none" />
                <line x1="103" y1="35" x2="112" y2="44" stroke="var(--accent-2)" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="qts-brain-label">搜索引擎辅助</div>
            <div className="qts-brain-bar-wrap">
              <div className="qts-brain-bar-label-row">
                <span className="qts-brain-bar-name">脑区连接</span>
                <span className="qts-brain-bar-val">中</span>
              </div>
              <div className="qts-brain-bar-track">
                <div className="qts-brain-bar-fill qts-brain-bar-fill--mid in v2-bar in" style={{ ["--v2-bar-target" as string]: "62%", animationDelay: "0.15s" }} />
              </div>
            </div>
          </div>

          {/* ChatGPT */}
          <div className="qts-brain-col qts-brain-col--weak v2-glow-breathe in" style={{ ["--i" as string]: "2" }}>
            <div className="qts-brain-svg-wrap">
              <svg className="qts-brain-svg" viewBox="0 0 120 120" fill="none">
                <ellipse cx="60" cy="58" rx="38" ry="42" stroke="var(--text)" strokeWidth="2" className="qts-brain-outline-draw in" />
                <path d="M60 16 C60 16 42 30 42 58 C42 86 60 100 60 100" stroke="var(--rule)" strokeWidth="1" />
                <path d="M60 16 C60 16 78 30 78 58 C78 86 60 100 60 100" stroke="var(--rule)" strokeWidth="1" />
                <circle cx="52" cy="54" r="2.5" fill="var(--accent)" className="qts-brain-dot-pulse" />
                <circle cx="68" cy="54" r="2.5" fill="var(--accent)" className="qts-brain-dot-pulse" />
                {/* 聊天气泡 */}
                <rect x="82" y="18" width="28" height="18" rx="0" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="1.5" />
                <line x1="87" y1="25" x2="105" y2="25" stroke="var(--accent)" strokeWidth="1" opacity="0.5" />
                <line x1="87" y1="30" x2="100" y2="30" stroke="var(--accent)" strokeWidth="1" opacity="0.5" />
                <polygon points="88,36 82,42 94,36" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="1" />
              </svg>
            </div>
            <div className="qts-brain-label">ChatGPT 辅助</div>
            <div className="qts-brain-bar-wrap">
              <div className="qts-brain-bar-label-row">
                <span className="qts-brain-bar-name">脑区连接</span>
                <span className="qts-brain-bar-val">弱</span>
              </div>
              <div className="qts-brain-bar-track">
                <div className="qts-brain-bar-fill qts-brain-bar-fill--low in v2-bar in" style={{ ["--v2-bar-target" as string]: "34%", animationDelay: "0.3s" }} />
              </div>
            </div>
          </div>
        </div>

        <div className="qts-brain-note in">
          预印本研究，样本有限。不能粗暴说"AI 让人变笨"，但脑区连接差异值得关注。
        </div>

        <div className="qts-brain-quote in v2-slide-in in">
          <p className="qts-brain-quote-text">
            你交出去的不是一段文字。是那段文字背后的
            <span className="qts-accent">犹豫、选择、消化和承担</span>。
          </p>
        </div>
      </div>
    </div>
  );
}
