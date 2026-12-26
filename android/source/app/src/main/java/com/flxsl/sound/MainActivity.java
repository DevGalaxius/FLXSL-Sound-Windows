package com.flxsl.sound;

import android.app.Activity;
import android.content.Intent;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Matrix;
import android.media.AudioAttributes;
import android.media.ExifInterface;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.OpenableColumns;
import android.util.Base64;
import android.util.Log;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.regex.Pattern;

public class MainActivity extends Activity {

    private static final String UA =
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
    private static final String API = "https://api-v2.soundcloud.com";
    private static final Pattern PATH_OK = Pattern.compile(
            "^/(search/(tracks|users|playlists)|tracks/\\d+|users/\\d+(/tracks)?|playlists/\\d+)$");

    private static final int REQ_IMAGE = 41;
    private static final int REQ_VIDEO = 42;
    private static final int REQ_COVER = 43;

    private WebView web;
    private final Handler ui = new Handler(Looper.getMainLooper());

    // Les appels du pont historique sont synchrones : chaque requête réseau
    // bloque le thread JavaScript, donc la saisie au clavier. Ce pool exécute
    // les mêmes requêtes hors du thread UI et renvoie le résultat en JS.
    private final ExecutorService netPool = Executors.newFixedThreadPool(8);

    private interface NetTask {
        String run() throws Exception;
    }

    private MediaPlayer player;
    private boolean prepared;
    private boolean overlayOpen;
    private boolean pendingFocus;
    private int durationMs;
    private float volume = 0.8f;

    private String clientId;
    private long clientIdAt;
    private AudioManager audioManager;
    private AudioFocusRequest focusRequest;

