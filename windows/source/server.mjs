// FLXSL Sound — local backend (thin proxy).
// The SoundCloud v2 API has no CORS, so the desktop app tunnels through here.
// Normalization lives in web/api.js and is shared with the Android shell.

import http from "node:http";
import https from "node:https";
import tls from "node:tls";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { pipeline } from "node:stream/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const WEB = path.join(ROOT, "web");
const PORT = Number(process.env.PORT || 7788);

// La version vient du package.json embarqué : un seul endroit à mettre à jour.
const APP_VERSION = (() => {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8")).version || "";
  } catch {
    return "";
  }
})();
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";

// API publiques sans en-tête CORS : le poste sert de relais JSON.
const PROXY_HOSTS = new Set(["ccmixter.org", "www.ccmixter.org"]);

function proxyText(target, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 4) return reject(new Error("trop de redirections"));
    const u = new URL(target);
    if (u.protocol !== "https:") return reject(new Error("https requis"));
    const req = tls.connect({ host: u.hostname, port: 443, servername: u.hostname }, () => {
      req.write(
        `GET ${u.pathname}${u.search} HTTP/1.0\r\n` +
          `Host: ${u.hostname}\r\n` +
          `User-Agent: ${UA}\r\n` +
          `Accept: application/json, text/plain, */*\r\n` +
          `Accept-Encoding: identity\r\n` +
          `Connection: close\r\n\r\n`
      );
    });
    let buf = Buffer.alloc(0);
    req.on("data", (c) => {
      buf = Buffer.concat([buf, c]);
      if (buf.length > 8 * 1024 * 1024) {
        req.destroy();
        reject(new Error("réponse trop volumineuse"));
      }
    });
    req.on("error", reject);
    req.on("end", () => {
      const text = buf.toString("utf8");
      const cut = text.indexOf("\r\n\r\n");
      if (cut < 0) return reject(new Error("réponse HTTP invalide"));
      const head = text.slice(0, cut);
      const body = text.slice(cut + 4);
      const status = Number((head.match(/^HTTP\/\d\.\d\s+(\d+)/) || [])[1] || 0);
      if (status >= 300 && status < 400) {
        const loc = (head.match(/^location:\s*(.+)$/im) || [])[1];
        if (!loc) return reject(new Error("redirection sans cible"));
        return proxyText(new URL(loc.trim(), u).toString(), redirects + 1).then(resolve, reject);
      }
      if (status >= 400) return reject(new Error("HTTP " + status));
      // ccMixter duplique le JSON dans l'en-tête X-JSON : le corps peut être vide.
      const out = body.trim() ? body : (head.match(/^x-json:\s*(.+)$/im) || [])[1];
      if (!out) return reject(new Error("corps vide"));
      resolve(out.trim());
    });
    req.setTimeout(20000, () => req.destroy(new Error("délai réseau dépassé")));
  });
}

