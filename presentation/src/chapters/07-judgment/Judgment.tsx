import "./Judgment.css";
interface Props { step: number }

export default function Judgment({ step }: Props) {
  return (
    <div className="jd-stage">
      {step === 0 && (
        <div className="jd-center">
          <p className="jd-src jd-anim-fade">五环模型 · 第四环独立检验</p>
          <span className="jd-big hero-num jd-anim-big">~20%</span>
          <p className="jd-big-label jd-anim-rise-d">AI 研究导航判断力</p>
          <p className="jd-big-sub jd-anim-fade-d">做了也不可信 → 没人愿意交出决策</p>
        </div>
      )}
      {step === 1 && (
        <div className="jd-center">
          <p className="jd-elevator jd-anim-rise">AI 是一部不断加速的电梯</p>
          <p className="jd-elevator-q jd-anim-rise-d">你需要知道的是：<strong>按哪一层</strong></p>
        </div>
      )}
      {step === 2 && (
        <div className="jd-floors">
          <div className="jd-floor jd-floor-muted jd-anim-f1"><span className="jd-floor-num">1-4</span><span className="jd-floor-text">代码 · 审查 · 实验 · 导航</span></div>
          <div className="jd-floor jd-anim-f2"><span className="jd-floor-num jd-accent">5</span><span className="jd-floor-text">目标选择 — 需要人按按钮</span></div>
        </div>
      )}
      {step === 3 && (
        <div className="jd-center">
          <p className="jd-ballet jd-anim-rise">你的判断力<br/>就是你的<strong className="jd-accent">芭蕾</strong></p>
          <span className="jd-ballet-line rule jd-anim-line" />
          <p className="jd-ballet-sub jd-anim-fade-d">不是技能 — 是经历、价值观、审美的复合体</p>
        </div>
      )}
      {step === 4 && (
        <div className="jd-center">
          <p className="jd-role-q jd-anim-rise">你现在的角色是<br/><strong className="jd-accent">执行者</strong>，还是<strong className="jd-accent">判断者</strong>？</p>
        </div>
      )}
      {step === 5 && (
        <div className="jd-center">
          <p className="jd-mollick jd-anim-rise">Mollick 不再偷偷给 AI 塞指令</p>
          <span className="jd-mollick-line rule jd-anim-line" />
          <p className="jd-mollick-em jd-anim-rise-d">他做了一个公开的 for-AI 页面<br/>光明正大地和 AI 议价</p>
        </div>
      )}
      {step === 6 && (
        <div className="jd-center">
          <p className="jd-protocol jd-anim-rise">从"让 AI 听我的"<br/>变成"让 AI 在公开规则下<strong className="jd-accent">自愿推荐我</strong>"</p>
          <span className="jd-protocol-line rule jd-anim-line" />
          <p className="jd-protocol-sub jd-anim-fade-d">共存时代的新协议</p>
        </div>
      )}
      {step === 7 && (
        <div className="jd-center">
          <p className="jd-ops-intro jd-anim-rise">三个今晚可以做的操作</p>
          <div className="jd-ops-list jd-anim-list">
            <span className="jd-ops-item">① 二维矩阵法</span>
            <span className="jd-ops-item">② 关系性资产盘点</span>
            <span className="jd-ops-item">③ 守门人友好化</span>
          </div>
        </div>
      )}
    </div>
  );
}
