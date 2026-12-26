# Source Android — FLXSL Sound 1.5.4

Ce dossier contient le projet Android compilable sans Gradle :

- `app/src/main/AndroidManifest.xml` — manifeste, permissions, version (code 11, 1.5.4) ;
- `app/src/main/java/com/flxsl/sound/MainActivity.java` — WebView, pont natif,
  lecteur Android, téléchargements ;
- `app/src/main/res/` — icônes, styles et chaînes ;
- `web/` — interface embarquée (HTML, CSS, JS, polices, HLS.js) ;
- `scripts/build-android.ps1` — build aapt2 + javac + d8 + apksigner ;
- `scripts/make-icon.py` — régénération optionnelle des icônes.

Voir [`../BUILD-ANDROID.md`](../BUILD-ANDROID.md) pour les prérequis et les
commandes.

La clé de signature officielle FLXSL n'est pas incluse. Le script génère une clé
locale dans `build/` : l'APK produit ne peut pas remplacer l'APK officiel sans
désinstallation.
