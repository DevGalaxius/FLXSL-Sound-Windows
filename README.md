# FLXSL Sound — Windows

<p align="center">
  <img src="docs/banner-fr.png" alt="FLXSL Sound — lecteur musical Windows, Flow, DIRECT, seize sources" width="100%">
</p>

<p align="center">
  <b>Lecteur musical portable pour Windows 10 et 11.</b><br>
  Flow, recherche multi-sources, mode DIRECT, téléchargements et Studio de personnalisation.<br>
  Aucun compte. Aucune publicité. Aucune télémétrie.
</p>

<p align="center">
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest">
    <img src="https://img.shields.io/badge/T%C3%A9l%C3%A9charger-Windows-ff2b2b?style=for-the-badge" alt="Télécharger FLXSL Sound pour Windows">
  </a>
  <img src="https://img.shields.io/badge/version-1.5.3-f4f2ee?style=for-the-badge" alt="Version 1.5.3">
  <img src="https://img.shields.io/badge/Windows-10%20%2F%2011%20%C2%B7%2064%20bits-0078D4?style=for-the-badge" alt="Windows 10 et 11, 64 bits">
</p>

<p align="center">
  <a href="#français">Français</a> ·
  <a href="#english">English</a> ·
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest">Releases</a> ·
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-Android">Android</a> ·
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-iOS">iOS</a>
</p>

---

## Français

### Un lecteur qui ne demande rien

FLXSL Sound est un lecteur musical de bureau dans l'esprit des grandes
plateformes, mais sans compte, sans abonnement, sans publicité et sans
télémétrie. Vous ouvrez l'application, vous cherchez un artiste, un titre ou un
style, et la musique démarre. Le catalogue provient de **seize familles de
sources publiques** : API ouvertes, catalogues Creative Commons, archives
publiques et webradios.

L'application est **portable** : un seul exécutable, aucun installateur, aucun
service Windows à créer. Elle démarre son propre serveur local sur
`127.0.0.1`, ouvre sa fenêtre et reste autonome. Les favoris, playlists,
couvertures, réglages et téléchargements restent sur votre machine.

<p align="center">
  <img src="docs/features-fr.png" alt="Les fonctions de FLXSL Sound" width="100%">
</p>

### Télécharger

La version officielle est **1.5.3**, publiée le 9 décembre 2026.

| Fichier | Taille | À quoi ça sert |
| --- | ---: | --- |
| [`FLXSL-Sound-1.5.3-Windows.zip`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest) | 116,2 Mio | **Recommandé.** Archive complète : EXE, `web/`, `server.mjs`, `yt-dlp.exe`, guides et captures. |
| [`FLXSL-Sound-1.5.3-portable.exe`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest) | 93,2 Mio | Exécutable seul, si vous avez déjà les fichiers autour. |
| `SHA256SUMS.txt` | 1 Kio | Empreintes SHA-256 des fichiers publiés. |

> **Prenez le ZIP.** L'EXE seul ne contient pas le dossier `web/` ni
> `bin/yt-dlp.exe` : il est prévu pour une mise à jour ou une livraison déjà
> décompressée. Le ZIP contient tout ce qu'il faut pour un premier lancement.

### Installation en trois minutes

1. Téléchargez `FLXSL-Sound-1.5.3-Windows.zip`.
2. Clic droit → **Extraire tout** dans un dossier stable, par exemple
   `C:\Apps\FLXSL Sound`. Évitez de lancer l'EXE depuis l'aperçu du ZIP.
3. Double-cliquez sur **`FLXSL Sound.exe`**.

C'est tout. L'application démarre son serveur local, vérifie qu'il répond, puis
ouvre la fenêtre. Aucun `.cmd`, aucun `.bat`, aucun PowerShell à lancer.

#### Si Windows SmartScreen apparaît

L'exécutable n'est pas signé par un certificat commercial. Windows peut afficher
« Windows a protégé votre PC ». Cliquez sur **Informations complémentaires**,
puis **Exécuter quand même**. Ce n'est pas un signe de malware : c'est le
comportement normal d'un binaire Electron indépendant non signé.

#### Si un antivirus signale l'EXE

Un faux positif heuristique reste possible sur un binaire Electron non signé.
Restaurez le fichier depuis la quarantaine, puis ajoutez **le dossier** FLXSL
Sound en exception une seule fois. Les anciens fichiers `.cmd` et PowerShell
cachés ont été supprimés en 1.5.3 : ils ne sont plus livrés.

Pour faire corriger un faux positif :

