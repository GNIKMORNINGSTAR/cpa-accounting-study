'use strict';
const {contextBridge, ipcRenderer} = require('electron');

if (process.isMainFrame && location.href === 'study://app/index.html') {
  let reply;
  contextBridge.exposeInMainWorld('StudyWindows', {
    onReply(fn) { if (typeof fn === 'function') reply = fn; },
    async postMessage(message) {
      const id = message?.id;
      if (!Number.isSafeInteger(id) || id < 0) return;
      let result;
      try { result = await ipcRenderer.invoke('study:request', message); }
      catch { result = {ok:false, value:''}; }
      reply?.(id, result.ok, result.value);
    }
  });
}
