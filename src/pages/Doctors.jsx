import {useState,useEffect} from "react";
import {DOCS,SP,PB,TN,SL,LS,fmt,dk,day,dl,tl,taken,free,nextFree,load,save} from "../lib";
import {Doc} from "../components/DoctorCard";
export const Docs=({q,setQ,sp,setSp,A,go})=>{const[ld,setLd]=useState(true);useEffect(()=>{const t=setTimeout(()=>setLd(false),550);return()=>clearTimeout(t)},[]);
const L=DOCS.filter(d=>(sp==="الكل"||d.s===sp)&&(d.n+d.s).includes(q.trim()));
return (<div><div className="hd"><h1 className="big">اختر طبيبك.</h1><input className="in" aria-label="ابحث بالاسم أو التخصص" placeholder="ابحث بالاسم أو التخصص" value={q} onChange={e=>setQ(e.target.value)}/></div><div className="bar" role="group" aria-label="التخصص">{SP.map(s=>(<button key={s} className={"chip2"+(sp===s?" on":"")} aria-pressed={sp===s} onClick={()=>setSp(s)}>{s}</button>))}</div>
<div className="grid">{ld?[0,1,2].map(i=>(<div key={i} className="sk"/>)):L.length?L.map((d,i)=>(<Doc key={d.id} d={d} i={i} A={A} go={go}/>)):(<p className="emp">لا يوجد أطباء مطابقون لبحثك. جرّب تخصصًا آخر أو امسح كلمة البحث.</p>)}</div></div>)};
