import {useEffect,useState} from "react";
import {Routes,Route,Navigate,useLocation,useNavigate,useParams} from "react-router-dom";
import {DOCS,load,save} from "./lib";
import {Home} from "./pages/Home";
import {Docs} from "./pages/Doctors";
import {Book} from "./pages/Book";
import {Dash} from "./pages/Appointments";

const BookRoute=({A,add,nav})=>{
  const {id}=useParams(), doc=DOCS.find(d=>d.id===+id);
  return doc ? <Book key={id} doc={doc} A={A} add={add} nav={nav}/> : <Navigate to="/doctors" replace/>;
};

export default function App(){
  const loc=useLocation(), navigate=useNavigate();
  const [A,setA]=useState(load), [q,setQ]=useState(""), [sp,setSp]=useState("الكل"), [toast,setToast]=useState("");
  useEffect(()=>{save(A)},[A]);
  useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]);
  const nav=r=>navigate("/"+r), go=id=>navigate("/book/"+id);
  const say=m=>{setToast(m);setTimeout(()=>setToast(""),2600)};
  const r=loc.pathname.split("/")[1]||"home";
  const up=A.filter(a=>a.st!=="x"&&new Date(a.date+"T"+a.time)>new Date()).length;
  const P={q,setQ,sp,setSp,A,go,nav};
  const cancel=id=>{setA(x=>x.map(a=>a.id===id?{...a,st:"x"}:a));say("تم إلغاء الموعد")};
  return (<>
    <header>
      <a className="logo" href="#/"><i></i>MedBook</a>
      <nav aria-label="التنقل">
        <a href="#/" className={r==="home"?"on":""}>الرئيسية</a>
        <a href="#/doctors" className={r==="doctors"||r==="book"?"on":""}>الأطباء</a>
        <a href="#/appointments" className={r==="appointments"?"on":""}>مواعيدي{up>0&&<span className="bd">{up}</span>}</a>
      </nav>
    </header>
    <main key={loc.pathname} className="pg">
      <Routes>
        <Route path="/" element={<Home {...P}/>}/>
        <Route path="/doctors" element={<Docs {...P}/>}/>
        <Route path="/book/:id" element={<BookRoute A={A} add={a=>setA(x=>[...x,a])} nav={nav}/>}/>
        <Route path="/appointments" element={<Dash A={A} nav={nav} cancel={cancel}/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </main>
    <footer><b className="disp">MedBook</b><span>بيانات الأطباء تجريبية، ومواعيدك محفوظة على جهازك فقط.</span></footer>
    {toast&&<div className="tst" role="status">{toast}</div>}
  </>);
}
