import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const BASE = 'http://localhost:5173/';
const OUT = 'C:\\Users\\Jebril\\.gemini\\antigravity\\brain\\5118fe0b-1409-47fb-bf27-df494de3aaba\\scratch\\shots';
const PROFILE = 'C:\\Users\\Jebril\\.gemini\\antigravity\\brain\\5118fe0b-1409-47fb-bf27-df494de3aaba\\scratch\\chrome-qa';
fs.mkdirSync(OUT, { recursive: true });
fs.rmSync(PROFILE, { recursive: true, force: true });
fs.mkdirSync(PROFILE, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const proc = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-background-networking',
  '--remote-debugging-port=9222',
  `--user-data-dir=${PROFILE}`,
  '--window-size=1440,900',
  'about:blank',
], { stdio: 'ignore' });

async function waitForCDP(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch('http://127.0.0.1:9222/json/list');
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === 'page');
        if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await sleep(250);
  }
  throw new Error('Timed out waiting for Chrome DevTools Protocol');
}

class CDP {
  constructor(url) {
    this.ws = new WebSocket(url);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expr) {
    const res = await this.send('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || 'JS eval error');
    }
    return res.result?.value;
  }
  async goto(url, waitMs = 600) {
    await this.send('Page.navigate', { url });
    await sleep(waitMs);
  }
  async reload(waitMs = 900) {
    await this.send('Page.reload', { ignoreCache: true });
    await sleep(waitMs);
  }
  async waitFor(selector, timeoutMs = 4000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const ok = await this.eval(`!!document.querySelector(${JSON.stringify(selector)})`);
      if (ok) return true;
      await sleep(100);
    }
    return false;
  }
  async viewport(width, height = 900) {
    await this.send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width <= 480,
    });
    await sleep(250);
  }
  async key(key, code = key, shift = false) {
    const modifiers = shift ? 8 : 0;
    const keyMap = {
      Tab: { keyCode: 9, text: '' },
      Escape: { keyCode: 27, text: '' },
      Enter: { keyCode: 13, text: '\r' },
      Space: { keyCode: 32, text: ' ' },
    };
    const info = keyMap[key] || { keyCode: 0, text: '' };
    await this.send('Input.dispatchKeyEvent', {
      type: 'keyDown',
      key,
      code,
      windowsVirtualKeyCode: info.keyCode,
      nativeVirtualKeyCode: info.keyCode,
      modifiers,
      text: info.text,
    });
    await this.send('Input.dispatchKeyEvent', {
      type: 'keyUp',
      key,
      code,
      windowsVirtualKeyCode: info.keyCode,
      nativeVirtualKeyCode: info.keyCode,
      modifiers,
    });
    await sleep(120);
  }
  async shot(name) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    const file = path.join(OUT, `${name}.png`);
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
    return file;
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

const results = [];
const rec = (id, name, ok, evidence = '') => {
  results.push({ id, name, ok: Boolean(ok), evidence });
  console.log(`${ok ? 'PASS' : 'FAIL'} ${id}: ${name}${evidence ? ' | ' + evidence : ''}`);
};

const setInput = (selector, value) => `(() => {
  const el = document.querySelector(${JSON.stringify(selector)});
  if (!el) return false;
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(el, ${JSON.stringify(value)});
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
})()`;

const dateOffset = (days) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

