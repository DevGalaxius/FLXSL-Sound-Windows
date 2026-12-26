# FLXSL Sound — Android

<p align="center">
  <img src="docs/banner-fr.png" alt="FLXSL Sound — lecteur musical Android, Flow, DIRECT, seize sources" width="100%">
</p>

<p align="center">
  <b>Lecteur musical Android, sans compte et sans publicité.</b><br>
  Flow, recherche multi-sources, mode DIRECT, téléchargements et lecteur natif.<br>
  APK autonome, aucune dépendance à Google Play.
</p>

<p align="center">
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.4/FLXSL-Sound-1.5.4.apk">
    <img src="https://img.shields.io/badge/T%C3%A9l%C3%A9charger-Android-3ddc84?style=for-the-badge" alt="Télécharger FLXSL Sound pour Android">
  </a>
  <img src="https://img.shields.io/badge/version-1.5.4-f4f2ee?style=for-the-badge" alt="Version 1.5.4">
  <img src="https://img.shields.io/badge/Android-8.0%2B-3ddc84?style=for-the-badge" alt="Android 8.0 ou plus récent">
</p>

<p align="center">
  <a href="#français">Français</a> ·
  <a href="#english">English</a> ·
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest">Releases</a> ·
  <a href="../README.md">Windows</a> ·
  <a href="../ios/README.md">iOS</a>
</p>

---

## Français

### La musique, sans détour

FLXSL Sound est un lecteur musical Android dans l'esprit des grandes
plateformes, mais sans compte, sans abonnement, sans publicité et sans
télémétrie. Vous cherchez un artiste, un titre ou un style, et la musique
démarre. Le catalogue provient de **seize familles de sources publiques** :
API ouvertes, catalogues Creative Commons, archives publiques et webradios.

L'APK est **autonome** : aucun service Google Play n'est requis, aucun compte
n'est créé. Les favoris, playlists, couvertures, réglages et téléchargements
restent dans le stockage privé de l'application.

<p align="center">
  <img src="docs/features-fr.png" alt="Les fonctions de FLXSL Sound" width="100%">
</p>

### Télécharger

La version officielle est **1.5.4**, publiée le 10 décembre 2026.

| Fichier | Taille | À quoi ça sert |
| --- | ---: | --- |
| [`FLXSL-Sound-1.5.4.apk`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.4/FLXSL-Sound-1.5.4.apk) | 0,50 Mio | **APK officiel**, signé FLXSL, prêt à installer. |
| [`FLXSL-Sound-1.5.4-Windows.zip`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.4/FLXSL-Sound-1.5.4-Windows.zip) | 132,8 Mio | Archive complète de la release : Windows, Android, iOS et documentation. |
| `SHA256SUMS.txt` | 1 Kio | Empreintes SHA-256 des fichiers publiés. |

| Élément | Valeur |
| --- | --- |
| Package | `com.flxsl.sound` |
| Version | `1.5.4` · `versionCode 11` |
| Android minimum | 8.0 (API 26) |
| Android cible | 14 (API 34) |
| Signature | FLXSL, certificat auto-signé |
| Compte requis | Aucun |
| Prix | Gratuit |

### Installation en cinq étapes

1. **Transférez l'APK** sur le téléphone par câble USB, Drive, Telegram ou
   WhatsApp. Le fichier doit s'appeler `FLXSL-Sound.apk` ; certains services le
   renomment en `.zip`, renommez-le avant de l'ouvrir.
2. **Ouvrez le fichier** depuis **Fichiers → Téléchargements** ou depuis
   **Chrome → Téléchargements**.
3. **Autorisez la source.** Android affiche « Installer des applications
   inconnues ». Autorisez **Fichiers** ou **Chrome**, puis revenez à l'écran
   précédent. Cette autorisation ne concerne que l'application choisie.
4. **Installez.** Appuyez sur **Installer**. L'analyse Play Protect peut prendre
   quelques secondes. Si elle bloque l'APK, choisissez **Installer quand même** :
   le fichier est signé FLXSL et distribué hors Play Store.
5. **Ouvrez FLXSL Sound.** L'icône apparaît dans le tiroir d'applications.
   Faites une recherche, écoutez un titre, puis aimez-le : l'accueil se
   personnalise. Le bouton **Flow** construit ensuite une file à partir de ce
   profil.

