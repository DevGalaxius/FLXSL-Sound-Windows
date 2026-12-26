# FLXSL Sound — Windows · Android · iOS

<p align="center">
  <img src="https://img.shields.io/badge/Windows-1.5.6-ff2b2b?style=for-the-badge" alt="Windows 1.5.6">
  <img src="https://img.shields.io/badge/Android-1.5.4-3ddc84?style=for-the-badge" alt="Android 1.5.4">
  <img src="https://img.shields.io/badge/iOS-1.5.4-000000?style=for-the-badge" alt="iOS 1.5.4">
</p>

<p align="center">
  <b>Lecteur musical pour Windows, Android et iOS.</b><br>
  Flow, recherche multi-sources, mode DIRECT, téléchargements et Studio de personnalisation.<br>
  Aucun compte. Aucune publicité. Aucune télémétrie.
</p>

<p align="center">
  <a href="#français">Français</a> ·
  <a href="#english">English</a> ·
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases">Releases</a> ·
  <a href="windows/docs/INSTALLATION-WINDOWS.md">Windows</a> ·
  <a href="android/README.md">Android</a> ·
  <a href="ios/README.md">iOS</a>
</p>

---

## Français

### Trois plateformes, un seul lecteur

FLXSL Sound est un lecteur musical dans l'esprit des grandes plateformes, mais
sans compte, sans abonnement, sans publicité et sans télémétrie. Le même
moteur, la même interface et les mêmes **seize familles de sources** tournent
sur Windows, Android et iOS : vous ouvrez l'application, vous cherchez un
artiste, un titre ou un style, et la musique démarre.

| Plateforme | Version | Format | Système | Détails |
| --- | --- | --- | --- | --- |
| **Windows** | 1.5.6 | `.exe` portable ou dossier `.zip` | Windows 10 / 11 · 64 bits | [`windows/docs/INSTALLATION-WINDOWS.md`](windows/docs/INSTALLATION-WINDOWS.md) · [guide illustré](windows/docs/GUIDE-WINDOWS.html) |
| **Android** | 1.5.4 · code 11 | `.apk` signé FLXSL | Android 8.0+ (API 26) | [`android/README.md`](android/README.md) · [`android/docs/INSTALLATION-ANDROID.md`](android/docs/INSTALLATION-ANDROID.md) |
| **iOS** | 1.5.4 · build 11 | `.ipa` non signé | iOS 16+ · arm64 | [`ios/INSTALLATION-IOS.md`](ios/INSTALLATION-IOS.md) · [`ios/README.md`](ios/README.md) |

### Télécharger

La version officielle est **1.5.6 pour Windows** (26 décembre 2026),
**1.5.4 pour Android** (10 décembre 2026) et **1.5.4 pour iOS**
(25 décembre 2026).

| Plateforme | Fichier | Taille | Lien |
| --- | --- | ---: | --- |
| Windows | `FLXSL-Sound-1.5.6-portable.exe` | 93,3 Mio | [release v1.5.6](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.6/FLXSL-Sound-1.5.6-portable.exe) |
| Windows | `FLXSL-Sound-1.5.6-Windows.zip` — **recommandé** | 136,8 Mio | [release v1.5.6](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.6/FLXSL-Sound-1.5.6-Windows.zip) |
| Android | `FLXSL-Sound-1.5.4.apk` | 0,50 Mio | [release v1.5.6](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.6/FLXSL-Sound-1.5.4.apk) |
| iOS | `FLXSL-Sound-1.5.4-ios.ipa` | 0,69 Mio | [release v1.5.6](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.6/FLXSL-Sound-1.5.4-ios.ipa) |
| Tous | `SHA256SUMS.txt` | 1 Kio | [`SHA256SUMS.txt`](SHA256SUMS.txt) |

**Windows** — décompressez `FLXSL-Sound-1.5.6-Windows.zip` dans un emplacement
stable et lancez `FLXSL Sound.exe`, ou lancez directement
`FLXSL-Sound-1.5.6-portable.exe`. SmartScreen : **Informations
complémentaires** puis **Exécuter quand même**. Ne séparez pas l'exécutable de
son dossier. Détail : [`windows/docs/INSTALLATION-WINDOWS.md`](windows/docs/INSTALLATION-WINDOWS.md).

