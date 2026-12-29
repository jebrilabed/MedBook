import {useState,useEffect,useRef} from "react";
import {fmt,day,tl,relDays,inspectAppt} from "../lib";

const FOCUSABLE='button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export const Dash=({A,cancel})=>{
  const[fl,setFl]=useState("all"),[cx,setCx]=useState(null),now=new Date();
  const dialogRef=useRef(null), triggerRef=useRef(null), headingRef=useRef(null);
  const closeDialog=restoreToHeading=>{
    const prev=triggerRef.current;
    setCx(null);
    requestAnimationFrame(()=>{
      if(!restoreToHeading&&prev&&prev.isConnected){prev.focus()}
      else if(headingRef.current){headingRef.current.focus({preventScroll:true})}
    });
  };
  useEffect(()=>{
    if(!cx)return;
    const dlg=dialogRef.current;
    const items=dlg?[...dlg.querySelectorAll(FOCUSABLE)]:[];
    if(items.length)items[items.length-1].focus();
    const onKey=e=>{
      if(e.key==="Escape"){e.preventDefault();closeDialog(false);return}
      if(e.key==="Tab"&&dlg){
        const els=[...dlg.querySelectorAll(FOCUSABLE)];
        if(!els.length){e.preventDefault();return}
        const first=els[0], last=els[els.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
        else if(!dlg.contains(document.activeElement)){e.preventDefault();first.focus()}
      }
    };
    addEventListener("keydown",onKey);
    return()=>removeEventListener("keydown",onKey);
  },[cx]);
  const L=A.map(a=>{
    const info=inspectAppt(a);
    const s=!info.valid?"bad":a.st==="x"?"x":info.dateObj<now?"d":"u";
    return{...a,d:info.dateObj,s,doc:info.doc,reasons:info.reasons};
  }).sort((x,y)=>{
    const ord={u:0,d:1,x:2,bad:3};
    if(ord[x.s]!==ord[y.s])return ord[x.s]-ord[y.s];
    if(x.d&&y.d)return x.s==="u"?x.d-y.d:y.d-x.d;
    return 0;
  });
  const badCount=L.filter(a=>a.s==="bad").length;
  const nx=L.find(a=>a.s==="u"),V=L.filter(a=>fl==="all"||a.s===fl);
  const LB={u:"◷ قادم",d:"✓ منتهي",x:"✕ ملغي",bad:"⚠ تالف"},m=cx&&L.find(a=>a.id===cx&&a.s==="u");
  const left=nx&&Math.round((new Date(nx.d).setHours(0,0,0,0)-day(0))/864e5);
  const filters=[["all","الكل"],["u","القادمة"],["d","المنتهية"],["x","الملغاة"],...(badCount>0?[["bad","تالفة"]]:[])];
  return (<div>
    <div className="hd"><h1 className="big" ref={headingRef} tabIndex={-1}>مواعيدي.</h1></div>
    <div className="bar" role="group" aria-label="تصفية المواعيد">{filters.map(([k,t])=>(<button key={k} className={"chip2"+(fl===k?" on":"")} aria-pressed={fl===k} onClick={()=>setFl(k)}>{t} {k==="all"?L.length:L.filter(a=>a.s===k).length}</button>))}</div>
    <div className="dw"><div>{nx?(<div className="nt a"><p>موعدك القادم</p><h3>{nx.doc.n}</h3><p>{relDays(left)} الساعة {tl(nx.time)}</p></div>):(<div className="nt a"><h3>لا مواعيد قادمة</h3><p>احجز موعدك الأول مع أحد أطبائنا.</p></div>)}<div className="nt b"><p>تذكير</p><h3>قبل الموعد</h3><p>احضر هويتك وأي تقارير أو تحاليل سابقة، وصِل قبل الموعد بعشر دقائق.</p></div></div>
    <div>{V.length?(<ul className="ls">{V.map(a=>{
      if(a.s==="bad"){
        const parts=[
          a.doc?a.doc.n:(a.doc===undefined||a.doc===null||a.doc===""?"طبيب غير محدد":`طبيب غير معروف (معرّف: ${a.doc})`),
          a.date?`التاريخ: ${a.date}`:"التاريخ غير متوفر",
          a.time?`الوقت: ${a.time}`:"الوقت غير متوفر",
          a.name?`الاسم: ${a.name}`:"",
        ].filter(Boolean);
        return (<li key={a.id} className="ap sbad">
          <div className="cal" aria-hidden="true"><b>!</b>تالف</div>
          <div className="ai">
            <h3>سجل موعد غير مكتمل أو تالف</h3>
            <p className="cl">بعض معلومات هذا الموعد غير متوفرة ({a.reasons.join("، ")}). احتفظنا بالسجل كما هو دون حذفه.</p>
            <p className="cl">{parts.join(" · ")}</p>
          </div>
          <span className="stt">{LB.bad}</span>
          <span/>
        </li>);
      }
      return (<li key={a.id} className={"ap s"+a.s}><div className="cal"><b>{a.d.getDate()}</b>{fmt(a.d,{month:"long"})}</div><div className="ai"><h3>{a.doc.n}</h3><p>{a.doc.s}، {fmt(a.d,{weekday:"long",day:"numeric",month:"long"})}، {tl(a.time)}</p><p className="cl">{a.doc.c}، {a.doc.ad}</p>{a.s==="x"&&(<p className="cl">الموعد الملغي لا يمكن تعديله.</p>)}</div><span className="stt">{LB[a.s]}</span>{a.s==="u"?(<div className="acts"><a className="btn" href={"#/reschedule/"+a.id}>تعديل الموعد</a><button type="button" className="ghost" onClick={e=>{triggerRef.current=e.currentTarget;setCx(a.id)}}>إلغاء الموعد</button></div>):(<span/>)}</li>);
    })}</ul>):(<div><p className="emp">لا توجد مواعيد هنا بعد.</p><a className="btn" href="#/doctors">ابحث عن طبيب</a></div>)}</div></div>
    {m&&(<div className="ov" onClick={()=>closeDialog(false)}><div ref={dialogRef} className="md" role="dialog" aria-modal="true" aria-labelledby="mt" aria-describedby="md-desc" onClick={e=>e.stopPropagation()}><h2 id="mt">إلغاء الموعد؟</h2><p id="md-desc">سيُلغى موعدك مع {m.doc.n}، ويصبح الوقت متاحًا لمرضى آخرين.</p><div className="acts"><button type="button" className="btn" onClick={()=>{cancel(m.id);closeDialog(true)}}>نعم، ألغِ الموعد</button><button type="button" className="ghost" onClick={()=>closeDialog(false)}>إبقاء الموعد</button></div></div></div>)}
  </div>);
};
