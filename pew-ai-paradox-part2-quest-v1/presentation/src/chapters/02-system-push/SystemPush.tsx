import "./SystemPush.css";

export default function SystemPush({ step }: { step: number }) {
  return (
    <div className="sp-stage">
      {step === 0 && <SearchScene />}
      {step === 1 && <OfficeScene />}
      {step === 2 && <PhilosophyScene />}
      {step === 3 && <ChinaDataScene />}
      {step === 4 && <QuoteScene />}
    </div>
  );
}

/* ── Step 0: 搜索引擎 — AI摘要自动置顶 ── */
function SearchScene() {
  return (
    <div className="sp-search">
      <div className="sp-search-left">
        <h2 className="sp-search-headline">
          "不用AI"<br />
          正在从一种选择<br />
          变成一种<em className="sp-accent">抵抗</em>
        </h2>
        <p className="sp-search-note">
          你没点"使用AI摘要"。它就在那里。
          你想不用？往下翻。再往下翻。
        </p>
      </div>
      <div className="sp-search-right">
        <div className="sp-browser">
          <div className="sp-browser-bar">
            <span className="sp-dot" />
            <span className="sp-dot" />
            <span className="sp-dot" />
            <span className="sp-browser-url">search.example.com</span>
          </div>
          <div className="sp-browser-body">
            <div className="sp-ai-summary">
              <div className="sp-ai-badge">AI Overview</div>
              <div className="sp-ai-text">
                人工智能正在改变搜索体验。系统会自动综合多个来源，
                在搜索结果顶部提供即时、结构化的答案……
              </div>
            </div>
            <div className="sp-result">
              <div className="sp-result-title">如何关闭搜索引擎的AI摘要功能</div>
              <div className="sp-result-url">www.techguide.com › search-tips</div>
              <div className="sp-result-desc">
                目前主流搜索引擎不提供完全关闭AI摘要的选项，
                但用户可以通过向下滚动跳过AI生成内容……
              </div>
            </div>
            <div className="sp-result sp-result-faded">
              <div className="sp-result-title">搜索引擎AI功能使用指南</div>
              <div className="sp-result-url">www.helpcenter.com › ai-search</div>
            </div>
          </div>
        </div>
        <div className="sp-search-caption">你已经在抵抗了。</div>
      </div>
    </div>
  );
}

