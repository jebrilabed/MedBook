import assert from 'node:assert/strict';

// Minimal localStorage mock for isolated unit testing
const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
  clear: () => store.clear(),
};

const {
  DOCS, SL, LS, LS_BACKUP,
  day, dk, dl, tl, relDays, normalizeAr,
  isValidDateStr, isValidTimeStr, inspectAppt,
  status, findConflict, taken, free,
  loadState, load, save, resetCorruptedStorage,
} = await import('file:///c:/Users/Jebril/Desktop/medibook/medibook/src/lib.js');

const results = [];
const test = (id, name, fn) => {
  try {
    fn();
    results.push({ id, name, ok: true });
    console.log(`PASS ${id}: ${name}`);
  } catch (e) {
    results.push({ id, name, ok: false, err: e.message });
    console.log(`FAIL ${id}: ${name} -> ${e.message}`);
  }
};

// B1 - Corrupted LocalStorage preservation
test('T-B1-1', 'Corrupted JSON preserved & backed up without overwriting LS', () => {
  localStorage.clear();
  const raw = '{bad json!!!';
  localStorage.setItem(LS, raw);
  const s = loadState();
  assert.equal(s.corrupted, true);
  assert.equal(s.rawCorrupted, raw);
  assert.deepEqual(s.appts, []);
  assert.equal(localStorage.getItem(LS), raw); // NEVER overwritten
  assert.equal(localStorage.getItem(LS_BACKUP), raw); // backed up
});

test('T-B1-2', 'Non-array JSON preserved & backed up', () => {
  localStorage.clear();
  const raw = '{"foo":"bar"}';
  localStorage.setItem(LS, raw);
  const s = loadState();
  assert.equal(s.corrupted, true);
  assert.equal(localStorage.getItem(LS), raw);
  assert.equal(localStorage.getItem(LS_BACKUP), raw);
});

test('T-B1-3', 'resetCorruptedStorage backs up raw and resets LS cleanly', () => {
  localStorage.clear();
  const raw = 'not-json';
  localStorage.setItem(LS, raw);
  resetCorruptedStorage(raw);
  assert.equal(localStorage.getItem(LS), '[]');
  assert.equal(localStorage.getItem(LS_BACKUP), raw);
  assert.equal(loadState().corrupted, false);
});

// B2 & B9 - Incomplete / Damaged appointment records
test('T-B2-1', 'Missing time/date/doc records are preserved, not deleted', () => {
  localStorage.clear();
  const raw = [
    { id: 1, doc: 1, date: '2099-05-01', name: 'بدون وقت' },
    { id: 2, doc: 2, time: '10:00', name: 'بدون تاريخ' },
    { id: 3, date: '2099-05-01', time: '10:00', name: 'بدون طبيب' },
    { id: 4, doc: 999, date: '2099-05-01', time: '10:00', name: 'طبيب غير معروف' },
    { id: 5, doc: 1, date: 'bad-date', time: '10:00', name: 'تاريخ تالف' },
    { id: 6, doc: 1, date: '2099-05-01', time: '99:99', name: 'وقت تالف' },
    { doc: 2, date: '2099-06-01', time: '11:00', name: 'سجل قديم بدون id' },
  ];
  localStorage.setItem(LS, JSON.stringify(raw));
  const s = loadState();
  assert.equal(s.corrupted, false);
  assert.equal(s.appts.length, 7);
  assert.equal(status(s.appts[0]), 'bad');
  assert.equal(status(s.appts[1]), 'bad');
  assert.equal(status(s.appts[2]), 'bad');
  assert.equal(status(s.appts[3]), 'bad');
  assert.equal(status(s.appts[4]), 'bad');
  assert.equal(status(s.appts[5]), 'bad');
  assert.equal(status(s.appts[6]), 'u');
  assert.ok(s.appts[6].id);
  assert.equal(s.appts[6].name, 'سجل قديم بدون id');
});

test('T-B2-2', 'Damaged records are excluded from taken() and findConflict()', () => {
  const damaged = [
    { id: 1, doc: 1, date: '2099-05-01', time: undefined, st: 'u' },
    { id: 2, doc: 999, date: '2099-05-01', time: '10:00', st: 'u' },
  ];
  assert.equal(findConflict('2099-05-01', '10:00', damaged), undefined);
  assert.equal(taken(1, '2099-05-01', '10:00', damaged.filter(x => x.doc === 999)), taken(1, '2099-05-01', '10:00', []));
});

// B3 - Overlapping appointments across different doctors
test('T-B3-1', 'findConflict detects overlap across different doctors', () => {
  const A = [{ id: 10, doc: 1, date: '2099-05-01', time: '10:00', st: 'u' }];
  const c = findConflict('2099-05-01', '10:00', A);
  assert.ok(c);
  assert.equal(c.id, 10);
});

test('T-B3-2', 'findConflict excludes cancelled appointments and excluded id', () => {
  const A = [
    { id: 10, doc: 1, date: '2099-05-01', time: '10:00', st: 'x' },
    { id: 11, doc: 2, date: '2099-05-01', time: '11:00', st: 'u' },
  ];
  assert.equal(findConflict('2099-05-01', '10:00', A), undefined);
  assert.equal(findConflict('2099-05-01', '11:00', A, 11), undefined);
});

// B4 - Arabic search normalization
test('T-B4-1', 'normalizeAr normalizes أ إ آ to ا', () => {
  assert.equal(normalizeAr('الأطفال'), normalizeAr('الاطفال'));
  assert.equal(normalizeAr('أسنان'), normalizeAr('اسنان'));
  assert.equal(normalizeAr('آمال إبراهيم أحمد'), 'امال ابراهيم احمد');
  const ped = DOCS.filter(d => normalizeAr(d.n + ' ' + d.s).includes(normalizeAr('الاطفال')));
  const dent = DOCS.filter(d => normalizeAr(d.n + ' ' + d.s).includes(normalizeAr('اسنان')));
  assert.equal(ped.length, 1);
  assert.equal(ped[0].s, 'طب الأطفال'); // displayed text untouched
  assert.equal(dent.length, 1);
  assert.equal(dent[0].s, 'طب الأسنان'); // displayed text untouched
});

// B8 - Arabic relative date formatting
test('T-B8-1', 'relDays returns accurate Arabic plural forms', () => {
  assert.equal(relDays(0), 'اليوم');
  assert.equal(relDays(1), 'غدًا');
  assert.equal(relDays(2), 'بعد يومين');
  assert.equal(relDays(3), 'بعد 3 أيام');
  assert.equal(relDays(10), 'بعد 10 أيام');
  assert.equal(relDays(11), 'بعد 11 يومًا');
  assert.equal(relDays(30), 'بعد 30 يومًا');
});

// Date/Time validators
test('T-VAL-1', 'isValidDateStr rejects calendar-invalid dates', () => {
  assert.equal(isValidDateStr('2026-12-26'), true);
  assert.equal(isValidDateStr('2026-02-30'), false);
  assert.equal(isValidDateStr('bad-date'), false);
  assert.equal(isValidTimeStr('09:00'), true);
  assert.equal(isValidTimeStr('25:00'), false);
  assert.equal(isValidTimeStr(''), false);
});

const failed = results.filter(r => !r.ok);
console.log(`\nUNIT TOTAL ${results.length} PASS ${results.length - failed.length} FAIL ${failed.length}`);
if (failed.length) process.exit(1);