> L'APK n'est pas publié sur le Play Store. Android affiche donc un avertissement
> de sécurité : c'est normal pour une application auto-signée. Aucune donnée
> n'est envoyée à un serveur FLXSL.

#### Mettre à jour

Réinstallez le nouvel APK par-dessus l'ancien. Les favoris, playlists,
couvertures et téléchargements sont conservés. Aucune désinstallation n'est
nécessaire tant que la signature reste celle de FLXSL.

#### Si l'installation est bloquée

- Vérifiez que le fichier fait bien plusieurs centaines de kilo-octets.
- Vérifiez que « Sources inconnues » est autorisé pour le gestionnaire de
  fichiers ou Chrome.
- Redémarrez l'installation.
- Sur Android 8, mettez Android System WebView à jour.

### Ce que l'application sait faire

- **Accueil instantané.** Le fil est conservé localement et s'affiche
  immédiatement au retour sur Accueil ; il n'est recalculé qu'après dix minutes
  ou lorsque les recherches et écoutes changent.
- **Recherche unifiée et progressive.** Un seul champ pour les titres, artistes
  et styles. Chaque source s'affiche dès qu'elle répond, les résultats sont
  dédupliqués et les sources sont visibles.
- **Flow.** Découverte d'abord : ouverture sur un aimé, puis les artistes réels
  de vos likes (puis les artistes écoutés hors Flow), une seule version par
  morceau, reprises et réuploads écartés. Un like revient environ tous les
  quinze titres, jamais avant 60 titres de Flow. Un titre lancé manuellement
  quitte le Flow.
- **DIRECT.** Les webradios sont des flux continus : badge **DIRECT**, pas de
  durée, pas de téléchargement, jamais dans le Flow.
- **Téléchargements.** Les titres complets peuvent être conservés hors ligne
  dans le stockage privé de l'application.
- **Bibliothèque locale.** Favoris, playlists, historique et couvertures restent
  dans l'application.
- **Studio.** Fond image ou vidéo, voile, flou, saturation, accent, rayon,
  densité, horloge et points d'angle.
- **Lecteur natif Android.** Les flux qui exigent des en-têtes HTTP ou un
  traitement particulier (Openverse, HearThis, ccMixter) passent par le lecteur
  natif, plus fiable que la WebView.
- **Interface tactile.** Lignes compactes, recherche différée, clavier en
  superposition et zones sûres pour les encoches.
- **Crédit FLXSL visible.** Le nom et l'identité FLXSL ne sont jamais masqués.

### Les seize sources

| # | Source | Type |
| ---: | --- | --- |
| 1 | **YouTube** | vidéos et audio public |
| 2 | **SoundCloud** | titres publics complets, extraits `SNIP` filtrés |
| 3 | **Audius** | catalogue décentralisé ouvert |
| 4 | **Internet Archive** | archives publiques et live music |
| 5 | **Openverse** | Creative Commons, dont Jamendo |
| 6 | **Wikimedia Commons** | fichiers audio libres |
| 7 | **ccMixter** | remixes et instrumentaux Creative Commons |
| 8 | **Free Music Archive** | catalogue libre via Internet Archive |
| 9 | **Radio Browser** | milliers de webradios publiques |
| 10 | **SomaFM** | chaînes curatées |
| 11 | **Radio France** | FIP, France Musique, Mouv' |
| 12 | **NTS** | radio indépendante londonienne |
| 13 | **HearThis** | mixes, DJ sets et titres complets |
| 14 | **Radio Paradise** | Main, Mellow, Rock, Global, Beyond |
| 15 | **Radio Swiss** | Classic, Jazz, Pop |
| 16 | **KEXP** | Seattle, musique indépendante |

Les API publiques peuvent être temporairement indisponibles, ralenties ou
modifiées. FLXSL Sound affiche alors moins de résultats, sans bloquer le reste
de l'application.

### Aperçu

| Accueil | Recherche | Lecture |
| --- | --- | --- |
| <img src="docs/mobile-home.png" width="250" alt="Accueil Android"> | <img src="docs/mobile-search.png" width="250" alt="Recherche Android"> | <img src="docs/mobile-playing.png" width="250" alt="Lecture Android"> |

| Flow | Studio |
| --- | --- |
| <img src="docs/mobile-flow.png" width="320" alt="Flow Android"> | <img src="docs/mobile-studio.png" width="320" alt="Studio Android"> |

