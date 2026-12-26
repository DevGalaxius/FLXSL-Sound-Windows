// FLXSL Sound — Discord Rich Presence (IPC local).
//
// Le renderer envoie l'état de lecture au serveur local (POST /api/presence).
// Ce module ouvre le tube nommé du client Discord, fait la poignée de main
// avec l'ID d'application FLXSL Sound, puis pousse un SET_ACTIVITY de type
// « Écoute » : titre, artiste, pochette, bouton Télécharger et barre de
// progression. Reconnexion automatique, zéro dépendance, aucun paquet réseau.

import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";

// ID de l'application Discord « FLXSL Sound » (Developer Portal → Application ID).
// Vide : l'utilisateur colle le sien dans Studio → Discord. Surcharge de test :
// FLXSL_DISCORD_CLIENT_ID.
export const DEFAULT_DISCORD_CLIENT_ID = "";

// Icône de repli quand un titre n'a pas de pochette (aussi affichée en petit
// badge sur la pochette, comme le logo de l'application).
export const APP_ICON_URL = "https://flxsl-sound.pages.dev/assets/img/logo-mark.png";

// Bouton affiché sous l'activité Discord : mène au site de présentation.
export const SITE_URL = "https://flxsl-sound.pages.dev";
const DOWNLOAD_BUTTON_LABEL = "Télécharger";

const OP_HANDSHAKE = 0;
const OP_FRAME = 1;
const OP_CLOSE = 2;
const OP_PING = 3;
const OP_PONG = 4;

// Type d'activité Discord : 0 joue, 2 écoute, 3 regarde, 5 concourt.
const ACTIVITY_LISTENING = 2;

const MAX_FRAME = 64 * 1024;
const CLIENT_ID_RE = /^\d{17,20}$/;
const MIN_SEND_GAP = 1600;
const RETRY_MIN = 4000;
const RETRY_MAX = 30000;
const INVALID_ID_RETRY = 5 * 60_000;
const PING_MS = 30_000;

function safeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// Les champs Discord sont limités en octets UTF-8, pas en caractères.
function clipUtf8(value, maxBytes) {
  const s = String(value ?? "").replace(/\s+/g, " ").trim();
  if (!s) return "";
  if (Buffer.byteLength(s, "utf8") <= maxBytes) return s;
  let out = "";
  let used = 0;
  for (const ch of s) {
    const size = Buffer.byteLength(ch, "utf8");
    if (used + size > maxBytes) break;
    out += ch;
    used += size;
  }
  return out.trim();
}

function httpsUrl(value) {
  const s = String(value ?? "").trim();
  if (!s || s.length > 1500 || !/^https:\/\/[^\s]+$/i.test(s)) return "";
  return s;
}

function cleanPlayback(input) {
  if (!input || typeof input !== "object") return null;
  const title = clipUtf8(input.title, 128);
  if (!title) return null;
  const durationMs = Math.max(0, Math.min(86_400_000, Math.round(Number(input.durationMs) || 0)));
  const positionMs = Math.max(0, Math.min(86_400_000, Math.round(Number(input.positionMs) || 0)));
  return {
    title,
    artist: clipUtf8(input.artist, 128),
    art: httpsUrl(input.art ?? input.artwork),
    live: input.live === true,
    playing: input.playing === true,
    durationMs,
    positionMs: durationMs > 0 ? Math.min(durationMs, positionMs) : positionMs,
    receivedAt: Date.now(),
  };
}

function activityKey(p) {
  if (!p) return "null";
  return JSON.stringify([
    p.title,
    p.artist,
    p.art,
    p.live,
    p.playing,
    Math.round(p.durationMs / 1000),
    p.playing ? Math.round(p.positionMs / 1000) : 0,
  ]);
}

