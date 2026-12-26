import { app, BrowserWindow, Menu, dialog, shell, screen } from "electron";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startServer } from "./server.mjs";
import { createPresence } from "./presence.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Port fixe : localStorage est lié à l'origine (127.0.0.1:port). Un port
// aléatoire ferait disparaître playlists, favoris et couvertures au redémarrage.
// Les ports suivants ne servent qu'au dépannage si le port principal est occupé
// par une autre application : mieux vaut démarrer que refuser la session.
// FLXSL_PORTS (liste séparée par des virgules) force une autre plage, pour un
// diagnostic ou deux instances côte à côte.
function configuredPorts() {
  const raw = String(process.env.FLXSL_PORTS || "")
    .split(/[,\s]+/)
    .map(Number)
    .filter((n) => Number.isInteger(n) && n >= 1024 && n <= 65535);
  return raw.length ? raw : [47821, 47822, 47823, 47824];
}

const APP_PORTS = configuredPorts();

app.setName("FLXSL Sound");
app.setAppUserModelId("com.flxsl.sound");
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");

let win = null;
let srv = null;
let presence = null;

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

// Une fenêtre enregistrée sur un ancien écran peut se retrouver hors zone
// visible : on la ramène toujours dans le bureau, avec sa barre de titre.
function fitBounds(saved) {
  const width0 = Math.max(980, Number(saved?.width) || 1600);
  const height0 = Math.max(640, Number(saved?.height) || 1000);
  const cx = Number(saved?.x);
  const cy = Number(saved?.y);
  const display =
    Number.isFinite(cx) && Number.isFinite(cy)
      ? screen.getDisplayNearestPoint({
          x: Math.round(cx + width0 / 2),
          y: Math.round(cy + height0 / 2),
        })
      : screen.getPrimaryDisplay();
  const wa = (display || screen.getPrimaryDisplay()).workArea;
  const width = Math.min(width0, wa.width);
  const height = Math.min(height0, wa.height);
  let x = Number.isFinite(cx) ? cx : wa.x + Math.round((wa.width - width) / 2);
  let y = Number.isFinite(cy) ? cy : wa.y + Math.round((wa.height - height) / 2);
  x = Math.min(Math.max(x, wa.x - width + 200), wa.x + wa.width - 200);
  y = Math.min(Math.max(y, wa.y), wa.y + wa.height - 120);
  return { x, y, width, height };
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

async function startLocalServer(webDir, stateFile, presenceService) {
  let lastError = null;
  for (const port of APP_PORTS) {
    if (await probeFlxsl(port)) {
      log(`serveur existant réutilisé sur ${port}`);
      return { server: null, port, url: `http://127.0.0.1:${port}/` };
    }
    try {
      const started = await startServer({ port, webDir, stateFile, presence: presenceService });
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
    const stateFile = path.join(app.getPath("userData"), "state.json");
    presence = createPresence({
      configFile: path.join(app.getPath("userData"), "discord.json"),
      log,
    });
    try {
      srv = await startLocalServer(webDir, stateFile, presence);
    } catch (e) {
      log(`démarrage impossible : ${e?.message || e}`);
      showStartupError(e);
      app.quit();
      return;
    }

    const bounds = fitBounds(readBounds());
    win = new BrowserWindow({
      width: bounds.width,
      height: bounds.height,
      x: bounds.x,
      y: bounds.y,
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

    win.once("ready-to-show", () => {
      win.show();
      saveBounds();
    });
    // Si le rendu tarde ou échoue, la fenêtre s'affiche quand même : jamais
    // un processus vivant sans aucune fenêtre visible.
    setTimeout(() => {
      if (win && !win.isDestroyed() && !win.isVisible()) win.show();
    }, 5000).unref?.();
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
    win.webContents.on("did-fail-load", (_event, code, desc) => {
      log(`chargement échoué : ${code} ${desc}`);
    });

    await win.loadURL(srv.url);
  });

  app.on("window-all-closed", () => app.quit());
  app.on("before-quit", () => {
    try {
      presence?.dispose();
    } catch {}
    if (srv?.server) srv.server.close();
  });
}

process.on("uncaughtException", (e) => {
  log(`exception non gérée : ${e?.stack || e?.message || e}`);
});
process.on("unhandledRejection", (e) => {
  log(`promesse rejetée : ${e?.stack || e?.message || e}`);
});