### Vie privée

- **Aucun compte FLXSL.** Aucun serveur FLXSL ne reçoit vos écoutes.
- **Aucune publicité, aucun traceur, aucune télémétrie.**
- **Aucune donnée envoyée à FlxSl.** Les requêtes partent directement vers les
  API et CDN publics des sources.
- **Stockage local.** Favoris, playlists, réglages et téléchargements restent
  dans le stockage privé de l'application.
- **Aucun contournement de DRM, de compte payant ou de paywall.** Spotify n'est
  pas utilisé : son catalogue est protégé par Widevine.

Comme pour tout client qui interroge des services publics, votre adresse IP est
visible par ces services. Consultez leurs politiques si cela vous concerne.

### Limites assumées

- **L'APK est auto-signé.** Android et Play Protect peuvent afficher un
  avertissement. C'est normal hors Play Store.
- **Spotify n'est pas lisible.** Aucun crack Widevine n'est inclus, et il n'en
  existe pas de public.
- **YouTube dépend de l'API publique et des miroirs.** Une évolution côté
  YouTube peut casser la lecture jusqu'à une mise à jour.
- **SoundCloud filtre les extraits `SNIP`.** Les titres complets restent
  lisibles.
- **ccMixter n'est pas téléchargeable** dans l'application.
- **Les webradios ne sont pas téléchargeables** et ne passent jamais dans le
  Flow.
- **Les sources publiques ne sont pas garanties.** Un catalogue peut retirer un
  titre ou fermer son API sans préavis.
- **Validation matérielle.** Validation de référence sur émulateur Android 14
  (API 34). Les appareils physiques et les surcouches constructeur peuvent
  varier ; les retours sont bienvenus.
- **Vous restez responsable des téléchargements.** Ne conservez que les contenus
  que vous avez le droit de télécharger.

### Mettre à jour

1. Téléchargez le nouvel APK.
2. Ouvrez-le sur le téléphone.
3. Installez par-dessus l'ancienne version.

Les données sont conservées tant que la signature FLXSL reste la même. Si vous
installez un APK compilé depuis les sources avec une autre clé, Android refuse
la mise à jour : désinstallez d'abord la version officielle (les données locales
seront perdues).

### Désinstaller

1. Appui long sur l'icône FLXSL Sound.
2. **Désinstaller**.
3. Les favoris, playlists et téléchargements sont supprimés avec l'application.

### Compiler depuis les sources

Le dossier [`source/`](source/) contient le projet Android complet :
`app/src/main/` (manifest, Java, ressources), le dossier `web/` embarqué et un
script de build sans chemin personnel.

Prérequis :

- Windows avec PowerShell 5.1+ (7 recommandé)
- Android SDK avec `platforms/android-35` et `build-tools/34.0.0`
- JDK 17 (ou plus récent) avec `javac`, `keytool`
- Variables `ANDROID_HOME` et `JAVA_HOME` définies

```powershell
cd android\source
pwsh -File .\scripts\build-android.ps1
# ou, avec Windows PowerShell 5.1 :
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-android.ps1
# produit build/FLXSL-Sound-local.apk
```

Le script :

- découvre le SDK et le JDK via `ANDROID_HOME` / `JAVA_HOME` ;
- compile les ressources avec `aapt2` ;
- compile le Java, convertit en DEX avec `d8` ;
- assemble l'APK, l'aligne avec `zipalign` ;
- génère une **clé locale** dans `build/flxsl-local.keystore`, avec un mot de
  passe aléatoire dans `build/flxsl-local-password.txt`, et signe l'APK avec
  `apksigner`.

La clé de release officielle FLXSL **n'est pas publiée**. Un APK compilé depuis
les sources est donc signé par une clé différente : il ne peut pas remplacer
l'APK officiel sans désinstallation. C'est volontaire.

> Le code source publié correspond à la version 1.5.4. Le script de build
> public est une version nettoyée : aucun chemin de machine, aucun mot de passe
> de signature officiel.

### Vérifier les fichiers

```text
CAD819F595B0E76AD8CC25512576DEF6871BF629D95BA7A8857E91E674668367  FLXSL-Sound-1.5.4.apk
```

Sous PowerShell :

```powershell
Get-FileHash .\FLXSL-Sound-1.5.4.apk -Algorithm SHA256
```

Comparez la valeur obtenue avec `SHA256SUMS.txt` dans la release.

