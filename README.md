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
  <img src="https://img.shields.io/badge/version-1.5.4-f4f2ee?style=for-the-badge" alt="Version 1.5.4">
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

L'application est **portable** : un dossier, aucun installateur, aucun service
Windows à créer. Elle démarre son propre serveur local sur `127.0.0.1`, ouvre sa
fenêtre et reste autonome. Les favoris, playlists, couvertures, réglages et
téléchargements restent sur votre machine.

<p align="center">
  <img src="docs/features-fr.png" alt="Les fonctions de FLXSL Sound" width="100%">
</p>

### Télécharger

La version officielle est **1.5.4**, publiée le 10 décembre 2026.

| Fichier | Taille | À quoi ça sert |
| --- | ---: | --- |
| [`FLXSL-Sound-1.5.4-Windows.zip`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest) | 291,8 Mio | **Recommandé.** Dossier complet décompressé : `FLXSL Sound.exe`, `web/`, `locales/`, `resources/`, `bin/yt-dlp.exe`, guides et captures. |
| `SHA256SUMS.txt` | 1 Kio | Empreintes SHA-256 des fichiers publiés. |

> **Ne séparez pas l'exécutable de son dossier.** Décompressez l'archive,
> gardez l'arborescence telle quelle, puis lancez `FLXSL Sound.exe` depuis le
> dossier.

### Contenu de la livraison Windows

| Fichier | Rôle |
| --- | --- |
| `FLXSL Sound.exe` | Application complète : serveur local + fenêtre |
| `LIRE-MOI.txt` | Les quatre réflexes au premier lancement |
| `locales/`, `resources/` | Ressources Electron (ne pas déplacer seules) |
| `bin/yt-dlp.exe` | Résolution YouTube |
| `web/` | Interface et code partagé |
| `Documentation/` | Guides, avertissement et captures |
| `Android/FLXSL-Sound.apk` | Version Android 1.5.4 · code 11 |
| `SHA256.txt` | Empreintes de vérification |

Aucun `.cmd`, aucun `.bat`, aucun script PowerShell n'est nécessaire au
lancement.

### Installation Windows

1. **Décompresser** `FLXSL-Sound-1.5.4-Windows.zip` dans un emplacement stable.
2. **Lancer** `FLXSL Sound.exe` par double-clic. La fenêtre s'ouvre après le
   démarrage du serveur local sur `127.0.0.1` (port 47821, ou le suivant s'il est
   occupé). Aucune installation, aucun droit administrateur.
3. **SmartScreen** — si Windows affiche « Windows a protégé votre PC », cliquez
   sur **Informations complémentaires**, puis **Exécuter quand même**.
4. **Antivirus** — un binaire Electron non signé peut être signalé par
   heuristique. Restaurez-le et ajoutez **le dossier** en exception une seule
   fois. Aucun certificat commercial n'est inclus, donc le faux positif peut
   revenir sur une nouvelle version.

