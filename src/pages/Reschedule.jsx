import {useState} from "react";
import {useParams} from "react-router-dom";
import {DOCS,PB,fmt,dk,day,dl,tl,free,status} from "../lib";
import {Portrait} from "../components/Portrait";
import {SlotPicker} from "../components/SlotPicker";

const Notice=({t,p})=>(<section className="ok" role="alert"><h1>{t}</h1><p>{p}</p><a className="btn" href="#/appointments">العودة إلى مواعيدي</a></section>);

export const Reschedule=({A,update})=>{
  const {id}=useParams();
  const [di,setDi]=useState(null),[tm,setTm]=useState(null),[rv,setRv]=useState(false),[err,setErr]=useState(""),[done,setDone]=useState(null);
  const a=A.find(x=>x.id===+id), doc=a&&DOCS.find(x=>x.id===a.doc);
  if(done) return (<section className="ok" role="status"><div className="burst"><div className="ck"><svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#29143F" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div></div>
    <h1>تم تعديل موعدك</h1><p>موعدك مع {done.doc} أصبح {done.w} الساعة {tl(done.t)}. حُدّث الموعد نفسه ولم يُنشأ حجز جديد.</p><div className="acts"><a className="btn" href="#/appointments">عرض مواعيدي</a></div></section>);
  if(!a||!doc) return (<Notice t="الموعد غير موجود" p="ربما حُذف الموعد أو أن الرابط غير صحيح."/>);
  const d0=new Date(a.date+"T"+a.time);
  if(isNaN(d0)) return (<Notice t="بيانات الموعد غير صالحة" p="تعذّر قراءة تاريخ هذا الموعد، ولذلك لا يمكن تعديله."/>);
  if(a.st==="x") return (<Notice t="لا يمكن تعديل موعد ملغي" p="هذا الموعد ملغي. يمكنك حجز موعد جديد من صفحة الطبيب."/>);
  if(status(a)==="d") return (<Notice t="انتهى هذا الموعد" p="لا يمكن تعديل موعد مضى وقته."/>);
  const others=A.filter(x=>x.id!==a.id), cur={k:a.date,t:a.time};
  const when=i=>dl(i)+"، "+fmt(day(i),{day:"numeric",month:"long"});
  const old=fmt(d0,{weekday:"long",day:"numeric",month:"long"})+"، "+tl(a.time);
  const confirm=()=>{
    if(di===null||!tm||di<0||di>13) {setErr("اختر يومًا ووقتًا صحيحين.");setRv(false);return}
    if(dk(day(di))===a.date&&tm===a.time) {setErr("هذا هو موعدك الحالي نفسه. اختر وقتًا مختلفًا.");setRv(false);return}
    if(!free(doc.id,di,others).includes(tm)) {setErr("عذرًا، الوقت الذي اخترته لم يعد متاحًا. اختر وقتًا آخر.");setTm(null);setRv(false);return}
    update(a.id,{date:dk(day(di)),time:tm,rescheduled:true});
    setDone({doc:doc.n,w:when(di),t:tm});
  };
  return (<div className="bw"><div>
    <h2>{rv?"راجع التعديل":"اختر موعدًا جديدًا"}</h2>
    {err&&(<p className="er" role="alert">{err}</p>)}
    {!rv&&(<div><SlotPicker docId={doc.id} A={others} cur={cur} di={di} setDi={setDi} tm={tm} setTm={setTm}/>
      <div className="acts"><button className="btn" disabled={di===null||!tm} onClick={()=>{setErr("");setRv(true)}}>متابعة للمراجعة</button><a className="ghost" href="#/appointments">رجوع دون حفظ</a></div></div>)}
    {rv&&(<div><div className="rv"><p><b>من:</b> {old}</p><p><b>إلى:</b> {when(di)}، {tl(tm)}</p><p><b>الطبيب:</b> {doc.n}</p><p><b>العيادة:</b> {doc.c}، {doc.ad}</p></div>
      <div className="acts"><button className="btn" onClick={confirm}>تأكيد التعديل</button><button className="ghost" onClick={()=>setRv(false)}>تغيير الاختيار</button><a className="ghost" href="#/appointments">إلغاء دون حفظ</a></div></div>)}
  </div>
  <aside className="tk" aria-label="موعدك الحالي"><Portrait bg={PB[doc.t]} k={doc.k}/><div className="tb"><p>موعدك الحالي</p><h3>{doc.n}</h3><span className="tag" style={{background:"var(--lime)",color:"var(--plum)"}}>{doc.s}</span>
    <dl><div><dt>التاريخ</dt><dd>{fmt(d0,{weekday:"long",day:"numeric",month:"long"})}</dd></div><div><dt>الوقت</dt><dd>{tl(a.time)}</dd></div><div><dt>العيادة</dt><dd>{doc.c}، {doc.ad}</dd></div></dl></div></aside></div>);
};