### Crédits et licence

FLXSL Sound est une **œuvre personnelle créée par FlxSl**. Le crédit
« FLXSL Sound — créé par FlxSl » doit rester visible. Toute version modifiée doit
être signalée clairement et ne doit pas être présentée comme officielle.

Le code source est publié pour la transparence et la vérification. Il ne
constitue pas une licence open source. La redistribution, la revente et le
retrait du crédit ne sont pas autorisés sans accord écrit.

Voir [`LICENCE.md`](../LICENCE.md) et [`CREDITS.md`](../CREDITS.md).

### Questions fréquentes

**Faut-il un compte ?**
Non. Aucun compte FLXSL, aucun compte Spotify, aucun abonnement.

**Pourquoi l'APK n'est-il pas sur le Play Store ?**
FLXSL Sound est un projet indépendant, sans compte développeur commercial. La
distribution directe évite les frais et les règles du Store, au prix d'un
avertissement Android à l'installation.

**Où sont enregistrés les titres téléchargés ?**
Dans le stockage privé de l'application, pas dans le dossier Musique. Ils restent
lisibles hors ligne et disparaissent si vous effacez les données de
l'application.

**Puis-je garder mes données en changeant de version ?**
Oui, tant que l'APK est signé par FLXSL. Installez la nouvelle version
par-dessus l'ancienne.

**Comment fonctionne le mode Flow ?**
Il part de vos recherches, écoutes et favoris, entrelace les titres proches et
complète la file pour éviter les trous. Il ne tire pas au hasard et ne mélange
pas les webradios. Un titre lancé manuellement quitte le Flow.

**Pourquoi les webradios n'ont-elles pas de bouton de téléchargement ?**
Un direct est un flux continu, sans début ni fin. Il affiche **DIRECT** à la
place de la durée et ne peut pas être enregistré par l'application.

---

## English

<p align="center">
  <img src="docs/banner-en.png" alt="FLXSL Sound — Android music player with Flow, DIRECT and sixteen sources" width="100%">
</p>

### Music without the strings

FLXSL Sound is an Android music player built in the spirit of the big streaming
services — without an account, a subscription, ads or telemetry. Search for an
artist, a track or a genre, and play. The catalogue comes from **sixteen
families of public sources**: open APIs, Creative Commons catalogues, public
archives and live radio.

The APK is **self-contained**: no Google Play services required, no account
created. Favourites, playlists, artwork, settings and downloads stay in the
app's private storage.

### Download

The official release is **1.5.4**, published on 10 December 2026.

| File | Size | Purpose |
| --- | ---: | --- |
| [`FLXSL-Sound-1.5.4.apk`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.4/FLXSL-Sound-1.5.4.apk) | 0.50 MiB | **Official APK**, signed by FLXSL, ready to install. |
| [`FLXSL-Sound-1.5.4-Windows.zip`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.4/FLXSL-Sound-1.5.4-Windows.zip) | 132.8 MiB | Full release archive: Windows, Android, iOS and documentation. |
| `SHA256SUMS.txt` | 1 KiB | SHA-256 checksums for the published files. |

| Item | Value |
| --- | --- |
| Package | `com.flxsl.sound` |
| Version | `1.5.4` · `versionCode 11` |
| Minimum Android | 8.0 (API 26) |
| Target Android | 14 (API 34) |
| Signature | FLXSL, self-signed certificate |
| Account required | None |
| Price | Free |

### Install in five steps

1. **Transfer the APK** by USB, Drive, Telegram or WhatsApp. The file should be
   named `FLXSL-Sound.apk`; some services rename it to `.zip`, so rename it back
   before opening.
2. **Open the file** from **Files → Downloads** or **Chrome → Downloads**.
3. **Allow the source.** Android shows “Install unknown apps”. Allow **Files**
   or **Chrome**, then go back. This permission only applies to the chosen app.
4. **Install.** Tap **Install**. Play Protect may scan for a few seconds. If it
   blocks the APK, choose **Install anyway**: the file is signed by FLXSL and
   distributed outside the Play Store.
5. **Open FLXSL Sound.** The icon appears in the app drawer. Search for a track,
   play it and like it: the home screen adapts. The **Flow** button then builds a
   queue from that profile.

> The APK is not published on the Play Store, so Android shows a security
> warning. This is normal for a self-signed app. No data is sent to a FLXSL
> server.

