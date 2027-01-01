'use strict';
const {app, BrowserWindow, Menu, protocol, session, ipcMain, dialog, shell, safeStorage, nativeTheme} = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const policy = require('./policy.cjs');

const root = path.join(__dirname, 'web');
const appId = 'GNIKMORNINGSTAR.StudySpace';
app.setAppUserModelId(appId);
const profileRoot = !app.isPackaged && process.env.STUDY_SMOKE_PROFILE
  ? process.env.STUDY_SMOKE_PROFILE : app.getPath('appData');
app.setPath('userData', path.join(profileRoot, appId));
protocol.registerSchemesAsPrivileged([{scheme:'study', privileges:{
  standard:true, secure:true, supportFetchAPI:true, corsEnabled:true
}}]);
app.enableSandbox();

async function reply(win, store, message) {
  if (!Number.isSafeInteger(message?.id) || message.id < 0) throw Error('Invalid request');
  if (message.op === 'export') {
    const {name, ext, bytes} = policy.exportFile(message);
    const result = await dialog.showSaveDialog(win, {
      title:'保存学习资料', defaultPath:path.join(app.getPath('downloads'), name),
      filters:[{name:ext === 'docx' ? 'Word 文档' : '学习记录备份', extensions:[ext]}]
    });
    if (result.canceled || path.extname(result.filePath).toLowerCase() !== '.' + ext) throw Error('Cancelled');
    await fs.writeFile(result.filePath, bytes);
    return '';
  }
  if (message.op === 'open') {
    const url = policy.external(message.value);
    if (!url) throw Error('Invalid link');
    const {response} = await dialog.showMessageBox(win, {
      type:'question', message:'在默认浏览器中打开参考资料？', detail:url,
      buttons:['取消','打开'], defaultId:0, cancelId:0
    });
    if (response !== 1) throw Error('Cancelled');
    await shell.openExternal(url);
    return '';
  }
  return store(message.op, message.value);
}

async function start() {
  const local = session.defaultSession;
  local.setPermissionCheckHandler(() => false);
  local.setPermissionRequestHandler((_wc, _permission, done) => done(false));
  local.on('will-download', event => event.preventDefault());
  local.webRequest.onBeforeRequest((request, done) => {
    done({cancel:!policy.permitted(request.url, request.method)});
  });
  local.protocol.handle('study', async request => {
    try {
      const f = policy.localResource(request.url);
      if (request.method === 'GET' && f) {
        const bytes = await fs.readFile(path.join(root, f.name));
        return new Response(bytes, {headers:{
          'Content-Type':f.type, 'X-Content-Type-Options':'nosniff',
          'Content-Security-Policy':policy.csp, 'Cache-Control':'no-store'
        }});
      }
    } catch { /* no path or network detail in the response */ }
    return new Response(null,{status:404});
  });
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width:1152, height:850, minWidth:420, minHeight:600, title:'学无止境',
    icon:path.join(root,'icon-192.png'), show:false, backgroundColor:nativeTheme.shouldUseDarkColors?'#101010':'#fafafa',
    webPreferences:{preload:path.join(__dirname,'preload.cjs'), sandbox:true, contextIsolation:true,
      nodeIntegration:false, devTools:!app.isPackaged, spellcheck:false, webSecurity:true, webviewTag:false}
  });
  const wc = win.webContents;
  const store = policy.vault(app.getPath('userData'), safeStorage);
  wc.on('will-navigate', event => event.preventDefault());
  wc.on('will-attach-webview', event => event.preventDefault());
  wc.setWindowOpenHandler(() => ({action:'deny'}));
  wc.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    if (input.alt && input.key === 'ArrowLeft') {
      event.preventDefault();
      void wc.executeJavaScript('window.StudyNativeBack?.()').catch(() => {});
    }
    if (input.control && ['+','=','-','0'].includes(input.key)) {
      event.preventDefault();
      const step = input.key === '-' ? -0.5 : 0.5;
      wc.setZoomLevel(input.key === '0' ? 0 : Math.max(-2, Math.min(4,wc.getZoomLevel()+step)));
    }
  });
  ipcMain.handle('study:request', async (event, msg) => {
    try {
      if (event.sender === wc && event.senderFrame === wc.mainFrame && wc.getURL() === policy.entry) {
        return {ok:true, value:await reply(win, store, msg)};
      }
    } catch { /* do not return errors that could contain paths or a sync code */ }
    return {ok:false,value:''};
  });
  app.on('second-instance', () => {
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  });
  win.once('ready-to-show', () => win.show());
  await win.loadURL(policy.entry);
}
if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(start).catch(() => {
  dialog.showErrorBox('学无止境', '无法读取应用资源，请重新安装完整客户端。学习记录保留在原位置。');
  app.quit();
});
app.on('window-all-closed', () => app.quit());
