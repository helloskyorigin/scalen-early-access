// Run setupWaitlist once from the editor of the bound, private spreadsheet.
// Approve Google permissions, then copy the generated secret from Script properties
// directly into Vercel. Never share or commit it.
function setupWaitlist() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("Open your Google Sheet, then Extensions > Apps Script.");
  var props = PropertiesService.getScriptProperties();
  props.setProperty("WAITLIST_SHEET_ID", ss.getId());
  if (!props.getProperty("WAITLIST_SECRET")) {
    props.setProperty("WAITLIST_SECRET", Utilities.getUuid().replace(/-/g, "") + Utilities.getUuid().replace(/-/g, ""));
  }
  var sheet = ss.getSheetByName("Waitlist") || ss.insertSheet("Waitlist");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Email", "Joined at"]);
    sheet.setFrozenRows(1);
    sheet.getRange("A1:B1").setFontWeight("bold");
    sheet.setColumnWidth(1, 280);
    sheet.setColumnWidth(2, 180);
    sheet.getRange("A:A").setNumberFormat("@");
    sheet.getRange("B2:B").setNumberFormat("yyyy-mm-dd hh:mm:ss");
  }
  SpreadsheetApp.flush();
  console.log("Waitlist initialized. Open Project Settings > Script properties to copy WAITLIST_SECRET directly into Vercel.");
}

function doPost(e) {
  function response(data) {
    return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
  }
  var lock;
  try {
    var props=PropertiesService.getScriptProperties();
    var secret=props.getProperty("WAITLIST_SECRET");
    var sheetId=props.getProperty("WAITLIST_SHEET_ID");
    var data=JSON.parse(e.postData.contents);
    if(!secret||!sheetId||data.secret!==secret)return response({ok:false});
    var email=typeof data.email==="string"?data.email.trim().toLowerCase():"";
    if(email.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||/^[=+\-@]/.test(email))return response({ok:false});
    lock=LockService.getScriptLock();
    lock.waitLock(10000);
    var ss=SpreadsheetApp.openById(sheetId);
    var sheet=ss.getSheetByName("Waitlist")||ss.insertSheet("Waitlist");
    if(sheet.getLastRow()===0)sheet.appendRow(["Email","Joined at"]);
    var last=sheet.getLastRow();
    if(last>1){
      var match=sheet.getRange(2,1,last-1,1).createTextFinder(email).matchEntireCell(true).matchCase(false).findNext();
      if(match)return response({ok:true,duplicate:true});
    }
    var row=last+1;
    sheet.getRange(row,1).setNumberFormat("@").setValue(email);
    sheet.getRange(row,2).setValue(new Date());
    SpreadsheetApp.flush();
    return response({ok:true,duplicate:false});
  }catch(err){return response({ok:false});}
  finally{if(lock&&lock.hasLock())lock.releaseLock();}
}
