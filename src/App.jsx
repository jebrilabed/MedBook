import {useEffect,useRef,useState} from "react";
import {Routes,Route,Navigate,useLocation,useNavigate,useParams,useSearchParams} from "react-router-dom";
import {DOCS,LS,LS_BACKUP,SL,day,dk,dl,findConflict,free,loadState,resetCorruptedStorage,save,status,taken,tl} from "./lib";
import {Home} from "./pages/Home";
import {Docs} from "./pages/Doctors";
import {Profile} from "./pages/Profile";
import {Book} from "./pages/Book";
import {Dash} from "./pages/Appointments";
import {Reschedule} from "./pages/Reschedule";

const BookRoute=({A,add,nav})=>{
  const {id}=useParams(), [sp]=useSearchParams(), doc=DOCS.find(d=>d.id===+id);
  if(!doc) return <Navigate to="/doctors" replace/>;
  const hasD=sp.has("d"), hasT=sp.has("t");
  const di=Number(sp.get("d")), t=sp.get("t");
  let ok=false, initNotice="";
  if(hasD||hasT){
    if(!hasD||!hasT||!Number.isInteger(di)||di<0||di>=14||!SL.includes(t)){
      initNotice="الوقت المطلوب في الرابط غير صالح أو خارج نطاق المواعيد المتاحة. اختر يومًا ووقتًا مناسبين من القائمة.";
    } else {
      const d=day(di),[H,M]=t.split(":");d.setHours(+H,+M);
      const k=dk(day(di));
      const conflict=findConflict(k,t,A);
      if(d<=new Date()){
        initNotice=`الموعد المطلوب (${dl(di)}، ${tl(t)}) مضى وقته ولا يمكن اختياره. اختر وقتًا متاحًا من القائمة.`;
      } else if(taken(doc.id,k,t,A)){
        initNotice=`الموعد المطلوب (${dl(di)}، ${tl(t)}) محجوز أو غير متاح حاليًا. اختر وقتًا آخر من القائمة.`;
      } else if(conflict){
        const cd=DOCS.find(x=>x.id===Number(conflict.doc));
        initNotice=`الموعد المطلوب (${dl(di)}، ${tl(t)}) يتعارض مع موعدك النشط الآخر${cd?" مع "+cd.n:""}. اختر وقتًا مختلفًا من القائمة.`;
      } else if(free(doc.id,di,A).includes(t)){
        ok=true;
      } else {
        initNotice="الموعد المطلوب لم يعد متاحًا. اختر وقتًا آخر من القائمة.";
      }
    }
  }
  return <Book key={id+"?"+sp.toString()} doc={doc} A={A} add={add} nav={nav} init={ok?{di,tm:t}:{}} initNotice={initNotice}/>;
};