**Android** — copiez `FLXSL-Sound-1.5.4.apk` sur le téléphone, ouvrez-le,
autorisez la source (Fichiers ou Chrome), puis **Installer**. Play Protect peut
afficher un avertissement : **Installer quand même**. L'APK est auto-signé
FLXSL et distribué hors Play Store. Détail :
[`android/docs/INSTALLATION-ANDROID.md`](android/docs/INSTALLATION-ANDROID.md).

**iOS** — l'IPA n'est pas signé : il se signe avec votre identifiant Apple via
Sideloadly (Windows ou macOS) ou AltStore/AltServer, gratuitement, puis
l'application se renouvelle tous les 7 jours. Détail :
[`ios/INSTALLATION-IOS.md`](ios/INSTALLATION-IOS.md).

### Nouveautés

- **1.5.6 — Windows** : bouton **Télécharger** sur le statut Discord. Sous
  l'activité d'écoute, il ouvre `https://flxsl-sound.pages.dev` ; visible par
  les autres utilisateurs Discord, pas sur son propre profil.
- **1.5.5 — Windows** : statut Discord (Rich Presence). Pendant l'écoute, le
  profil Discord affiche **Écoute FLXSL Sound** avec le titre, l'artiste, la
  pochette et la barre de progression. Réglage : **Studio → Discord**, coller
  l'Application ID d'une application Discord « FLXSL Sound ».
- **1.5.4 — Windows, Android, iOS** : bibliothèque persistante (`state.json`),
  Flow découverte d'abord, accueil instantané, recherche progressive,
  cyrillique, nouveau logo ; première version iOS (coque Swift, AVPlayer).

Journal complet, plateforme par plateforme : [`CHANGELOG.md`](CHANGELOG.md).

### Les seize sources

| Source | Contenu | Lecture | Téléchargement |
| --- | --- | --- | --- |
| SoundCloud | Indé, rap, électro, DJ sets | Oui | Oui |
| YouTube | Le plus large, mainstream et raretés | Oui | Oui |
| Audius | Électro, indé, web3 | Oui | Oui |
| Internet Archive | Concerts, netlabels, 78 tours | Oui | Oui |
| Openverse | Jamendo et catalogues Creative Commons | Oui | Oui |
| Wikimedia | Classique, musique libre, archives | Oui | Oui |
| ccMixter | Remixes, instrumentaux, samples CC | Oui (relais) | Non |
| Free Music Archive | Indé, jazz, folk, électro libres | Oui | Oui |
| HearThis | Mixes, DJ sets, titres complets | Oui | Oui |
| Radio Browser | Milliers de webradios | Direct | Non |
| SomaFM | 21 chaînes ambient, lounge, électro | Direct | Non |
| Radio France | FIP, France Musique, Mouv' | Direct | Non |
| NTS | NTS 1 et NTS 2 | Direct | Non |
| Radio Paradise | Main, Mellow, Rock, Global, Beyond | Direct | Non |
| Radio Swiss | Classic, Jazz, Pop | Direct | Non |
| KEXP | Indie, rock, alternative | Direct | Non |

Les webradios sont des flux continus : badge **DIRECT**, pas de durée, pas de
téléchargement, jamais dans le Flow. **Spotify n'est pas inclus** : son
catalogue est protégé par Widevine ; aucun crack public ne permet de le lire
sans compte. Les extraits SoundCloud de 30 secondes (`SNIP`) sont filtrés.

### Données et vie privée

- **Windows** : `%APPDATA%\FLXSL Sound` — `state.json` (favoris, playlists,
  réglages, historique, Flow), `state.bak.json`, `window.json`, `discord.json`,
  `flxsl-sound.log` et téléchargements.
- **Android** : stockage privé de l'application (favoris, playlists,
  couvertures, réglages, téléchargements).
- **iOS** : stockage local de l'application, fond dans `Documents/wall/`. Pas
  de téléchargement hors ligne sur iOS (WKWebView n'a pas Media Source
  Extensions) ; toute la lecture en ligne passe par AVPlayer.
- **Aucun compte FLXSL**, aucune publicité, aucun traceur, aucune télémétrie.
  Les requêtes partent directement vers les API et CDN publics des sources.

### Compiler depuis les sources

**Windows** — Node.js 18+ (Electron 33) :

```powershell
cd windows\source
npm ci
powershell -ExecutionPolicy Bypass -File scripts\fetch-yt-dlp.ps1
npm run dist
```

