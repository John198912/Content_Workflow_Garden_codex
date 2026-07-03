import "./YourTurn.css";

export default function YourTurn({ step }: { step: number }) {
  return (<>
    {step === 0 && (
      <div className="yt"><div className="yt-col yt-in">
        <div className="yt-data-panel"><div className="yt-dp-tag">第一组</div><div className="yt-dp-num">80%</div><div className="yt-dp-text">代码已经是AI写的<br/>优化速度52×于去年同期<br/><span style={{color:"var(--accent)",fontWeight:600}}>AI还在加速</span></div></div>
        <div className="yt-data-panel" style={{borderColor:"var(--text-faint)"}}><div className="yt-dp-tag">第二组</div><div className="yt-blank">没有数据</div><div className="yt-dp-text" style={{fontSize:22}}>Yale Budget Lab：<br/>未出现结构性替代效应</div></div>
      </div></div>
    )}
    {step === 1 && (
      <div className="yt"><div className="yt-col yt-in">
        <div className="yt-dp-tag" style={{fontSize:18}}>第三组 · 同一家公司 · 同一个季度</div>
        <div className="yt-contra">
          <div className="yt-ct yt-ct-cut"><div className="yt-ct-text yt-ct-cut-text">裁自动化部</div><div className="yt-ct-sub">省人力</div></div>
          <div className="yt-vs">VS</div>
          <div className="yt-ct yt-ct-hire"><div className="yt-ct-text yt-ct-hire-text">急招1000人</div><div className="yt-ct-sub">做RLHF</div></div>
        </div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center"}}>左边在省人力，右边在抢人力</div>
      </div></div>
    )}
    {step === 2 && (
      <div className="yt"><div className="yt-col yt-in">
        <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text-mute)"}}>互相矛盾？<span style={{color:"var(--accent)",fontWeight:600}}>是。</span></div>
        <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text-mute)"}}>清晰结论？<span style={{color:"#c0392b",fontWeight:600}}>不能。</span></div>
        <div className="yt-big-q" style={{marginTop:12}}>收入结构<br/>要不要调？<br/>往哪调？</div>
      </div></div>
    )}
    {step === 3 && (
      <div className="yt"><div className="yt-col yt-in">
        <div className="yt-golden">你刚才纠结的这几分钟<br/>就是AI抢不走的那个东西</div>
        <div className="yt-golden-sub" style={{marginTop:16}}>不是因为你找到了正确答案<br/>而是因为你在没有标准答案的情况下<br/>消化了互相矛盾的信息<br/>权衡了不确定的风险<br/>然后自己做了一个判断</div>
        <div style={{fontFamily:"var(--font-display-cn)",fontSize:30,fontWeight:600,color:"var(--accent)",textAlign:"center",marginTop:8}}>—— 目标判断力 ——</div>
      </div></div>
    )}
    {step === 4 && (
      <div className="yt"><div className="yt-col yt-in">
        <div className="yt-h" style={{fontSize:40}}>不收尾在<br/>"三件你可以做的事"</div>
        <div className="yt-h" style={{fontSize:40}}>收尾在一件事上</div>
        <div style={{fontFamily:"var(--font-display-cn)",fontSize:72,fontWeight:700,color:"var(--accent)",textAlign:"center"}}>收入结构审计</div>
      </div></div>
    )}
    {step === 5 && (
      <div className="yt"><div className="yt-col yt-in">
        <div className="yt-h" style={{fontSize:38}}>每个月<br/>全部收入列出来</div>
        <div style={{fontFamily:"var(--font-display-cn)",fontSize:40,fontWeight:600,color:"var(--accent)",textAlign:"center",marginTop:8}}>每一项旁边<br/>标两个字母</div>
      </div></div>
    )}
  </>);
}