- Avast : <https://www.avast.com/false-positive-file-form.php>
- Microsoft : <https://www.microsoft.com/en-us/wdsi/filesubmission>

#### Ports, journal et données

| Élément | Emplacement |
| --- | --- |
| Serveur local | `http://127.0.0.1:47821` (secours : 47822 à 47824) |
| Journal | `%APPDATA%\FLXSL Sound\flxsl-sound.log` |
| Favoris, playlists, réglages | `%APPDATA%\FLXSL Sound` |
| Téléchargements | stockage local de l'application, géré depuis l'onglet **Téléchargements** |

Si le port principal est occupé par une autre application, FLXSL Sound essaie
les ports suivants. Si une instance FLXSL tourne déjà, elle est réutilisée au
lieu d'ouvrir un doublon.

### Ce que l'application sait faire

- **Recherche unifiée.** Un seul champ pour les titres, artistes et styles. Les
  résultats sont dédupliqués et les sources sont visibles.
- **Flow.** Une file de 24 titres construite à partir de vos recherches, de vos
  écoutes et de vos favoris. Elle est entrelacée, sans doublon, et se complète
  automatiquement. Un titre lancé manuellement quitte le Flow.
- **DIRECT.** Les webradios sont des flux continus : badge **DIRECT**, pas de
  durée, pas de téléchargement, jamais dans le Flow.
- **Téléchargements.** Les titres complets peuvent être conservés hors ligne.
  Les extraits SoundCloud `SNIP` et les webradios ne sont jamais téléchargés.
- **Bibliothèque locale.** Favoris, playlists, historique et couvertures restent
  dans le stockage de l'application.
- **Studio.** Fond image ou vidéo, voile, flou, saturation, accent, rayon,
  densité, horloge et points d'angle. Le tout sans compte.
- **Lecteur complet.** File d'attente, aléatoire, répétition, volume, raccourcis
  clavier, commandes multimédias et reprise de lecture.
- **Crédit FLXSL visible.** Le nom et l'identité FLXSL ne sont jamais masqués.

### Les seize sources

| # | Source | Type |
| ---: | --- | --- |
| 1 | **YouTube** | vidéos et audio public, via `yt-dlp` local |
| 2 | **SoundCloud** | titres publics complets, via relais local |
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

| Accueil | Recherche |
| --- | --- |
| ![Accueil FLXSL Sound](docs/windows-home.png) | ![Recherche FLXSL Sound](docs/windows-search.png) |

| Lecture | Studio |
| --- | --- |
| ![Lecture en cours](docs/windows-playing.png) | ![Studio FLXSL](docs/windows-studio.png) |

<p align="center">
  <img src="docs/windows-flow.png" alt="Flow FLXSL Sound" width="100%">
</p>

### Vie privée

- **Aucun compte FLXSL.** Aucun serveur FLXSL ne reçoit vos écoutes.
- **Aucune publicité, aucun traceur, aucune télémétrie.**
- **Aucune donnée envoyée à FlxSl.** Les requêtes partent directement vers les
  API et CDN publics des sources.
- **Stockage local.** Favoris, playlists, réglages et téléchargements restent
  dans `%APPDATA%\FLXSL Sound` et dans le stockage de l'application.
- **Aucun contournement de DRM, de compte payant ou de paywall.** Spotify n'est
  pas utilisé : son catalogue est protégé par Widevine.

Comme pour tout client qui interroge des services publics, votre adresse IP est
visible par ces services. Consultez leurs politiques si cela vous concerne.

### Limites assumées

- **L'EXE n'est pas signé.** SmartScreen et certains antivirus peuvent avertir.
  La suppression complète de ces avertissements exigerait un certificat
  commercial, non disponible pour ce projet indépendant.
- **Spotify n'est pas lisible.** Aucun crack Widevine n'est inclus, et il n'en
  existe pas de public.
- **YouTube dépend de `yt-dlp` et de YouTube.** Une évolution côté YouTube peut
  casser la lecture jusqu'à une mise à jour de `yt-dlp`.
- **SoundCloud dépend d'un relais local** pour le CORS et filtre les extraits
  `SNIP`. Les titres complets restent lisibles.
- **ccMixter exige un `Referer`** : le relais local le fournit.
- **Les webradios ne sont pas téléchargeables** et ne passent jamais dans le
  Flow.
- **Les sources publiques ne sont pas garanties.** Un catalogue peut retirer un
  titre ou fermer son API sans préavis.

### Mettre à jour

1. Téléchargez le nouveau ZIP.
2. Fermez FLXSL Sound.
3. Remplacez les fichiers de l'application en conservant `%APPDATA%\FLXSL Sound`.
4. Relancez `FLXSL Sound.exe`.

