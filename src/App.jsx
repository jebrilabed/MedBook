import {useEffect,useRef,useState} from "react";
import {Routes,Route,Navigate,useLocation,useNavigate,useParams,useSearchParams} from "react-router-dom";
import {DOCS,LS,load,save,free} from "./lib";
import {Home} from "./pages/Home";
import {Docs} from "./pages/Doctors";
import {Profile} from "./pages/Profile";
import {Book} from "./pages/Book";
import {Dash} from "./pages/Appointments";
import {Reschedule} from "./pages/Reschedule";

const BookRoute=({A,add,nav})=>{
  const {id}=useParams(), [sp]=useSearchParams(), doc=DOCS.find(d=>d.id===+id);
  if(!doc) return <Navigate to="/doctors" replace/>;
  const di=Number(sp.get("d")), t=sp.get("t");
  const ok=sp.has("d")&&Number.isInteger(di)&&di>=0&&di<14&&free(doc.id,di,A).includes(t);
  return <Book key={id+"?"+sp.toString()} doc={doc} A={A} add={add} nav={nav} init={ok?{di,tm:t}:{}}/>;
};

export default function App(){
  const loc=useLocation(), navigate=useNavigate(), main=useRef(null);
  const [A,setA]=useState(load), [q,setQ]=useState(""), [sp,setSp]=useState("الكل"), [toast,setToast]=useState("");
  useEffect(()=>{save(A)},[A]);
  useEffect(()=>{const f=e=>{if(e.key===LS)setA(load())};addEventListener("storage",f);return()=>removeEventListener("storage",f)},[]);
  useEffect(()=>{window.scrollTo(0,0);main.current&&main.current.focus({preventScroll:true})},[loc.pathname]);
  const nav=r=>navigate("/"+r), go=id=>navigate("/book/"+id);
  const say=m=>{setToast(m);setTimeout(()=>setToast(""),2600)};
  const r=loc.pathname.split("/")[1]||"home";
  const up=A.filter(a=>a.st!=="x"&&new Date(a.date+"T"+a.time)>new Date()).length;
  const P={q,setQ,sp,setSp,A,go,nav};
  const cancel=id=>{setA(x=>x.map(a=>a.id===id?{...a,st:"x"}:a));say("تم إلغاء الموعد")};
  const update=(id,patch)=>setA(x=>x.map(a=>a.id===id&&a.st!=="x"?{...a,...patch}:a));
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
    <main ref={main} tabIndex={-1} key={loc.pathname} className="pg">
      <Routes>
        <Route path="/" element={<Home {...P}/>}/>
        <Route path="/doctors" element={<Docs {...P}/>}/>
        <Route path="/doctor/:id" element={<Profile A={A} go={go}/>}/>
        <Route path="/book/:id" element={<BookRoute A={A} add={a=>setA(x=>[...x,a])} nav={nav}/>}/>
        <Route path="/appointments" element={<Dash A={A} nav={nav} cancel={cancel}/>}/>
        <Route path="/reschedule/:id" element={<Reschedule A={A} update={update}/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </main>
    <footer><b className="disp">ميدي بوك</b><span>بيانات الأطباء تجريبية، ومواعيدك محفوظة على جهازك فقط.</span></footer>
    {toast&&<div className="tst" role="status">{toast}</div>}
  </>);
}