// ccMixter refuse les fichiers sans Referer. Le relais local le fournit et
// laisse passer les requêtes Range pour que la lecture et la seek restent fluides.
function serveCcAudio(req, res, target) {
  return new Promise((resolve) => {
    const u = new URL(target);
    const headers = {
      "user-agent": UA,
      accept: "*/*",
      referer: "https://ccmixter.org/",
    };
    if (req.headers.range) headers.range = req.headers.range;
    const up = https.request(
      { hostname: u.hostname, path: u.pathname + u.search, method: "GET", headers },
      (r) => {
        res.writeHead(r.statusCode || 502, {
          "content-type": r.headers["content-type"] || "audio/mpeg",
          "content-length": r.headers["content-length"] || "",
          "accept-ranges": r.headers["accept-ranges"] || "bytes",
          "content-range": r.headers["content-range"] || "",
          "cache-control": "no-store",
        });
        pipeline(r, res).catch(() => {}).finally(resolve);
      }
    );
    up.setTimeout(20000, () => up.destroy(new Error("délai réseau dépassé")));
    up.on("error", () => {
      if (!res.headersSent) {
        res.writeHead(502, { "content-type": "application/json" }).end(JSON.stringify({ error: "flux ccMixter indisponible" }));
      }
      resolve();
    });
    up.end();
  });
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

// ---------------------------------------------------------------- client id

let clientId = null;
let clientIdAt = 0;
const CLIENT_ID_TTL = 6 * 60 * 60_000;

async function discoverClientId(force = false) {
  if (!force && clientId && Date.now() - clientIdAt < CLIENT_ID_TTL) return clientId;
  const html = await (await fetch("https://soundcloud.com/", { headers: { "user-agent": UA } })).text();
  const scripts = [...html.matchAll(/src="(https:\/\/a-v2\.sndcdn\.com\/assets\/[^"]+\.js)"/g)].map((m) => m[1]);
  for (const src of scripts.slice(0, 40)) {
    let js;
    try {
      js = await (await fetch(src, { headers: { "user-agent": UA } })).text();
    } catch {
      continue;
    }
    const m = js.match(/client_id:"([A-Za-z0-9]{20,})"/) || js.match(/client_id="([A-Za-z0-9]{20,})"/);
    if (m) {
      clientId = m[1];
      clientIdAt = Date.now();
      return clientId;
    }
  }
  throw new Error("client_id introuvable");
}

const ALLOWED = /^\/(search\/(tracks|users|playlists)|tracks\/\d+|users\/\d+(\/tracks)?|playlists\/\d+)$/;

async function api(pathname, params = {}, retried = false) {
  if (!ALLOWED.test(pathname)) throw new Error("chemin refusé");
  const id = await discoverClientId(retried);
  const url = new URL("https://api-v2.soundcloud.com" + pathname);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  }
  url.searchParams.set("client_id", id);
  const res = await fetch(url, { headers: { "user-agent": UA, accept: "application/json" } });
  if (res.status === 401 || res.status === 403) {
    if (retried) throw new Error("API refusée " + res.status);
    return api(pathname, params, true);
  }
  if (!res.ok) throw new Error("API " + res.status);
  return res.json();
}

const cache = new Map();
async function cached(key, ttl, fn) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < ttl) return hit.value;
  const value = await fn();
  cache.set(key, { at: Date.now(), value });
  if (cache.size > 600) {
    const oldest = [...cache.entries()].sort((a, b) => a[1].at - b[1].at).slice(0, 200);
    for (const [k] of oldest) cache.delete(k);
  }
  return value;
}

async function resolveStream(id) {
  const t = await api(`/tracks/${id}`);
  const transcodings = t.media?.transcodings || [];
  const isClear = (x) =>
    x.format?.protocol === "hls" || x.format?.protocol === "progressive";
  const hlsTr = transcodings.find((x) => x.format?.protocol === "hls");
  const progTr = transcodings.find((x) => x.format?.protocol === "progressive");
  const cid = await discoverClientId();

  const resolve = async (tr) => {
    try {
      const r = await fetch(
        `${tr.url}?client_id=${cid}&track_authorization=${encodeURIComponent(t.track_authorization || "")}`,
        { headers: { "user-agent": UA } }
      );
      if (!r.ok) return null;
      const j = await r.json();
      return j.url || null;
    } catch {
      return null;
    }
  };

  const hls = hlsTr ? await resolve(hlsTr) : null;
  const progressive = progTr ? await resolve(progTr) : null;
  // Certains titres majeurs ne proposent plus que du HLS chiffré (DRM) :
  // aucun flux clair n'existe, inutile d'afficher un lecteur vide.
  const encrypted =
    !hls &&
    !progressive &&
    transcodings.length > 0 &&
    !transcodings.some(isClear);

  return {
    id,
    hls,
    progressive,
    preview: t.policy === "SNIP",
    encrypted,
  };
}

// ------------------------------------------------------------------ youtube
// yt-dlp resolves the public YouTube catalogue. The audio is proxied here so
// playback and downloads stay same-origin and survive URL expiry.

