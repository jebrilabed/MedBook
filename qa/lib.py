import json, datetime
from playwright.sync_api import sync_playwright
BASE="http://localhost:5199/"
def seed_js(extra=""):
    t=(datetime.date.today()+datetime.timedelta(days=2)).isoformat()
    p=(datetime.date.today()-datetime.timedelta(days=3)).isoformat()
    return """localStorage.setItem('medibook.appts', JSON.stringify([
 {id:111,doc:1,date:'%s',time:'10:00',name:'مريض تجريبي',phone:'0590000000',note:'',st:'u'},
 {id:112,doc:3,date:'%s',time:'11:00',name:'مريض تجريبي',phone:'0590000000',note:'',st:'u'}]));"""%(t,p)
def overflow(page):
    return page.evaluate("""()=>({iw:innerWidth,sw:document.documentElement.scrollWidth,bw:document.body.scrollWidth,sx:Math.round(scrollX)})""")
