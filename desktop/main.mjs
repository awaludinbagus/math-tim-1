import path from "node:path";
import { fileURLToPath } from "node:url";
import { app, BrowserWindow, Menu, dialog, session } from "electron";
import { startAppServer } from "../server/app-server.js";

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const iconPath = path.join(rootDirectory, "src", "assets", "icon-512.png");
const isDevelopment = !app.isPackaged;
const isSmokeTest = process.argv.includes("--smoke-test");

let mainWindow = null;
let appServer = null;
let startupPromise = null;

app.setAppUserModelId("com.awaludinbagus.takarir");
Menu.setApplicationMenu(null);

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });

  app.whenReady().then(async () => {
    session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) => {
      callback(false);
    });
    session.defaultSession.setPermissionCheckHandler(() => false);

    try {
      startupPromise ??= startAppServer({ rootDirectory, host: "127.0.0.1", port: 0 });
      appServer = await startupPromise;
      if (isSmokeTest) {
        const response = await fetch(appServer.url);
        const html = await response.text();
        if (!response.ok || !html.includes("Takarir")) {
          throw new Error("Smoke test desktop gagal memuat halaman Takarir.");
        }
        console.log("Smoke test desktop lulus.");
        app.quit();
        return;
      }
      createWindow();
    } catch (error) {
      if (isSmokeTest) {
        console.error(error);
        app.exit(1);
        return;
      }
      dialog.showErrorBox(
        "Takarir tidak dapat dimulai",
        error instanceof Error ? error.message : String(error),
      );
      app.quit();
    }
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0 && appServer) createWindow();
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });

  app.on("will-quit", () => {
    if (appServer?.server.listening) {
      appServer.server.close();
    }
  });
}

function createWindow(relativeUrl = "/", options = {}) {
  const window = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 960,
    minHeight: 640,
    show: false,
    backgroundColor: "#171a13",
    icon: iconPath,
    title: "Takarir — Arsip Pertidaksamaan",
    autoHideMenuBar: true,
    ...options,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
      devTools: isDevelopment,
    },
  });

  window.once("ready-to-show", () => window.show());
  window.on("closed", () => {
    if (mainWindow === window) mainWindow = null;
  });

  const appOrigin = new URL(appServer.url).origin;
  window.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const target = new URL(url);
      if (target.origin === appOrigin) {
        createWindow(`${target.pathname}${target.search}${target.hash}`, {
          parent: mainWindow ?? undefined,
        });
      }
    } catch {
      // Tautan yang tidak valid diabaikan.
    }
    return { action: "deny" };
  });

  window.webContents.on("will-navigate", (event, url) => {
    if (new URL(url).origin !== appOrigin) event.preventDefault();
  });

  const targetUrl = new URL(relativeUrl, appServer.url);
  window.loadURL(targetUrl.href);
  if (!options.parent) mainWindow = window;
  return window;
}