Résultat : `desktop-dist\win-unpacked\` et
`desktop-dist\FLXSL-Sound-<version>-portable.exe`.

**Android** — Windows, Android SDK (`platforms/android-35`,
`build-tools/34.0.0`), JDK 17+ :

```powershell
cd android\source
pwsh -File .\scripts\build-android.ps1
```

Résultat : `android/source/build/FLXSL-Sound-local.apk`, signé par une clé
locale (la clé officielle FLXSL n'est pas publiée). Détail :
[`android/BUILD-ANDROID.md`](android/BUILD-ANDROID.md).

**iOS** — macOS, Xcode 16, XcodeGen :

```bash
cd ios
./scripts/sync-web.sh
./scripts/build-ipa.sh
```

Résultat : `ios/build/FLXSLSound-1.5.4-unsigned.ipa`. Sans Mac, le workflow
[`.github/workflows/ios.yml`](.github/workflows/ios.yml) construit l'IPA non
signé sur `macos-15`. Détail : [`ios/README.md`](ios/README.md).

### Structure du dépôt

```text
windows/
  source/        application Electron : main.mjs, server.mjs, presence.mjs, web/, scripts/
  docs/          installation, guide illustré, captures, avertissement
android/
  source/        projet Android : app/ (Java, WebView, pont natif), web/, scripts/
  docs/          installation, guide illustré, captures, avertissement
  BUILD-ANDROID.md
  README.md      présentation Android complète (français, English)
ios/
  FLXSLSound/    coque Swift : WKWebView, pont FlxNative, AVPlayer, PHPicker, web/ embarqué
  web/           interface web iOS (source)
  scripts/       sync-web.sh, build-ipa.sh
  relay/         worker Cloudflare du relais PWA (archive)
  README.md      architecture, construction, limites
  INSTALLATION-IOS.md
