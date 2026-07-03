import "./Distribution.css";

export default function Distribution({ step }: { step: number }) {
  return (<>
    {step === 0 && (
      <div className="ds"><div className="ds-col ds-in">
        <div className="ds-h" style={{fontSize:36}}>连最前沿的经济学家<br/>都没有一个可靠模型</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text-mute)",textAlign:"center"}}>告诉你——今天投资学的东西<br/>三年后还有没有需求</div>
      </div></div>
    )}
    {step === 1 && (
      <div className="ds"><div className="ds-col ds-in">
        <div style={{fontFamily:"var(--font-body)",fontSize:18,color:"var(--text-mute)"}}>等一下</div>
        <div className="ds-big">不是这样的</div>
        <div className="ds-h" style={{fontSize:32,fontWeight:400}}>足够清醒、足够努力<br/>≠ 能守住你的价值</div>
      </div></div>
    )}
    {step === 2 && (
      <div className="ds"><div className="ds-col ds-in">
        <div className="ds-h">AI可以无限创造<br/>新型资本品</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center"}}>你想到的 · 想不到的 · 想到了但还没来得及学的<br/><span style={{color:"var(--accent)",fontWeight:600}}>快到人类追不上</span></div>
      </div></div>
    )}
    {step === 3 && (
      <div className="ds"><div className="ds-col ds-in">
        <div className="ds-h" style={{fontSize:34}}>真人创作 · 个人判断<br/>仍然稀缺<br/>但占GDP份额<span style={{color:"var(--accent)",fontWeight:700}}>趋向零</span></div>
        <div className="ds-analogy" style={{marginTop:20}}>
          <div className="ds-an-item"><div className="ds-an-title">工业革命前</div><div className="ds-an-desc">手工艺 = 主流</div></div>
          <div className="ds-an-arrow">→</div>
          <div className="ds-an-item"><div className="ds-an-title">工业革命后</div><div className="ds-an-desc">手工皮具 = 爱马仕<br/>但经济权重 → 边缘</div></div>
        </div>
      </div></div>
    )}
    {step === 4 && (
      <div className="ds"><div className="ds-col ds-in">
        <div className="ds-h" style={{fontSize:36}}>你可以每天练习<br/>"让替代我更贵"</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text)",textAlign:"center"}}>比什么都不做强一万倍<br/>但不可替代性值多少钱<br/><span style={{color:"var(--accent)",fontWeight:600}}>不完全由你决定</span></div>
      </div></div>
    )}
  </>);
}
