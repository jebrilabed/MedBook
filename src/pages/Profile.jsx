import {useParams} from "react-router-dom";
import {DOCS,PB,HOURS,day,dl,fmt,tl,free} from "../lib";
import {Portrait} from "../components/Portrait";

export const Profile=({A,go})=>{
  const {id}=useParams(), d=DOCS.find(x=>x.id===+id);
  if(!d) return (<section className="ok"><h1>الطبيب غير موجود</h1><p>الرابط غير صحيح أو الملف غير متوفر.</p><a className="btn" href="#/doctors">عرض الأطباء</a></section>);
  const rows=Array.from({length:7},(_,i)=>({i,t:free(d.id,i,A)})).filter(r=>r.t.length);
  return (<div className="pf">
    <section className={"pfh t"+d.t}>
      <Portrait bg={PB[d.t]} k={d.k}/>
      <div className="pfi"><span className="tag">{d.s}</span><h1>{d.n}</h1>
        <ul className="stats"><li><b>★ {d.r}</b>التقييم</li><li><b>{d.e}</b>سنة خبرة</li><li><b>{d.p}</b>شيكل سعر الكشف</li></ul>
        <button className="btn" onClick={()=>go(d.id)}>احجز موعدًا</button></div>
    </section>
    <p className="demo" role="note">ملف توضيحي: كل المعلومات هنا بيانات تجريبية للعرض فقط، وليست لطبيب أو عيادة حقيقية.</p>
    <div className="pfb">
      <section aria-labelledby="ab"><h2 id="ab">نبذة</h2><p>{d.b}</p>
        <p>التقييم {d.r} من ٥. المؤهلات وتفاصيل آراء المرضى غير متوفرة في البيانات التجريبية.</p>
        <h2>العيادة</h2>
        <dl className="cl2"><div><dt>الاسم</dt><dd>{d.c}</dd></div><div><dt>العنوان</dt><dd>{d.ad}</dd></div><div><dt>ساعات العمل</dt><dd>{HOURS}</dd></div></dl></section>
      <section aria-labelledby="av2"><h2 id="av2">المواعيد المتاحة</h2>
        {rows.length?rows.map(r=>(<div className="avr" key={r.i}><h3>{dl(r.i)} <small>{fmt(day(r.i),{day:"numeric",month:"long"})}</small></h3>
          <div className="chips">{r.t.map(t=>(<a key={t} className="sl" href={"#/book/"+d.id+"?d="+r.i+"&t="+t}>{tl(t)}</a>))}</div></div>))
          :(<p className="emp">لا توجد مواعيد متاحة خلال الأسبوع القادم.</p>)}</section>
    </div>
  </div>);
};
