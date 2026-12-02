// Paste into the Apps Script editor of your private Google Sheet.
// Set WAITLIST_SECRET and WAITLIST_SHEET_ID in Project Settings > Script properties.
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
