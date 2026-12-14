// Tests the pure parts of Code.gs, and importReports() against small stand-ins
// for SpreadsheetApp and GmailApp. Run: node code.test.js
// Fixtures: a made-up report email rendered with the attendance app's own
// template (Thai and English) and the made-up roster from buu-roster.
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const path = require('path');
const codePath = path.join(__dirname, '..', 'Code.gs');
const outDir = path.join(__dirname, 'fixtures');
const ctx = { module: { exports: {} }, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(codePath, 'utf8'), ctx);
const { parseReport, matchReport, chooseColumn } = ctx.module.exports;
const fx = JSON.parse(fs.readFileSync(outDir + '/report-email.json', 'utf8'));

for (const lang of ['th', 'en']) {
  const r = parseReport(fx[lang].subject, fx[lang].body);
  assert.ok(r, lang + ' parsed');
  assert.strictEqual(r.title, '99999901 กลุ่ม 1');
  assert.strictEqual(r.date, '2027-01-14');
  assert.strictEqual(r.time, '13:00');
  assert.strictEqual(r.phases.length, 2);
  assert.strictEqual(r.rows.length, 5);
  assert.strictEqual(r.rows[2].attended, 1);
  assert.strictEqual(r.rows[2].held, 2);
}
assert.strictEqual(parseReport('Re: something', 'x'), null);
// subject is a report but the body has no table: kept, with an error
const bad = parseReport(fx.th.subject, 'ตารางหายไป');
assert.strictEqual(bad.error, 'no-table');
assert.strictEqual(bad.date, '2027-01-14');
// CRLF body and a title with brackets
const crlf = parseReport('รายงานการเข้าเรียน: EE (lab) (7 ม.ค. 2570)', fx.th.body.replace(/\n/g, '\r\n'));
assert.strictEqual(crlf.title, 'EE (lab)');
assert.strictEqual(crlf.date, '2027-01-07');
assert.strictEqual(crlf.rows.length, 5);

const rep = parseReport(fx.th.subject, fx.th.body);
const roster = [
  { id: '99000001', status: '', emails: ['99000001@go.buu.ac.th'] },
  { id: '99000002', status: '', emails: ['99000002@go.buu.ac.th'] },
  { id: '99000003', status: '', emails: ['99000003@go.buu.ac.th'] },
  { id: '99000004', status: '', emails: ['99000004@go.buu.ac.th'] },
  { id: '99000005', status: 'W', emails: ['99000005@go.buu.ac.th'] },
  { id: '99000006', status: '', emails: ['99000006@go.buu.ac.th'] },
];
let m = matchReport(rep, roster, 'any');
assert.deepStrictEqual(Array.from(m.values), [1, 1, 1, 0, '-', 0]);
assert.deepStrictEqual(Array.from(m.missing), ['99000004', '99000006']);
assert.deepStrictEqual(Array.from(m.partial), ['99000002 1/2']);
assert.strictEqual(m.unknown.length, 2);
assert.strictEqual(m.present, 3);
m = matchReport(rep, roster, 'all');
assert.deepStrictEqual(Array.from(m.values), [1, 0, 1, 0, '-', 0]);
assert.deepStrictEqual(Array.from(m.missing), ['99000004', '99000006']);
// lecturer adds the personal address for row 6; an empty email cell falls back to the ID
roster[5].emails = ['99000006@go.buu.ac.th', 'fah.example@example.com'];
roster[0].emails = [];
roster.push({ id: '', status: '', emails: [] });
m = matchReport(rep, roster, 'any');
assert.deepStrictEqual(Array.from(m.values), [1, 1, 1, 0, '-', 1, '']);
assert.strictEqual(m.unknown.length, 1);

let c = chooseColumn('2027-01-14', 'k1', [], []);
assert.deepStrictEqual({ ...c }, { index: -1, header: '2027-01-14' });
c = chooseColumn('2027-01-14', 'k1', ['2027-01-07', '2027-01-14'], ['k0', 'k1']);
assert.deepStrictEqual({ ...c }, { index: 1, header: '2027-01-14' });
c = chooseColumn('2027-01-14', 'k2', ['2027-01-07', '2027-01-14'], ['k0', 'k1']);
assert.deepStrictEqual({ ...c }, { index: -1, header: '2027-01-14 (2)' });
c = chooseColumn('2027-01-14', 'k3', ['2027-01-14', '2027-01-14 (2)'], ['k1', 'k2']);
assert.strictEqual(c.header, '2027-01-14 (3)');

