# FLXSL Sound — Guide d'installation Windows

**Version 1.5.3 · `FLXSL Sound.exe` · Windows 10/11 64 bits · portable**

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

### 01 · Décompresser

Clic droit sur le ZIP → **Extraire tout**. Ne lancez pas l'exécutable depuis
l'intérieur du ZIP : Windows le bloque parfois. Gardez le dossier complet :
`web/` et `bin/` sont nécessaires au fonctionnement normal.

### 02 · Lancer l'application

Double-cliquez sur **`FLXSL Sound.exe`**. Une fenêtre FLXSL s'ouvre ; le serveur
local démarre sur `127.0.0.1:47821`. Aucune installation, aucun droit administrateur.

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

- **Flow** : file de 24 titres basée sur les recherches, écoutes et favoris,
  entrelacée et complétée automatiquement. Un titre lancé manuellement quitte le Flow.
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

**L'application demande-t-elle un compte ?**
Non. Aucun compte FLXSL, aucun abonnement. Les favoris, playlists, couvertures et
téléchargements sont stockés localement.

**Où sont enregistrés les titres téléchargés ?**
Dans `%APPDATA%\FLXSL Sound`, pas dans le dossier Musique. Ils restent lisibles hors
ligne et disparaissent si vous effacez les données de l'application.

**Comment fonctionne le mode Flow ?**
Il part de vos recherches, écoutes et favoris, entrelace les titres proches et
complète la file pour éviter les trous. Il ne tire pas au hasard et ne mélange pas les
webradios. Un titre lancé manuellement quitte le Flow.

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
Get-FileHash ".\FLXSL-Sound-1.5.3-Windows.zip" -Algorithm SHA256
Get-FileHash ".\bin\yt-dlp.exe" -Algorithm SHA256
```

---

FLXSL Sound — projet personnel créé par **FlxSl**.
Toute modification ou redistribution doit conserver le crédit FLXSL visible et
signaler les changements. Les marques et contenus appartiennent à leurs propriétaires.