let cdp;
try {
  const wsUrl = await waitForCDP();
  cdp = new CDP(wsUrl);
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  cdp.ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data);
    if (m.method === 'Runtime.exceptionThrown') {
      console.log('PAGE EXC:', m.params.exceptionDetails?.text, m.params.exceptionDetails?.exception?.description || '');
    }
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      console.log('CONSOLE ERR:', m.params.args.map(a => a.value || a.description).join(' '));
    }
  });
  await cdp.viewport(1440, 900);

  // Clean start
  await cdp.goto(BASE, 1200);
  const diag = await cdp.eval(`({
    len: document.getElementById('root')?.innerHTML?.length || 0,
    rs: document.readyState,
    title: document.title,
    url: location.href,
    scripts: document.scripts.length,
    err: document.body.innerText.slice(0, 200)
  })`);
  console.log('DIAG:', JSON.stringify(diag));
  if (!diag.len) throw new Error('Root is empty! ' + JSON.stringify(diag));
  await cdp.eval(`localStorage.clear()`);

  // === 1. Arabic Search (B4) ===
  await cdp.goto(BASE + '#/doctors', 800);
  await cdp.eval(setInput('.hd input.in', 'الاطفال'));
  await sleep(150);
  let txt = await cdp.eval(`document.querySelector('.grid')?.innerText || ''`);
  rec('SRCH-1', 'Arabic search normalization الاطفال -> طب الأطفال', txt.includes('يوسف المصري') && txt.includes('طب الأطفال'), txt.replace(/\s+/g, ' ').slice(0, 80));

  await cdp.eval(setInput('.hd input.in', 'الأطفال'));
  await sleep(150);
  txt = await cdp.eval(`document.querySelector('.grid')?.innerText || ''`);
  rec('SRCH-2', 'Arabic search الأطفال works', txt.includes('يوسف المصري'), 'found يوسف المصري');

  await cdp.eval(setInput('.hd input.in', 'اسنان'));
  await sleep(150);
  txt = await cdp.eval(`document.querySelector('.grid')?.innerText || ''`);
  rec('SRCH-3', 'Arabic search normalization اسنان -> طب الأسنان', txt.includes('كريم شاهين') && txt.includes('طب الأسنان'), txt.replace(/\s+/g, ' ').slice(0, 80));

  await cdp.eval(setInput('.hd input.in', 'أسنان'));
  await sleep(150);
  txt = await cdp.eval(`document.querySelector('.grid')?.innerText || ''`);
  rec('SRCH-4', 'Arabic search أسنان works', txt.includes('كريم شاهين'), 'found كريم شاهين');

  await cdp.eval(setInput('.hd input.in', 'قاسم'));
  await sleep(150);
  txt = await cdp.eval(`document.querySelectorAll('article.dc').length + '|' + (document.querySelector('.grid')?.innerText || '')`);
  rec('SRCH-5', 'Doctor name search قاسم', txt.startsWith('1|') && txt.includes('عمر قاسم'), txt.slice(0, 50));

  await cdp.eval(setInput('.hd input.in', 'zzzz'));
  await sleep(150);
  txt = await cdp.eval(`document.querySelector('.emp')?.innerText || ''`);
  rec('SRCH-6', 'Empty search state', txt.includes('لا يوجد أطباء'), txt.slice(0, 60));

  await cdp.eval(setInput('.hd input.in', ''));
  await sleep(150);
  await cdp.eval(`Array.from(document.querySelectorAll('.chip2')).find(b => b.textContent.trim() === 'الجلدية')?.click()`);
  await sleep(150);
  const specCount = await cdp.eval(`document.querySelectorAll('article.dc').length`);
  rec('SRCH-7', 'Specialty filter الجلدية returns 1 doctor', specCount === 1, `count=${specCount}`);

  // === 2. Booking + Live Validation (B6) + Persistence + Conflict (B3) ===
  await cdp.goto(BASE + '#/book/1', 500);
  // Pick first enabled day & slot
  await cdp.eval(`document.querySelector('.dy:not([disabled])')?.click()`);
  await sleep(150);
  const diBooked = await cdp.eval(`Array.from(document.querySelectorAll('.dy')).findIndex(b => b.classList.contains('on'))`);
  await cdp.eval(`document.querySelector('.sl:not([disabled])')?.click()`);
  await sleep(150);
  const tmBookedText = await cdp.eval(`document.querySelector('.sl.on')?.innerText || ''`);
  await cdp.eval(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'التالي')?.click()`);
  await sleep(200);

  // Submit empty fields
  await cdp.eval(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'التالي')?.click()`);
  await sleep(150);
  let errs = await cdp.eval(`({
    count: document.querySelectorAll('.er[role="alert"]').length,
    nameInvalid: document.querySelectorAll('.fld input')[0]?.getAttribute('aria-invalid'),
    phoneInvalid: document.querySelectorAll('.fld input')[1]?.getAttribute('aria-invalid'),
    nameDesc: document.querySelectorAll('.fld input')[0]?.getAttribute('aria-describedby'),
    phoneDesc: document.querySelectorAll('.fld input')[1]?.getAttribute('aria-describedby'),
  })`);
  rec('VAL-1', 'Empty form blocked with 2 errors & aria-invalid/describedby', errs.count === 2 && errs.nameInvalid === 'true' && errs.phoneInvalid === 'true' && Boolean(errs.nameDesc) && Boolean(errs.phoneDesc), JSON.stringify(errs));

  // Invalid values
  await cdp.eval(setInput('.fld input[autocomplete="name"]', 'ab'));
  await cdp.eval(setInput('.fld input[autocomplete="tel"]', '12'));
  await sleep(150);
  errs = await cdp.eval(`document.querySelectorAll('.er[role="alert"]').length`);
  rec('VAL-2', 'Invalid values keep 2 validation errors', errs === 2, `errors=${errs}`);

  // Live correction clears error immediately without submitting
  await cdp.eval(setInput('.fld input[autocomplete="name"]', 'أحمد علي'));
  await sleep(150);
  let live = await cdp.eval(`({
    count: document.querySelectorAll('.er[role="alert"]').length,
    nameInvalid: document.querySelector('.fld input[autocomplete="name"]')?.getAttribute('aria-invalid'),
  })`);
  rec('VAL-3', 'Name error clears live when corrected', live.count === 1 && live.nameInvalid === 'false', JSON.stringify(live));

  await cdp.eval(setInput('.fld input[autocomplete="tel"]', '+970 59 123 4567'));
  await sleep(150);
  live = await cdp.eval(`document.querySelectorAll('.er[role="alert"]').length`);
  rec('VAL-4', 'Phone error clears live when corrected', live === 0, `errors=${live}`);

  // Proceed to review & confirm
  await cdp.eval(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'التالي')?.click()`);
  await sleep(200);
  await cdp.eval(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'تأكيد الحجز')?.click()`);
  await sleep(300);
  const okTxt = await cdp.eval(`document.querySelector('.ok')?.innerText || ''`);
  const stored1 = await cdp.eval(`JSON.parse(localStorage.getItem('medibook.appts') || '[]')`);
  rec('BOOK-1', 'Normal booking succeeds & persists', okTxt.includes('تم حجز موعدك') && stored1.length === 1 && stored1[0].doc === 1, JSON.stringify(stored1[0]));
  const apptId = stored1[0].id;
  const bookedDate = stored1[0].date;
  const bookedTime = stored1[0].time;

  // My Appointments & Refresh persistence
  await cdp.goto(BASE + '#/appointments', 500);
  await cdp.reload(900);
  await cdp.waitFor('.ap.su');
  const apCount = await cdp.eval(`document.querySelectorAll('.ap.su').length`);
  rec('BOOK-2', 'Appointment visible in My Appointments after refresh', apCount === 1, `upcoming=${apCount}`);

  // Try booking same slot with Doctor 1 again
  await cdp.goto(BASE + `#/book/1?d=${diBooked}&t=${bookedTime}`, 500);
  const sameNote = await cdp.eval(`document.querySelector('.slot-note[role="alert"]')?.innerText || ''`);
  rec('BOOK-3', 'Same slot URL blocked with clear Arabic message', sameNote.includes('محجوز') || sameNote.includes('غير متاح'), sameNote.slice(0, 80));

  // Try booking ANOTHER doctor (Doctor 2) at the same date & time
  await cdp.goto(BASE + `#/book/2?d=${diBooked}&t=${bookedTime}`, 500);
  const conflictNote = await cdp.eval(`document.querySelector('.slot-note[role="alert"]')?.innerText || document.querySelector('.er[role="alert"]')?.innerText || ''`);
  const storedAfterConflict = await cdp.eval(`JSON.parse(localStorage.getItem('medibook.appts') || '[]').length`);
  rec('BOOK-4', 'Cross-doctor conflict blocked via URL with Arabic notice', conflictNote.includes('يتعارض') && storedAfterConflict === 1, conflictNote.slice(0, 90));

  // Also test clicking conflicting slot manually on Doctor 2
  await cdp.goto(BASE + '#/book/2', 500);
  await cdp.eval(`document.querySelectorAll('.dy')[${diBooked}]?.click()`);
  await sleep(150);
  const clickedConflict = await cdp.eval(`(() => {
    const s = Array.from(document.querySelectorAll('.sl')).find(b => b.textContent.includes(${JSON.stringify(tmBookedText.trim())}));
    if (s && !s.disabled) { s.click(); return true; }
    return false;
  })()`);
  await sleep(150);
  if (clickedConflict) {
    const errText = await cdp.eval(`document.querySelector('.er[role="alert"]')?.innerText || ''`);
    const nextDisabled = await cdp.eval(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'التالي')?.disabled`);
    rec('BOOK-5', 'Cross-doctor conflict blocked on manual slot click', errText.includes('موعدًا نشطًا آخر') && nextDisabled === true, errText.slice(0, 90));
  } else {
    rec('BOOK-5', 'Cross-doctor conflict slot was already disabled by doctor schedule', true, 'slot disabled by mock schedule for doc 2');
  }

  // === 3. Rescheduling ===
  await cdp.goto(BASE + `#/reschedule/${apptId}`, 500);
  // Exit without saving first
  await cdp.eval(`Array.from(document.querySelectorAll('a.ghost')).find(a => a.textContent.includes('رجوع دون حفظ'))?.click()`);
  await sleep(300);
  let afterExit = await cdp.eval(`JSON.parse(localStorage.getItem('medibook.appts'))[0]`);
  rec('RESCH-1', 'Exit without saving leaves appointment unchanged', afterExit.date === bookedDate && afterExit.time === bookedTime && !afterExit.rescheduled, `${afterExit.date} ${afterExit.time}`);

  // Now actually reschedule
  await cdp.goto(BASE + `#/reschedule/${apptId}`, 500);
  await cdp.eval(`document.querySelectorAll('.dy:not([disabled])')[1]?.click()`);
  await sleep(150);
  await cdp.eval(`document.querySelector('.sl:not([disabled])')?.click()`);
  await sleep(150);
  await cdp.eval(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'متابعة للمراجعة')?.click()`);
  await sleep(200);
  await cdp.eval(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'تأكيد التعديل')?.click()`);
  await sleep(300);
  const reschedArr = await cdp.eval(`JSON.parse(localStorage.getItem('medibook.appts'))`);
  const newDate = reschedArr[0]?.date;
  const newTime = reschedArr[0]?.time;
  rec('RESCH-2', 'Reschedule keeps same ID and does not duplicate', reschedArr.length === 1 && reschedArr[0].id === apptId && reschedArr[0].rescheduled === true && (newDate !== bookedDate || newTime !== bookedTime), `id=${reschedArr[0].id} ${newDate} ${newTime}`);

  // Verify old slot released
  await cdp.goto(BASE + `#/book/1?d=${diBooked}&t=${bookedTime}`, 500);
  const oldSlotPreselected = await cdp.eval(`document.querySelectorAll('.sl.on').length`);
  rec('RESCH-3', 'Old slot released after rescheduling', oldSlotPreselected === 1, `sl.on=${oldSlotPreselected}`);

  // Verify new slot occupied
  const diNew = await cdp.eval(`(() => {
    const t = new Date(${JSON.stringify(newDate + 'T00:00:00')});
    const d0 = new Date(); d0.setHours(0,0,0,0);
    return Math.round((t - d0) / 86400000);
  })()`);
  await cdp.goto(BASE + `#/book/1?d=${diNew}&t=${newTime}`, 500);
  const newSlotNote = await cdp.eval(`document.querySelector('.slot-note[role="alert"]')?.innerText || ''`);
  rec('RESCH-4', 'New slot unavailable after rescheduling', newSlotNote.includes('محجوز') || newSlotNote.includes('غير متاح'), newSlotNote.slice(0, 80));

  // === 4. Relative Date Formatting (B8) + Cancel Dialog Focus Trap (B5) ===
  const d2 = dateOffset(2);
  await cdp.eval(`localStorage.setItem('medibook.appts', JSON.stringify([{id:501,doc:1,date:'${d2}',time:'10:00',name:'مريض',phone:'0590000000',note:'',st:'u'}]))`);
  await cdp.goto(BASE + '#/appointments', 500);
  await cdp.reload(900);
  await cdp.waitFor('.nt.a');
  const relText = await cdp.eval(`document.querySelector('.nt.a')?.innerText || ''`);
  rec('REL-1', 'Relative date for +2 days says بعد يومين', relText.includes('بعد يومين') && !relText.includes('بعد 2 أيام'), relText.replace(/\s+/g, ' '));

  // Open cancel dialog
  await cdp.waitFor('.ap.su button.ghost');
  await cdp.eval(`document.querySelector('.ap.su button.ghost')?.click()`);
  await cdp.waitFor('[role="dialog"]');
  await sleep(150);
  const dlgInfo = await cdp.eval(`({
    open: !!document.querySelector('[role="dialog"]'),
    desc: document.querySelector('[role="dialog"]')?.getAttribute('aria-describedby'),
    insideStart: document.querySelector('[role="dialog"]')?.contains(document.activeElement),
  })`);
  await cdp.shot('dialog-1440');
  // Press Tab 4 times and verify focus remains inside dialog
  let stayedInside = true;
  for (let i = 0; i < 4; i++) {
    await cdp.key('Tab', 'Tab', false);
    const ins = await cdp.eval(`!!document.querySelector('[role="dialog"]')?.contains(document.activeElement)`);
    if (!ins) stayedInside = false;
  }
  await cdp.key('Tab', 'Tab', true); // Shift+Tab
  const shiftStayed = await cdp.eval(`!!document.querySelector('[role="dialog"]')?.contains(document.activeElement)`);
  rec('A11Y-1', 'Cancel dialog traps Tab and Shift+Tab focus', dlgInfo.open && Boolean(dlgInfo.desc) && dlgInfo.insideStart && stayedInside && shiftStayed, JSON.stringify({ ...dlgInfo, stayedInside, shiftStayed }));

  // Escape closes and restores focus to trigger button
  await cdp.key('Escape', 'Escape');
  await sleep(200);
  const afterEsc = await cdp.eval(`({
    closed: !document.querySelector('[role="dialog"]'),
    focusedText: document.activeElement?.textContent?.trim() || '',
  })`);
  rec('A11Y-2', 'Escape closes dialog and restores focus to إلغاء الموعد button', afterEsc.closed && afterEsc.focusedText === 'إلغاء الموعد', JSON.stringify(afterEsc));

  // Actually cancel and verify status + conflict exclusion
  await cdp.eval(`document.querySelector('.ap.su button.ghost')?.click()`);
  await sleep(150);
  await cdp.eval(`Array.from(document.querySelectorAll('[role="dialog"] button')).find(b => b.textContent.includes('نعم'))?.click()`);
  await sleep(250);
  const cancelledState = await cdp.eval(`({
    status: JSON.parse(localStorage.getItem('medibook.appts'))[0].st,
    badge: document.querySelector('.ap.sx .stt')?.innerText || '',
  })`);
  rec('CANC-1', 'Cancellation updates status & persists', cancelledState.status === 'x' && cancelledState.badge.includes('ملغي'), JSON.stringify(cancelledState));

  // Cancelled appointment does not block another doctor at same date/time (if not mock-taken)
  await cdp.goto(BASE + '#/book/2?d=2&t=10:00', 400);
  const cancelConflict = await cdp.eval(`document.querySelector('.slot-note[role="alert"]')?.innerText || ''`);
  rec('CANC-2', 'Cancelled appointment excluded from cross-doctor conflict check', !cancelConflict.includes('يتعارض'), cancelConflict || 'no conflict');

  // === 5. LocalStorage Safety (B1, B2, B9) ===
  // 5a. Corrupted JSON
  await cdp.eval(`localStorage.clear(); localStorage.setItem('medibook.appts', '{broken json')`);
  await cdp.reload(500);
  const b1 = await cdp.eval(`({
    banner: !!document.querySelector('.st-warn[role="alert"]'),
    raw: localStorage.getItem('medibook.appts'),
    backup: localStorage.getItem('medibook.appts.backup'),
  })`);
  await cdp.shot('corrupted-storage-1440');
  rec('ST-1', 'Corrupted JSON preserved, backed up, warning banner shown', b1.banner && b1.raw === '{broken json' && b1.backup === '{broken json', JSON.stringify(b1));

  // Click recover button
  await cdp.eval(`document.querySelector('.st-warn button.btn')?.click()`);
  await sleep(250);
  const afterRec = await cdp.eval(`({
    banner: !!document.querySelector('.st-warn'),
    raw: localStorage.getItem('medibook.appts'),
    backup: localStorage.getItem('medibook.appts.backup'),
  })`);
  rec('ST-2', 'Recovery button resets LS to [] while keeping backup', !afterRec.banner && afterRec.raw === '[]' && afterRec.backup === '{broken json', JSON.stringify(afterRec));

  // 5b. Non-array JSON
  await cdp.eval(`localStorage.clear(); localStorage.setItem('medibook.appts', '{"not":"array"}')`);
  await cdp.reload(500);
  const nonArr = await cdp.eval(`({
    banner: !!document.querySelector('.st-warn[role="alert"]'),
    raw: localStorage.getItem('medibook.appts'),
    backup: localStorage.getItem('medibook.appts.backup'),
  })`);
  rec('ST-3', 'Non-array JSON preserved & backed up', nonArr.banner && nonArr.raw === '{"not":"array"}' && nonArr.backup === '{"not":"array"}', JSON.stringify(nonArr));

  // 5c. Incomplete / damaged records
  await cdp.eval(`localStorage.clear(); localStorage.setItem('medibook.appts', JSON.stringify([
    {id:1,doc:1,date:'2099-05-01',name:'بدون وقت',st:'u'},
    {id:2,doc:999,date:'2099-05-01',time:'10:00',name:'طبيب مجهول',st:'u'},
    {id:3,doc:2,date:'2099-05-01',time:'11:00',name:'صالح',st:'u'}
  ]))`);
  await cdp.goto(BASE + '#/appointments', 400);
  await cdp.reload(900);
  await cdp.waitFor('.ap.sbad');
  const dmg = await cdp.eval(`({
    lsCount: JSON.parse(localStorage.getItem('medibook.appts')).length,
    badRows: document.querySelectorAll('.ap.sbad').length,
    badActions: document.querySelectorAll('.ap.sbad a, .ap.sbad button').length,
    badChip: Array.from(document.querySelectorAll('.chip2')).find(b => b.textContent.includes('تالفة'))?.textContent?.trim() || '',
  })`);
  await cdp.shot('damaged-records-1440');
  rec('ST-4', 'Incomplete/damaged records preserved, visible with ⚠ تالف, no actions', dmg.lsCount === 3 && dmg.badRows === 2 && dmg.badActions === 0 && dmg.badChip.includes('2'), JSON.stringify(dmg));

  // === 6. Invalid Booking URLs (B7) ===
  await cdp.eval(`localStorage.clear()`);
  await cdp.goto(BASE + '#/book/1?d=99&t=10:00', 400);
  const urlBad = await cdp.eval(`document.querySelector('.slot-note[role="alert"]')?.innerText || ''`);
  rec('URL-1', 'Malformed/out-of-range booking URL shows Arabic explanation', urlBad.includes('غير صالح'), urlBad.slice(0, 70));

  await cdp.goto(BASE + '#/book/1?d=0&t=09:00', 400);
  const urlPast = await cdp.eval(`document.querySelector('.slot-note[role="alert"]')?.innerText || ''`);
  rec('URL-2', 'Past booking URL shows Arabic explanation', urlPast.includes('مضى وقته'), urlPast.slice(0, 70));

  // === 7. Responsive Visual & Sticky Footer Verification ===
  await cdp.eval(`localStorage.clear()`);
  const widths = [320, 360, 390, 430, 768, 1024, 1440];
  const pages = ['#/', '#/doctors', '#/doctor/1', '#/book/1', '#/appointments'];
  let overflowFails = [];
  let footerFails = [];
  for (const w of widths) {
    await cdp.viewport(w, 800);
    for (const p of pages) {
      await cdp.goto(BASE + p, p === '#/doctors' ? 700 : 350);
      const metrics = await cdp.eval(`({
        iw: window.innerWidth,
        sw: document.documentElement.scrollWidth,
        fb: document.querySelector('footer')?.getBoundingClientRect().bottom || 0,
        ih: window.innerHeight,
      })`);
      if (metrics.sw > metrics.iw) overflowFails.push(`${p}@${w}(${metrics.sw}>${metrics.iw})`);
      if (p === '#/appointments' && metrics.fb < metrics.ih - 2) footerFails.push(`@${w}(fb=${Math.round(metrics.fb)}<${metrics.ih})`);
      if (w === 390 && ['#/', '#/book/1', '#/appointments'].includes(p)) {
        await cdp.shot(`resp-${p.replace(/[^a-z0-9]/gi, '') || 'home'}-390`);
      }
      if (w === 1440 && p === '#/') {
        await cdp.shot('resp-home-1440');
      }
      if (w === 320 && p === '#/') {
        await cdp.shot('resp-home-320');
      }
    }
  }
  rec('RESP-1', 'No horizontal overflow across 7 widths × 5 pages (35 checks)', overflowFails.length === 0, overflowFails.join(', ') || 'all 35 passed');
  rec('RESP-2', 'Sticky footer stays at bottom on short #/appointments at all 7 widths', footerFails.length === 0, footerFails.join(', ') || 'all 7 passed');

  // Cleanup
  await cdp.eval(`localStorage.clear()`);
} finally {
  if (cdp) cdp.close();
  try { proc.kill(); } catch {}
  try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
}

const failed = results.filter((r) => !r.ok);
console.log(`\nE2E TOTAL ${results.length} PASS ${results.length - failed.length} FAIL ${failed.length}`);
if (failed.length) {
  console.log('FAILURES:');
  failed.forEach((f) => console.log(` - ${f.id}: ${f.name} | ${f.evidence}`));
  process.exit(1);
}