#### Update

Install the new APK over the old one. Favourites, playlists, artwork and
downloads are preserved. No uninstall is needed as long as the signature remains
FLXSL's.

#### If installation is blocked

- Check that the file is several hundred kilobytes, not an empty or renamed
  archive.
- Check that “Unknown sources” is allowed for your file manager or Chrome.
- Restart the installation.
- On Android 8, update Android System WebView.

### Features

- **Instant Home.** The feed is cached locally and shows immediately when you
  return to Home; it is refreshed after ten minutes or when searches and
  listens change.
- **Unified, progressive search.** One field for tracks, artists and genres.
  Each source appears as soon as it answers; results are deduplicated and their
  sources are visible.
- **Flow.** Discovery first: starts on a liked track, then the real artists
  behind your likes (then artists played outside Flow), one version per song,
  covers and re-uploads filtered out. A liked track returns about every fifteen
  tracks and never before 60 Flow tracks. Manually playing a track leaves Flow.
- **DIRECT.** Live radio is a continuous stream: **DIRECT** badge, no duration,
  no download, never in Flow.
- **Downloads.** Full tracks can be kept offline in the app's private storage.
- **Local library.** Favourites, playlists, history and artwork stay in the app.
- **Studio.** Image or video background, dim, blur, saturation, accent, radius,
  density, clock and corner dots.
- **Native Android player.** Streams that need HTTP headers or special handling
  (Openverse, HearThis, ccMixter) use the native player, which is more reliable
  than the WebView.
- **Touch interface.** Compact rows, deferred search, overlay keyboard and safe
  areas for notches.
- **Visible FLXSL credit.** The FLXSL name and identity are never hidden.

### The sixteen sources

| # | Source | Type |
| ---: | --- | --- |
| 1 | **YouTube** | public video and audio |
| 2 | **SoundCloud** | full public tracks, `SNIP` previews filtered |
| 3 | **Audius** | open decentralised catalogue |
| 4 | **Internet Archive** | public archives and live music |
| 5 | **Openverse** | Creative Commons, including Jamendo |
| 6 | **Wikimedia Commons** | free audio files |
| 7 | **ccMixter** | Creative Commons remixes and instrumentals |
| 8 | **Free Music Archive** | free catalogue through Internet Archive |
| 9 | **Radio Browser** | thousands of public radio stations |
| 10 | **SomaFM** | curated channels |
| 11 | **Radio France** | FIP, France Musique, Mouv' |
| 12 | **NTS** | independent London radio |
| 13 | **HearThis** | mixes, DJ sets and full tracks |
| 14 | **Radio Paradise** | Main, Mellow, Rock, Global, Beyond |
| 15 | **Radio Swiss** | Classic, Jazz, Pop |
| 16 | **KEXP** | Seattle independent music |

Public APIs can be temporarily unavailable, slow or changed. FLXSL Sound then
shows fewer results without blocking the rest of the app.

### Screenshots

| Home | Search | Playing |
| --- | --- | --- |
| <img src="docs/mobile-home.png" width="250" alt="Android home"> | <img src="docs/mobile-search.png" width="250" alt="Android search"> | <img src="docs/mobile-playing.png" width="250" alt="Android playing"> |

| Flow | Studio |
| --- | --- |
| <img src="docs/mobile-flow.png" width="320" alt="Android Flow"> | <img src="docs/mobile-studio.png" width="320" alt="Android Studio"> |

### Privacy

- **No FLXSL account.** No FLXSL server receives your listening history.
- **No ads, no trackers, no telemetry.**
- **No data sent to FlxSl.** Requests go directly to the public APIs and CDNs of
  each source.
- **Local storage.** Favourites, playlists, settings and downloads stay in the
  app's private storage.
- **No DRM, paid-account or paywall bypass.** Spotify is not used: its catalogue
  is protected by Widevine.

As with any client that queries public services, your IP address is visible to
those services. Check their policies if that matters to you.

### Known limitations

- **The APK is self-signed.** Android and Play Protect may warn. This is normal
  outside the Play Store.
- **Spotify is not playable.** No Widevine crack is included, and no public one
  exists.
- **YouTube depends on the public API and mirrors.** A change on YouTube's side
  can break playback until an update ships.
