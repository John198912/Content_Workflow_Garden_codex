import type { ChapterStepProps } from "../../registry/types";
import "./SignalRoom.css";

/**
 * Chapter 1 · signal-room — 信号室
 * CSS prefix: .sr-   ·   3 steps (0–2)   ·   theme: viz-studio
 *
 * 与 v2 coldopen 的关键差异：
 *   step 0 — 全屏数据流终端（非 hero 数字），40万/管理者反转作为终端输出涌现
 *   step 1 — 垂直信号时间线（非 2×2 卡片网格），信号像监控日志逐条到达
 *   step 2 — decode 命令输出（非意图文字声明），命题从信号中"解码"出来
 */
export default function SignalRoom({ step }: ChapterStepProps) {
  /* ── step 0: 全屏数据流终端 — 40万次数据涌入 + 管理者反转 ── */
  if (step === 0) {
    return (
      <div className="sr-stage sr-stream-scene">
        <div className="ambient-orbs" />
        <div className="sr-stream-grid">
          {/* 左侧：数据流终端 */}
          <div className="window-frame is-mac in sr-stream-term">
            <div className="wf-bar">
              <span className="wf-dots" />
              <span className="wf-title">claude-code — live analysis</span>
              <span className="status-dot" />
            </div>
            <div className="wf-body sr-stream-body">
              <div className="sr-stream-line sr-stream-cmd">
                <span className="sr-prompt">$</span>
                <span>claude-code --analyze --sessions=400000 --users=235000</span>
              </div>
              <div className="sr-stream-line sr-stream-dim">
                <span>  ▸ connecting to session database...</span>
                <span className="spinner" />
              </div>
              <div className="sr-stream-line sr-stream-dim">
                <span>  ▸ scanning 7 months of data (2025.10 — 2026.04)...</span>
              </div>
              <div className="sr-stream-line sr-stream-dim">
                <span>  ▸ classifying by expertise, occupation, success rate...</span>
                <span className="typing-dots" />
              </div>
              <div className="sr-stream-sep">─────────────────────────────────────────</div>
              <div className="sr-stream-line sr-stream-out">
                <span className="sr-prompt">{`>`}</span>
                <span>analyzing top performers by occupation...</span>
              </div>
              <div className="sr-stream-result glow-card in">
                <div className="sr-result-row">
                  <span className="sr-result-label">SOFTWARE ENGINEERS</span>
                  <span className="sr-result-bar sr-bar-bg" />
                  <span className="sr-result-pct">30%</span>
                </div>
                <div className="sr-result-row">
                  <span className="sr-result-label">MANAGERS</span>
                  <span className="sr-result-bar sr-bar-fill" />
                  <span className="sr-result-pct sr-pct-win">31%</span>
                </div>
              </div>
              <div className="sr-stream-line sr-stream-flag">
                <span className="sr-prompt">{`>`}</span>
                <span className="sr-flag-text">UNEXPECTED: managers ≥ engineers</span>
              </div>
            </div>
          </div>
          {/* 右侧：结论面板 */}
          <div className="sr-conclusion-panel">
            <div className="sr-conclusion-label label-mono">RESEARCH BRIEF · 2026.06.16</div>
            <div className="sr-conclusion-body">
              <p className="sr-conclusion-line">最擅长用 AI 编程的人</p>
              <p className="sr-conclusion-line sr-line-strike">不是程序员</p>
              <p className="sr-conclusion-final">是<em className="sr-conclusion-em">管理者</em></p>
            </div>
            <div className="sr-conclusion-meta">
              <span className="label-mono">5 economists</span>
              <span className="sr-meta-dot" />
              <span className="label-mono">White House CEA</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 1: 垂直信号时间线 — 四条信号像监控日志逐条到达 ── */
  if (step === 1) {
    return (
      <div className="sr-stage sr-feed-scene">
        <div className="ambient-orbs" />
        <div className="sr-feed-wrap">
          <div className="sr-feed-header">
            <span className="status-dot" />
            <span className="label-mono sr-feed-title">SIGNAL FEED — 2026.06.12 ~ 06.16</span>
          </div>
          <div className="sr-feed-timeline">
            <div className="sr-feed-axis" />
            <div className="cascade in sr-feed-list">
              {/* Signal 1 */}
              <div className="sr-feed-entry" style={{ ["--i" as string]: "0" }}>
                <div className="sr-feed-node" />
                <div className="sr-feed-content">
                  <div className="sr-feed-meta">
                    <span className="label-mono sr-feed-date">06.16</span>
                    <span className="label-mono sr-feed-tag">PAPER</span>
                  </div>
                  <p className="sr-feed-headline">Anthropic 经济学论文</p>
                  <p className="sr-feed-detail">40万次会话 · 23.5万用户 · 7个月</p>
                </div>
              </div>
              {/* Signal 2 */}
              <div className="sr-feed-entry" style={{ ["--i" as string]: "1" }}>
                <div className="sr-feed-node" />
                <div className="sr-feed-content">
                  <div className="sr-feed-meta">
                    <span className="label-mono sr-feed-date">06.16</span>
                    <span className="label-mono sr-feed-tag">LEAK</span>
                  </div>
                  <p className="sr-feed-headline">OpenAI 财报泄露</p>
                  <p className="sr-feed-detail">营收130.7亿 · 亏损209.2亿 · 1:1.60</p>
                </div>
              </div>
              {/* Signal 3 */}
              <div className="sr-feed-entry" style={{ ["--i" as string]: "2" }}>
                <div className="sr-feed-node" />
                <div className="sr-feed-content">
                  <div className="sr-feed-meta">
                    <span className="label-mono sr-feed-date">06.16</span>
                    <span className="label-mono sr-feed-tag">SURVEY</span>
                  </div>
                  <p className="sr-feed-headline">Adobe 创作者调查</p>
                  <p className="sr-feed-detail">8国 · 16000人 · 81% 认为人工判断至关重要</p>
                </div>
              </div>
              {/* Signal 4 */}
              <div className="sr-feed-entry" style={{ ["--i" as string]: "3" }}>
                <div className="sr-feed-node sr-node-alert" />
                <div className="sr-feed-content">
                  <div className="sr-feed-meta">
                    <span className="label-mono sr-feed-date">06.12</span>
                    <span className="label-mono sr-feed-tag sr-tag-alert">CRASH</span>
                  </div>
                  <p className="sr-feed-headline">Tim Ferriss 书籍销量</p>
                  <p className="sr-feed-detail">五本书 · 2025年-46% · 自助类-26.3%</p>
                </div>
              </div>
            </div>
          </div>
          <div className="sr-feed-footer">
            <span className="sr-footer-text">4 signals · 4 days · 1 thesis</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── step 2: decode 命令输出 — 命题从信号中"解码"出来 ── */
  if (step === 2) {
    return (
      <div className="sr-stage sr-decode-scene">
        <div className="ambient-orbs" />
        <div className="window-frame is-mac in sr-decode-win">
          <div className="wf-bar">
            <span className="wf-dots" />
            <span className="wf-title">decode —signal-feed —output thesis</span>
          </div>
          <div className="wf-body sr-decode-body">
            <div className="sr-decode-line sr-decode-cmd">
              <span className="sr-prompt">$</span>
              <span>decode --signals 4 --cross-reference</span>
            </div>
            <div className="sr-decode-line sr-decode-dim">
              <span>  ▸ processing signal 01 (anthropic-paper)...</span>
            </div>
            <div className="sr-decode-line sr-decode-dim">
              <span>  ▸ processing signal 02 (openai-leak)...</span>
            </div>
            <div className="sr-decode-line sr-decode-dim">
              <span>  ▸ processing signal 03 (adobe-survey)...</span>
            </div>
            <div className="sr-decode-line sr-decode-dim">
              <span>  ▸ processing signal 04 (ferriss-crash)...</span>
              <span className="typing-dots" />
            </div>
            <div className="sr-decode-sep">─────────────────────────────────────────</div>
            <div className="sr-decode-output">
              <p className="sr-decode-result">把四件事放在一起</p>
              <p className="sr-decode-result sr-decode-emphasis">让你看到那个命题</p>
            </div>
            <div className="sr-decode-line sr-decode-dim sr-decode-tail">
              <span className="sr-prompt">{`>`}</span>
              <span>then: what it means for you</span>
              <span className="sr-cursor" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