.github/workflows/ios.yml   CI macOS : IPA non signé
CHANGELOG.md · CREDITS.md · LICENCE.md · SECURITY.md · SHA256SUMS.txt
```

### Vérifier les fichiers

Les empreintes attendues sont dans [`SHA256SUMS.txt`](SHA256SUMS.txt) et dans
les releases.

```powershell
Get-FileHash .\FLXSL-Sound-1.5.6-portable.exe -Algorithm SHA256
Get-FileHash .\FLXSL-Sound-1.5.4.apk -Algorithm SHA256
Get-FileHash .\FLXSL-Sound-1.5.4-ios.ipa -Algorithm SHA256
```

```text
360BD4C9F89C5F8B2AE412C4FD19760BFBFE1F787E9B98806C01F5F1873DC938  FLXSL-Sound-1.5.6-portable.exe
94401FE0F8064369F09A9574D9047A54AA47E09139DE02115007AEBFFD36C467  FLXSL-Sound-1.5.6-Windows.zip
CAD819F595B0E76AD8CC25512576DEF6871BF629D95BA7A8857E91E674668367  FLXSL-Sound-1.5.4.apk
DD895AD8AE987F4D36C9943AF84959BB266890029DC8E33350328D20089E1315  FLXSL-Sound-1.5.4-ios.ipa
```

### Crédits et licence

FLXSL Sound est une **œuvre personnelle créée par FlxSl**. Le crédit
« FLXSL Sound — créé par FlxSl » doit rester visible. Le code source est publié
pour la transparence et la vérification ; il ne constitue pas une licence open
source. Voir [`CREDITS.md`](CREDITS.md), [`LICENCE.md`](LICENCE.md) et
[`SECURITY.md`](SECURITY.md).

---

## English

### Three platforms, one player

FLXSL Sound is a music player in the spirit of the big platforms — no account,
no subscription, no ads, no telemetry. The same engine, the same interface and
the same **sixteen families of public sources** run on Windows, Android and
iOS: open the app, search for an artist, a track or a style, and the music
starts.

| Platform | Version | Format | System | Details |
| --- | --- | --- | --- | --- |
| **Windows** | 1.5.6 | portable `.exe` or `.zip` folder | Windows 10 / 11 · 64-bit | [`windows/docs/INSTALLATION-WINDOWS.md`](windows/docs/INSTALLATION-WINDOWS.md) · [illustrated guide](windows/docs/GUIDE-WINDOWS.html) |
| **Android** | 1.5.4 · code 11 | `.apk` signed by FLXSL | Android 8.0+ (API 26) | [`android/README.md`](android/README.md) · [`android/docs/INSTALLATION-ANDROID.md`](android/docs/INSTALLATION-ANDROID.md) |
| **iOS** | 1.5.4 · build 11 | unsigned `.ipa` | iOS 16+ · arm64 | [`ios/INSTALLATION-IOS.md`](ios/INSTALLATION-IOS.md) · [`ios/README.md`](ios/README.md) |

### Download

The official version is **1.5.6 for Windows** (26 December 2026), **1.5.4 for
Android** (10 December 2026) and **1.5.4 for iOS** (25 December 2026).

| Platform | File | Size | Link |
| --- | --- | ---: | --- |
| Windows | `FLXSL-Sound-1.5.6-portable.exe` | 93.3 MiB | [release v1.5.6](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.6/FLXSL-Sound-1.5.6-portable.exe) |
| Windows | `FLXSL-Sound-1.5.6-Windows.zip` — **recommended** | 136.8 MiB | [release v1.5.6](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.6/FLXSL-Sound-1.5.6-Windows.zip) |
| Android | `FLXSL-Sound-1.5.4.apk` | 0.50 MiB | [release v1.5.6](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.6/FLXSL-Sound-1.5.4.apk) |
| iOS | `FLXSL-Sound-1.5.4-ios.ipa` | 0.69 MiB | [release v1.5.6](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.6/FLXSL-Sound-1.5.4-ios.ipa) |
| All | `SHA256SUMS.txt` | 1 KiB | [`SHA256SUMS.txt`](SHA256SUMS.txt) |

**Windows** — extract `FLXSL-Sound-1.5.6-Windows.zip` to a stable location and
run `FLXSL Sound.exe`, or run `FLXSL-Sound-1.5.6-portable.exe` directly.
SmartScreen: **More info**, then **Run anyway**. Do not separate the executable
from its folder. Details:
[`windows/docs/INSTALLATION-WINDOWS.md`](windows/docs/INSTALLATION-WINDOWS.md).

**Android** — copy `FLXSL-Sound-1.5.4.apk` to the phone, open it, allow the
source (Files or Chrome), then **Install**. Play Protect may warn:
**Install anyway**. The APK is self-signed by FLXSL and distributed outside the
Play Store. Details:
[`android/docs/INSTALLATION-ANDROID.md`](android/docs/INSTALLATION-ANDROID.md).

**iOS** — the IPA is unsigned: sign it with your own Apple ID through
Sideloadly (Windows or macOS) or AltStore/AltServer, for free; a free account
lasts 7 days and is renewed with the same tool. Details:
[`ios/INSTALLATION-IOS.md`](ios/INSTALLATION-IOS.md).

### What's new

- **1.5.6 — Windows**: **Download** button on the Discord status. Beneath the
  listening activity it opens `https://flxsl-sound.pages.dev`; visible to other
  Discord users, not on your own profile.
- **1.5.5 — Windows**: Discord Rich Presence. While a track plays, your Discord
  profile shows **Listening to FLXSL Sound** with the title, artist, artwork and
  progress bar. Setting: **Studio → Discord**, paste the Application ID of a
  Discord application named “FLXSL Sound”.
- **1.5.4 — Windows, Android, iOS**: persistent library (`state.json`),
  discovery-first Flow, instant Home, progressive search, Cyrillic support, new
  logo; first iOS release (Swift shell, AVPlayer).

Full log, platform by platform: [`CHANGELOG.md`](CHANGELOG.md).

### The sixteen sources

SoundCloud, YouTube, Audius, Internet Archive, Openverse (Jamendo and Creative
Commons catalogues), Wikimedia Commons, ccMixter, Free Music Archive, HearThis,
Radio Browser, SomaFM, Radio France (FIP, France Musique, Mouv'), NTS, Radio
Paradise, Radio Swiss and KEXP. Web radios are continuous streams shown as
**DIRECT**: no duration, no download, never in Flow. **Spotify is not
included**: its catalogue is protected by Widevine and no public crack plays it
without an account. SoundCloud 30-second snippets (`SNIP`) are filtered.

### Data and privacy

- **Windows**: `%APPDATA%\FLXSL Sound` — `state.json` (favourites, playlists,
  settings, history, Flow), `state.bak.json`, `window.json`, `discord.json`,
  `flxsl-sound.log` and downloads.
- **Android**: the app's private storage (favourites, playlists, artwork,
  settings, downloads).