const YTDLP = (() => {
  const exe = process.platform === "win32" ? "yt-dlp.exe" : "yt-dlp";
  const packed = process.resourcesPath ? path.join(process.resourcesPath, "bin", exe) : null;
  if (packed && fs.existsSync(packed)) return packed;
  const local = path.join(ROOT, "bin", exe);
  if (fs.existsSync(local)) return local;
  return exe;
})();

const YT_ID = /^[A-Za-z0-9_-]{11}$/;
const YT_URL = "https://www.youtube.com/watch?v=";

function runYt(args, timeout = 60_000) {
  return new Promise((resolve, reject) => {
    let child;
    try {
      child = spawn(YTDLP, args, { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
    } catch (e) {
      reject(new Error("yt-dlp indisponible"));
      return;
    }
    let out = "";
    let err = "";
    let bytes = 0;
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error("yt-dlp : délai dépassé"));
    }, timeout);
    child.stdout.on("data", (d) => {
      bytes += d.length;
      if (bytes > 32 * 1024 * 1024) {
        child.kill();
        reject(new Error("yt-dlp : réponse trop volumineuse"));
      } else {
        out += d;
      }
    });
    child.stderr.on("data", (d) => {
      err = (err + d.toString()).slice(-4000);
    });
    child.on("error", () => {
      clearTimeout(timer);
      reject(new Error("yt-dlp introuvable"));
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (code === 0) resolve(out);
      else reject(new Error(youtubeError(err) || "yt-dlp : code " + code));
    });
  });
}

function youtubeError(stderr) {
  if (/Sign in to confirm|bot/i.test(stderr)) return "YouTube demande une vérification";
  if (/Video unavailable|private video|removed/i.test(stderr)) return "Vidéo indisponible";
  if (/ENOTFOUND|getaddrinfo|network/i.test(stderr)) return "Réseau indisponible";
  const line = stderr.split(/\r?\n/).filter((l) => /ERROR/i.test(l)).pop();
  return line ? line.replace(/^ERROR:\s*/i, "").slice(0, 180) : "";
}

function ytEntry(e) {
  const id = String(e.id || "");
  if (!YT_ID.test(id)) return null;
  const duration = Math.round(Number(e.duration || 0));
  if (duration > 4 * 3600) return null;
  return {
    id: "yt:" + id,
    ytId: id,
    source: "youtube",
    title: String(e.title || "Sans titre").slice(0, 200),
    artist: String(e.channel || e.uploader || "YouTube").replace(/\s+-\s+Topic$/i, "").slice(0, 120),
    artwork: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    duration,
    genre: "YouTube",
    full: true,
  };
}

async function ytSearch(q, limit) {
  const out = await runYt([
    "--flat-playlist",
    "--no-warnings",
    "--no-playlist",
    "-J",
    `ytsearch${limit}:${q}`,
  ]);
  const j = JSON.parse(out);
  return (j.entries || []).map(ytEntry).filter(Boolean);
}

// yt-dlp écrit le flux dans un cache local : la lecture et le téléchargement
// servent ensuite un fichier stable, sans dépendre d'une URL signée qui expire.
const YT_CACHE = path.join(os.tmpdir(), "flxsl-yt-audio");
const ytJobs = new Map();

function findAudio(dir) {
  try {
    return fs.readdirSync(dir).find((n) => /^audio\.(m4a|webm|mp3|opus|ogg)$/i.test(n)) || null;
  } catch {
    return null;
  }
}

function pruneYtCache() {
  try {
    const dirs = fs
      .readdirSync(YT_CACHE, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => {
        const full = path.join(YT_CACHE, d.name);
        return { full, at: fs.statSync(full).mtimeMs };
      })
      .sort((a, b) => b.at - a.at);
    for (const d of dirs.slice(60)) fs.rmSync(d.full, { recursive: true, force: true });
  } catch {}
}

