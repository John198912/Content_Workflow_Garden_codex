import "./FiveEventsA.css";

export default function FiveEventsA({ step }: { step: number }) {
  return (<>
    {step === 0 && (
      <div className="fea"><div className="fea-col fea-in">
        <div className="fea-date">6月4日 · 第一件事</div>
        <div className="fea-org">Anthropic</div>
        <div className="fea-big">80%</div>
        <div className="fea-big-sub">合并代码由 AI 编写</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:18,color:"var(--text-mute)",marginTop:4}}>去年还是个位数百分比</div>
      </div></div>
    )}
    {step === 1 && (
      <div className="fea"><div className="fea-col fea-in">
        <div className="fea-date">同一份报告</div>
        <div className="fea-row">
          <div className="fea-data"><div className="fea-data-num">×8</div><div className="fea-data-lbl">代码量/天</div></div>
          <div className="fea-data-sep">|</div>
          <div className="fea-data">
            <div className="fea-data-num">3× → <span className="fea-data-num-hi">52×</span></div>
            <div className="fea-data-lbl">优化速度</div>
          </div>
        </div>
        <div className="fea-note">人类 4× · AI 做剩下 48×</div>
      </div></div>
    )}
    {step === 2 && (
      <div className="fea"><div className="fea-col fea-in">
        <div className="fea-org" style={{fontSize:44}}>同一家公司</div>
        <div className="fea-split" style={{marginTop:16}}>
          <div className="fea-split-item">
            <svg width="80" height="80" viewBox="0 0 80 80"><polygon points="40,8 72,72 8,72" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2"/><text x="40" y="52" textAnchor="middle" fontSize="20" fill="var(--accent)">↑</text></svg>
            <div className="fea-split-label">加速</div>
          </div>
          <div style={{fontSize:32,color:"var(--text-faint)"}}>+</div>
          <div className="fea-split-item">
            <svg width="80" height="80" viewBox="0 0 80 80"><rect x="16" y="16" width="48" height="48" rx="4" stroke="#c0392b" strokeWidth="2.5" fill="rgba(200,40,40,0.08)"/><line x1="32" y1="32" x2="48" y2="48" stroke="#c0392b" strokeWidth="2.5"/><line x1="48" y1="32" x2="32" y2="48" stroke="#c0392b" strokeWidth="2.5"/></svg>
            <div className="fea-split-label">呼吁暂停</div>
          </div>
        </div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center",marginTop:16}}>发布这些数据的公司自己也知道这意味着什么</div>
      </div></div>
    )}
    {step === 3 && (
      <div className="fea"><div className="fea-col fea-in">
        <div className="fea-date">6月5日 · 第二件事</div>
        <div className="fea-org">OpenAI</div>
        <div style={{fontFamily:"var(--font-display-cn)",fontSize:44,fontWeight:600,color:"var(--text)",textAlign:"center",marginTop:12}}>"递归自我改进"</div>
        <div className="fea-red-tag">首要监控风险</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:18,color:"var(--text-mute)",marginTop:8}}>AI治理蓝图 · 提交联邦政府</div>
      </div></div>
    )}
    {step === 4 && (
      <div className="fea"><div className="fea-col fea-in">
        <div className="fea-date">Sam Altman · 半年前</div>
        <div className="fea-quote">"GPT-5.3 Codex ——<br/>递归自我改进的幼虫版本"</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center",marginTop:16}}>OpenAI 确认：这个模型参与创造了它自己</div>
      </div></div>
    )}
    {step === 5 && (
      <div className="fea"><div className="fea-col fea-in">
        <div className="fea-date">同一周 · 第三件事</div>
        <div className="fea-org">Cloudflare</div>
        <div className="fea-big">57.5%</div>
        <div className="fea-big-sub">机器流量首次超过人类</div>
      </div></div>
    )}
    {step === 6 && (
      <div className="fea"><div className="fea-col fea-in">
        <div className="fea-date">互联网上的多数派已经不是人</div>
        <div className="fea-chain" style={{marginTop:16}}>
          <span>你的内容</span>
          <span className="fea-chain-arrow">→</span>
          <span>AI</span>
          <span className="fea-chain-arrow">→</span>
          <span className="fea-chain-end">人类</span>
        </div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center",marginTop:16}}>先被 AI 阅读和分析<br/>才可能被人类看到</div>
      </div></div>
    )}
  </>);
}