Formulaires de retrait de faux positif :
[Avast](https://www.avast.com/false-positive-file-form.php) ·
[Microsoft](https://www.microsoft.com/en-us/wdsi/filesubmission).

### Nouveautés de la version 1.5.4

#### Bibliothèque sauvegardée dans un fichier

La bibliothèque ne dépend plus du port local. L'application écrit l'état complet
(favoris, playlists, réglages, historique, Flow) dans :

`%APPDATA%\FLXSL Sound\state.json`

Une copie de secours `state.bak.json` est conservée. Un changement de port, une
fermeture brutale ou un redémarrage ne peuvent plus faire apparaître une
bibliothèque vide. La première ouverture migre automatiquement l'ancien état
localStorage.

#### Flow à la Deezer : découverte d'abord

Le Flow ouvre sur un titre aimé, puis enchaîne surtout des découvertes issues des
artistes réels de vos likes. Un titre aimé revient environ une fois tous les
quinze titres, et jamais avant 60 titres de Flow : les likes ne tournent plus en
boucle.

Chaque vague résout jusqu'à huit artistes (puis deux artistes écoutés hors Flow),
cherche leur catalogue et écarte les reprises, réuploads et featurings
secondaires. Une seule version par morceau (original, sped up, duet, réupload)
grâce à un rapprochement par mots. Les titres de moins de 30 s, les karaokés et
les écritures non latines (sauf cyrillique) restent filtrés. Aucune requête
« musique triste » ou « chill » n'est envoyée au catalogue.

Le Flow s'adapte : un artiste écouté jusqu'au bout monte, un artiste sauté deux
fois sort des vagues suivantes. Les ambiances Mix, Triste, Chill, Content, Focus,
Love ne changent jamais le contenu : elles pondèrent seulement l'ordre des
découvertes et des rares likes.

Le cyrillique est pris en charge de bout en bout : recherche, affichage, graines
du Flow et dédoublonnage. Les anciens titres russes enregistrés avec des « ? »
sont récupérés automatiquement par leur identifiant au démarrage.

#### Flow borné à vos artistes

Un titre sans lien avec la bibliothèque est refusé, même si une ancienne file
persistée en contenait encore. Les files des versions précédentes (marquées
`flowSimilar` sans `flowV`) sont purgées au démarrage et reconstruites en
découverte ; seuls les likes et les voisins `flowV: 2` entrent dans la file.

#### Chips d'ambiance FLXSL

Les ambiances sont des carrés à bordure fine, dans le style FLXSL : accent rouge
sur la sélection, pas de pastilles arrondies.

#### Sauvegarde manuelle

Pour conserver ou transporter la bibliothèque, copier `state.json` depuis
`%APPDATA%\FLXSL Sound`. Pour la restaurer, remplacer le fichier puis relancer
l'application.

#### Ce qui ne change pas

Les seize familles de sources, le mode DIRECT, les téléchargements, les
couvertures, la lecture Android native et le crédit FLXSL restent identiques à la
1.5.3. Android passe en `versionCode 11` / `versionName 1.5.4`.

### Les sources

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

**Spotify n'est pas inclus.** Son catalogue est protégé par Widevine ; aucun
crack public ne permet de le lire sans compte. FLXSL utilise des API publiques,
des catalogues ouverts et des flux de radios publiques. Les extraits SoundCloud de
30 secondes sont filtrés.

### Données et désinstallation

- Données Windows : `%APPDATA%\FLXSL Sound` (favoris, playlists, couvertures,
  téléchargements, journal).
- Supprimer le dossier décompressé suffit. Les données restent dans `%APPDATA%`
  si vous voulez les conserver.

### Questions courtes

**L'application demande-t-elle un compte ?**
Non. Aucun compte FLXSL, aucun abonnement. Les favoris, playlists, couvertures et
téléchargements sont stockés localement.

**Où sont enregistrés les titres téléchargés ?**
Dans `%APPDATA%\FLXSL Sound`, pas dans le dossier Musique. Ils restent lisibles
hors ligne et disparaissent si vous effacez les données de l'application.

**Comment fonctionne le mode Flow ?**
Il ouvre sur un titre aimé puis enchaîne surtout des découvertes : les artistes
réels de vos likes (puis ceux que vous écoutez hors Flow), leur catalogue, une
seule version par morceau. Un like revient environ tous les quinze titres, et pas
avant 60 titres. Les ambiances pondèrent l'ordre sans changer le contenu. Les
webradios sont exclues.

**Pourquoi les webradios n'ont-elles pas de bouton de téléchargement ?**
Un direct est un flux continu, sans début ni fin. Il affiche **DIRECT** à la place
de la durée et ne peut pas être enregistré par l'application.

**Que faire si le port 47821 est occupé ?**
L'application réutilise un serveur FLXSL existant, ou bascule sur 47822–47824. Le
journal indique le port retenu dans `%APPDATA%\FLXSL Sound\flxsl-sound.log`.

**Que faire si YouTube ne trouve rien ?**
Vérifiez `bin/yt-dlp.exe`, relancez l'application ou mettez yt-dlp à jour. Le reste
du catalogue fonctionne sans lui.

**Pourquoi l'antivirus signale-t-il encore l'exécutable ?**
Un binaire Electron non signé peut être classé par heuristique. Le déclencheur
`IDP.Generic` de la 1.5.2 était le `.cmd` avec PowerShell caché ; il a été
supprimé. Signalez le fichier à Avast ou Microsoft avec les formulaires ci-dessus.

### Vérification des fichiers

Les empreintes attendues sont dans `SHA256SUMS.txt` et dans
`Documentation/SHA256.txt`.

```powershell
Get-FileHash ".\FLXSL Sound.exe" -Algorithm SHA256
Get-FileHash ".\Android\FLXSL-Sound.apk" -Algorithm SHA256
Get-FileHash ".\bin\yt-dlp.exe" -Algorithm SHA256
```

Empreintes de la version 1.5.4 :

```
2BCB8E2601CC0A1E6F16161B53E9059DF5E836D7CA8B5016B089DE4522E77326  FLXSL Sound.exe
A1B482AED4F0FF2D847D15EA746A38F12BDF1D3B4AAB3242046B68DA8BA27185  Android\FLXSL-Sound.apk
```

### Compiler depuis les sources

```powershell
git clone https://github.com/DevGalaxius/FLXSL-Sound-Windows.git
cd FLXSL-Sound-Windows\source
npm ci
powershell -ExecutionPolicy Bypass -File scripts\fetch-yt-dlp.ps1
npm run dist
```

Le résultat est produit dans `desktop-dist\win-unpacked\`. Le build publié est
celui de ce dossier, sans auto-extracteur : l'archive de release est un ZIP du
dossier `win-unpacked`.

---

## English

### A player that asks for nothing

FLXSL Sound is a desktop music player in the spirit of the big platforms — no
account, no subscription, no ads, no telemetry. Open it, search an artist, a
track or a style, and the music starts. The catalogue comes from **sixteen
families of public sources**: open APIs, Creative Commons catalogues, public
archives and web radios.

The app is **portable**: a folder, no installer, no Windows service. It starts its
own local server on `127.0.0.1`, opens its window, and stays self-contained.
Favourites, playlists, artwork, settings and downloads stay on your machine.

### Download

The official version is **1.5.4**, released on 10 December 2026.

| File | Size | Purpose |
| --- | ---: | --- |
| [`FLXSL-Sound-1.5.4-Windows.zip`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/latest) | 291.8 MiB | **Recommended.** Full unpacked folder: `FLXSL Sound.exe`, `web/`, `locales/`, `resources/`, `bin/yt-dlp.exe`, guides and screenshots. |
| `SHA256SUMS.txt` | 1 KiB | SHA-256 checksums for the published files. |

> **Do not separate the executable from its folder.** Extract the archive, keep
> the tree intact, then launch `FLXSL Sound.exe` from inside the folder.

### Windows installation

1. **Extract** `FLXSL-Sound-1.5.4-Windows.zip` to a stable location.
2. **Launch** `FLXSL Sound.exe`. The window opens after the local server starts
   on `127.0.0.1` (port 47821, or the next free port). No installation, no admin
   rights.
3. **SmartScreen** — if Windows shows “Windows protected your PC”, click **More
   info**, then **Run anyway**.
4. **Antivirus** — an unsigned Electron binary can be flagged heuristically.
   Restore it and add **the folder** as an exception once. No commercial
   certificate is included, so the false positive may return with a new build.

False-positive forms:
[Avast](https://www.avast.com/false-positive-file-form.php) ·
[Microsoft](https://www.microsoft.com/en-us/wdsi/filesubmission).

### What's new in 1.5.4

- **Library saved to a file.** Full state (favourites, playlists, settings,
  history, Flow) is written to `%APPDATA%\FLXSL Sound\state.json`, with a
  `state.bak.json` backup. A port change or a crash can no longer produce an empty
  library. The legacy localStorage state is migrated automatically on first open.
- **Discovery-first Flow.** Flow starts on a liked track, then mostly discovery
  from the real artists behind your likes. A liked track returns roughly once
  every fifteen tracks, and never before 60 Flow tracks. Each wave resolves up to
  eight artists, drops covers, re-uploads and secondary features, and keeps one
  version per song. No mood-keyword catalogue searches.
- **Flow bounded to your artists.** Tracks unrelated to the library are refused.
  Legacy `flowSimilar` queues without `flowV` are purged and rebuilt as discovery.
- **FLXSL mood chips.** Square, thin-border chips with a red accent on selection.
- **Cyrillic end to end.** Search, display, Flow seeds and de-duplication. Old
  Russian titles stored with `?` placeholders are recovered by ID at startup.
- **Manual backup.** Copy `state.json` from `%APPDATA%\FLXSL Sound` to keep or move
  the library; replace it and restart to restore.
- **Unchanged:** the sixteen source families, DIRECT mode, downloads, artwork,
  native Android playback and the FLXSL credit. Android is `versionCode 11` /
  `versionName 1.5.4`.

### Sources

SoundCloud, YouTube, Audius, Internet Archive, Openverse (Jamendo and Creative
Commons catalogues), Wikimedia Commons, ccMixter, Free Music Archive, HearThis,
Radio Browser, SomaFM, Radio France (FIP, France Musique, Mouv'), NTS, Radio
Paradise, Radio Swiss and KEXP. Web radios are continuous streams shown as
**DIRECT**: no duration, no download, never in Flow.

**Spotify is not included.** Its catalogue is protected by Widevine; there is no
public crack that plays it without an account. FLXSL Sound uses public APIs, open
catalogues and public radio streams. SoundCloud 30-second snippets are filtered.

### Data and uninstall

- Windows data: `%APPDATA%\FLXSL Sound` (favourites, playlists, artwork,
  downloads, log).
- Delete the extracted folder to uninstall. Data remains in `%APPDATA%` if you
  want to keep it.

### Build from source

```powershell
git clone https://github.com/DevGalaxius/FLXSL-Sound-Windows.git
cd FLXSL-Sound-Windows\source
npm ci
powershell -ExecutionPolicy Bypass -File scripts\fetch-yt-dlp.ps1
npm run dist
```

Output lands in `desktop-dist\win-unpacked\`. The published build is that folder
zipped, not a self-extracting executable.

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