    private final Runnable progressTick = new Runnable() {
        @Override
        public void run() {
            if (player != null && prepared) {
                try {
                    pushPlayer(playing() ? "playing" : "paused", player.getCurrentPosition(), durationMs, null);
                } catch (Exception ignored) {
                }
                ui.postDelayed(this, 400);
            }
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        audioManager = (AudioManager) getSystemService(AUDIO_SERVICE);
        volume = audioManager.getStreamVolume(AudioManager.STREAM_MUSIC)
                / (float) Math.max(1, audioManager.getStreamMaxVolume(AudioManager.STREAM_MUSIC));

        if (getIntent().getBooleanExtra("flxsl_debug", false)) {
            WebView.setWebContentsDebuggingEnabled(true);
        }

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF000000);

        web = new WebView(this);
        web.setBackgroundColor(0xFF000000);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setLoadWithOverviewMode(false);
        s.setUseWideViewPort(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient());
        try {
            web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);
        } catch (Throwable ignored) {
        }
        web.addJavascriptInterface(new Bridge(), "FlxNative");

        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);

        hideSystemBars();
        web.loadUrl("file:///android_asset/web/index.html");
    }

    private void hideSystemBars() {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    android.view.View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | android.view.View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | android.view.View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | android.view.View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | android.view.View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | android.view.View.SYSTEM_UI_FLAG_FULLSCREEN);
        }
    }

    @Override
    public void onBackPressed() {
        if (overlayOpen) {
            web.evaluateJavascript("window.__FLX_BACK__ && window.__FLX_BACK__()", null);
            return;
        }
        super.onBackPressed();
    }

    // ------------------------------------------------------------- networking

    private String httpGet(String url, boolean retried) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setRequestProperty("User-Agent", UA);
        c.setRequestProperty("Accept", "application/json, text/javascript, */*");
        c.setConnectTimeout(15000);
        c.setReadTimeout(25000);
        c.setInstanceFollowRedirects(true);
        int code = c.getResponseCode();
        if ((code == 401 || code == 403) && !retried) {
            c.disconnect();
            refreshClientId();
            return httpGet(url, true);
        }
        InputStream in = code >= 400 ? c.getErrorStream() : c.getInputStream();
        if (in == null) throw new Exception("HTTP " + code + " <- " + url);
        StringBuilder sb = new StringBuilder();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) > 0) sb.append(new String(buf, 0, n, "UTF-8"));
        in.close();
        c.disconnect();
        if (code >= 400) throw new Exception("HTTP " + code + " <- " + url + " :: " + sb.toString().substring(0, Math.min(120, sb.length())));
        return sb.toString();
    }

    // Openverse refuse l'origine "null" des WebView file://. Le pont sert de
    // proxy JSON pour cette seule API ; tout autre domaine est rejeté.
    private String httpGetOpenverse(String url) throws Exception {
        return httpGetRestricted(url, "https://api.openverse.org/");
    }

    private String httpGetRestricted(String url, String prefix) throws Exception {
        if (!url.startsWith(prefix)) throw new Exception("domaine refusé");
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setRequestProperty("User-Agent", UA);
        c.setRequestProperty("Accept", "application/json, text/html");
        c.setConnectTimeout(15000);
        c.setReadTimeout(25000);
        c.setInstanceFollowRedirects(true);
        int code = c.getResponseCode();
        InputStream in = code >= 400 ? c.getErrorStream() : c.getInputStream();
        if (in == null) throw new Exception("HTTP " + code);
        StringBuilder sb = new StringBuilder();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) > 0) sb.append(new String(buf, 0, n, "UTF-8"));
        in.close();
        c.disconnect();
        if (code >= 400) throw new Exception("HTTP " + code);
        return sb.toString();
    }

    private synchronized String clientId() throws Exception {
        if (clientId != null && System.currentTimeMillis() - clientIdAt < 6L * 3600_000) return clientId;
        refreshClientId();
        return clientId;
    }

    private synchronized void refreshClientId() throws Exception {
        String html = httpGet("https://soundcloud.com/", false);
        java.util.regex.Matcher m = Pattern
                .compile("src=\"(https://a-v2\\.sndcdn\\.com/assets/[^\"]+\\.js)\"")
                .matcher(html);
        int scanned = 0;
        while (m.find() && scanned < 40) {
            scanned++;
            try {
                String js = httpGet(m.group(1), false);
                java.util.regex.Matcher id = Pattern
                        .compile("client_id:\"([A-Za-z0-9]{20,})\"|client_id=\"([A-Za-z0-9]{20,})\"")
                        .matcher(js);
                if (id.find()) {
                    clientId = id.group(1) != null ? id.group(1) : id.group(2);
                    clientIdAt = System.currentTimeMillis();
                    return;
                }
            } catch (Exception ignored) {
            }
        }
        throw new Exception("client_id introuvable");
    }

    private String buildQuery(JSONObject params) throws Exception {
        StringBuilder qs = new StringBuilder();
        Iterator<String> keys = params.keys();
        while (keys.hasNext()) {
            String k = keys.next();
            String v = String.valueOf(params.get(k));
            if (v.isEmpty() || "null".equals(v)) continue;
            qs.append(qs.length() == 0 ? "" : "&")
                    .append(URLEncoder.encode(k, "UTF-8"))
                    .append("=")
                    .append(URLEncoder.encode(v, "UTF-8"));
        }
        return qs.toString();
    }

    private String apiJson(String path, String paramsJson) throws Exception {
        if (!PATH_OK.matcher(path).matches()) throw new Exception("chemin refusé");
        JSONObject params = paramsJson == null || paramsJson.isEmpty() ? new JSONObject() : new JSONObject(paramsJson);
        String qs = buildQuery(params);
        String url = API + path + (qs.isEmpty() ? "" : "?" + qs)
                + (qs.isEmpty() ? "?" : "&") + "client_id=" + clientId();
        return httpGet(url, false);
    }

    private String resolveJson(long id) throws Exception {
        JSONObject track = new JSONObject(httpGet(API + "/tracks/" + id + "?client_id=" + clientId(), false));
        JSONObject media = track.optJSONObject("media");
        JSONObject out = new JSONObject();
        out.put("id", id);
        out.put("preview", "SNIP".equals(track.optString("policy")));
        out.put("hls", JSONObject.NULL);
        out.put("progressive", JSONObject.NULL);
        org.json.JSONArray errors = new org.json.JSONArray();
        out.put("errors", errors);
        out.put("cid", clientId());
        if (media == null) return out.toString();

        org.json.JSONArray list = media.optJSONArray("transcodings");
        if (list == null) return out.toString();

        String auth = track.optString("track_authorization", "");
        boolean hasClear = false;
        for (int i = 0; i < list.length(); i++) {
            JSONObject tr = list.getJSONObject(i);
            JSONObject format = tr.optJSONObject("format");
            String protocol = format == null ? "" : format.optString("protocol");
            if (!"hls".equals(protocol) && !"progressive".equals(protocol)) continue;
            hasClear = true;
            String key = "hls".equals(protocol) ? "hls" : "progressive";
            if (!out.isNull(key)) continue;
            String u = tr.optString("url", "");
            if (u.isEmpty()) continue;
            try {
                String body = httpGet(u + "?client_id=" + clientId()
                        + "&track_authorization=" + URLEncoder.encode(auth, "UTF-8"), false);
                String resolved = new JSONObject(body).optString("url", "");
                if (!resolved.isEmpty()) out.put(key, resolved);
            } catch (Exception ignored) {
                errors.put(ignored.getMessage() == null ? "?" : ignored.getMessage());
            }
        }
        // HLS chiffré uniquement : le titre est protégé, aucun flux clair.
        if (!hasClear && list.length() > 0) out.put("encrypted", true);
        return out.toString();
    }

    // ---------------------------------------------------------------- player

    private void pushPlayer(String state, int position, int duration, String error) {
        String js = "window.__FLX_PLAYER__&&window.__FLX_PLAYER__(" + JSONObject.quote(
                "{\"state\":\"" + state + "\",\"position\":" + (position / 1000.0)
                        + ",\"duration\":" + (duration / 1000.0)
                        + (error == null ? "" : ",\"error\":\"" + error.replace("\"", "") + "\"")
                        + "}") + ")";
        web.evaluateJavascript(js, null);
    }

    private void pushPlayer(String state, int position, int duration) {
        pushPlayer(state, position, duration, null);
    }

    private boolean playing() {
        return player != null && prepared && player.isPlaying();
    }

    private void startPlayback(final String url, final String referer) {
        ui.post(new Runnable() {
            @Override
            public void run() {
                releasePlayer();
                try {
                    MediaPlayer p = new MediaPlayer();
                    p.setAudioAttributes(new AudioAttributes.Builder()
                            .setUsage(AudioAttributes.USAGE_MEDIA)
                            .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                            .build());
                    if (referer != null && !referer.isEmpty()) {
                        Map<String, String> headers = new HashMap<>();
                        headers.put("Referer", referer);
                        headers.put("User-Agent", UA);
                        p.setDataSource(MainActivity.this, Uri.parse(url), headers);
                    } else {
                        p.setDataSource(url);
                    }
                    p.setVolume(volume, volume);
                    p.setOnPreparedListener(new MediaPlayer.OnPreparedListener() {
                        @Override
                        public void onPrepared(MediaPlayer mp) {
                            prepared = true;
                            durationMs = mp.getDuration();
                            mp.start();
                            requestFocus();
                            pushPlayer("playing", 0, durationMs);
                            ui.removeCallbacks(progressTick);
                            ui.post(progressTick);
                        }
                    });
                    p.setOnCompletionListener(new MediaPlayer.OnCompletionListener() {
                        @Override
                        public void onCompletion(MediaPlayer mp) {
                            prepared = false;
                            pushPlayer("ended", durationMs, durationMs);
                        }
                    });
                    p.setOnErrorListener(new MediaPlayer.OnErrorListener() {
                        @Override
                        public boolean onError(MediaPlayer mp, int what, int extra) {
                            prepared = false;
                            pushPlayer("error", 0, durationMs, "media " + what + "/" + extra);
                            return true;
                        }
                    });
                    player = p;
                    prepared = false;
                    p.prepareAsync();
                } catch (Exception e) {
                    pushPlayer("error", 0, 0, e.getMessage() == null ? "play" : e.getMessage());
                }
            }
        });
    }

    private void releasePlayer() {
        ui.removeCallbacks(progressTick);
        if (player != null) {
            try {
                player.stop();
            } catch (Exception ignored) {
            }
            try {
                player.release();
            } catch (Exception ignored) {
            }
            player = null;
        }
        prepared = false;
        durationMs = 0;
    }

    private void requestFocus() {
        if (Build.VERSION.SDK_INT >= 26) {
            if (focusRequest == null) {
                focusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN)
                        .setAudioAttributes(new AudioAttributes.Builder()
                                .setUsage(AudioAttributes.USAGE_MEDIA)
                                .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                                .build())
                        .setOnAudioFocusChangeListener(new AudioManager.OnAudioFocusChangeListener() {
                            @Override
                            public void onAudioFocusChange(int change) {
                                if (change == AudioManager.AUDIOFOCUS_LOSS || change == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {
                                    if (playing()) {
                                        player.pause();
                                        pushPlayer("paused", player.getCurrentPosition(), durationMs);
                                    }
                                }
                            }
                        })
                        .build();
            }
            audioManager.requestAudioFocus(focusRequest);
        } else {
            audioManager.requestAudioFocus(null, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN);
        }
        pendingFocus = true;
    }

    private void abandonFocus() {
        if (!pendingFocus) return;
        if (Build.VERSION.SDK_INT >= 26 && focusRequest != null) audioManager.abandonAudioFocusRequest(focusRequest);
        else audioManager.abandonAudioFocus(null);
        pendingFocus = false;
    }

    // -------------------------------------------------------------- wallpapers

    private void pickMedia(String mime, int code) {
        Intent i = new Intent(Intent.ACTION_GET_CONTENT);
        i.setType(mime);
        i.addCategory(Intent.CATEGORY_OPENABLE);
        String title = code == REQ_VIDEO ? "Choisir une vidéo" : code == REQ_COVER ? "Choisir une couverture" : "Choisir une image";
        try {
            startActivityForResult(Intent.createChooser(i, title), code);
        } catch (Exception e) {
            if (code == REQ_COVER) pushCoverError();
            else pushWallError();
        }
    }

    private void pushWallError() {
        web.evaluateJavascript("window.__FLX_WALL_ERROR__&&window.__FLX_WALL_ERROR__()", null);
    }

    private void pushCoverError() {
        web.evaluateJavascript("window.__FLX_COVER_ERROR__&&window.__FLX_COVER_ERROR__()", null);
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (resultCode != RESULT_OK || data == null || data.getData() == null) return;
        boolean cover = requestCode == REQ_COVER;
        if (requestCode != REQ_IMAGE && requestCode != REQ_VIDEO && !cover) return;
        Uri uri = data.getData();
        try {
            String name = displayName(uri);
            if (cover) {
                JSONObject payload = new JSONObject();
                payload.put("kind", "cover");
                payload.put("url", coverDataUrl(uri));
                payload.put("name", name);
                web.evaluateJavascript("window.__FLX_COVER__&&window.__FLX_COVER__(" + JSONObject.quote(payload.toString()) + ")", null);
                return;
            }
            String ext = name.contains(".") ? name.substring(name.lastIndexOf('.') + 1) : (requestCode == REQ_VIDEO ? "mp4" : "jpg");
            File dir = new File(getFilesDir(), "wall");
            if (!dir.exists()) dir.mkdirs();
            File out = new File(dir, (requestCode == REQ_VIDEO ? "wall-video." : "wall-image.") + ext);
            if (out.exists()) out.delete();
            InputStream in = getContentResolver().openInputStream(uri);
            FileOutputStream fos = new FileOutputStream(out);
            byte[] buf = new byte[65536];
            int n;
            while ((n = in.read(buf)) > 0) fos.write(buf, 0, n);
            fos.close();
            in.close();

            JSONObject payload = new JSONObject();
            payload.put("kind", requestCode == REQ_VIDEO ? "video" : "image");
            payload.put("url", "file://" + out.getAbsolutePath());
            payload.put("name", name);
            web.evaluateJavascript("window.__FLX_WALL__&&window.__FLX_WALL__(" + JSONObject.quote(payload.toString()) + ")", null);
        } catch (Exception e) {
            Log.e("FLXSL", cover ? "cover" : "wall", e);
            if (cover) pushCoverError();
            else pushWallError();
        }
    }

    // Recadre la couverture en carré, la réduit à 720 px et la renvoie en data URL :
    // elle survit ainsi dans localStorage, sans dépendre de l'accès file:// de la WebView.
    private String coverDataUrl(Uri uri) throws Exception {
        ByteArrayOutputStream raw = new ByteArrayOutputStream();
        InputStream stream = getContentResolver().openInputStream(uri);
        if (stream == null) throw new Exception("flux introuvable");
        byte[] buffer = new byte[65536];
        int read;
        while ((read = stream.read(buffer)) > 0) raw.write(buffer, 0, read);
        stream.close();
        byte[] bytes = raw.toByteArray();

        BitmapFactory.Options bounds = new BitmapFactory.Options();
        bounds.inJustDecodeBounds = true;
        BitmapFactory.decodeByteArray(bytes, 0, bytes.length, bounds);

        int sample = 1;
        int longest = Math.max(bounds.outWidth, bounds.outHeight);
        while (longest > 0 && longest / (sample * 2) >= 720) sample *= 2;

        BitmapFactory.Options opts = new BitmapFactory.Options();
        opts.inSampleSize = sample;
        Bitmap src = BitmapFactory.decodeByteArray(bytes, 0, bytes.length, opts);
        if (src == null) throw new Exception("image illisible");

        // Les photos prises au téléphone portent souvent une orientation EXIF.
        Bitmap oriented = src;
        try {
            ExifInterface exif = new ExifInterface(new ByteArrayInputStream(bytes));
            int o = exif.getAttributeInt(ExifInterface.TAG_ORIENTATION, ExifInterface.ORIENTATION_NORMAL);
            Matrix matrix = new Matrix();
            if (o == ExifInterface.ORIENTATION_ROTATE_90) matrix.postRotate(90);
            else if (o == ExifInterface.ORIENTATION_ROTATE_180) matrix.postRotate(180);
            else if (o == ExifInterface.ORIENTATION_ROTATE_270) matrix.postRotate(270);
            else if (o == ExifInterface.ORIENTATION_FLIP_HORIZONTAL) matrix.postScale(-1, 1);
            else if (o == ExifInterface.ORIENTATION_FLIP_VERTICAL) matrix.postScale(1, -1);
            if (!matrix.isIdentity()) {
                oriented = Bitmap.createBitmap(src, 0, 0, src.getWidth(), src.getHeight(), matrix, true);
            }
        } catch (Exception ignored) {
        }

        int side = Math.min(oriented.getWidth(), oriented.getHeight());
        Bitmap square = Bitmap.createBitmap(oriented, (oriented.getWidth() - side) / 2, (oriented.getHeight() - side) / 2, side, side);
        int out = Math.min(720, side);
        Bitmap scaled = out == side ? square : Bitmap.createScaledBitmap(square, out, out, true);

        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        scaled.compress(Bitmap.CompressFormat.JPEG, 84, bos);
        String data = "data:image/jpeg;base64," + Base64.encodeToString(bos.toByteArray(), Base64.NO_WRAP);

        if (scaled != square) scaled.recycle();
        if (square != oriented) square.recycle();
        if (oriented != src) oriented.recycle();
        src.recycle();
        return data;
    }

    private String displayName(Uri uri) {
        String name = "wall";
        try {
            Cursor c = getContentResolver().query(uri, null, null, null, null);
            if (c != null) {
                int idx = c.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (c.moveToFirst() && idx >= 0) name = c.getString(idx);
                c.close();
            }
        } catch (Exception ignored) {
        }
        return name;
    }

    // ------------------------------------------------------------------ bridge

    private final class Bridge {

        // Renvoie immédiatement en JS, exécute le réseau sur le pool, puis
        // dépose le JSON dans window.__flxNativeResult(id, texte).
        private void asyncJson(final String cbId, final NetTask task) {
            netPool.execute(new Runnable() {
                @Override
                public void run() {
                    String result;
                    try {
                        result = task.run();
                    } catch (final Exception e) {
                        result = errorJson(e, "api");
                    }
                    final String out = result;
                    web.post(new Runnable() {
                        @Override
                        public void run() {
                            String js = "window.__flxNativeResult&&window.__flxNativeResult("
                                    + JSONObject.quote(cbId == null ? "" : cbId) + ","
                                    + JSONObject.quote(out) + ")";
                            web.evaluateJavascript(js, null);
                        }
                    });
                }
            });
        }

        private String errorJson(Exception e, String fallback) {
            try {
                return new JSONObject().put("__error", e.getMessage() == null ? fallback : e.getMessage()).toString();
            } catch (Exception x) {
                return "{\"__error\":\"" + fallback + "\"}";
            }
        }

        @JavascriptInterface
        public void apiAsync(final String path, final String paramsJson, final String cbId) {
            asyncJson(cbId, new NetTask() {
                @Override
                public String run() throws Exception {
                    return apiJson(path, paramsJson);
                }
            });
        }

        @JavascriptInterface
        public void httpAsync(final String url, final String cbId) {
            asyncJson(cbId, new NetTask() {
                @Override
                public String run() throws Exception {
                    java.net.URL u = new java.net.URL(url);
                    String host = u.getHost() == null ? "" : u.getHost().toLowerCase();
                    if (!(host.equals("ccmixter.org") || host.equals("www.ccmixter.org"))) {
                        throw new Exception("domaine refusé");
                    }
                    return httpGetRestricted(url, "https://" + host + "/");
                }
            });
        }

        @JavascriptInterface
        public void openverseAsync(final String url, final String cbId) {
            asyncJson(cbId, new NetTask() {
                @Override
                public String run() throws Exception {
                    return httpGetOpenverse(url);
                }
            });
        }

        @JavascriptInterface
        public void resolveAsync(final String idStr, final String cbId) {
            asyncJson(cbId, new NetTask() {
                @Override
                public String run() throws Exception {
                    return resolveJson(Long.parseLong(idStr));
                }
            });
        }

        @JavascriptInterface
        public String api(String path, String paramsJson) {
            try {
                return apiJson(path, paramsJson);
            } catch (Exception e) {
                try {
                    return new JSONObject().put("__error", e.getMessage() == null ? "api" : e.getMessage()).toString();
                } catch (Exception x) {
                    return "{\"__error\":\"api\"}";
                }
            }
        }

        @JavascriptInterface
        public String openverse(String url) {
            try {
                return httpGetOpenverse(url);
            } catch (Exception e) {
                try {
                    return new JSONObject().put("__error", e.getMessage() == null ? "openverse" : e.getMessage()).toString();
                } catch (Exception x) {
                    return "{\"__error\":\"openverse\"}";
                }
            }
        }

        @JavascriptInterface
        public String http(String url) {
            try {
                java.net.URL u = new java.net.URL(url);
                String host = u.getHost() == null ? "" : u.getHost().toLowerCase();
                if (!(host.equals("ccmixter.org") || host.equals("www.ccmixter.org"))) {
                    throw new Exception("domaine refusé");
                }
                return httpGetRestricted(url, "https://" + host + "/");
            } catch (Exception e) {
                try {
                    return new JSONObject().put("__error", e.getMessage() == null ? "http" : e.getMessage()).toString();
                } catch (Exception x) {
                    return "{\"__error\":\"http\"}";
                }
            }
        }

        @JavascriptInterface
        public String resolve(String idStr) {
            try {
                return resolveJson(Long.parseLong(idStr));
            } catch (Exception e) {
                try {
                    return new JSONObject().put("__error", e.getMessage() == null ? "resolve" : e.getMessage()).toString();
                } catch (Exception x) {
                    return "{\"__error\":\"resolve\"}";
                }
            }
        }

        @JavascriptInterface
        public void play(String url, String metaJson) {
            if (url == null || url.isEmpty()) return;
            startPlayback(url, null);
        }

        @JavascriptInterface
        public void playRef(String url, String metaJson, String referer) {
            if (url == null || url.isEmpty()) return;
            startPlayback(url, referer);
        }

        @JavascriptInterface
        public void toggle() {
            ui.post(new Runnable() {
                @Override
                public void run() {
                    if (player == null || !prepared) return;
                    if (player.isPlaying()) {
                        player.pause();
                        pushPlayer("paused", player.getCurrentPosition(), durationMs);
                    } else {
                        player.start();
                        requestFocus();
                        pushPlayer("playing", player.getCurrentPosition(), durationMs);
                    }
                }
            });
        }

        @JavascriptInterface
        public void pause() {
            ui.post(new Runnable() {
                @Override
                public void run() {
                    if (player != null && prepared && player.isPlaying()) {
                        player.pause();
                        pushPlayer("paused", player.getCurrentPosition(), durationMs);
                    }
                }
            });
        }

        @JavascriptInterface
        public void seek(double seconds) {
            ui.post(new Runnable() {
                @Override
                public void run() {
                    if (player != null && prepared) {
                        player.seekTo((int) (Math.max(0, seconds) * 1000));
                        pushPlayer(player.isPlaying() ? "playing" : "paused", player.getCurrentPosition(), durationMs);
                    }
                }
            });
        }

        @JavascriptInterface
        public void volume(double v) {
            final float f = (float) Math.max(0, Math.min(1, v));
            volume = f;
            ui.post(new Runnable() {
                @Override
                public void run() {
                    if (player != null) player.setVolume(f, f);
                }
            });
        }

        @JavascriptInterface
        public void stop() {
            ui.post(new Runnable() {
                @Override
                public void run() {
                    releasePlayer();
                    abandonFocus();
                    pushPlayer("stopped", 0, 0);
                }
            });
        }

        @JavascriptInterface
        public void setOverlay(boolean open) {
            overlayOpen = open;
        }

        @JavascriptInterface
        public void pickImage() {
            pickMedia("image/*", REQ_IMAGE);
        }

        @JavascriptInterface
        public void pickVideo() {
            pickMedia("video/*", REQ_VIDEO);
        }

        @JavascriptInterface
        public void pickCover() {
            pickMedia("image/*", REQ_COVER);
        }
    }

    @Override
    protected void onDestroy() {
        releasePlayer();
        abandonFocus();
        netPool.shutdownNow();
        if (web != null) web.destroy();
        super.onDestroy();
    }
}
