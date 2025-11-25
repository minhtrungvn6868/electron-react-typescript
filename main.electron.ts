import { app, BrowserWindow, Menu } from "electron";
import path from "node:path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  const isDev = !app.isPackaged;
  if (isDev) {
    win.loadURL("http://localhost:5173");
  } else {
    win.loadFile(path.join(__dirname, "index.html"));
  }
  // win.loadFile(path.join(__dirname, "index.html"));
  // win.loadURL("https://www.google.com");

  win.webContents.openDevTools();

  const template = [
    {
      label: "Navigation",
      submenu: [
        {
          label: "Back",
          click: () => win.webContents.goBack()
        },
        {
          label: "Forward",
          click: () => win.webContents.goForward()
        },
        {
          label: "Reload",
          click: () => win.webContents.reload()
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