Les favoris, playlists, couvertures et réglages sont conservés. Aucune
désinstallation n'est nécessaire.

### Désinstaller

1. Fermez FLXSL Sound.
2. Supprimez le dossier de l'application.
3. Supprimez `%APPDATA%\FLXSL Sound` si vous voulez aussi effacer les favoris,
   playlists et téléchargements.

### Compiler depuis les sources

Le dossier [`source/`](source/) contient le code de l'application Windows :
`main.mjs`, `server.mjs`, le dossier `web/`, `package.json` et le lockfile.

Prérequis :

- Windows 10 ou 11 64 bits
- Node.js 20 ou plus récent
- npm
- `yt-dlp.exe` dans `source/bin/` (non versionné, trop volumineux)

```powershell
cd source
npm ci
powershell -ExecutionPolicy Bypass -File .\scripts\fetch-yt-dlp.ps1
npm start          # lance l'application en développement
npm run dist       # produit desktop-dist/FLXSL-Sound-1.5.3-portable.exe
```

`fetch-yt-dlp.ps1` télécharge la dernière version officielle de `yt-dlp.exe`
depuis GitHub. Aucun chemin personnel n'est codé en dur. Le build de production
utilise Electron 33 et electron-builder ; la configuration se trouve dans
`package.json`.

> Le binaire publié et le code source correspondent à la même version 1.5.3.
> Les seules différences de packaging sont les chemins de build, les certificats
> et les fichiers de documentation.

### Vérifier les fichiers

```text
b65c00bd756c82c20cc4d840c106fdbd1894f86bb8ab446b7e3af2a6d0120809  FLXSL-Sound-1.5.3-portable.exe
d42d269504f47dfdc9d91cea881f6715ae2ae5bce2d6fd38c7e9bb8740e6636d  FLXSL-Sound-1.5.3-Windows.zip
```

Sous PowerShell :

```powershell
Get-FileHash .\FLXSL-Sound-1.5.3-Windows.zip -Algorithm SHA256
```

Comparez la valeur obtenue avec `SHA256SUMS.txt` dans la release.

### Crédits et licence

FLXSL Sound est une **œuvre personnelle créée par FlxSl**. Le crédit
« FLXSL Sound — créé par FlxSl » doit rester visible. Toute version modifiée doit
être signalée clairement et ne doit pas être présentée comme officielle.

Le code source est publié pour la transparence et la vérification. Il ne
constitue pas une licence open source. La redistribution, la revente et le
retrait du crédit ne sont pas autorisés sans accord écrit.

Voir [`LICENCE.md`](LICENCE.md) et [`CREDITS.md`](CREDITS.md).

### Questions fréquentes

**Faut-il un compte ?**
Non. Aucun compte FLXSL, aucun compte Spotify, aucun abonnement.

**Pourquoi l'EXE fait-il presque 100 Mo ?**
Il embarque Chromium, le moteur Electron et l'interface complète. C'est le prix
d'une application de bureau autonome, sans dépendance à un navigateur installé.

**Pourquoi le ZIP est-il plus lourd que l'EXE ?**
Le ZIP contient l'EXE, `yt-dlp.exe`, le dossier `web/`, les guides et les
captures. L'EXE seul ne suffit pas pour une première installation.

**Puis-je l'utiliser hors ligne ?**
L'interface et les titres déjà téléchargés restent disponibles. La recherche,
les webradios et les nouveaux titres nécessitent Internet.

**Où sont mes téléchargements ?**
Dans le stockage local géré par l'application. Utilisez l'onglet
**Téléchargements** pour les lire ou les supprimer.

**FLXSL Sound lit-il Spotify ?**
Non. FLXSL Sound n'est ni affilié à Spotify ni un client Spotify. Aucun
contournement de Widevine n'est inclus.

---

## English

<p align="center">
  <img src="docs/banner-en.png" alt="FLXSL Sound — Windows music player with Flow, DIRECT and sixteen sources" width="100%">
</p>

### A player that asks for nothing

FLXSL Sound is a desktop music player built in the spirit of the big streaming
services — without an account, a subscription, ads or telemetry. Open the app,
search for an artist, a track or a genre, and play. The catalogue comes from
**sixteen families of public sources**: open APIs, Creative Commons catalogues,
public archives and live radio.

The app is **portable**: one executable, no installer, no Windows service. It
starts its own local server on `127.0.0.1`, opens its window and stays
self-contained. Favourites, playlists, artwork, settings and downloads stay on
your machine.

