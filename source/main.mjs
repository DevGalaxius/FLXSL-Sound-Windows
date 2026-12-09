import { app, BrowserWindow, Menu, dialog, shell } from "electron";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startServer } from "./server.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Port fixe : localStorage est lié à l'origine (127.0.0.1:port). Un port
// aléatoire ferait disparaître playlists, favoris et couvertures au redémarrage.
// Les ports suivants ne servent qu'au dépannage si le port principal est occupé
// par une autre application : mieux vaut démarrer que refuser la session.
const APP_PORTS = [47821, 47822, 47823, 47824];

app.setName("FLXSL Sound");
app.setAppUserModelId("com.flxsl.sound");
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");

let win = null;
let srv = null;

function logFile() {
  return path.join(app.getPath("userData"), "flxsl-sound.log");
}

function log(message) {
  try {
    const file = logFile();
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, `[${new Date().toISOString()}] ${message}\n`, "utf8");
  } catch {}
}

function boundsFile() {
  return path.join(app.getPath("userData"), "window.json");
}

function readBounds() {
  try {
    const b = JSON.parse(fs.readFileSync(boundsFile(), "utf8"));
    if (b && Number(b.width) > 900 && Number(b.height) > 600) return b;
  } catch {}
  return null;
}

function saveBounds() {
  if (!win || win.isDestroyed() || win.isMaximized()) return;
  try {
    fs.writeFileSync(boundsFile(), JSON.stringify(win.getBounds()));
  } catch {}
}

// Un serveur FLXSL déjà présent (instance bloquée, relance rapide) est
// réutilisé au lieu d'être traité comme un conflit de port.
async function probeFlxsl(port) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 700);
  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/health`, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!r.ok) return false;
    const j = await r.json();
    return j && j.app === "FLXSL Sound";
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function startLocalServer(webDir) {
  let lastError = null;
  for (const port of APP_PORTS) {
    if (await probeFlxsl(port)) {
      log(`serveur existant réutilisé sur ${port}`);
      return { server: null, port, url: `http://127.0.0.1:${port}/` };
    }
    try {
      const started = await startServer({ port, webDir });
      log(`serveur démarré sur ${started.port}`);
      return started;
    } catch (e) {
      lastError = e;
      log(`échec du port ${port} : ${e?.code || ""} ${e?.message || e}`);
      // Un port occupé par un autre programme justifie d'essayer le suivant.
      // Toute autre erreur (droits, disque, code) arrête la boucle.
      if (e?.code !== "EADDRINUSE") break;
    }
  }
  throw lastError || new Error("serveur local indisponible");
}

function showStartupError(error) {
  const journal = logFile();
  const choice = dialog.showMessageBoxSync({
    type: "error",
    title: "FLXSL Sound",
    message: "FLXSL Sound n'a pas pu démarrer.",
    detail:
      "Le serveur local n'a pas pu s'ouvrir.\n\n" +
      `Détail : ${error?.message || error}\n\n` +
      `Journal : ${journal}`,
    buttons: ["Ouvrir le journal", "Quitter"],
    defaultId: 0,
    cancelId: 1,
    noLink: true,
  });
  if (choice === 0) shell.openPath(journal);
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  });

  app.whenReady().then(async () => {
    Menu.setApplicationMenu(null);
    const webDir = path.join(app.getAppPath(), "web");
    try {
      srv = await startLocalServer(webDir);
    } catch (e) {
      log(`démarrage impossible : ${e?.message || e}`);
      showStartupError(e);
      app.quit();
      return;
    }

    const saved = readBounds();
    win = new BrowserWindow({
      width: saved?.width || 1600,
      height: saved?.height || 1000,
      x: saved?.x,
      y: saved?.y,
      minWidth: 980,
      minHeight: 640,
      backgroundColor: "#000000",
      title: "FLXSL Sound",
      icon: path.join(app.getAppPath(), "icon.ico"),
      autoHideMenuBar: true,
      show: false,
      webPreferences: {
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        backgroundThrottling: false,
      },
    });

    win.once("ready-to-show", () => win.show());
    win.on("resize", saveBounds);
    win.on("move", saveBounds);
    win.on("close", saveBounds);
    win.on("closed", () => {
      win = null;
    });

    win.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:/i.test(url)) shell.openExternal(url);
      return { action: "deny" };
    });
    win.webContents.on("will-navigate", (event, url) => {
      if (srv && !url.startsWith(srv.url)) {
        event.preventDefault();
        if (/^https?:/i.test(url)) shell.openExternal(url);
      }
    });
    win.webContents.on("render-process-gone", (_event, details) => {
      log(`processus de rendu arrêté : ${details?.reason || "inconnu"}`);
    });

    await win.loadURL(srv.url);
  });

  app.on("window-all-closed", () => app.quit());
  app.on("before-quit", () => {
    if (srv?.server) srv.server.close();
  });
}

process.on("uncaughtException", (e) => {
  log(`exception non gérée : ${e?.stack || e?.message || e}`);
});
process.on("unhandledRejection", (e) => {
  log(`promesse rejetée : ${e?.stack || e?.message || e}`);
});
