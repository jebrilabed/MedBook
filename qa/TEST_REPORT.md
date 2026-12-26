# تقرير الاختبار (نتائج حقيقية من Chromium عبر Playwright)

TOTAL 55 PASS 55 FAIL 0

السكربت: `qa/test.py`. شُغّل على النسخة المبنية `vite build` ثم `vite preview`.

## قبل الإصلاح (قياس فعلي)
صفحة الحجز: عرض المستند 1478 إلى 1574px على كل المقاسات الستة (360 إلى 1440) بدل عرض الشاشة. السبب: شريط الأيام الأربعة عشر داخل عمود شبكة `1fr` يتمدد لمحتواه، لأن حد العمود الأدنى `auto`.

## النتائج
```
PASS booking no horizontal overflow @360 {'iw': 360, 'sw': 360, 'bw': 360, 'sx': 0}
PASS booking step2 no overflow @360 {'iw': 360, 'sw': 360, 'bw': 360, 'sx': 0}
PASS #/doctors no overflow @360 {'iw': 360, 'sw': 360, 'bw': 360, 'sx': 0}
PASS #/doctor/1 no overflow @360 {'iw': 360, 'sw': 360, 'bw': 360, 'sx': 0}
PASS #/appointments no overflow @360 {'iw': 360, 'sw': 360, 'bw': 360, 'sx': 0}
PASS #/ no overflow @360 {'iw': 360, 'sw': 360, 'bw': 360, 'sx': 0}
PASS booking no horizontal overflow @390 {'iw': 390, 'sw': 390, 'bw': 390, 'sx': 0}
PASS booking step2 no overflow @390 {'iw': 390, 'sw': 390, 'bw': 390, 'sx': 0}
PASS booking no horizontal overflow @768 {'iw': 768, 'sw': 768, 'bw': 768, 'sx': 0}
PASS booking step2 no overflow @768 {'iw': 768, 'sw': 768, 'bw': 768, 'sx': 0}
PASS booking no horizontal overflow @1024 {'iw': 1024, 'sw': 1024, 'bw': 1024, 'sx': 0}
PASS booking step2 no overflow @1024 {'iw': 1024, 'sw': 1024, 'bw': 1024, 'sx': 0}
PASS booking no horizontal overflow @1280 {'iw': 1280, 'sw': 1280, 'bw': 1280, 'sx': 0}
PASS booking step2 no overflow @1280 {'iw': 1280, 'sw': 1280, 'bw': 1280, 'sx': 0}
PASS #/doctors no overflow @1280 {'iw': 1280, 'sw': 1280, 'bw': 1280, 'sx': 0}
PASS #/doctor/1 no overflow @1280 {'iw': 1280, 'sw': 1280, 'bw': 1280, 'sx': 0}
PASS #/appointments no overflow @1280 {'iw': 1280, 'sw': 1280, 'bw': 1280, 'sx': 0}
PASS #/ no overflow @1280 {'iw': 1280, 'sw': 1280, 'bw': 1280, 'sx': 0}
PASS booking no horizontal overflow @1440 {'iw': 1440, 'sw': 1440, 'bw': 1440, 'sx': 0}
PASS booking step2 no overflow @1440 {'iw': 1440, 'sw': 1440, 'bw': 1440, 'sx': 0}
PASS F1 search for doctor http://localhost:5199/#/doctors
PASS F12 empty search state 
PASS F2 profile page content http://localhost:5199/#/doctor/4
PASS F3 available dates/times shown 7 days
PASS F4 slot preselected & visibly selected 
PASS F14 invalid form blocked with 2 Arabic errors اكتب اسمك الكامل، ٣ أحرف على الأقل. | اكتب رقم جوال صحيحًا، أرقام فقط من ٩ إلى ١٤ رقمًا.
PASS F4 booking saved to LocalStorage 
PASS F5 appointment listed w/ doctor+clinic+status 
PASS F6 reschedule button visible on active appt 
PASS F6 current appt info shown 
PASS F6 same slot disabled & labelled 
PASS F13 unavailable slots disabled in picker 5 disabled
PASS F6 review step shows من/إلى 
PASS F7 same record updated (id kept, no duplicate) {"id": 1798116078008, "doc": 4, "date": "2026-12-24", "time": "15:30", "name": "أحمد علي", "phone": "+970 59 123 4567", "note": "", "st": "u
PASS F6 old slot released 
PASS F6 new slot now occupied 
PASS F8 survives refresh, shows new time 
PASS F9 confirm dialog opens 
PASS F9 Escape closes dialog, appt unchanged 
PASS F9 cancelled & persisted 
PASS F9 cancelled status survives refresh 
PASS F10 no reschedule button on cancelled 
PASS F10 direct URL blocked with message 
PASS EDGE missing appointment message 
PASS EDGE completed(past)+upcoming statuses both shown 
PASS EDGE completed appt has no reschedule/cancel actions 
PASS EDGE past appt cannot be rescheduled 
PASS EDGE slot taken during review -> rejected with Arabic message, record untouched عذرًا، الوقت الذي اخترته لم يعد متاحًا. اختر وقتًا آخر.
PASS F6 return without saving leaves appointment unchanged 
PASS EDGE no available appointments empty state 
PASS EDGE corrupt date does not crash page; legacy record (no id/status) still shown 
PASS EDGE invalid date appt -> clear message 
PASS MIGRATION stored data kept (2 records, ids assigned) 
PASS KEYBOARD select day+time with Enter/Space only 
PASS KEYBOARD visible focus outline solid 3px
```

## تباين الألوان (محسوب للأزواج الأساسية، WCAG AA يتطلب 4.5)
```
  plum on lime 13.0
  cream on plum 14.77
  charcoal on cream 13.83
  charcoal on peach 9.32
  plum on lavender 4.71
  lime on plum 13.0
  steps grey on cream 6.02
```

## ما لم يُختبر
- لم يُجرَ اختبار بقارئ شاشة حقيقي (NVDA/VoiceOver/TalkBack)، ولا فحص آلي مثل axe.
- الاختبار على Chromium فقط، لا Firefox ولا Safari.
- اختبار لوحة المفاتيح اقتصر على اختيار اليوم والوقت وظهور إطار التركيز، لا كل الصفحات.
- لا توجد لقطة "قبل" لملف الطبيب لأن الصفحة لم تكن موجودة (المسار كان يعيد إلى الرئيسية).
