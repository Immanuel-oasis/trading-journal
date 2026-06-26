const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
try {
    require('electron-reloader')(module);
} catch (e) {} 

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });


  mainWindow.loadURL('http://localhost:4200');

  Menu.setApplicationMenu(null);

  // mainWindow.webContents.openDevTools();

  // mainWindow.loadFile(path.join(__dirname, 'dist/trading-journal/browser/index.html'));

  mainWindow.on('closed', function () {
    mainWindow = null;
  });
}

app.on('ready', createWindow);

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', function () {
  if (mainWindow === null) createWindow();
});