// writeReport_ and importReports against small fakes of the Google services
function fakeSheet(grid, maxCols = 26) {
  const notes = grid.map(r => r.map(() => ''));
  const ensure = (r, c) => { while (grid.length < r) { grid.push([]); notes.push([]); }
    for (const row of [grid[r - 1], notes[r - 1]]) while (row.length < c) row.push(''); };
  const range = (r, c, nr = 1, nc = 1) => {
    if (c + nc - 1 > maxCols) throw new Error('Range out of grid: column ' + (c + nc - 1) + ' > ' + maxCols);
    return {
    getDisplayValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => String((grid[r - 1 + i] || [])[c - 1 + j] ?? ''))),
    getValues() { return this.getDisplayValues(); },
    getNotes: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => (notes[r - 1 + i] || [])[c - 1 + j] || '')),
    setNumberFormat() { return this; },
    setValue(v) { ensure(r, c); grid[r - 1][c - 1] = v; return this; },
    setNote(v) { ensure(r, c); notes[r - 1][c - 1] = v; return this; },
    setValues(vs) { vs.forEach((row, i) => row.forEach((v, j) => { ensure(r + i, c + j); grid[r - 1 + i][c - 1 + j] = v; })); return this; },
  }; };
  return { grid, notes, getLastColumn: () => Math.max(...grid.map(r => r.length)), getLastRow: () => grid.length,
    getMaxColumns: () => maxCols,
    insertColumnsAfter(after, n) { assert.strictEqual(after, maxCols); maxCols += n; },
    getRange: range, getDataRange: () => range(1, 1, grid.length, Math.max(...grid.map(r => r.length))),
    appendRow(row) { grid.push(row.slice()); notes.push(row.map(() => '')); } };
}
const csvRows = fs.readFileSync(outDir + '/roster.csv', 'utf8').trim().split('\n').map(l => l.split(','));
const sheet = fakeSheet(csvRows.map(r => r.slice()));
const logS = fakeSheet([]);
let msgs = [{ id: 'm1', subject: fx.th.subject, body: fx.th.body, date: 1 }];
ctx.LockService = { getDocumentLock: () => ({ tryLock: () => true, releaseLock() {} }) };
ctx.PropertiesService = { getScriptProperties: () => ({ getProperty: k => ({ TITLE_FILTER: '99999901 กลุ่ม 1' })[k] ?? null }) };
ctx.SpreadsheetApp = { getActiveSpreadsheet: () => ({
  getSheetByName: n => (n === 'รายชื่อ' ? sheet : n === 'บันทึกการนำเข้า' ? logS : null),
  insertSheet: () => logS }) };
ctx.GmailApp = { search: () => [{ getMessages: () => msgs.map(x => ({ getId: () => x.id, getSubject: () => x.subject,
  getPlainBody: () => x.body, getDate: () => x.date })) }] };
logS.appendRow(['h']);
vm.runInContext('importReports()', ctx);
const hdr = sheet.grid[0];
const at = hdr.indexOf('2027-01-14');
assert.strictEqual(at, hdr.indexOf('การเข้าเรียน') + 1);
assert.deepStrictEqual(sheet.grid.slice(1).map(r => r[at]), [1, 1, 1, 0, '-', 0]);
assert.strictEqual(logS.grid.length, 2);
vm.runInContext('importReports()', ctx); // same email again: skipped
assert.strictEqual(logS.grid.length, 2);
// lecturer adds row 6's personal address and presses "send this list" again: same session, column replaced
sheet.grid[6][7] = '99000006@go.buu.ac.th, fah.example@example.com';
msgs.push({ id: 'm2', subject: fx.th.subject, body: fx.th.body, date: 2 });
vm.runInContext('importReports()', ctx);
assert.strictEqual(sheet.grid[0].filter(h => String(h).startsWith('2027-01-14')).length, 1);
assert.deepStrictEqual(sheet.grid.slice(1).map(r => r[at]), [1, 1, 1, 0, '-', 1]);
// another course's report is ignored
msgs.push({ id: 'm3', subject: fx.th.subject.replace('99999901', '99999902'), body: fx.th.body, date: 3 });
vm.runInContext('importReports()', ctx);
assert.strictEqual(logS.grid.length, 3);
// a report whose table cannot be read is logged once, nothing written
msgs.push({ id: 'm4', subject: fx.th.subject.replace('14 ม.ค.', '21 ม.ค.'), body: 'ตารางหายไป', date: 4 });
const width = sheet.getLastColumn();
vm.runInContext('importReports()', ctx);
assert.strictEqual(sheet.getLastColumn(), width);
assert.strictEqual(logS.grid.length, 4);
assert.strictEqual(logS.grid[3][3], 'อ่านตารางไม่ได้ ตรวจอีเมลนี้หรือใช้ CSV');
vm.runInContext('importReports()', ctx);
assert.strictEqual(logS.grid.length, 4);
// past column Z: a new Sheet has 26 columns; 11 more sessions need columns inserted
for (let d = 1; d <= 11; d++) {
  msgs.push({ id: 'n' + d, subject: fx.th.subject.replace('14 ม.ค. 2570', d + ' ก.พ. 2570'), body: fx.th.body, date: 10 + d });
}
vm.runInContext('importReports()', ctx);
assert.ok(sheet.getMaxColumns() > 26);
assert.strictEqual(sheet.grid[0][27], '2027-02-11');
assert.deepStrictEqual(sheet.grid.slice(1).map(r => r[27]), [1, 1, 1, 0, '-', 1]);
assert.strictEqual(logS.grid.length, 15);
console.log('all tests passed; log rows:');
logS.grid.slice(1).forEach(r => console.log(' ', r.slice(2).join(' | ')));