async function buildYtFile(id) {
  const dir = path.join(YT_CACHE, id);
  const done = path.join(dir, ".done");
  const cached = findAudio(dir);
  // Le marqueur .done évite de servir un fichier laissé incomplet par une
  // coupure : yt-dlp écrit d'abord en .part, puis renomme.
  if (cached && fs.existsSync(done)) return path.join(dir, cached);
  fs.mkdirSync(dir, { recursive: true });
  await runYt(
    [
      "--no-warnings",
      "--no-playlist",
      "-f",
      "bestaudio[ext=m4a]/bestaudio/best",
      "-o",
      path.join(dir, "audio.%(ext)s"),
      YT_URL + id,
    ],
    180_000
  );
  const name = findAudio(dir);
  if (!name) throw new Error("Audio YouTube absent");
  fs.writeFileSync(done, String(Date.now()));
  pruneYtCache();
  return path.join(dir, name);
}

function ensureYtFile(id) {
  if (ytJobs.has(id)) return ytJobs.get(id);
  const job = buildYtFile(id).finally(() => ytJobs.delete(id));
  ytJobs.set(id, job);
  return job;
}

async function serveYtAudio(req, res, id) {
  const file = await ensureYtFile(id);
  const st = fs.statSync(file);
  const type = file.endsWith(".webm")
    ? "audio/webm"
    : file.endsWith(".mp3")
      ? "audio/mpeg"
      : file.endsWith(".ogg") || file.endsWith(".opus")
        ? "audio/ogg"
        : "audio/mp4";
  const head = {
    "content-type": type,
    "accept-ranges": "bytes",
    "cache-control": "no-cache",
    "access-control-allow-origin": "*",
  };
  const range = String(req.headers.range || "");
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (m) {
    let start = m[1] ? Number(m[1]) : 0;
    let end = m[2] ? Number(m[2]) : st.size - 1;
    if (!Number.isFinite(start) || start < 0) start = 0;
    if (!Number.isFinite(end) || end >= st.size) end = st.size - 1;
    if (start > end || start >= st.size) {
      res.writeHead(416, { "content-range": `bytes */${st.size}` }).end();
      return;
    }
    res.writeHead(206, {
      ...head,
      "content-length": end - start + 1,
      "content-range": `bytes ${start}-${end}/${st.size}`,
    });
    try {
      await pipeline(fs.createReadStream(file, { start, end }), res);
    } catch {
      res.destroy();
    }
    return;
  }
  res.writeHead(200, { ...head, "content-length": st.size });
  try {
    await pipeline(fs.createReadStream(file), res);
  } catch {
    res.destroy();
  }
}

// ------------------------------------------------------------------ static

function serveStatic(req, res, pathname, webDir = WEB) {
  let rel = decodeURIComponent(pathname);
  if (rel === "/") rel = "/index.html";
  const file = path.join(webDir, path.normalize(rel).replace(/^([/\\])+/, ""));
  if (!file.startsWith(webDir)) {
    res.writeHead(403).end("forbidden");
    return;
  }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      const index = path.join(webDir, "index.html");
      fs.readFile(index, (e2, buf) => {
        if (e2) res.writeHead(404).end("not found");
        else res.writeHead(200, { "content-type": MIME[".html"] }).end(buf);
      });
      return;
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {
      "content-type": MIME[ext] || "application/octet-stream",
      "cache-control": ext === ".woff2" || ext === ".png" || ext === ".jpg" || ext === ".svg" ? "public, max-age=86400" : "no-cache",
    });
    fs.createReadStream(file).pipe(res);
  });
}

// ------------------------------------------------------------------ state
// localStorage dépend de l'origine (127.0.0.1:port). Si le port principal est
// occupé, l'application bascule sur un autre port et la bibliothèque paraît
// vide. L'état est donc écrit dans un fichier unique, partagé par tous les
// ports : favoris, playlists et couvertures survivent aux changements de port.

function defaultStateFile() {
  return process.env.FLXSL_STATE_FILE || path.join(process.env.APPDATA || os.homedir(), "FLXSL Sound", "state.json");
}