export default function App(){
  const loc=useLocation(), navigate=useNavigate(), main=useRef(null);
  const [init]=useState(loadState);
  const [A,setA]=useState(init.appts);
  const [storageErr,setStorageErr]=useState(init.corrupted);
  const [rawBackup,setRawBackup]=useState(init.rawCorrupted);
  const [bannerHidden,setBannerHidden]=useState(false);
  const [canSave,setCanSave]=useState(!init.corrupted);
  const [q,setQ]=useState(""), [sp,setSp]=useState("الكل"), [toast,setToast]=useState("");
  const toastTimer=useRef(null);
  useEffect(()=>{if(canSave)save(A)},[A,canSave]);
  useEffect(()=>{
    const f=e=>{
      if(e.key===LS||e.key===null){
        const next=loadState();
        setA(next.appts);
        setStorageErr(next.corrupted);
        setRawBackup(next.rawCorrupted);
        setCanSave(!next.corrupted);
        if(next.corrupted)setBannerHidden(false);
      }
    };
    addEventListener("storage",f);
    return()=>removeEventListener("storage",f);
  },[]);
  useEffect(()=>{window.scrollTo(0,0);main.current&&main.current.focus({preventScroll:true})},[loc.pathname]);
  useEffect(()=>()=>{if(toastTimer.current)clearTimeout(toastTimer.current)},[]);
  const nav=r=>navigate("/"+r), go=id=>navigate("/book/"+id);
  const say=m=>{setToast(m);if(toastTimer.current)clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(""),2600)};
  const r=loc.pathname.split("/")[1]||"home";
  const up=A.filter(a=>status(a)==="u").length;
  const P={q,setQ,sp,setSp,A,go,nav};
  const cancel=id=>{setA(x=>x.map(a=>a.id===id?{...a,st:"x"}:a));say("تم إلغاء الموعد")};
  const update=(id,patch)=>setA(x=>x.map(a=>a.id===id&&a.st!=="x"?{...a,...patch}:a));
  const addAppt=a=>{
    if(!canSave){
      say("بيانات التخزين تالفة. ابدأ قائمة جديدة من التنبيه أعلاه لحفظ الحجز.");
      setBannerHidden(false);
      return false;
    }
    setA(x=>[...x,a]);
    return true;
  };
  const recoverStorage=()=>{
    resetCorruptedStorage(rawBackup);
    setA([]);
    setStorageErr(false);
    setBannerHidden(false);
    setCanSave(true);
    say("تم حفظ نسخة احتياطية وبدء قائمة مواعيد جديدة");
  };
  return (<>
    <button className="skip" onClick={()=>main.current&&main.current.focus()}>تخطي إلى المحتوى</button>
    <header>
      <a className="logo" href="#/"><i></i>ميدي بوك</a>
      <nav aria-label="التنقل">
        <a href="#/" className={r==="home"?"on":""} aria-current={r==="home"?"page":undefined}>الرئيسية</a>
        <a href="#/doctors" className={["doctors","doctor","book"].includes(r)?"on":""} aria-current={r==="doctors"?"page":undefined}>الأطباء</a>
        <a href="#/appointments" className={["appointments","reschedule"].includes(r)?"on":""} aria-current={r==="appointments"?"page":undefined}>مواعيدي{up>0&&<span className="bd" aria-label={up+" مواعيد قادمة"}>{up}</span>}</a>
      </nav>
    </header>
    {storageErr&&!bannerHidden&&(
      <div className="st-warn" role="alert">
        <div>
          <strong>تعذّر قراءة بيانات المواعيد المحفوظة</strong>
          <p>وجدنا بيانات غير صالحة في تخزين المتصفح ({LS}) ولم نقم بمسحها تلقائيًا. حُفظت نسخة احتياطية تحت المفتاح ({LS_BACKUP}).</p>
        </div>
        <div className="acts">
          <button type="button" className="btn" onClick={recoverStorage}>بدء قائمة جديدة (مع حفظ النسخة الاحتياطية)</button>
          <button type="button" className="ghost" onClick={()=>setBannerHidden(true)}>إخفاء التنبيه</button>
        </div>
      </div>
    )}
    <main ref={main} tabIndex={-1} key={loc.pathname} className="pg">
      <Routes>
        <Route path="/" element={<Home {...P}/>}/>
        <Route path="/doctors" element={<Docs {...P}/>}/>
        <Route path="/doctor/:id" element={<Profile A={A} go={go}/>}/>
        <Route path="/book/:id" element={<BookRoute A={A} add={addAppt} nav={nav}/>}/>
        <Route path="/appointments" element={<Dash A={A} nav={nav} cancel={cancel}/>}/>
        <Route path="/reschedule/:id" element={<Reschedule A={A} update={update}/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </main>
    <footer><b className="disp">ميدي بوك</b><span>بيانات الأطباء تجريبية، ومواعيدك محفوظة على جهازك فقط.</span></footer>
    {toast&&<div className="tst" role="status">{toast}</div>}
  </>);
}
