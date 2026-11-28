/**
 * AI利用アンケート（宝島ムック・北野93期）の受け口。
 * 回答 → スプレッドシート、録音 → Googleドライブのフォルダ。
 * 下の2つのIDを自分のものに書き換えて使います（このリポジトリには入れていません）。
 */
var SHEET_ID  = 'ここにスプレッドシートのID';
var FOLDER_ID = 'ここに録音フォルダのID';
var SHEET_NAME = '回答';
var MAX_AUDIO_BYTES = 9 * 1024 * 1024;

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function clean_(v, max) {
  var s = (v === null || v === undefined) ? '' : String(v);
  s = s.slice(0, max || 500);
  // 数式として解釈されないようにする
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function doGet() {
  return out_({ ok: true, message: 'alive' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse(e.postData.contents);
    if (d.website) return out_({ ok: true });               // 入力欄のわな（ボット対策）

    var fileUrl = '';
    if (d.audio && d.audio.base64) {
      var bytes = Utilities.base64Decode(d.audio.base64);
      if (bytes.length > MAX_AUDIO_BYTES) throw new Error('audio too large');
      var stamp = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyyMMdd-HHmmss');
      var ext = (String(d.audio.name || '').match(/\.([A-Za-z0-9]{1,5})$/) || [, 'webm'])[1];
      var blob = Utilities.newBlob(bytes, String(d.audio.mime || 'audio/webm').split(';')[0], (d.test ? 'TEST_' : '') + stamp + '.' + ext);
      var file = DriveApp.getFolderById(FOLDER_ID).createFile(blob);
      fileUrl = file.getUrl();
    }

    var ai = (d.ai && d.ai.join) ? d.ai.join('、') : '';
    var sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
    sh.appendRow([
      Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy/MM/dd HH:mm:ss'),
      clean_(d.name, 60),
      clean_(ai, 200),
      clean_(d.otherAi, 80),
      clean_(d.freq, 40),
      clean_(d.plan, 60),
      clean_(d.med, 40),
      clean_(d.free, 2000),
      fileUrl,
      Number(d.audioSec) || '',
      d.test ? 'テスト' : ''
    ]);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}
