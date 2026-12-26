import {SL,fmt,dk,day,tl,free} from "../lib";

export const SlotPicker=({docId,A,di,setDi,tm,setTm,cur})=>{
  const isCur=(i,t)=>cur&&cur.k===dk(day(i))&&cur.t===t;
  const av=i=>free(docId,i,A).filter(t=>!isCur(i,t));
  const any=Array.from({length:14},(_,i)=>av(i).length).some(Boolean);
  const sel=di===null?null:fmt(day(di),{weekday:"long",day:"numeric",month:"long"});
  if(!any) return (<p className="emp" role="status">لا توجد مواعيد متاحة لهذا الطبيب خلال الأيام الأربعة عشر القادمة.</p>);
  return (<div>
    <div className="days" role="group" aria-label="اختر اليوم">{Array.from({length:14},(_,i)=>{
      const d=day(i),n=av(i).length;
      return (<button key={i} type="button" disabled={!n} aria-pressed={di===i}
        aria-label={fmt(d,{weekday:"long",day:"numeric",month:"long"})+(n?"":"، لا توجد مواعيد")}
        className={"dy"+(di===i?" on":"")} onClick={()=>{setDi(i);setTm(null)}}>
        <span>{fmt(d,{weekday:"short"})}</span><b>{d.getDate()}</b><span>{fmt(d,{month:"short"})}</span></button>)})}</div>
    {di!==null&&(<div className="slots" role="group" aria-label="اختر الوقت">{SL.map(t=>{
      const c=isCur(di,t),ok=free(docId,di,A).includes(t)&&!c;
      return (<button key={t} type="button" disabled={!ok} aria-pressed={tm===t} className={"sl"+(tm===t?" on":"")+(c?" cur":"")} onClick={()=>setTm(t)}>{tl(t)}{c&&(<small>&nbsp;(موعدك الحالي)</small>)}</button>)})}</div>)}
    <p className="pick" role="status" aria-live="polite">{sel&&tm?"المختار: "+sel+"، "+tl(tm):sel?"اختر الآن وقتًا من القائمة.":"اختر يومًا لعرض الأوقات."}</p>
  </div>);
};