function buildActivity(p) {
  if (!p) return null;
  const activity = { type: ACTIVITY_LISTENING, details: p.title };
  if (p.artist) activity.state = p.artist;
  const assets = { large_image: p.art || APP_ICON_URL, large_text: p.title };
  if (p.art) {
    assets.small_image = APP_ICON_URL;
    assets.small_text = "FLXSL Sound";
  }
  activity.assets = assets;
  if (p.playing) {
    const now = Date.now();
    if (p.durationMs > 0) {
      const pos = Math.min(p.durationMs, Math.max(0, p.positionMs + Math.max(0, now - p.receivedAt)));
      const start = now - pos;
      activity.timestamps = {
        start: Math.floor(start / 1000),
        end: Math.floor((start + p.durationMs) / 1000),
      };
    } else {
      // Direct ou durée inconnue : chronomètre écoulé seulement.
      activity.timestamps = { start: Math.floor((now - Math.max(0, p.positionMs)) / 1000) };
    }
  }
  // Bouton sous l'activité (visible par les autres utilisateurs Discord).
  activity.buttons = [{ label: DOWNLOAD_BUTTON_LABEL, url: SITE_URL }];
  return activity;
}

function readConfig(file) {
  const cfg = { enabled: true, clientId: "" };
  let parsed = null;
  try {
    parsed = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {}
  if (parsed && typeof parsed === "object") {
    if (typeof parsed.enabled === "boolean") cfg.enabled = parsed.enabled;
    if (typeof parsed.clientId === "string" && CLIENT_ID_RE.test(parsed.clientId.trim())) {
      cfg.clientId = parsed.clientId.trim();
    }
  }
  return cfg;
}

function writeConfig(file, cfg) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(cfg, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, file);
}

function pipeCandidates() {
  const override = String(process.env.FLXSL_DISCORD_PIPE || "").trim();
  if (override) return [override];
  if (process.platform === "win32") {
    return Array.from({ length: 10 }, (_, i) => `\\\\?\\pipe\\discord-ipc-${i}`);
  }
  const dirs = [process.env.XDG_RUNTIME_DIR, process.env.TMPDIR, process.env.TMP, process.env.TEMP, "/tmp"].filter(Boolean);
  const out = [];
  for (let i = 0; i < 10; i++) for (const dir of dirs) out.push(path.join(dir, `discord-ipc-${i}`));
  return out;
}

/**
 * Crée le service de présence Discord du processus principal Electron.
 * @param {{ configFile?: string, defaultClientId?: string, log?: (m: string) => void }} options
 */
