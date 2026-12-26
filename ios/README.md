# FLXSL Sound 1.5.4 — iOS

Dossier `ios/` du dépôt unique FLXSL Sound (Windows, Android, iOS).
Même application web que l'Android et le desktop, emballée dans une coque
native Swift : WKWebView, pont `FlxNative` identique à celui du WebView Android,
lecteur AVPlayer natif, sélecteur photo PHPicker.

## Contenu

```
ios/
  project.yml                  projet XcodeGen (génère FLXSLSound.xcodeproj)
  FLXSLSound/
    AppDelegate.swift          UIApplicationDelegate
    SceneDelegate.swift        UIWindowSceneDelegate
    WebViewController.swift    WKWebView plein écran, flx://app/
    WebSchemeHandler.swift     schéma flx:// (bundle web + Documents/wall), Range
    Bridge.swift               handler du pont JS → client / lecteur / picker
    BridgeScript.swift         shim window.FlxNative injecté au document start
    SoundCloudClient.swift     client_id, API SoundCloud, Openverse, ccMixter
    NativePlayer.swift         AVPlayer, HLS + progressif, verrouillage/Contre-à-jour
    MediaPicker.swift          PHPicker : fond image, fond vidéo, couverture
    JSUtil.swift               littéraux JS, erreurs JSON
    Info.plist                 scène, audio en arrière-plan, plein écran
    Assets.xcassets/           icône 1024
    web/                       copie de ios/web (servie telle quelle)
  scripts/
    sync-web.sh                recopie ios/web dans FLXSLSound/web
    build-ipa.sh               xcodegen + xcodebuild + IPA non signé
```

## Ce que la coque fait

- Sert `flx://app/index.html` et les fichiers de `FLXSLSound/web` avec les bons
  types MIME ; `flx://app/wall/...` sert `Documents/wall/`.
- Injecte `window.FlxNative` au démarrage : `apiAsync`, `httpAsync`,
  `openverseAsync`, `resolveAsync`, `play`, `playRef`, `toggle`, `pause`, `seek`,
  `volume`, `stop`, `setOverlay`, `pickImage`, `pickVideo`, `pickCover`.
- SoundCloud : scraping du `client_id`, cache 6 h, refresh sur 401/403,
  allowlist de chemins identique à l'Android, résolution des transcodings
  hls/progressive, détection des titres chiffrés uniquement.
- Lecture : AVPlayer pour tous les flux (HLS SoundCloud, MP3, radios, ccMixter
  avec Referer). `Hls.isSupported` est forcé à faux dans la copie embarquée :
  WKWebView n'a pas MSE, tout passe par le lecteur natif. État poussé vers
  `window.__FLX_PLAYER__` toutes les 400 ms.
- Écran verrouillé / Centre de contrôle : titre, artiste, pochette, lecture,
  pause, suivant, précédent, position. Audio en arrière-plan activé.
- Fonds : image redimensionnée en JPEG (max 4096 px) ou vidéo copiée dans
  `Documents/wall/`, servie par `flx://app/wall/...` ; couverture recadrée en
  carré 720 px, JPEG 0.84, data URL, comme sur Android.
- Plein écran : barre d'état masquée, indicateur d'accueil masqué, viewport
  `viewport-fit=cover`, contenu bord à bord.

## Construire

Prérequis : macOS, Xcode 16, XcodeGen (`brew install xcodegen`).

```bash
cd ios
./scripts/sync-web.sh        # uniquement si ios/web a changé
./scripts/build-ipa.sh       # génère FLXSLSound.xcodeproj et build/FLXSLSound-1.5.4-unsigned.ipa
```

Pour installer sur un iPhone :

1. **Avec un Mac** : `xcodegen generate`, ouvrir `FLXSLSound.xcodeproj`,
   onglet Signing & Capabilities, choisir son équipe Apple (compte gratuit :
   l'app expire au bout de 7 jours ; compte développeur payant : 1 an), brancher
   l'iPhone, Run.
2. **Sans Mac** : le workflow `.github/workflows/ios.yml` du dépôt construit l'IPA
   sur `macos-15` (à lancer à la main ou sur chaque changement dans `ios/`).
   Télécharger l'artefact « FLXSLSound-1.5.4-unsigned-ipa ». L'IPA non signé s'installe via
   AltStore ou SideStore (re-signature avec l'Apple ID de l'appareil), ou
   Sideloadly sur Windows.

## Limites connues

- Le téléchargement hors ligne (IndexedDB + hls.js) n'existe pas sur iOS :
  WKWebView n'a pas Media Source Extensions. La lecture en ligne fonctionne.
- Le build n'a pas été compilé sur cette machine Windows ; la compilation se
  fait sur macOS ou via le workflow.
- App non signée : SmartScreen n'existe pas ici, c'est le profil de
  développement Apple qui autorise l'app sur l'appareil.
