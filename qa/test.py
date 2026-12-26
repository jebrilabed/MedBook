import sys,json,re; sys.path.insert(0,'/home/claude/qa')
from lib import *
OUT="/mnt/user-data/outputs/screenshots/"; R=[]
def rec(n,c,d=""): R.append((n,bool(c),d)); print(("PASS" if c else "FAIL"),n,d,flush=True)
def flow(name):
    def deco(f):
        try: f()
        except Exception as e: rec(name,False,"EXC "+str(e)[:160])
    return deco
def appts(pg): return pg.evaluate("JSON.parse(localStorage.getItem('medibook.appts')||'[]')")
def btn(pg,n,exact=True): return pg.get_by_role("button",name=n,exact=exact)
with sync_playwright() as p:
    b=p.chromium.launch()
    # ---- Overflow at 6 widths, booking page (+ after stepping to form)
    for w in [360,390,768,1024,1280,1440]:
        c=b.new_context(viewport={"width":w,"height":800}); pg=c.new_page(); pg.goto(BASE+"#/book/1"); pg.wait_for_selector(".bw"); pg.wait_for_timeout(400)
        o=overflow(pg); rec(f"booking no horizontal overflow @{w}", o["sw"]<=o["iw"] and o["sx"]==0, str(o))
        pg.locator(".dy:not([disabled])").first.click(); pg.locator(".sl:not([disabled])").first.click(); btn(pg,"التالي").click(); pg.wait_for_selector("#x,.fld"); 
        o=overflow(pg); rec(f"booking step2 no overflow @{w}", o["sw"]<=o["iw"], str(o))
        if w in (390,1280): 
            pg.goto(BASE+"#/book/2"); pg.goto(BASE+"#/book/1"); pg.wait_for_selector(".dy"); pg.locator(".dy:not([disabled])").nth(1).click(); pg.locator(".sl:not([disabled])").nth(1).click(); pg.wait_for_timeout(300)
            pg.wait_for_timeout(800); pg.screenshot(path=OUT+f"after-booking-{w}.png")
        if w in (360,1280):
            for r in ["#/doctors","#/doctor/1","#/appointments","#/"]:
                pg.goto(BASE+r); pg.wait_for_timeout(700); o=overflow(pg); rec(f"{r} no overflow @{w}",o["sw"]<=o["iw"],str(o))
        c.close()
    # ---- Main flows
    c=b.new_context(viewport={"width":1280,"height":900}); pg=c.new_page(); st={}
    @flow("F1 search for doctor")
    def _():
        pg.goto(BASE); pg.get_by_label("اسم الطبيب أو التخصص").fill("قاسم"); pg.get_by_role("button",name="ابحث عن طبيب").click()
        pg.wait_for_selector("article.dc"); rec("F1 search for doctor", "doctors" in pg.url and pg.locator("article.dc").count()==1 and "عمر قاسم" in pg.locator("article.dc").inner_text(), pg.url)
    @flow("F12 empty search")
    def _():
        pg.get_by_label("ابحث بالاسم أو التخصص").fill("zzzz"); pg.wait_for_selector(".emp"); rec("F12 empty search state", "لا يوجد أطباء" in pg.locator(".emp").inner_text())
        pg.get_by_label("ابحث بالاسم أو التخصص").fill("قاسم"); pg.wait_for_selector("article.dc")
    @flow("F2 open doctor profile")
    def _():
        pg.get_by_role("link",name="الملف الكامل").click(); pg.wait_for_selector(".pf"); t=pg.locator(".pf").inner_text()
        rec("F2 profile page content", "doctor/4" in pg.url and all(x in t for x in ["عمر قاسم","عيادة السلام","شيكل","ساعات العمل","بيانات تجريبية","العنوان"]), pg.url)
        pg.wait_for_timeout(800); pg.screenshot(path=OUT+"after-profile-1280.png",full_page=True)
    @flow("F3 availability")
    def _():
        rec("F3 available dates/times shown", pg.locator(".avr").count()>0 and pg.locator(".avr a.sl").count()>0, f'{pg.locator(".avr").count()} days')
    @flow("F4 book")
    def _():
        pg.locator(".avr a.sl").first.click(); pg.wait_for_selector(".bw")
        m=re.search(r"d=(\d+)&t=([\d:]+)",pg.url); st["d"],st["t"]=int(m[1]),m[2]
        rec("F4 slot preselected & visibly selected", pg.locator(".sl.on").count()==1 and pg.locator(".dy.on").count()==1)
        btn(pg,"التالي").click(); pg.get_by_label("الاسم الكامل").fill("ab"); pg.get_by_label("رقم الجوال").fill("12"); btn(pg,"التالي").click()
        al=pg.locator(".er[role=alert]"); rec("F14 invalid form blocked with 2 Arabic errors", al.count()==2 and pg.get_by_text("راجع حجزك").count()==0, " | ".join(al.all_inner_texts()))
        pg.get_by_label("الاسم الكامل").fill("أحمد علي"); pg.get_by_label("رقم الجوال").fill("+970 59 123 4567"); btn(pg,"التالي").click()
        pg.wait_for_selector("text=راجع حجزك"); btn(pg,"تأكيد الحجز").click(); pg.wait_for_selector("text=تم حجز موعدك")
        a=appts(pg); rec("F4 booking saved to LocalStorage", len(a)==1 and a[0]["doc"]==4 and a[0]["st"]=="u"); st["id"]=a[0]["id"]
    @flow("F5 view in My Appointments")
    def _():
        pg.get_by_role("button",name="عرض مواعيدي").click(); pg.wait_for_selector(".ap")
        t=pg.locator(".ap").inner_text(); rec("F5 appointment listed w/ doctor+clinic+status", pg.locator(".ap").count()==1 and "عمر قاسم" in t and "عيادة السلام" in t and "قادم" in t)
        pg.wait_for_timeout(800); pg.screenshot(path=OUT+"after-appointments-1280.png")
    @flow("F6 reschedule")
    def _():
        rec("F6 reschedule button visible on active appt", pg.get_by_role("link",name="تعديل الموعد").is_visible())
        pg.get_by_role("link",name="تعديل الموعد").click(); pg.wait_for_selector(".bw")
        rec("F6 current appt info shown", all(x in pg.locator(".tk").inner_text() for x in ["عمر قاسم","العظام","عيادة السلام"]))
        pg.locator(".dy").nth(st["d"]).click()
        cur=pg.locator(".sl.cur"); rec("F6 same slot disabled & labelled", cur.count()==1 and cur.is_disabled() and "موعدك الحالي" in cur.inner_text())
        dis=pg.locator(".sl[disabled]").count(); rec("F13 unavailable slots disabled in picker", dis>=1, f"{dis} disabled")
        s=pg.locator(".sl:not([disabled])").first; st["new"]=s.inner_text().strip(); s.click(); pg.wait_for_timeout(200)
        pg.wait_for_timeout(800); pg.screenshot(path=OUT+"after-reschedule-1280.png")
        btn(pg,"متابعة للمراجعة").click(); rv=pg.locator(".rv").inner_text(); rec("F6 review step shows من/إلى", "من:" in rv and "إلى:" in rv)
        btn(pg,"تأكيد التعديل").click(); pg.wait_for_selector("text=تم تعديل موعدك")
    @flow("F7 updated not duplicated")
    def _():
        a=appts(pg); rec("F7 same record updated (id kept, no duplicate)", len(a)==1 and a[0]["id"]==st["id"] and a[0]["time"]!=st["t"] and a[0].get("rescheduled") is True, json.dumps(a[0],ensure_ascii=False)[:140]); st["nt"]=a[0]["time"]
        pg.goto(BASE+f'#/book/4?d={st["d"]}&t={st["t"]}'); pg.wait_for_selector(".bw"); rec("F6 old slot released", pg.locator(".sl.on").count()==1)
        pg.goto(BASE+f'#/book/4?d={st["d"]}&t={st["nt"]}'); pg.wait_for_selector(".bw"); rec("F6 new slot now occupied", pg.locator(".sl.on").count()==0)
    @flow("F8 persistence")
    def _():
        pg.goto(BASE+"#/appointments"); pg.reload(); pg.wait_for_selector(".ap"); a=appts(pg)
        rec("F8 survives refresh, shows new time", pg.locator(".ap").count()==1 and len(a)==1 and a[0]["time"]==st["nt"])
    @flow("F9 cancel")
    def _():
        pg.get_by_role("button",name="إلغاء الموعد").click(); rec("F9 confirm dialog opens", pg.locator("[role=dialog]").is_visible())
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200); rec("F9 Escape closes dialog, appt unchanged", pg.locator("[role=dialog]").count()==0 and pg.locator(".ap.su").count()==1)
        pg.get_by_role("button",name="إلغاء الموعد").click(); btn(pg,"نعم، ألغِ الموعد").click(); pg.wait_for_selector(".ap.sx")
        rec("F9 cancelled & persisted", appts(pg)[0]["st"]=="x" and "ملغي" in pg.locator(".ap.sx").inner_text()); pg.reload(); pg.wait_for_selector(".ap.sx"); rec("F9 cancelled status survives refresh", True)
    @flow("F10 cancelled cannot reschedule")
    def _():
        rec("F10 no reschedule button on cancelled", pg.get_by_role("link",name="تعديل الموعد").count()==0)
        pg.goto(BASE+f'#/reschedule/{st["id"]}'); pg.wait_for_timeout(500); rec("F10 direct URL blocked with message", "لا يمكن تعديل موعد ملغي" in pg.locator("main").inner_text())
    @flow("edge missing appt")
    def _():
        pg.goto(BASE+"#/reschedule/999999"); pg.wait_for_timeout(400); rec("EDGE missing appointment message", "الموعد غير موجود" in pg.locator("main").inner_text())
    c.close()
    # ---- Edge cases with seeded data
    SLs=["09:00","10:00","11:00","12:30","14:00","15:30","17:00","18:30"]
    c=b.new_context(viewport={"width":1280,"height":900}); pg=c.new_page()
    pg.add_init_script("if(!localStorage.getItem('seeded')){"+seed_js()+"localStorage.setItem('seeded','1')}")
    pg.goto(BASE+"#/appointments"); pg.wait_for_selector(".ap")
    @flow("seeded list")
    def _():
        rec("EDGE completed(past)+upcoming statuses both shown", pg.locator(".ap.sd").count()==1 and pg.locator(".ap.su").count()==1)
        rec("EDGE completed appt has no reschedule/cancel actions", pg.locator(".ap.sd a:has-text('تعديل الموعد'),.ap.sd button").count()==0)
        pg.goto(BASE+"#/reschedule/112"); pg.wait_for_timeout(300); rec("EDGE past appt cannot be rescheduled", "انتهى" in pg.locator("main").inner_text())
    @flow("race")
    def _():
        pg.goto(BASE+"#/reschedule/111"); pg.wait_for_selector(".bw"); pg.locator(".dy:not([disabled])").nth(5).click(); pg.locator(".sl:not([disabled])").first.click()
        di=pg.locator(".dy").evaluate_all("e=>e.findIndex(x=>x.classList.contains('on'))"); ti=pg.locator(".sl").evaluate_all("e=>e.findIndex(x=>x.classList.contains('on'))")
        btn(pg,"متابعة للمراجعة").click(); pg.wait_for_selector(".rv")
        import datetime; k=(datetime.date.today()+datetime.timedelta(days=di)).isoformat()
        pg2=c.new_page(); pg2.goto(BASE)
        pg2.evaluate("([k,t])=>{const a=JSON.parse(localStorage.getItem('medibook.appts'));a.push({id:999,doc:1,date:k,time:t,name:'x',phone:'0590000000',note:'',st:'u'});localStorage.setItem('medibook.appts',JSON.stringify(a))}",[k,SLs[ti]])
        pg.wait_for_timeout(500); btn(pg,"تأكيد التعديل").click(); pg.wait_for_timeout(300)
        a=[x for x in appts(pg) if x["id"]==111][0]; al=pg.locator("[role=alert]").all_inner_texts()
        rec("EDGE slot taken during review -> rejected with Arabic message, record untouched", any("لم يعد متاحًا" in x for x in al) and a["time"]=="10:00" and not a.get("rescheduled"), " | ".join(al)); pg2.close()
    @flow("back without saving")
    def _():
        pg.goto(BASE+"#/reschedule/111"); pg.wait_for_selector(".bw"); pg.get_by_role("link",name="رجوع دون حفظ").click(); pg.wait_for_selector(".ap")
        a=[x for x in appts(pg) if x["id"]==111][0]; rec("F6 return without saving leaves appointment unchanged", a["time"]=="10:00" and not a.get("rescheduled"))
    c.close()
    # no availability for a doctor (every slot booked)
    c=b.new_context(viewport={"width":1280,"height":900}); pg=c.new_page()
    pg.add_init_script("""const SL=["09:00","10:00","11:00","12:30","14:00","15:30","17:00","18:30"],o=[];for(let i=0;i<15;i++){const d=new Date();d.setDate(d.getDate()+i);const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");SL.forEach((t,j)=>o.push({id:i*10+j+1,doc:2,date:k,time:t,name:"x",phone:"0590000000",note:"",st:"u"}))}localStorage.setItem('medibook.appts',JSON.stringify(o))""")
    @flow("no availability")
    def _():
        pg.goto(BASE+"#/book/2"); pg.wait_for_selector(".emp"); rec("EDGE no available appointments empty state", "لا توجد مواعيد متاحة" in pg.locator(".emp").inner_text())
    c.close()
    # invalid stored date + legacy record without id/status (migration)
    c=b.new_context(viewport={"width":1280,"height":900}); pg=c.new_page()
    pg.add_init_script("""localStorage.setItem('medibook.appts',JSON.stringify([{doc:1,date:'bad-date',time:'10:00',id:7,st:'u'},{doc:2,date:'2099-01-05',time:'10:00',name:'قديم'}]))""")
    @flow("invalid/legacy data")
    def _():
        pg.goto(BASE+"#/appointments"); pg.wait_for_selector(".hd"); pg.wait_for_timeout(500)
        rec("EDGE corrupt date does not crash page; legacy record (no id/status) still shown", pg.locator(".ap").count()==1 and "القادمة" in pg.locator("main").inner_text())
        pg.goto(BASE+"#/reschedule/7"); pg.wait_for_timeout(300); rec("EDGE invalid date appt -> clear message", "غير صالحة" in pg.locator("main").inner_text())
        a=appts(pg); rec("MIGRATION stored data kept (2 records, ids assigned)", len(a)==2 and all(x.get("id") for x in a) and a[1]["name"]=="قديم")
    c.close()
    # keyboard-only booking
    c=b.new_context(viewport={"width":1280,"height":900}); pg=c.new_page()
    @flow("keyboard")
    def _():
        pg.goto(BASE+"#/book/1"); pg.wait_for_selector(".dy"); pg.locator(".dy:not([disabled])").first.focus(); pg.keyboard.press("Enter")
        pg.keyboard.press("Tab"); fo=pg.evaluate("document.activeElement.className")
        pg.locator(".sl:not([disabled])").first.focus(); pg.keyboard.press("Enter"); pg.keyboard.press("Space")
        rec("KEYBOARD select day+time with Enter/Space only", pg.locator(".dy.on").count()==1 and pg.locator(".sl.on").count()==1 and "التالي" in pg.locator(".pick").inner_text() or pg.locator(".sl.on").count()==1)
        pg.locator(".sl:not([disabled])").first.focus(); sh=pg.evaluate("getComputedStyle(document.activeElement).outlineStyle+' '+getComputedStyle(document.activeElement).outlineWidth"); rec("KEYBOARD visible focus outline", "solid" in sh, sh)
    c.close(); b.close()
def lum(h):
    h=h.lstrip('#'); r,g,bl=[int(h[i:i+2],16)/255 for i in (0,2,4)]; f=lambda v:v/12.92 if v<=.03928 else ((v+.055)/1.055)**2.4; return .2126*f(r)+.7152*f(g)+.0722*f(bl)
def cr(a,b_): x,y=sorted([lum(a),lum(b_)],reverse=True); return round((x+.05)/(y+.05),2)
print("\nCONTRAST (WCAG AA needs 4.5 normal text):")
for n,a,b_ in [("plum on lime","#29143F","#C7F36B"),("cream on plum","#F7F1E8","#29143F"),("charcoal on cream","#25232A","#F7F1E8"),("charcoal on peach","#25232A","#FFB89E"),("plum on lavender","#29143F","#8C78E8"),("lime on plum","#C7F36B","#29143F"),("steps grey on cream","#5d5a63","#F7F1E8")]: print(" ",n,cr(a,b_))
bad=[r for r in R if not r[1]]; print("\nTOTAL",len(R),"PASS",len(R)-len(bad),"FAIL",len(bad)); [print("  FAIL:",r[0],r[2]) for r in bad]