### Download

The official release is **1.5.3**, published on 9 December 2026.

| File | Size | Purpose |
| --- | ---: | --- |
| [`FLXSL-Sound-1.5.3-Windows.zip`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest) | 116.2 MiB | **Recommended.** Complete archive: EXE, `web/`, `server.mjs`, `yt-dlp.exe`, guides and screenshots. |
| [`FLXSL-Sound-1.5.3-portable.exe`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest) | 93.2 MiB | Standalone executable, for an existing extracted installation. |
| `SHA256SUMS.txt` | 1 KiB | SHA-256 checksums for the published files. |

> **Choose the ZIP for a first install.** The EXE alone does not include the
> `web/` folder or `bin/yt-dlp.exe`; it is meant for updating an existing
> extracted copy.

### Install in three minutes

1. Download `FLXSL-Sound-1.5.3-Windows.zip`.
2. Right-click → **Extract All** into a stable folder, for example
   `C:\Apps\FLXSL Sound`. Do not run the EXE from inside the ZIP preview.
3. Double-click **`FLXSL Sound.exe`**.

That is all. The app starts its local server, checks that it responds and opens
the window. No `.cmd`, `.bat` or PowerShell script to launch.

#### If SmartScreen appears

The executable is not signed with a commercial certificate. Windows may show
“Windows protected your PC”. Click **More info**, then **Run anyway**. This is
normal for an independent, unsigned Electron binary.

#### If an antivirus flags the EXE

A heuristic false positive is still possible on an unsigned Electron binary.
Restore the file from quarantine, then add the FLXSL Sound **folder** as a
one-time exception. The old hidden `.cmd` and PowerShell launchers were removed
in 1.5.3 and are no longer shipped.

Report a false positive:

- Avast: <https://www.avast.com/false-positive-file-form.php>
- Microsoft: <https://www.microsoft.com/en-us/wdsi/filesubmission>

#### Ports, log and data

| Item | Location |
| --- | --- |
| Local server | `http://127.0.0.1:47821` (fallback: 47822–47824) |
| Log | `%APPDATA%\FLXSL Sound\flxsl-sound.log` |
| Favourites, playlists, settings | `%APPDATA%\FLXSL Sound` |
| Downloads | app-managed local storage, available from the **Downloads** tab |

If the main port is busy, FLXSL Sound tries the next one. If a FLXSL instance is
already running, it is reused instead of opening a duplicate.

### Features

- **Unified search.** One field for tracks, artists and genres. Results are
  deduplicated and their sources are visible.
- **Flow.** A 24-track queue built from your searches, listens and favourites.
  It is interleaved, avoids duplicates and extends itself. Manually playing a
  track leaves Flow.
- **DIRECT.** Live radio is a continuous stream: **DIRECT** badge, no duration,
  no download, never in Flow.
- **Downloads.** Full tracks can be kept offline. SoundCloud `SNIP` previews and
  live radio are never downloaded.
- **Local library.** Favourites, playlists, history and artwork stay in the
  app's storage.
- **Studio.** Image or video background, dim, blur, saturation, accent, radius,
  density, clock and corner dots. No account required.
- **Full player.** Queue, shuffle, repeat, volume, keyboard shortcuts, media
  keys and resume.
- **Visible FLXSL credit.** The FLXSL name and identity are never hidden.

### The sixteen sources

| # | Source | Type |
| ---: | --- | --- |
| 1 | **YouTube** | public video and audio through local `yt-dlp` |
| 2 | **SoundCloud** | full public tracks through a local relay |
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

| Home | Search |
| --- | --- |
| ![FLXSL Sound home](docs/windows-home.png) | ![FLXSL Sound search](docs/windows-search.png) |

| Playing | Studio |
| --- | --- |
| ![Now playing](docs/windows-playing.png) | ![FLXSL Studio](docs/windows-studio.png) |

<p align="center">
  <img src="docs/windows-flow.png" alt="FLXSL Sound Flow" width="100%">
</p>

### Privacy

- **No FLXSL account.** No FLXSL server receives your listening history.
- **No ads, no trackers, no telemetry.**
- **No data sent to FlxSl.** Requests go directly to the public APIs and CDNs of
  each source.
- **Local storage.** Favourites, playlists, settings and downloads stay in
  `%APPDATA%\FLXSL Sound` and in the app's storage.
- **No DRM, paid-account or paywall bypass.** Spotify is not used: its catalogue
  is protected by Widevine.

As with any client that queries public services, your IP address is visible to
those services. Check their policies if that matters to you.

### Known limitations