- **iOS**: local app storage, background media in `Documents/wall/`. No offline
  downloads on iOS (WKWebView has no Media Source Extensions); all online
  playback goes through AVPlayer.
- **No FLXSL account**, no ads, no trackers, no telemetry. Requests go straight
  to the public APIs and CDNs of each source.

### Build from source

**Windows** — Node.js 18+ (Electron 33):

```powershell
cd windows\source
npm ci
powershell -ExecutionPolicy Bypass -File scripts\fetch-yt-dlp.ps1
npm run dist
```

Output: `desktop-dist\win-unpacked\` and
`desktop-dist\FLXSL-Sound-<version>-portable.exe`.

**Android** — Windows, Android SDK (`platforms/android-35`,
`build-tools/34.0.0`), JDK 17+:

```powershell
cd android\source
pwsh -File .\scripts\build-android.ps1
```

Output: `android/source/build/FLXSL-Sound-local.apk`, signed with a local key
(the official FLXSL key is not published). Details:
[`android/BUILD-ANDROID.md`](android/BUILD-ANDROID.md).

**iOS** — macOS, Xcode 16, XcodeGen:

```bash
cd ios
./scripts/sync-web.sh
./scripts/build-ipa.sh
```

Output: `ios/build/FLXSLSound-1.5.4-unsigned.ipa`. Without a Mac, the
[`.github/workflows/ios.yml`](.github/workflows/ios.yml) workflow builds the
unsigned IPA on `macos-15`. Details: [`ios/README.md`](ios/README.md).

### Repository layout

```text
windows/         Electron app (source/) and Windows docs (docs/)
android/         Android project (source/), docs (docs/), BUILD-ANDROID.md, README.md
ios/             Swift shell (FLXSLSound/), web/, scripts/, relay/, README.md, INSTALLATION-IOS.md
.github/         ios.yml — macOS CI producing the unsigned IPA
CHANGELOG.md · CREDITS.md · LICENCE.md · SECURITY.md · SHA256SUMS.txt
```

### Verify files

Expected checksums are in [`SHA256SUMS.txt`](SHA256SUMS.txt) and in the
releases.

```powershell
Get-FileHash .\FLXSL-Sound-1.5.6-portable.exe -Algorithm SHA256
Get-FileHash .\FLXSL-Sound-1.5.4.apk -Algorithm SHA256
Get-FileHash .\FLXSL-Sound-1.5.4-ios.ipa -Algorithm SHA256
```

```text
360BD4C9F89C5F8B2AE412C4FD19760BFBFE1F787E9B98806C01F5F1873DC938  FLXSL-Sound-1.5.6-portable.exe
94401FE0F8064369F09A9574D9047A54AA47E09139DE02115007AEBFFD36C467  FLXSL-Sound-1.5.6-Windows.zip
CAD819F595B0E76AD8CC25512576DEF6871BF629D95BA7A8857E91E674668367  FLXSL-Sound-1.5.4.apk
DD895AD8AE987F4D36C9943AF84959BB266890029DC8E33350328D20089E1315  FLXSL-Sound-1.5.4-ios.ipa
```

### Credits and licence

FLXSL Sound is a **personal work created by FlxSl**. The credit “FLXSL Sound —
created by FlxSl” must remain visible. The source is published for transparency
and verification; it is not an open-source licence. See
[`CREDITS.md`](CREDITS.md), [`LICENCE.md`](LICENCE.md) and
[`SECURITY.md`](SECURITY.md).

---

## Avertissement — œuvre personnelle FLXSL

**FLXSL Sound est une œuvre personnelle créée par FlxSl.** Le nom FLXSL,
l'identité visuelle, l'interface et le code d'origine doivent rester clairement
attribués à **FlxSl**, de manière visible et non dissimulée.

**Toute modification, redistribution, revente ou présentation comme votre propre
création est interdite sans autorisation écrite de FlxSl.** Si vous modifiez ou
redistribuez ce logiciel, vous devez conserver le crédit « FLXSL Sound — créé par
FlxSl » bien visible, indiquer clairement vos modifications, ne pas masquer ni
remplacer l'identité FLXSL, et ne pas faire payer l'accès.

Le logiciel est fourni tel quel, sans garantie. Les marques et les contenus
appartiennent à leurs propriétaires respectifs. Aucun contournement de DRM, de
compte payant ou de paywall n'est inclus.

FLXSL Sound — projet personnel créé par **FlxSl**.
