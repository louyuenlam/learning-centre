const SHEET_NAME = 'Backups';
const KEEP = 30; // 保留最近 30 次備份

function doPost(e) {
  const p = JSON.parse(e.postData.contents);
  if (p.token !== token_()) return out_({ ok: false, error: 'token' });
  const sh = sheet_();
  const data = String(p.data || '');
  const chunks = [];
  for (let i = 0; i < data.length; i += 45000) chunks.push(data.slice(i, i + 45000));
  sh.appendRow([new Date(), p.device || '', data.length].concat(chunks));
  const extra = sh.getLastRow() - 1 - KEEP;
  if (extra > 0) sh.deleteRows(2, extra);
  return out_({ ok: true });
}

function doGet(e) {
  if ((e.parameter || {}).token !== token_()) return out_({ ok: false, error: 'token' });
  const sh = sheet_();
  const n = sh.getLastRow();
  if (n < 2) return out_({ ok: true, data: null });
  const row = sh.getRange(n, 1, 1, sh.getLastColumn()).getValues()[0];
  return out_({ ok: true, at: row[0], device: row[1], data: row.slice(3).filter(String).join('') });
}

function token_() { return PropertiesService.getScriptProperties().getProperty('TOKEN'); }
function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); sh.appendRow(['時間', '裝置', '大小', '資料']); }
  return sh;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
