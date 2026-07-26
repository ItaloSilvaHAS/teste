const { app, BrowserWindow, session, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    frame: false,
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#dee1e6',
      symbolColor: '#5f6368',
      height: 36
    },
    icon: path.join(__dirname, 'Assets/faviconn.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webviewTag: true
    }
  });

  Menu.setApplicationMenu(null);

  // Bloqueador de anúncios simples (domínios comuns)
  const adBlockList = ["doubleclick.net", "googlesyndication.com", "adnxs.com", "popads.net"];
  session.defaultSession.webRequest.onBeforeRequest((details, callback) => {
    const shouldBlock = adBlockList.some(domain => details.url.includes(domain));
    callback({ cancel: shouldBlock });
  });

  win.loadFile(path.join(__dirname, 'public/index.html'));

  console.log("🌐 Navegador Flow iniciado com sucesso.");
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