- **The EXE is unsigned.** SmartScreen and some antivirus products may warn.
  Removing those warnings entirely would require a commercial certificate,
  which this independent project does not have.
- **Spotify is not playable.** No Widevine crack is included, and no public one
  exists.
- **YouTube depends on `yt-dlp` and YouTube.** A change on YouTube's side can
  break playback until `yt-dlp` is updated.
- **SoundCloud depends on a local relay** for CORS and filters `SNIP` previews.
  Full tracks remain playable.
- **ccMixter requires a `Referer`** header; the local relay provides it.
- **Live radio cannot be downloaded** and never enters Flow.
- **Public sources are not guaranteed.** A catalogue can remove a track or close
  its API without notice.

### Update

1. Download the new ZIP.
2. Close FLXSL Sound.
3. Replace the application files, keeping `%APPDATA%\FLXSL Sound`.
4. Run `FLXSL Sound.exe` again.

Favourites, playlists, artwork and settings are preserved. No uninstall is
required.

### Uninstall

1. Close FLXSL Sound.
2. Delete the application folder.
3. Delete `%APPDATA%\FLXSL Sound` if you also want to erase favourites,
   playlists and downloads.

### Build from source

The [`source/`](source/) folder contains the Windows application code:
`main.mjs`, `server.mjs`, `web/`, `package.json` and the lockfile.

Requirements:

- Windows 10 or 11, 64-bit
- Node.js 20 or newer
- npm
- `yt-dlp.exe` in `source/bin/` (not versioned; too large)

```powershell
cd source
npm ci
powershell -ExecutionPolicy Bypass -File .\scripts\fetch-yt-dlp.ps1
npm start          # run the app in development
npm run dist       # build desktop-dist/FLXSL-Sound-1.5.3-portable.exe
```

`fetch-yt-dlp.ps1` downloads the latest official `yt-dlp.exe` from GitHub. No
personal path is hard-coded. Production builds use Electron 33 and
electron-builder; configuration lives in `package.json`.

> The published binary and the source code correspond to the same 1.5.3
> version. Packaging differences are limited to build paths, certificates and
> documentation files.

### Verify the files

```text
b65c00bd756c82c20cc4d840c106fdbd1894f86bb8ab446b7e3af2a6d0120809  FLXSL-Sound-1.5.3-portable.exe
d42d269504f47dfdc9d91cea881f6715ae2ae5bce2d6fd38c7e9bb8740e6636d  FLXSL-Sound-1.5.3-Windows.zip
```

PowerShell:

```powershell
Get-FileHash .\FLXSL-Sound-1.5.3-Windows.zip -Algorithm SHA256
```

Compare the result with `SHA256SUMS.txt` from the release.

### Credits and licence

FLXSL Sound is a **personal work created by FlxSl**. The credit
“FLXSL Sound — created by FlxSl” must remain visible. Modified versions must be
clearly labelled and must not be presented as official.

The source is published for transparency and verification. It is not an
open-source licence. Redistribution, resale and removal of the credit are not
permitted without written permission.

See [`LICENCE.md`](LICENCE.md) and [`CREDITS.md`](CREDITS.md).

### FAQ

**Do I need an account?**
No. No FLXSL account, no Spotify account, no subscription.

**Why is the EXE almost 100 MB?**
It bundles Chromium, the Electron runtime and the complete interface. That is
the cost of a standalone desktop app that does not depend on an installed
browser.

**Why is the ZIP larger than the EXE?**
The ZIP contains the EXE, `yt-dlp.exe`, `web/`, the guides and the screenshots.
The EXE alone is not enough for a first install.

**Can I use it offline?**
The interface and already-downloaded tracks remain available. Search, live
radio and new tracks need an Internet connection.

**Where are my downloads?**
In app-managed local storage. Use the **Downloads** tab to play or delete them.

**Does FLXSL Sound play Spotify?**
No. FLXSL Sound is not affiliated with Spotify and is not a Spotify client. No
Widevine bypass is included.

---

<p align="center">
  <b>FLXSL Sound 1.5.3</b> · Windows 10/11 · portable · made by <b>FLXSL</b><br>
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest">Télécharger</a> ·
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-Android">Android</a> ·
  <a href="https://github.com/DevGalaxius/FLXSL-Sound-iOS">iOS</a>
</p>

> FLXSL Sound is an independent personal project. It is not affiliated with
> Spotify, YouTube, SoundCloud, Audius, Internet Archive or any other source.
> All trademarks, music, artwork and radio streams belong to their respective
> owners. No DRM, paid-account or paywall bypass is included.