export function createPresence(options = {}) {
  const file = options.configFile || path.join(process.env.APPDATA || os.homedir(), "FLXSL Sound", "discord.json");
  const defaultClientId = String(options.defaultClientId ?? DEFAULT_DISCORD_CLIENT_ID ?? "").trim();
  const log = typeof options.log === "function" ? options.log : () => {};

  let config = readConfig(file);
  let playback = null;
  let closed = false;

  let socket = null;
  let ready = false;
  let state = "idle";
  let detail = "";

  let frameBuf = Buffer.alloc(0);
  let retryTimer = 0;
  let retryDelay = RETRY_MIN;
  let sendTimer = 0;
  let pingTimer = 0;
  let lastSendAt = 0;
  let sentKey = "\u0000";
  let attemptToken = 0;

  function effectiveClientId() {
    return String(config.clientId || process.env.FLXSL_DISCORD_CLIENT_ID || defaultClientId || "").trim();
  }

  function status() {
    let shown = state;
    if (config.enabled === false) shown = "disabled";
    else if (!CLIENT_ID_RE.test(effectiveClientId())) shown = "missing-id";
    else if (ready) shown = "connected";
    else if (shown === "connected" || shown === "idle") shown = "connecting";
    return {
      ok: true,
      enabled: config.enabled !== false,
      clientId: config.clientId,
      effective: effectiveClientId(),
      connected: ready,
      state: shown,
      detail,
    };
  }

  function writeFrame(op, payload) {
    if (!socket || socket.destroyed || !socket.writable) return false;
    try {
      const json = Buffer.from(JSON.stringify(payload), "utf8");
      if (json.length > MAX_FRAME) return false;
      const head = Buffer.alloc(8);
      head.writeInt32LE(op, 0);
      head.writeUInt32LE(json.length, 4);
      socket.write(Buffer.concat([head, json]));
      return true;
    } catch (e) {
      log(`discord ipc écriture : ${e?.message || e}`);
      return false;
    }
  }

  function sendActivity(activity) {
    return writeFrame(OP_FRAME, {
      cmd: "SET_ACTIVITY",
      args: { pid: process.pid, activity },
      nonce: randomUUID(),
    });
  }

  function scheduleRetry(ms) {
    if (closed) return;
    clearTimeout(retryTimer);
    retryTimer = setTimeout(() => {
      retryTimer = 0;
      if (!closed) connect();
    }, Math.max(500, ms));
    retryTimer.unref?.();
  }

  function scheduleSend(delay = 0) {
    if (closed || !ready || !socket) return;
    clearTimeout(sendTimer);
    const wait = Math.max(delay, lastSendAt + MIN_SEND_GAP - Date.now(), 0);
    sendTimer = setTimeout(flushActivity, wait);
    sendTimer.unref?.();
  }

  function flushActivity() {
    sendTimer = 0;
    if (closed || !ready || !socket) return;
    const key = activityKey(playback);
    if (key === sentKey) return;
    if (sendActivity(buildActivity(playback))) {
      sentKey = key;
      lastSendAt = Date.now();
    }
  }

  function onReady() {
    ready = true;
    state = "connected";
    detail = "";
    retryDelay = RETRY_MIN;
    // Une nouvelle connexion n'a aucune activité : seul un état non nul part.
    sentKey = "null";
    lastSendAt = 0;
    clearInterval(pingTimer);
    pingTimer = setInterval(() => {
      if (socket && ready) writeFrame(OP_PING, { nonce: randomUUID() });
    }, PING_MS);
    pingTimer.unref?.();
    scheduleSend(0);
  }

  function dropSocket() {
    const old = socket;
    socket = null;
    ready = false;
    frameBuf = Buffer.alloc(0);
    clearTimeout(sendTimer);
    sendTimer = 0;
    clearInterval(pingTimer);
    pingTimer = 0;
    if (old) {
      try {
        old.removeAllListeners();
        old.destroy();
      } catch {}
    }
  }

  function markInvalidId() {
    detail = "ID d'application refusé par Discord";
    state = "invalid-id";
    dropSocket();
    scheduleRetry(INVALID_ID_RETRY);
  }

  function handleFrame(op, body) {
    if (op === OP_PING) {
      writeFrame(OP_PONG, safeJson(body) || {});
      return;
    }
    if (op === OP_PONG) return;
    if (op === OP_CLOSE) {
      const j = safeJson(body);
      if (j && Number(j.code) === 4000) {
        markInvalidId();
        return;
      }
      dropSocket();
      if (!closed) {
        state = "connecting";
        scheduleRetry(retryDelay);
      }
      return;
    }
    if (op !== OP_FRAME) return;
    const j = safeJson(body);
    if (!j) return;
    if (j.cmd === "DISPATCH" && j.evt === "READY") {
      onReady();
      return;
    }
    if (j.evt === "ERROR") {
      const code = Number(j.data?.code);
      if (code === 4000) {
        markInvalidId();
      } else {
        detail = String(j.data?.message || "erreur Discord");
        log(`discord rpc : ${code} ${detail}`);
      }
    }
  }

  function onData(chunk) {
    frameBuf = frameBuf.length ? Buffer.concat([frameBuf, chunk]) : chunk;
    while (frameBuf.length >= 8) {
      const op = frameBuf.readInt32LE(0);
      const len = frameBuf.readUInt32LE(4);
      if (len > MAX_FRAME) {
        log("discord ipc : trame trop grande");
        dropSocket();
        scheduleRetry(retryDelay);
        return;
      }
      if (frameBuf.length < 8 + len) break;
      const body = frameBuf.subarray(8, 8 + len).toString("utf8");
      frameBuf = frameBuf.subarray(8 + len);
      handleFrame(op, body);
      if (!socket) return;
    }
  }

  function attachSocket(sock, token) {
    if (closed || token !== attemptToken) {
      try {
        sock.destroy();
      } catch {}
      return;
    }
    socket = sock;
    ready = false;
    frameBuf = Buffer.alloc(0);
    state = "connecting";
    detail = "";
    sock.on("data", (chunk) => {
      if (socket === sock) onData(chunk);
    });
    sock.on("error", (e) => {
      if (socket === sock) log(`discord ipc : ${e?.message || e}`);
    });
    sock.on("close", () => {
      if (socket !== sock) return;
      socket = null;
      ready = false;
      frameBuf = Buffer.alloc(0);
      clearInterval(pingTimer);
      pingTimer = 0;
      clearTimeout(sendTimer);
      sendTimer = 0;
      if (closed) return;
      state = "connecting";
      retryDelay = Math.min(RETRY_MAX, Math.round(retryDelay * 1.6));
      scheduleRetry(retryDelay);
    });
    writeFrame(OP_HANDSHAKE, { v: 1, client_id: effectiveClientId() });
  }

  function connect() {
    if (closed) return;
    if (config.enabled === false || !CLIENT_ID_RE.test(effectiveClientId())) return;
    clearTimeout(retryTimer);
    retryTimer = 0;
    if (socket) return;
    const token = ++attemptToken;
    const pipes = pipeCandidates();
    state = "connecting";
    detail = "";

    const attempt = (index) => {
      if (closed || token !== attemptToken) return;
      if (index >= pipes.length) {
        state = "no-discord";
        detail = "";
        scheduleRetry(retryDelay);
        return;
      }
      const candidate = pipes[index];
      let settled = false;
      const sock = net.createConnection(candidate);
      const timer = setTimeout(() => fail(), 1200);
      timer.unref?.();
      const fail = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try {
          sock.destroy();
        } catch {}
        attempt(index + 1);
      };
      sock.once("connect", () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        sock.removeListener("error", fail);
        attachSocket(sock, token);
      });
      sock.once("error", fail);
    };
    attempt(0);
  }

  function teardownSocket() {
    attemptToken++;
    clearTimeout(retryTimer);
    retryTimer = 0;
    dropSocket();
  }

  // Coupe proprement puis repart de zéro : ID changé, activation, ou réglage
  // devenu invalide. L'état lu par status() suit toujours la connexion réelle.
  function applyConfig() {
    teardownSocket();
    sentKey = "\u0000";
    lastSendAt = 0;
    detail = "";
    if (config.enabled === false) {
      state = "disabled";
      return;
    }
    if (!CLIENT_ID_RE.test(effectiveClientId())) {
      state = "missing-id";
      return;
    }
    retryDelay = RETRY_MIN;
    connect();
  }

  function configure(patch = {}) {
    const next = { ...config };
    if (typeof patch.enabled === "boolean") next.enabled = patch.enabled;
    if (patch.clientId !== undefined) {
      const id = String(patch.clientId ?? "").trim();
      if (id && !CLIENT_ID_RE.test(id)) {
        return { ok: false, error: "ID d'application Discord invalide (17 à 20 chiffres)." };
      }
      next.clientId = id;
    }
    const idChanged = next.clientId !== config.clientId;
    const enabledChanged = next.enabled !== config.enabled;
    config = next;
    try {
      writeConfig(file, config);
    } catch (e) {
      log(`discord.json : ${e?.message || e}`);
      detail = "Réglage non enregistré";
    }
    if (idChanged || enabledChanged || config.enabled === false || !CLIENT_ID_RE.test(effectiveClientId())) {
      applyConfig();
      return status();
    }
    // Même réglage : on ne coupe pas une connexion vivante (un simple clic sur
    // « Appliquer » ne doit pas faire clignoter le statut). Sans connexion ni
    // minuteur en attente, on retente.
    if (!socket && !retryTimer) applyConfig();
    return status();
  }

  function updatePlayback(raw) {
    playback = cleanPlayback(raw);
    if (closed) return;
    if (!socket && !retryTimer) connect();
    if (ready) scheduleSend(0);
  }

  function dispose() {
    if (closed) return;
    closed = true;
    const sock = socket;
    const canSend = !!sock && ready && !sock.destroyed && sock.writable;
    if (canSend) {
      try {
        sendActivity(null);
        sock.end();
      } catch {}
    }
    teardownSocket();
    socket = null;
    ready = false;
    state = "idle";
  }

  // Démarre la connexion dès le lancement de l'application si un ID est présent.
  if (config.enabled === false) state = "disabled";
  else if (!CLIENT_ID_RE.test(effectiveClientId())) state = "missing-id";
  else connect();

  return { status, configure, updatePlayback, dispose };
}
