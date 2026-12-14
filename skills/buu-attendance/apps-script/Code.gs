/**
 * buu-attendance (optional): fill the roster Sheet from attendance report emails.
 *
 * Bound to the lecturer's own roster Sheet (Extensions > Apps Script).
 * The attendance app has no API, so this script reads the report emails the
 * app sends to the lecturer ("รายงานการเข้าเรียน: ..." or "Attendance report: ...")
 * and writes one column per class session after the column headed การเข้าเรียน.
 * No API key or password is needed or stored.
 *
 * Settings (Project Settings > Script Properties); setup() fills defaults:
 *   TITLE_FILTER   required: text that must appear in the session title, e.g. 99999901 กลุ่ม 1
 *   PRESENT_RULE   any = at least one check counts as present; all = every check held
 *   LOOKBACK_DAYS  how many days of email to look through (default 14)
 *   SHEET_NAME     roster tab name (default รายชื่อ)
 *
 * It never sends mail, never deletes rows and never adds students. Unknown
 * emails and absent students are listed in the tab บันทึกการนำเข้า for the
 * lecturer to check. Running it again is safe: processed emails are skipped,
 * and a re-sent report for the same session replaces that session's column.
 */

var MARKER = 'การเข้าเรียน';
var LOG_SHEET = 'บันทึกการนำเข้า';
var UNREADABLE = 'อ่านตารางไม่ได้ ตรวจอีเมลนี้หรือใช้ CSV';
var DEFAULTS = { TITLE_FILTER: '', PRESENT_RULE: 'any', LOOKBACK_DAYS: '14', SHEET_NAME: 'รายชื่อ' };
var TH_MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
var EN_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
var STUDENT_DOMAIN = 'go.buu.ac.th'; // assumed: student email = student ID @ this domain

// ---------- pure functions (no Google services; tested outside Apps Script)

function pad2_(n) { return (n < 10 ? '0' : '') + n; }

/**
 * Parse one report email. Returns null when it is not an attendance report.
 * When the subject is a report but the body has no table, returns the report with error set.
 */
function parseReport(subject, body) {
  var m = /^(?:รายงานการเข้าเรียน|Attendance report): (.*) \((\d{1,2}) (\S+) (\d{4})\)\s*$/.exec(subject || '');
  if (!m) return null;
  var mon = TH_MON.indexOf(m[3]);
  var year = Number(m[4]);
  if (mon >= 0) { year -= 543; } else { mon = EN_MON.indexOf(m[3]); }
  if (mon < 0) return null;
  var date = year + '-' + pad2_(mon + 1) + '-' + pad2_(Number(m[2]));
  var lines = String(body || '').replace(/\r/g, '').split('\n');
  var time = '';
  var phases = null;
  var rows = [];
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    var t = /^\d{1,2} \S+ \d{4}, (\d{2}:\d{2}) \(/.exec(line);
    if (t && !time) time = t[1];
    if (line.charAt(0) !== '|') continue;
    var cells = line.split('|').slice(1, -1).map(function (c) { return c.trim(); });
    if (cells[0] === '#') { phases = cells.slice(3, -1); continue; }
    if (!/^\d+$/.test(cells[0]) || !phases) continue;
    var times = cells.slice(3, 3 + phases.length);
    var held = phases.length;
    var attended = times.filter(function (x) { return x && x !== '-'; }).length;
    rows.push({ name: cells[1], email: cells[2].toLowerCase(), times: times, attended: attended, held: held });
  }
  var report = { title: m[1], date: date, time: time, phases: phases || [], rows: rows,
                 key: m[1] + ' | ' + date + ' ' + time };
  if (!phases) report.error = 'no-table';
  return report;
}

/**
 * Match a parsed report to the roster.
 * roster: [{ id, status, emails: [lower-case] }] in sheet order.
 * Rows without an ID get ''. Returns values (1, 0, '-' or '') in roster order and lists for the log.
 */
function matchReport(report, roster, rule) {
  var byEmail = {};
  var byId = {};
  roster.forEach(function (r, i) {
    r.emails.forEach(function (e) { if (e) byEmail[e] = i; });
    if (r.id) byId[r.id] = i;
  });
  var seen = {};
  var partial = [];
  var unknown = [];
  report.rows.forEach(function (row) {
    var i = byEmail[row.email];
    if (i === undefined) {
      var at = row.email.split('@');
      if (at[1] === STUDENT_DOMAIN && byId[at[0]] !== undefined && roster[byId[at[0]]].emails.length === 0) {
        i = byId[at[0]];
      }
    }
    if (i === undefined) { unknown.push(row.name + ' <' + row.email + '>'); return; }
    var present = rule === 'all' ? row.attended === row.held : row.attended >= 1;
    if (row.attended < row.held) partial.push(roster[i].id + ' ' + row.attended + '/' + row.held);
    if (present || seen[i] === undefined) seen[i] = present ? 1 : 0;
  });
  var missing = [];
  var values = roster.map(function (r, i) {
    if (!r.id) return '';
    var withdrawn = String(r.status).toUpperCase() === 'W';
    if (seen[i] === 1) return 1;
    if (withdrawn) return '-';
    if (seen[i] === undefined) missing.push(r.id);
    return 0;
  });
  return { values: values, partial: partial, unknown: unknown, missing: missing,
           present: values.filter(function (v) { return v === 1; }).length };
}

/**
 * Choose the attendance column for a session.
 * headers/notes: the cells after the marker column. Returns { index, header }:
 * index is the position in headers to overwrite, or -1 to add a new column.
 */