/* ── Step 1: Office + 绩效评估 — 隐形违规 ── */
function OfficeScene() {
  return (
    <div className="sp-office">
      <div className="sp-office-toolbar">
        <div className="sp-tb-item">文件</div>
        <div className="sp-tb-item">编辑</div>
        <div className="sp-tb-item">视图</div>
        <div className="sp-tb-item sp-tb-copilot">Copilot</div>
        <div className="sp-tb-item">插入</div>
        <div className="sp-tb-item">格式</div>
        <div className="sp-tb-item">工具</div>
      </div>
      <div className="sp-office-body">
        <div className="sp-kpi-card">
          <div className="sp-kpi-header">2026 年度绩效评估</div>
          <div className="sp-kpi-table">
            <div className="sp-kpi-row">
              <span className="sp-kpi-label">项目交付</span>
              <div className="sp-kpi-bar">
                <div className="sp-kpi-fill" style={{ width: "85%" }} />
              </div>
              <span className="sp-kpi-val">85%</span>
            </div>
            <div className="sp-kpi-row">
              <span className="sp-kpi-label">团队协作</span>
              <div className="sp-kpi-bar">
                <div className="sp-kpi-fill" style={{ width: "72%" }} />
              </div>
              <span className="sp-kpi-val">72%</span>
            </div>
            <div className="sp-kpi-row">
              <span className="sp-kpi-label">创新能力</span>
              <div className="sp-kpi-bar">
                <div className="sp-kpi-fill" style={{ width: "68%" }} />
              </div>
              <span className="sp-kpi-val">68%</span>
            </div>
            <div className="sp-kpi-row sp-kpi-row-alert">
              <span className="sp-kpi-label">数字化工具使用率</span>
              <div className="sp-kpi-bar">
                <div className="sp-kpi-fill sp-kpi-fill-alert" style={{ width: "12%" }} />
              </div>
              <span className="sp-kpi-val sp-kpi-val-alert">12%</span>
            </div>
          </div>
        </div>
        <div className="sp-office-note">
          <p className="sp-office-note-main">
            你从没签过"我同意使用AI"的协议。
          </p>
          <p className="sp-office-note-punch">
            但"不用"，正在变成一种<br />
            <span className="sp-accent">隐形的违规</span>。
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Step 2: 福柯/德勒兹 — 规训权力 vs 控制社会 ── */
function PhilosophyScene() {
  return (
    <div className="sp-philo">
      <div className="sp-philo-columns">
        <div className="sp-philo-col">
          <div className="sp-philo-name">
            <span className="sp-philo-name-cn">福柯</span>
            <span className="sp-philo-name-en">Foucault</span>
          </div>
          <div className="sp-philo-name-sub">法国思想家</div>
          <div className="sp-philo-divider" />
          <h3 className="sp-philo-concept">规训权力</h3>
          <p className="sp-philo-desc">
            不是有人拿枪逼你。而是整个环境，被布置成了"不用AI很奇怪"的样子。
          </p>
          <div className="sp-philo-insight">
            精髓：不是压制性的——<span className="sp-accent">是生产性的</span>。
            它生产"正常人"的行为模式。
          </div>
        </div>
        <div className="sp-philo-transition">
          <div className="sp-philo-arrow-line" />
          <span className="sp-philo-arrow-label">演变</span>
          <div className="sp-philo-arrow-line" />
        </div>
        <div className="sp-philo-col sp-philo-col-right">
          <div className="sp-philo-name">
            <span className="sp-philo-name-cn">德勒兹</span>
            <span className="sp-philo-name-en">Deleuze</span>
          </div>
          <div className="sp-philo-name-sub">法国哲学家</div>
          <div className="sp-philo-divider" />
          <h3 className="sp-philo-concept">控制社会</h3>
          <p className="sp-philo-desc">
            你不是一次性地被训练。你是被持续地"调制"——每一次数据被收集，每一次AI推送建议，你都在被重新校准。
          </p>
          <div className="sp-philo-insight">
            规训社会 → <span className="sp-accent">控制社会</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 3: 中国数据墙 — 三个核心数字 ── */
function ChinaDataScene() {
  return (
    <div className="sp-china">
      <div className="sp-china-source">中国信通院 · 国务院 2025</div>
      <div className="sp-china-grid">
        <div className="sp-china-card sp-china-card-hero">
          <div className="sp-china-num">16<span className="sp-china-unit">倍</span></div>
          <div className="sp-china-label">公有云大模型Token调用量</div>
          <div className="sp-china-sub">2025年同比增长</div>
        </div>
        <div className="sp-china-card">
          <div className="sp-china-num">9000<span className="sp-china-unit">亿</span></div>
          <div className="sp-china-label">AI核心产业规模</div>
          <div className="sp-china-sub">2024年突破</div>
        </div>
        <div className="sp-china-card sp-china-card-future">
          <div className="sp-china-num">1.2<span className="sp-china-unit">万亿</span></div>
          <div className="sp-china-label">预计产业规模</div>
          <div className="sp-china-sub">2025年预期</div>
        </div>
      </div>
      <div className="sp-china-policy">
        国务院《关于深入实施"人工智能+"行动的意见》— AI上升为国家战略
      </div>
    </div>
  );
}

/* ── Step 4: 金句落点 ── */
function QuoteScene() {
  return (
    <div className="sp-quote">
      <div className="sp-quote-rule" />
      <blockquote className="sp-quote-text">
        你不是在<span className="sp-quote-strike">选择</span>用AI。
        <br />
        你是在一个"不用就出局"的系统里，
        <br />
        做一个被叫做"选择"的<span className="sp-accent">生存动作</span>。
      </blockquote>
      <div className="sp-quote-rule" />
    </div>
  );
}