function readRequestBody(req, limit = 48 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error("état trop volumineux"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function writeStateFile(file, payload) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const backup = file.replace(/\.json$/i, ".bak.json");
  try {
    if (fs.existsSync(file)) fs.copyFileSync(file, backup);
  } catch {}
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, payload, "utf8");
  fs.renameSync(tmp, file);
}

// ------------------------------------------------------------------ server

export function startServer(options = {}) {
  const port = Number(options.port ?? PORT);
  const webDir = options.webDir || WEB;
  const stateFile = options.stateFile || defaultStateFile();
  // Service de présence Discord (presence.mjs) fourni par le processus principal.
  const presence = options.presence || null;

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://127.0.0.1:${port}`);

    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "access-control-allow-origin": "*",
        "access-control-allow-headers": "content-type",
        "access-control-allow-methods": "GET,POST,OPTIONS",
      });
      res.end();
      return;
    }

    try {
      if (url.pathname === "/api/health") {
        res
          .writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" })
          .end(JSON.stringify({ ok: true, app: "FLXSL Sound", version: APP_VERSION }));
        return;
      }

      if (url.pathname === "/api/ping") {
        await discoverClientId();
        res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ ok: true }));
        return;
      }

      if (url.pathname === "/api/state" && (req.method === "GET" || req.method === "HEAD")) {
        let state = null;
        let savedAt = 0;
        try {
          const raw = fs.readFileSync(stateFile, "utf8");
          state = JSON.parse(raw);
          savedAt = fs.statSync(stateFile).mtimeMs;
        } catch {
          // Premier lancement : le client migre son état localStorage.
        }
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
        res.end(req.method === "HEAD" ? undefined : JSON.stringify({ ok: true, version: APP_VERSION, state, savedAt }));
        return;
      }

      if (url.pathname === "/api/state" && (req.method === "PUT" || req.method === "POST")) {
        const raw = await readRequestBody(req);
        let parsed;
        try {
          parsed = JSON.parse(raw);
        } catch {
          res.writeHead(400, { "content-type": "application/json" }).end(JSON.stringify({ error: "état invalide" }));
          return;
        }
        const state = parsed && typeof parsed === "object" && "state" in parsed ? parsed.state : parsed;
        if (!state || typeof state !== "object" || !("lib" in state)) {
          res.writeHead(400, { "content-type": "application/json" }).end(JSON.stringify({ error: "état incomplet" }));
          return;
        }
        writeStateFile(stateFile, JSON.stringify(state));
        res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" }).end(JSON.stringify({ ok: true }));
        return;
      }

      if (url.pathname === "/api/presence" && (req.method === "GET" || req.method === "HEAD")) {
        const st =
          presence && typeof presence.status === "function"
            ? presence.status()
            : { ok: false, enabled: false, clientId: "", effective: "", connected: false, state: "unsupported", detail: "" };
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
        res.end(req.method === "HEAD" ? undefined : JSON.stringify(st));
        return;
      }

      if (url.pathname === "/api/presence" && req.method === "POST") {
        if (!presence) {
          res.writeHead(503, { "content-type": "application/json" }).end(JSON.stringify({ error: "présence indisponible" }));
          return;
        }
        const raw = await readRequestBody(req, 16 * 1024);
        let parsed;
        try {
          parsed = JSON.parse(raw);
        } catch {
          res.writeHead(400, { "content-type": "application/json" }).end(JSON.stringify({ error: "état de lecture invalide" }));
          return;
        }
        presence.updatePlayback(parsed);
        res.writeHead(200, { "content-type": "application/json", "cache-control": "no-store" }).end(JSON.stringify({ ok: true }));
        return;
      }

      if (url.pathname === "/api/presence/config" && req.method === "POST") {
        if (!presence) {
          res.writeHead(503, { "content-type": "application/json" }).end(JSON.stringify({ error: "présence indisponible" }));
          return;
        }
        const raw = await readRequestBody(req, 4 * 1024);
        let parsed;
        try {
          parsed = JSON.parse(raw);
        } catch {
          res.writeHead(400, { "content-type": "application/json" }).end(JSON.stringify({ error: "réglage invalide" }));
          return;
        }
        const out = presence.configure(parsed && typeof parsed === "object" ? parsed : {});
        if (out && out.ok === false) {
          res.writeHead(400, { "content-type": "application/json; charset=utf-8" }).end(JSON.stringify(out));
          return;
        }
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }).end(JSON.stringify(out));
        return;
      }

      if (url.pathname === "/api/yt/search") {
        const q = String(url.searchParams.get("q") || "").trim();
        const limit = Math.min(30, Math.max(1, Number(url.searchParams.get("limit")) || 15));
        if (!q) throw new Error("recherche vide");
        const items = await cached(`yt:search:${limit}:${q}`, 10 * 60_000, () => ytSearch(q, limit));
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
        res.end(JSON.stringify({ items }));
        return;
      }

      if (url.pathname === "/api/yt/resolve") {
        const id = String(url.searchParams.get("id") || "");
        if (!YT_ID.test(id)) throw new Error("identifiant invalide");
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
        res.end(
          JSON.stringify({
            id: "yt:" + id,
            progressive: "/api/yt/audio?id=" + id,
            hls: null,
            full: true,
            preview: false,
            mime: "audio/mp4",
          })
        );
        return;
      }

      if (url.pathname === "/api/yt/audio") {
        const id = String(url.searchParams.get("id") || "");
        if (!YT_ID.test(id)) throw new Error("identifiant invalide");
        await serveYtAudio(req, res, id);
        return;
      }

      if (url.pathname === "/api/cc/audio") {
        const target = String(url.searchParams.get("url") || "");
        const u = new URL(target);
        if (u.hostname !== "ccmixter.org" || !u.pathname.startsWith("/content/")) {
          throw new Error("flux refusé");
        }
        await serveCcAudio(req, res, target);
        return;
      }

      if (url.pathname === "/api/proxy") {
        const target = String(url.searchParams.get("url") || "");
        const u = new URL(target);
        if (!PROXY_HOSTS.has(u.hostname)) throw new Error("domaine refusé");
        const body = await proxyText(target);
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
        res.end(body);
        return;
      }

      if (url.pathname === "/api/sc") {
        const p = url.searchParams.get("path") || "";
        const params = {};
        for (const [k, v] of url.searchParams) if (k !== "path") params[k] = v;
        const data = await cached(`sc:${p}:${JSON.stringify(params)}`, 5 * 60_000, () => api(p, params));
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
        res.end(JSON.stringify(data));
        return;
      }

      if (url.pathname === "/api/resolve") {
        const id = Number(url.searchParams.get("id"));
        if (!id) throw new Error("id manquant");
        const fresh = url.searchParams.get("fresh") === "1";
        const data = fresh
          ? await resolveStream(id)
          : await cached(`resolve:${id}`, 90_000, () => resolveStream(id));
        res.writeHead(200, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
        res.end(JSON.stringify(data));
        return;
      }

      if (url.pathname.startsWith("/api/")) {
        res.writeHead(404, { "content-type": "application/json" }).end(JSON.stringify({ error: "route inconnue" }));
        return;
      }

      serveStatic(req, res, url.pathname, webDir);
    } catch (e) {
      if (res.headersSent) {
        res.destroy();
        return;
      }
      res.writeHead(502, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: e.message }));
    }
  });

  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => {
      const actual = server.address().port;
      discoverClientId().catch(() => {});
      console.log(`FLXSL Sound  ->  http://127.0.0.1:${actual}`);
      resolve({ server, port: actual, url: `http://127.0.0.1:${actual}/` });
    });
  });
}

// Un flux coupé par le lecteur ne doit pas tuer le serveur du poste.
process.on("unhandledRejection", (e) => console.error("flux", e?.message || e));
process.on("uncaughtException", (e) => console.error("exception", e?.message || e));

const isMain = (() => {
  try {
    return !!process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
  } catch {
    return false;
  }
})();

if (isMain) {
  startServer().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
