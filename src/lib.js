export const DOCS=[{id:1,n:"د. ليلى الحداد",s:"القلب والأوعية",e:14,r:4.9,t:0,k:0},{id:2,n:"د. يوسف المصري",s:"طب الأطفال",e:9,r:4.8,t:1,k:1},{id:3,n:"د. سارة النجار",s:"الجلدية",e:11,r:4.7,t:2,k:2},{id:4,n:"د. عمر قاسم",s:"العظام والمفاصل",e:17,r:4.9,t:3,k:3},{id:5,n:"د. هالة الخطيب",s:"النساء والولادة",e:12,r:4.8,t:0,k:4},{id:6,n:"د. كريم شاهين",s:"طب الأسنان",e:8,r:4.6,t:1,k:5}];
const DET={1:{p:120,c:"عيادة الأفق",ad:"الطابق الثاني، شارع الوحدة",b:"طبيبة قلب في البيانات التجريبية، تركّز على متابعة ضغط الدم وصحة القلب وتشرح الخطوات للمريض قبل أي فحص."},2:{p:90,c:"عيادة النخيل",ad:"الطابق الأول، شارع الحدائق",b:"طبيب أطفال في البيانات التجريبية، يهتم بمتابعة النمو والتطعيمات واستشارات الأهل."},3:{p:100,c:"عيادة الياسمين",ad:"الطابق الثالث، شارع السلام",b:"طبيبة جلدية في البيانات التجريبية، تتابع حالات البشرة والشعر والحساسية."},4:{p:150,c:"عيادة السلام",ad:"الطابق الأرضي، شارع الجامعة",b:"طبيب عظام في البيانات التجريبية، يتابع آلام المفاصل والعمود الفقري وإصابات الملاعب."},5:{p:130,c:"عيادة الرحمة",ad:"الطابق الثاني، شارع الشفاء",b:"طبيبة نساء وولادة في البيانات التجريبية، تقدّم متابعة الحمل والاستشارات النسائية."},6:{p:80,c:"عيادة البسمة",ad:"الطابق الأول، شارع الأمل",b:"طبيب أسنان في البيانات التجريبية، يقدّم الفحص الدوري وعلاج التسوس وتنظيف الأسنان."}};
DOCS.forEach(d=>Object.assign(d,DET[d.id]));
export const HOURS="يوميًا من ٩:٠٠ صباحًا حتى ٧:٠٠ مساءً";
export const SP=["الكل",...new Set(DOCS.map(d=>d.s))],PB=["#8C78E8","#C7F36B","#FFB89E","#C7F36B"],TN=["#E8B79B","#C98B6B","#F2C9AE","#9A6548"];
export const SL=["09:00","10:00","11:00","12:30","14:00","15:30","17:00","18:30"],LS="medibook.appts",LS_BACKUP="medibook.appts.backup";
export const fmt=(d,o)=>new Intl.DateTimeFormat("ar-u-nu-latn",o).format(d);
export const dk=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
export const day=i=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+i);return d};
export const dl=i=>i===0?"اليوم":i===1?"غدًا":fmt(day(i),{weekday:"long"});
export const relDays=n=>{if(n===0)return"اليوم";if(n===1)return"غدًا";if(n===2)return"بعد يومين";if(n>=3&&n<=10)return`بعد ${n} أيام`;if(n>=11)return`بعد ${n} يومًا`;return"اليوم"};
export const normalizeAr=s=>String(s??"").replace(/[أإآ]/g,"ا").trim();
export const tl=t=>{if(typeof t!=="string"||!/^\d{2}:\d{2}$/.test(t))return"وقت غير معروف";const[H,M]=t.split(":").map(Number);if(isNaN(H)||isNaN(M)||H<0||H>23||M<0||M>59)return"وقت غير معروف";return(H%12||12)+":"+String(M).padStart(2,"0")+(H<12?" ص":" م")};
export const isValidDateStr=s=>{if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const[y,m,d]=s.split("-").map(Number);const dt=new Date(y,m-1,d);return dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d};
export const isValidTimeStr=s=>{if(typeof s!=="string"||!/^\d{2}:\d{2}$/.test(s))return false;const[h,m]=s.split(":").map(Number);return h>=0&&h<=23&&m>=0&&m<=59};
export const inspectAppt=a=>{
  const reasons=[];
  if(!a||typeof a!=="object"||Array.isArray(a))return{valid:false,reasons:["تنسيق السجل غير صالح"],doc:null,dateObj:null};
  const doc=DOCS.find(d=>d.id===Number(a.doc))||null;
  if(a.doc===undefined||a.doc===null||a.doc==="")reasons.push("معرّف الطبيب مفقود");
  else if(!doc)reasons.push("مرجع الطبيب غير معروف");
  const hasDate=isValidDateStr(a.date);
  if(!a.date)reasons.push("التاريخ مفقود");
  else if(!hasDate)reasons.push("التاريخ غير صالح");
  const hasTime=isValidTimeStr(a.time);
  if(!a.time)reasons.push("الوقت مفقود");
  else if(!hasTime)reasons.push("الوقت غير صالح");
  const dateObj=hasDate&&hasTime?new Date(a.date+"T"+a.time):null;
  const valid=reasons.length===0&&dateObj!==null&&!isNaN(dateObj);
  return{valid,reasons,doc,dateObj};
};
export const status=a=>{
  const info=inspectAppt(a);
  if(!info.valid)return"bad";
  if(a.st==="x")return"x";
  return info.dateObj<new Date()?"d":"u";
};
export const findConflict=(k,t,A,excludeId=null)=>A.find(a=>{
  if(!a||typeof a!=="object")return false;
  if(excludeId!==null&&a.id===excludeId)return false;
  if(a.st==="x")return false;
  const info=inspectAppt(a);
  return info.valid&&a.date===k&&a.time===t;
});
export const taken=(id,k,t,A)=>[...(k+t)].reduce((a,c)=>(a*31+c.charCodeAt(0))%1009,id)%4===0||A.some(a=>{
  if(!a||typeof a!=="object"||a.st==="x")return false;
  const info=inspectAppt(a);
  return info.valid&&Number(a.doc)===id&&a.date===k&&a.time===t;
});
export const free=(id,i,A)=>{const k=dk(day(i));return SL.filter(t=>{const d=day(i),[H,M]=t.split(":");d.setHours(+H,+M);return d>new Date()&&!taken(id,k,t,A)})};
export const nextFree=(id,A)=>{for(let i=0;i<14;i++){const f=free(id,i,A);if(f.length)return{i,t:f[0],n:f.length}}};
const backupRaw=raw=>{try{if(raw!==null&&raw!==undefined&&raw!=="")localStorage.setItem(LS_BACKUP,raw)}catch(e){}};
export const loadState=()=>{
  let raw=null;
  try{raw=localStorage.getItem(LS)}catch(e){return{appts:[],corrupted:true,rawCorrupted:null,readError:true}}
  if(raw===null)return{appts:[],corrupted:false,rawCorrupted:null,readError:false};
  try{
    const parsed=JSON.parse(raw);
    if(!Array.isArray(parsed)){backupRaw(raw);return{appts:[],corrupted:true,rawCorrupted:raw,readError:false}}
    const seen=new Set();
    const appts=parsed.map((x,i)=>{
      if(!x||typeof x!=="object"||Array.isArray(x)){
        let id=Date.now()+i+Math.floor(Math.random()*1e4);
        while(seen.has(id))id++;
        seen.add(id);
        return{id,raw:x,st:"u",damaged:true};
      }
      let id=x.id;
      while(!id||seen.has(id))id=Date.now()+i+Math.floor(Math.random()*1e4);
      seen.add(id);
      return{...x,id,st:x.st==="x"?"x":"u"};
    });
    return{appts,corrupted:false,rawCorrupted:null,readError:false};
  }catch(e){
    backupRaw(raw);
    return{appts:[],corrupted:true,rawCorrupted:raw,readError:false};
  }
};
export const load=()=>loadState().appts;
export const save=a=>{try{localStorage.setItem(LS,JSON.stringify(a))}catch(e){}};
export const resetCorruptedStorage=raw=>{backupRaw(raw);try{localStorage.setItem(LS,"[]")}catch(e){}};