function chooseColumn(date, key, headers, notes) {
  for (var i = 0; i < notes.length; i++) {
    if (notes[i] === key) return { index: i, header: headers[i] };
  }
  var header = date;
  var n = 1;
  while (headers.indexOf(header) >= 0) { n += 1; header = date + ' (' + n + ')'; }
  return { index: -1, header: header };
}

// ---------- Google services (Sheets, Gmail, triggers)

function onOpen() {
  SpreadsheetApp.getUi().createMenu('การเข้าเรียน')
    .addItem('นำเข้ารายงานจากอีเมลตอนนี้', 'importReports')
    .addItem('ตั้งค่าครั้งแรก (สร้างตัวตั้งเวลา)', 'setup')
    .addToUi();
}

function settings_() {
  var props = PropertiesService.getScriptProperties();
  var out = {};
  Object.keys(DEFAULTS).forEach(function (k) { out[k] = props.getProperty(k) || DEFAULTS[k]; });
  return out;
}

/** Run once by hand: fills default settings and adds an hourly trigger. */
function setup() {
  var props = PropertiesService.getScriptProperties();
  Object.keys(DEFAULTS).forEach(function (k) {
    if (props.getProperty(k) === null) props.setProperty(k, DEFAULTS[k]);
  });
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'importReports') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('importReports').timeBased().everyHours(1).create();
  logSheet_();
}

function logSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(LOG_SHEET);
  if (!sh) {
    sh = ss.insertSheet(LOG_SHEET);
    sh.appendRow(['เวลานำเข้า', 'รหัสอีเมล', 'คาบเรียน', 'คอลัมน์', 'มาเรียน',
                  'เช็คชื่อไม่ครบ', 'อีเมลที่ไม่พบในรายชื่อ', 'รหัสนิสิตที่ไม่มาหรือไม่พบ']);
  }
  return sh;
}

function importReports() {
  var lock = LockService.getDocumentLock();
  if (!lock.tryLock(30000)) return;
  try {
    var cfg = settings_();
    if (!cfg.TITLE_FILTER) throw new Error('ใส่ TITLE_FILTER ใน Script Properties ก่อน เช่น รหัสวิชาและกลุ่ม');
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(cfg.SHEET_NAME);
    if (!sheet) throw new Error('ไม่พบแท็บ ' + cfg.SHEET_NAME);
    var log = logSheet_();
    var done = {};
    log.getDataRange().getValues().slice(1).forEach(function (r) { done[r[1]] = true; });
    var query = 'subject:("รายงานการเข้าเรียน" OR "Attendance report") newer_than:' + Number(cfg.LOOKBACK_DAYS) + 'd';
    var messages = [];
    GmailApp.search(query, 0, 100).forEach(function (th) {
      th.getMessages().forEach(function (msg) { messages.push(msg); });
    });
    messages.sort(function (a, b) { return a.getDate() - b.getDate(); });
    messages.forEach(function (msg) {
      var id = msg.getId();
      if (done[id]) return;
      var report = parseReport(msg.getSubject(), msg.getPlainBody());
      if (!report) return;
      if (cfg.TITLE_FILTER && report.title.indexOf(cfg.TITLE_FILTER) < 0) return;
      if (report.error) {
        log.appendRow([new Date(), id, report.key, UNREADABLE, '', '', '', '']);
        done[id] = true;
        return;
      }
      var result = writeReport_(sheet, report, cfg.PRESENT_RULE);
      log.appendRow([new Date(), id, report.key, result.header, result.present,
                     result.partial.join(', '), result.unknown.join(', '), result.missing.join(', ')]);
      done[id] = true;
    });
  } finally {
    lock.releaseLock();
  }
}

function writeReport_(sheet, report, rule) {
  var lastCol = sheet.getLastColumn();
  var headers = sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0];
  var col = { id: headers.indexOf('รหัสนิสิต'), status: headers.indexOf('สถานะ'),
              email: headers.indexOf('อีเมล'), marker: headers.indexOf(MARKER) };
  if (col.id < 0 || col.email < 0 || col.marker < 0) {
    throw new Error('แถวที่ 1 ต้องมีหัวคอลัมน์ รหัสนิสิต อีเมล และ ' + MARKER);
  }
  var nRows = sheet.getLastRow() - 1;
  if (nRows < 1) throw new Error('ยังไม่มีรายชื่อนิสิต');
  var data = sheet.getRange(2, 1, nRows, lastCol).getDisplayValues();
  var roster = data.map(function (r) {
    return { id: String(r[col.id]).trim(), status: col.status >= 0 ? r[col.status] : '',
             emails: String(r[col.email]).split(/[,\s]+/).map(function (e) { return e.trim().toLowerCase(); })
               .filter(function (e) { return e; }) };
  });
  var first = col.marker + 2; // 1-based column right after the marker
  var width = Math.max(0, lastCol - first + 1);
  var after = width ? sheet.getRange(1, first, 1, width) : null;
  var hs = after ? after.getDisplayValues()[0] : [];
  var ns = after ? after.getNotes()[0] : [];
  var pick = chooseColumn(report.date, report.key, hs, ns);
  var target = pick.index >= 0 ? first + pick.index : first + width;
  var res = matchReport(report, roster, rule);
  var max = sheet.getMaxColumns();
  if (target > max) sheet.insertColumnsAfter(max, target - max); // a new Sheet has only 26 columns (A to Z)
  var head = sheet.getRange(1, target);
  head.setNumberFormat('@').setValue(pick.header).setNote(report.key);
  sheet.getRange(2, target, roster.length, 1).setValues(res.values.map(function (v) { return [v]; }));
  res.header = pick.header;
  return res;
}

if (typeof module !== 'undefined') {
  module.exports = { parseReport: parseReport, matchReport: matchReport, chooseColumn: chooseColumn };
}
