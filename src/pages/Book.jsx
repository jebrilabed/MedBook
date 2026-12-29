import {useState} from "react";
import {DOCS,PB,fmt,dk,day,dl,tl,free,findConflict} from "../lib";
import {Portrait} from "../components/Portrait";
import {SlotPicker} from "../components/SlotPicker";

const validateField=(k,val)=>{
  if(k==="name"){
    if(String(val).trim().length<3)return"اكتب اسمك الكامل، ٣ أحرف على الأقل.";
    return"";
  }
  if(k==="phone"){
    const norm=String(val).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[\s-]/g,"");
    if(!/^\+?\d{9,14}$/.test(norm))return"اكتب رقم جوال صحيحًا، أرقام فقط من ٩ إلى ١٤ رقمًا.";
    return"";
  }
  return"";
};

export const Book=({doc,A,add,nav,init={},initNotice=""})=>{
  const[st,setSt]=useState(1),[di,setDi]=useState(init.di??null),[tm,setTm]=useState(init.tm??null);
  const[notice,setNotice]=useState(initNotice);
  const[f,setF]=useState({name:"",phone:"",note:""}),[er,setEr]=useState({}),[touched,setTouched]=useState({}),[done,setDone]=useState(null);
  const selectedConflict=di!==null&&tm?findConflict(dk(day(di)),tm,A):null;
  const conflictMsg=c=>{
    const cd=DOCS.find(x=>x.id===Number(c.doc));
    const who=cd?cd.n:"طبيب آخر";
    return Number(c.doc)===doc.id
      ?"عذرًا، هذا الموعد لم يعد متاحًا. اختر وقتًا آخر."
      :`لا يمكن حجز هذا الموعد لأن لديك موعدًا نشطًا آخر مع ${who} في نفس التاريخ والوقت. اختر وقتًا آخر أو عدّل موعدك الحالي.`;
  };
  const set=k=>e=>{
    const v=e.target.value;
    setF(prev=>({...prev,[k]:v}));
    if(touched[k]||er[k]){
      const msg=validateField(k,v);
      setEr(prev=>{
        if(!msg){const next={...prev};delete next[k];return next}
        return{...prev,[k]:msg};
      });
    }
  };
  const blur=k=>()=>{
    setTouched(prev=>({...prev,[k]:true}));
    const msg=validateField(k,f[k]);
    setEr(prev=>{
      if(!msg){const next={...prev};delete next[k];return next}
      return{...prev,[k]:msg};
    });
  };
  const val=()=>{
    const e={};
    ["name","phone"].forEach(k=>{const m=validateField(k,f[k]);if(m)e[k]=m});
    setTouched({name:true,phone:true});
    setEr(e);
    return!Object.keys(e).length;
  };
  const handleSetDi=i=>{setDi(i);setNotice("");setEr(prev=>{const n={...prev};delete n.slot;return n})};
  const handleSetTm=t=>{setTm(t);setNotice("");setEr(prev=>{const n={...prev};delete n.slot;return n})};
  const ok=()=>{
    if(di===null||!tm){setEr({slot:"اختر يومًا ووقتًا مناسبين."});setSt(1);return}
    const k=dk(day(di));
    if(!free(doc.id,di,A).includes(tm)){setEr({slot:"عذرًا، هذا الموعد لم يعد متاحًا. اختر وقتًا آخر."});setTm(null);setSt(1);return}
    const conflict=findConflict(k,tm,A);
    if(conflict){setEr({slot:conflictMsg(conflict)});setTm(null);setSt(1);return}
    const a={id:Date.now(),doc:doc.id,date:k,time:tm,name:f.name.trim(),phone:f.phone,note:f.note,st:"u"};
    if(add(a)===false)return;
    setDone(a);
  };
  const when=di===null?null:dl(di)+"، "+fmt(day(di),{day:"numeric",month:"long"});
  if(done)return (<section className="ok" role="status"><div className="burst">{Array.from({length:14},(_,j)=>(<i key={j} style={{"--a":j*360/14+"deg","--c":["var(--lime)","var(--peach)","var(--lav)"][j%3],"--d":(j%4)*.06+"s"}}/>))}<div className="ck"><svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#29143F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div></div><h1>تم حجز موعدك!</h1><p>{doc.n}، {when} الساعة {tl(done.time)}. تجده دائمًا في صفحة مواعيدي.</p><div className="acts"><button className="btn" onClick={()=>nav("appointments")}>عرض مواعيدي</button><a className="ghost" href="#/">الرئيسية</a></div></section>);
  const S=["الموعد","البيانات","التأكيد"];
  return (<div className="bw"><div><ol className="steps" aria-label="خطوات الحجز">{S.map((s,i)=>(<li key={s} className={st===i+1?"cur":st>i+1?"dn":""} aria-current={st===i+1?"step":undefined}><b>{st>i+1?"✓":i+1}</b><span>{s}</span></li>))}</ol>
  {st===1&&(<div><h2>متى يناسبك؟</h2>
    {notice&&(<p className="slot-note" role="alert">{notice}</p>)}
    {er.slot&&(<p className="er" role="alert">{er.slot}</p>)}
    {selectedConflict&&!er.slot&&(<p className="er" role="alert">{conflictMsg(selectedConflict)}</p>)}
    <SlotPicker docId={doc.id} A={A} di={di} setDi={handleSetDi} tm={tm} setTm={handleSetTm}/>
    <button className="btn" disabled={di===null||!tm||Boolean(selectedConflict)} onClick={()=>setSt(2)}>التالي</button></div>)}
  {st===2&&(<div><h2>بياناتك</h2>
    <label className="fld">الاسم الكامل<input className="in" value={f.name} onChange={set("name")} onBlur={blur("name")} autoComplete="name" aria-invalid={Boolean(er.name)} aria-describedby={er.name?"err-name":undefined}/>{er.name&&(<span id="err-name" className="er" role="alert">{er.name}</span>)}</label>
    <label className="fld">رقم الجوال<input className="in" dir="ltr" inputMode="tel" value={f.phone} onChange={set("phone")} onBlur={blur("phone")} placeholder="+970 59 000 0000" autoComplete="tel" aria-invalid={Boolean(er.phone)} aria-describedby={er.phone?"err-phone":undefined}/>{er.phone&&(<span id="err-phone" className="er" role="alert">{er.phone}</span>)}</label>
    <label className="fld">ملاحظة للطبيب، اختياري<textarea className="in" rows="3" value={f.note} onChange={set("note")}/></label>
    <div className="acts"><button className="ghost" onClick={()=>setSt(1)}>رجوع</button><button className="btn" onClick={()=>val()&&setSt(3)}>التالي</button></div></div>)}
  {st===3&&(<div><h2>راجع حجزك</h2><div className="rv"><p><b>الاسم:</b> {f.name}</p><p><b>الجوال:</b> <span dir="ltr">{f.phone}</span></p>{f.note&&(<p><b>ملاحظتك:</b> {f.note}</p>)}</div><div className="acts"><button className="ghost" onClick={()=>setSt(2)}>تعديل البيانات</button><button className="btn" onClick={ok}>تأكيد الحجز</button></div></div>)}</div>
  <aside className="tk" aria-label="ملخص الحجز"><Portrait bg={PB[doc.t]} k={doc.k}/><div className="tb"><h3>{doc.n}</h3><span className="tag" style={{background:"var(--lime)",color:"var(--plum)"}}>{doc.s}</span><dl><div><dt>اليوم</dt><dd>{when||"لم تختر بعد"}</dd></div><div><dt>الوقت</dt><dd>{tm?tl(tm):"لم تختر بعد"}</dd></div><div><dt>العيادة</dt><dd>{doc.c}</dd></div><div><dt>سعر الكشف (تجريبي)</dt><dd>{doc.p} شيكل</dd></div></dl><p><a className="ghost" href={"#/doctor/"+doc.id}>الملف الكامل للطبيب</a></p></div></aside></div>);
};
