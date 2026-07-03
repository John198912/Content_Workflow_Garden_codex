import "./FiveEventsB.css";

export default function FiveEventsB({ step }: { step: number }) {
  return (<>
    {step === 0 && (
      <div className="feb"><div className="feb-col feb-in">
        <div className="feb-date">第四件事</div>
        <div className="feb-name">Ethan Mollick</div>
        <div className="feb-vs" style={{marginTop:16}}>
          <div className="feb-vs-old">"AI是可以来回对话的协作者"</div>
          <div className="feb-vs-arrow">→</div>
          <div className="feb-vs-new">共存与协同智能的终结</div>
        </div>
        <div style={{fontFamily:"var(--font-body)",fontSize:18,color:"var(--text-mute)",marginTop:8}}>两年前乐观 → 现在改口</div>
      </div></div>
    )}
    {step === 1 && (
      <div className="feb"><div className="feb-col feb-in">
        <div className="feb-date">OpenAI 公司章程</div>
        <div className="feb-quote">"目标是在大多数有经济价值的工作上<br/><span className="feb-quote-big">超越人类的高度自主系统</span>"</div>
        <div style={{fontFamily:"var(--font-body)",fontSize:20,color:"var(--text-mute)",textAlign:"center"}}>不是投降——是承认一开始就写在纸上的事实</div>
      </div></div>
    )}
    {step === 2 && (
      <div className="feb"><div className="feb-col feb-in">
        <div className="feb-date">第五件事 · Dwarkesh Patel 播客</div>
        <div className="feb-two" style={{marginTop:12}}>
          <div className="feb-two-person"><div className="feb-two-name">Alex Imas</div><div className="feb-two-title">DeepMind · AGI经济学主任</div></div>
          <div className="feb-two-person"><div className="feb-two-name">Phil Trammell</div><div className="feb-two-title">Epoch · 经济学负责人</div></div>
        </div>
        <div style={{fontFamily:"var(--font-display-cn)",fontSize:34,fontWeight:600,color:"var(--text)",textAlign:"center",marginTop:16}}>"AGI之后，什么仍然稀缺？"</div>
      </div></div>
    )}
    {step === 3 && (
      <div className="feb"><div className="feb-col feb-in">
        <div className="feb-two-name" style={{fontSize:32}}>Alex Imas</div>
        <div className="feb-quote">"即使内容完全相同，人们对<br/>'人类创作'愿意支付更高的价格"</div>
        <div className="feb-warn">但紧接着他自己加了一个警告 ↓</div>
      </div></div>
    )}
    {step === 4 && (
      <div className="feb"><div className="feb-col feb-in">
        <div className="feb-quote"><span className="feb-quote-big" style={{fontSize:48}}>"If a human is not a horse"</span></div>
        <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text-2)",textAlign:"center",maxWidth:650,lineHeight:1.5}}>
          如果人对"人做的东西"的偏好<br/>最终没有强到能把价格撑住<br/>整条论证就塌了
        </div>
      </div></div>
    )}
    {step === 5 && (
      <div className="feb"><div className="feb-col feb-in">
        <div className="feb-two-name" style={{fontSize:32}}>Phil Trammell</div>
        <div className="feb-quote" style={{color:"var(--text)",fontStyle:"normal"}}>
          AI可以无限创造新型资本品<br/><span style={{color:"var(--accent)",fontWeight:600}}>快到人类追不上</span>
        </div>
        <div style={{fontFamily:"var(--font-body)",fontSize:22,color:"var(--text)",textAlign:"center",marginTop:8}}>真人创作 · 个人判断<br/>仍然稀缺<br/>但占GDP的份额 <span style={{color:"var(--accent)",fontWeight:700}}>趋向零</span></div>
      </div></div>
    )}
  </>);
}