- **SoundCloud filters `SNIP` previews.** Full tracks remain playable.
- **ccMixter cannot be downloaded** in the app.
- **Live radio cannot be downloaded** and never enters Flow.
- **Public sources are not guaranteed.** A catalogue can remove a track or close
  its API without notice.
- **Device validation.** Reference validation on an Android 14 (API 34)
  emulator. Physical devices and manufacturer skins may vary; feedback is
  welcome.
- **You are responsible for downloads.** Only keep content you have the right to
  download.

### Update

1. Download the new APK.
2. Open it on the phone.
3. Install it over the previous version.

Data is preserved as long as the FLXSL signature is unchanged. If you install a
source-built APK signed with another key, Android refuses the update: uninstall
the official app first (local data will be lost).

### Uninstall

1. Long-press the FLXSL Sound icon.
2. **Uninstall**.
3. Favourites, playlists and downloads are removed with the app.

### Build from source

The [`source/`](source/) folder contains the complete Android project:
`app/src/main/` (manifest, Java, resources), the embedded `web/` folder and a
build script with no personal path.

Requirements:

- Windows with PowerShell 5.1+ (7 recommended)
- Android SDK with `platforms/android-35` and `build-tools/34.0.0`
- JDK 17 (or newer) with `javac`, `keytool`
- `ANDROID_HOME` and `JAVA_HOME` set

```powershell
cd android\source
pwsh -File .\scripts\build-android.ps1
# or, with Windows PowerShell 5.1:
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-android.ps1
# produces build/FLXSL-Sound-local.apk
```

The script:

- discovers the SDK and JDK through `ANDROID_HOME` / `JAVA_HOME`;
- compiles resources with `aapt2`;
- compiles Java, converts to DEX with `d8`;
- assembles the APK, aligns it with `zipalign`;
- generates a **local key** in `build/flxsl-local.keystore`, with a random
  password in `build/flxsl-local-password.txt`, and signs the APK with
  `apksigner`.

The official FLXSL release key is **not published**. A source-built APK is
therefore signed with a different key and cannot replace the official APK
without uninstalling it first. This is intentional.

> The published source corresponds to version 1.5.4. The public build script is
> a cleaned version: no machine path and no official signing password.

### Verify the files

```text
CAD819F595B0E76AD8CC25512576DEF6871BF629D95BA7A8857E91E674668367  FLXSL-Sound-1.5.4.apk
```

PowerShell:

```powershell
Get-FileHash .\FLXSL-Sound-1.5.4.apk -Algorithm SHA256
```

Compare the result with `SHA256SUMS.txt` from the release.

### Credits and licence

FLXSL Sound is a **personal work created by FlxSl**. The credit
“FLXSL Sound — created by FlxSl” must remain visible. Modified versions must be
clearly labelled and must not be presented as official.

The source is published for transparency and verification. It is not an
open-source licence. Redistribution, resale and removal of the credit are not
permitted without written permission.

See [`LICENCE.md`](../LICENCE.md) and [`CREDITS.md`](../CREDITS.md).

### FAQ

**Do I need an account?**
No. No FLXSL account, no Spotify account, no subscription.

**Why is the APK not on the Play Store?**
FLXSL Sound is an independent project without a commercial developer account.
Direct distribution avoids store fees and rules, at the cost of an Android
installation warning.

**Where are downloaded tracks stored?**
In the app's private storage, not in the Music folder. They remain available
offline and disappear if you clear the app's data.

**Can I keep my data when updating?**
Yes, as long as the APK is signed by FLXSL. Install the new version over the old
one.

**How does Flow work?**
It starts from your searches, listens and favourites, interleaves related tracks
and fills the queue to avoid gaps. It does not pick randomly and does not mix in
live radio. Manually playing a track leaves Flow.

**Why is there no download button for live radio?**
A live stream has no beginning or end. It shows **DIRECT** instead of a duration
and cannot be recorded by the app.

---

<p align="center">
  <b>FLXSL Sound 1.5.4</b> · Android 8.0+ · made by <b>FLXSL</b><br>
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest">Télécharger</a> ·
  <a href="../README.md">Windows</a> ·
  <a href="../ios/README.md">iOS</a>
</p>

> FLXSL Sound is an independent personal project. It is not affiliated with
> Spotify, YouTube, SoundCloud, Audius, Internet Archive or any other source.
> All trademarks, music, artwork and radio streams belong to their respective
> owners. No DRM, paid-account or paywall bypass is included.
