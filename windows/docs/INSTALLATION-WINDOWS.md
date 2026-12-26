# FLXSL Sound — Guide d'installation Windows

**Version 1.5.6 · `FLXSL Sound.exe` · Windows 10/11 64 bits · portable**

> L'exécutable s'appelle `FLXSL Sound.exe` et se trouve à la racine du dossier livré.
> Garde tout le dossier ensemble : l'exe a besoin des fichiers voisins pour démarrer.

> Guide illustré à ouvrir dans un navigateur : **`GUIDE-WINDOWS.html`**.
> Cette page est la version texte, rapide à lire ou à imprimer.

---

## AVERTISSEMENT — ŒUVRE PERSONNELLE FLXSL

**FLXSL Sound est une œuvre personnelle créée par FlxSl.** Le nom FLXSL, l'identité
visuelle, l'interface et le code d'origine doivent rester clairement attribués à
**FlxSl**, de manière visible et non dissimulée.

**Toute modification, redistribution, revente ou présentation comme votre propre
création est interdite sans autorisation écrite de FlxSl.** Si vous modifiez ou
redistribuez ce logiciel, vous devez conserver le crédit « FLXSL Sound — créé par
FlxSl » bien visible, indiquer clairement vos modifications, ne pas masquer ni
remplacer l'identité FLXSL, et ne pas faire payer l'accès.

Le logiciel est fourni tel quel, sans garantie. Les marques et contenus appartiennent
à leurs propriétaires. Aucun contournement de DRM, de compte payant ou de paywall
n'est inclus.

---

## Avant de commencer

| Élément | Valeur |
| --- | --- |
| Fichier | `FLXSL Sound.exe` |
| Format | Portable, aucun installateur |
| Windows | 10 / 11, 64 bits |
| Compte requis | Aucun |
| Prix | Gratuit |
| Données | `%APPDATA%\FLXSL Sound` |

L'exécutable n'est pas signé par un certificat commercial. Windows SmartScreen peut
donc afficher un avertissement au premier lancement : c'est attendu.

---

## Installation en quatre étapes

### 01 · Ouvrir le dossier

Le dossier livré est déjà prêt. Ne sépare pas l'exécutable des fichiers voisins :
`locales/`, `resources/` et les dll sont nécessaires. Déplace le dossier entier si
besoin.

### 02 · Lancer l'application

