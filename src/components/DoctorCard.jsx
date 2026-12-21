import {DOCS,SP,PB,TN,SL,LS,fmt,dk,day,dl,tl,taken,free,nextFree,load,save} from "../lib";
import {Portrait} from "./Portrait";
const Avail=({nf})=>nf?(<p className="av"><span className="dots">{Array.from({length:8},(_,j)=>(<i key={j} className={j<nf.n?"on":""}/>))}</span>أقرب موعد: {dl(nf.i)} {tl(nf.t)}</p>):(<p className="av">لا توجد مواعيد متاحة حاليًا</p>);
export const Doc=({d,i,A,go})=>(<article className={"dc t"+d.t+" "+["w","n","n","w","m","m"][i%6]}><Portrait bg={PB[d.t]} k={d.k}/><div className="db"><span className="tag">{d.s}</span><h3>{d.n}</h3><p className="mt"><b>★ {d.r}</b><span>{d.e} سنة خبرة</span></p><Avail nf={nextFree(d.id,A)}/><button className="btn" onClick={()=>go(d.id)}>احجز موعدًا</button></div></article>);