Double-cliquez sur **`FLXSL Sound.exe`**. Une fenêtre FLXSL s'ouvre ; le serveur
local démarre sur `127.0.0.1` (port 47821, ou le suivant s'il est occupé). Aucune
installation, aucun droit administrateur.

### 03 · SmartScreen

Si Windows affiche « Windows a protégé votre PC », cliquez sur **Informations
complémentaires**, puis **Exécuter quand même**.

### 04 · Antivirus

Le fichier `.cmd` qui déclenchait la détection Avast **IDP.Generic** n'est plus
livré. Il n'y a plus de PowerShell caché dans le paquet. L'exécutable reste non
signé : si un antivirus le signale encore, restaurez-le et ajoutez **le dossier**
en exception une seule fois. Le fichier ne contient ni publicité ni télémétrie.

Pour faire corriger un faux positif :
`https://www.avast.com/false-positive-file-form.php` ou
`https://www.microsoft.com/en-us/wdsi/filesubmission`.

---

## Démarrage automatique

`FLXSL Sound.exe` fait tout seul ce que faisait `FLXSL Sound.cmd` en 1.5.2 :

- démarrage du serveur local sur `127.0.0.1:47821` ;
- vérification `/api/health` avant d'ouvrir la fenêtre ;
- réutilisation d'un serveur FLXSL déjà lancé ;
- ports de secours `47822` à `47824` si le port principal est pris ;
- journal dans `%APPDATA%\FLXSL Sound\flxsl-sound.log` ;
- fenêtre d'erreur avec bouton **Ouvrir le journal**.

Aucun Node.js, aucun Chrome, aucun `.cmd` n'est requis.

---

## Nouveautés de la 1.5.6

- **Bouton Télécharger sur Discord** : sous le statut d'écoute, un bouton
  « Télécharger » ouvre `https://flxsl-sound.pages.dev`. Il est visible par les
  autres utilisateurs Discord (pas sur votre propre profil), reste présent en
  lecture, en pause, en direct et sans pochette, et disparaît avec le statut à
  la fermeture du lecteur.
- Android et iOS restent en 1.5.4.

## Nouveautés de la 1.5.5

- **Statut Discord (Rich Presence)** : sous Windows, l'écoute en cours s'affiche
  sur le profil Discord — type « Écoute », titre, artiste, pochette et barre de
  progression. La pause retire la barre, la reprise la remet ; les webradios en
  direct restent sans fin. Sans pochette, le logo FLXSL Sound sert d'image.
- **Réglage** : Studio → Discord. Coller l'Application ID d'une application
  Discord « FLXSL Sound » créée sur `discord.com/developers/applications`, puis
  **Appliquer**. L'état (connecté, ID refusé, Discord introuvable, désactivé)
  s'affiche sous le champ ; le réglage est conservé dans
  `%APPDATA%\FLXSL Sound\discord.json`.
- **Connexion locale** : tube nommé `\\.\pipe\discord-ipc-0` à `9` du client
  Discord, reconnexion automatique, activité effacée à la fermeture. Aucun
  paquet réseau.
- **Ports** : la variable `FLXSL_PORTS` (`48421,48422` par exemple) force une
  autre plage de ports du serveur local ; sans elle, 47821 à 47824.
- Android et iOS restent en 1.5.4 ; le bloc Discord du Studio est masqué hors
  Windows.

## Nouveautés de la 1.5.4

- **Bibliothèque persistante** : favoris, playlists et réglages sont écrits dans
  `%APPDATA%\FLXSL Sound\state.json` avec une copie `state.bak.json`. Un changement
  de port ou une fermeture brutale ne vide plus la bibliothèque.
- **Migration automatique** : l'ancien état localStorage est repris à la première
  ouverture.
- **Flow découverte** : ouverture sur un like, puis surtout des titres des artistes
  réels de la bibliothèque (puis de vos écoutes hors Flow). Un like revient environ
  tous les quinze titres, pas avant 60 titres. Le Flow retient les artistes finis et
  écarte ceux sautés deux fois. Mix, Triste, Chill, Content, Focus et Love pondèrent
  seulement l'ordre ; chips carrées style FLXSL.
- **Sauvegarde** : copier `state.json` pour archiver ou transférer la bibliothèque.
- **Android** : versionCode 11, versionName 1.5.4.

## Nouveautés de la 1.5.3

- **Un seul exécutable** : `FLXSL Sound.exe` démarre le serveur local, vérifie sa
  santé et ouvre la fenêtre. Plus besoin de lancer un `.cmd` avant.
- **Suppression de `FLXSL Sound.cmd` et `launch.ps1`** : le PowerShell caché qui
  déclenchait Avast `IDP.Generic` n'existe plus.
- **Démarrage résilient** : réutilisation d'une instance FLXSL, ports de secours
  `47822`–`47824`, journal `%APPDATA%\FLXSL Sound\flxsl-sound.log`.
- **Erreur propre** : au lieu d'une fenêtre vide, un message clair propose d'ouvrir
  le journal.
- **Android** : versionCode 10, versionName 1.5.3, même catalogue que la 1.5.2.

## Nouveautés de la 1.5.2

- **HearThis** : mixes, DJ sets et titres complets via `api-v2.hearthis.at`.
  La lecture utilise `stream_url`, jamais les extraits.
- **Openverse élargi** : fournisseurs avec fichier audio complet, durée minimale de
  35 secondes ; les extraits freesound sont écartés. Le badge affiche **Openverse**.
- **Radio Paradise, Radio Swiss et KEXP** : nouvelles webradios en direct.
- **Téléchargements Openverse** : compatibles avec les CDN qui refusent
  `Cache-Control: no-cache`.
- **Webradios NTS** : lecture directe corrigée, sans forcer CORS sur l'élément audio.
- **Android** : Openverse et HearThis passent par le lecteur natif.

## Nouveautés de la 1.5.0

- **Flow** : file construite depuis les titres aimés, complétée par leurs voisins
  réels (même artiste résolu). Un titre lancé manuellement quitte le Flow.
- **Samsung A56** : flou et vidéo de fond coupés pendant la frappe, lignes de résultat
  compactes (`data-ctx-key`), recherche différée de 340 ms.
- **ccMixter** : remixes et instrumentaux Creative Commons via le relais local.
- **Free Music Archive** : catalogue libre via Internet Archive.
- **Radio Browser, SomaFM, Radio France, NTS** : webradios en direct.
- **DIRECT** : les webradios n'ont pas de durée, ne se téléchargent pas et n'entrent
  pas dans le Flow.
- ccMixter n'est pas téléchargeable dans l'application ; les autres titres complets
  restent téléchargeables.

---

## Les sources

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

**Spotify n'est pas inclus.** Son catalogue est protégé par Widevine ; aucun crack
public ne permet de le lire sans compte. FLXSL utilise des API publiques, des
catalogues ouverts et des flux de radios publiques. Les extraits SoundCloud de
30 secondes sont filtrés. Ne téléchargez que ce que vous avez le droit de conserver.

---

## Questions courtes

**Les titres russes ou non latins s'affichent-ils correctement ?**
Oui. Le cyrillique est lu, enregistré et affiché tel quel dans la recherche, la
bibliothèque, le Flow et l'historique. Un ancien titre russe enregistré avec des
« ? » par une version précédente est récupéré automatiquement au démarrage.

**Comment afficher ce que j'écoute sur Discord ?**
Créez une application Discord nommée « FLXSL Sound » sur
`discord.com/developers/applications`, copiez son Application ID, puis dans
FLXSL Sound ouvrez Studio → Discord, collez l'ID et cliquez sur Appliquer.
Discord doit être lancé sur le même PC. Tant que vous jouez un titre, il
apparaît sur votre profil avec la progression et un bouton « Télécharger » vers
https://flxsl-sound.pages.dev ; Android et iOS ne sont pas concernés.

**L'application demande-t-elle un compte ?**
Non. Aucun compte FLXSL, aucun abonnement. Les favoris, playlists, couvertures et
téléchargements sont stockés localement.

**Où sont enregistrés les titres téléchargés ?**
Dans `%APPDATA%\FLXSL Sound`, pas dans le dossier Musique. Ils restent lisibles hors
ligne et disparaissent si vous effacez les données de l'application.

**Comment fonctionne le mode Flow ?**
Il ouvre sur un titre aimé puis enchaîne surtout des découvertes : les artistes
réels de vos likes (puis ceux que vous écoutez hors Flow), leur catalogue, une
seule version par morceau. Un like revient environ tous les quinze titres, et pas
avant 60 titres. Le Flow retient les artistes écoutés jusqu'au bout et écarte ceux
que vous sautez deux fois. Les ambiances Mix, Triste, Chill, Content, Focus et Love
pondèrent l'ordre sans changer le contenu. Aucune recherche d'ambiance libre, donc
pas de catalogue étranger. Les webradios sont exclues. Un titre lancé manuellement
quitte le Flow.

**Pourquoi les webradios n'ont-elles pas de bouton de téléchargement ?**
Un direct est un flux continu, sans début ni fin. Il affiche **DIRECT** à la place de
la durée et ne peut pas être enregistré par l'application.

**Que faire si YouTube ne trouve rien ?**
Vérifiez `bin/yt-dlp.exe`, relancez l'application ou mettez yt-dlp à jour. Le reste du
catalogue fonctionne sans lui.

---

## Vérification des fichiers

Les empreintes attendues sont dans `SHA256SUMS.txt`.

```powershell
Get-FileHash ".\FLXSL Sound.exe" -Algorithm SHA256
Get-FileHash ".\FLXSL-Sound.apk" -Algorithm SHA256
Get-FileHash ".\bin\yt-dlp.exe" -Algorithm SHA256
```

---

FLXSL Sound — projet personnel créé par **FlxSl**.
Toute modification ou redistribution doit conserver le crédit FLXSL visible et
signaler les changements. Les marques et contenus appartiennent à leurs propriétaires.
