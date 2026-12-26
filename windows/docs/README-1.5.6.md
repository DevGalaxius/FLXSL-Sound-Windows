# FLXSL Sound

**Version 1.5.6 — décembre 2026**

Lecteur musical de bureau et Android dans l'esprit de Spotify, avec l'identité FLXSL.
Aucun compte, aucune publicité, aucun abonnement, aucune limite d'écoute.

Le catalogue réunit **seize familles de sources** : SoundCloud, YouTube, Audius,
Internet Archive, Openverse (Jamendo et catalogues Creative Commons), Wikimedia
Commons, ccMixter, Free Music Archive, Radio Browser, SomaFM, Radio France (FIP,
France Musique, Mouv'), NTS, HearThis, Radio Paradise, Radio Swiss et KEXP.
Les titres sont lus en intégralité lorsqu'ils sont disponibles ; les webradios sont
des flux continus affichés **DIRECT**.

> ## AVERTISSEMENT — ŒUVRE PERSONNELLE FLXSL
>
> **FLXSL Sound est une œuvre personnelle créée par FlxSl.** Le nom FLXSL, l'identité
> visuelle, l'interface et le code d'origine doivent rester clairement attribués à
> **FlxSl**, de manière visible et non dissimulée.
>
> **Toute modification, redistribution, revente ou présentation comme votre propre
> création est interdite sans autorisation écrite de FlxSl.** Si vous modifiez ou
> redistribuez ce logiciel, vous devez conserver le crédit « FLXSL Sound — créé par
> FlxSl » bien visible, indiquer clairement vos modifications, ne pas masquer ni
> remplacer l'identité FLXSL, et ne pas faire payer l'accès.
>
> Le logiciel est fourni tel quel, sans garantie. Les marques et les contenus
> appartiennent à leurs propriétaires respectifs. Aucun contournement de DRM, de
> compte payant ou de paywall n'est inclus.

> **À lire — Spotify et le DRM**
>
> FLXSL Sound n'est ni affilié à Spotify, ni un client Spotify. Spotify protège son
> catalogue avec Widevine ; il n'existe pas de crack public permettant de lire son
> catalogue sans compte. Aucun contournement de DRM n'est inclus ici.
>
> Les sources utilisées sont des API publiques, des catalogues ouverts ou des flux
> de radios publiques. Les extraits SoundCloud (`SNIP`) restent filtrés : ils
> n'apparaissent ni dans les résultats ni dans les téléchargements.

![Bienvenue](desktop-bienvenue.png)

---

## Nouveautés de la version 1.5.6

**Windows. Bouton « Télécharger » sur le statut Discord.**

Le statut Discord (Rich Presence) affiche désormais, sous l'activité d'écoute,
un bouton **« Télécharger »** qui ouvre le site de présentation :
`https://flxsl-sound.pages.dev`. Le bouton est visible par les autres
utilisateurs qui consultent votre profil Discord (Discord ne l'affiche pas sur
votre propre profil). Il reste présent en lecture, en pause, sur les webradios
en direct et pour un titre sans pochette ; il disparaît avec le statut à la
fermeture du lecteur.

Le reste de la 1.5.6 est identique à la 1.5.5 : catalogue, Flow, DIRECT,
téléchargements, Studio, statut Discord, Android et iOS restent en 1.5.4.

---

## Nouveautés de la version 1.5.5

**Windows. Statut Discord (Rich Presence).**

### Ce que vos amis voient sur Discord

Quand vous écoutez un titre dans FLXSL Sound sous Windows, votre profil Discord
affiche « Écoute FLXSL Sound » avec le titre, l'artiste, la pochette et la barre
de progression. En pause, le titre reste affiché sans barre ; à la reprise, la
progression repart de l'endroit courant. Les webradios en direct restent
affichées sans fin. Un titre sans pochette montre le logo FLXSL Sound.

### Réglage dans le Studio

Ouvrez **Studio → Discord**. Collez l'Application ID d'une application Discord
nommée « FLXSL Sound », créée sur `discord.com/developers/applications`, puis
cliquez sur **Appliquer**. Le statut passe au vert (« Connecté à Discord »).
Le réglage est conservé dans `%APPDATA%\FLXSL Sound\discord.json` avec le bouton
d'activation. Discord doit tourner sur le même PC ; l'application se reconnecte
seule s'il démarre après elle. La fermeture de FLXSL efface le statut. Aucun
paquet réseau n'est ajouté : tout passe par le tube local du client Discord.

### Ce qui ne change pas dans la 1.5.5

Catalogue, Flow, DIRECT, téléchargements, Studio et crédit FLXSL sont identiques
à la 1.5.4. Android et iOS restent en 1.5.4 ; le bloc Discord du Studio n'apparaît
que sur Windows.

---

## Nouveautés de la version 1.5.4

### Bibliothèque sauvegardée dans un fichier

La bibliothèque ne dépend plus du port local. L'application écrit l'état complet
(favoris, playlists, réglages, historique, Flow) dans :

`%APPDATA%\FLXSL Sound\state.json`

Une copie de secours `state.bak.json` est conservée. Un changement de port, une
fermeture brutale ou un redémarrage ne peuvent plus faire apparaître une
bibliothèque vide. La première ouverture migre automatiquement l'ancien état
localStorage.

### Flow à la Deezer : découverte d'abord

Le Flow ouvre sur un titre aimé, puis enchaîne surtout des découvertes issues des
artistes réels de vos likes. Un titre aimé revient environ une fois tous les
quinze titres, et jamais avant 60 titres de Flow : les likes ne tournent plus en
boucle.

Chaque vague résout jusqu'à huit artistes (puis deux artistes écoutés hors Flow),
cherche leur catalogue et écarte les reprises, réuploads et featurings secondaires.
Une seule version par morceau (original, sped up, duet, réupload) grâce à un
rapprochement par mots. Les titres de moins de 30 s, les karaokés et les écritures
non latines (sauf cyrillique) restent filtrés. Aucune requête « musique triste »
ou « chill » n'est envoyée au catalogue.

Le Flow s'adapte : un artiste écouté jusqu'au bout monte, un artiste sauté deux
fois sort des vagues suivantes. Les ambiances Mix, Triste, Chill, Content, Focus,
Love ne changent jamais le contenu : elles pondèrent seulement l'ordre des
découvertes et des rares likes.

Le cyrillique est pris en charge de bout en bout : recherche, affichage, graines
du Flow et dédoublonnage. Les anciens titres russes enregistrés avec des « ? »
sont récupérés automatiquement par leur identifiant au démarrage.

### Flow borné à vos artistes

Un titre sans lien avec la bibliothèque est refusé, même si une ancienne file
persistée en contenait encore. Les files des versions précédentes (marquées
`flowSimilar` sans `flowV`) sont purgées au démarrage et reconstruites en
découverte ; seuls les likes et les voisins `flowV: 2` entrent dans la file.

### Chips d'ambiance FLXSL

Les ambiances sont des carrés à bordure fine, dans le style FLXSL : accent rouge sur
la sélection, pas de pastilles arrondies.

### Sauvegarde manuelle

Pour conserver ou transporter la bibliothèque, copier `state.json` depuis
`%APPDATA%\FLXSL Sound`. Pour la restaurer, remplacer le fichier puis relancer
l'application.

### Ce qui ne change pas

Les seize familles de sources, le mode DIRECT, les téléchargements, les couvertures,
la lecture Android native et le crédit FLXSL restent identiques à la 1.5.3. Android
passe en `versionCode 11` / `versionName 1.5.4`.

---

## Nouveautés de la version 1.5.3

### Un seul fichier, un seul double-clic

`FLXSL Sound.exe` fait désormais tout seul ce que faisaient le lanceur et le script
PowerShell :

- démarrage du serveur local sur `127.0.0.1:47821` ;
- vérification de santé du serveur avant d'ouvrir la fenêtre ;
- réutilisation d'un serveur FLXSL déjà lancé ;
- ports de secours `47822` à `47824` si le port principal est occupé par un autre
  programme ;
- journal de démarrage dans `%APPDATA%\FLXSL Sound\flxsl-sound.log` ;
- message d'erreur clair avec bouton **Ouvrir le journal** au lieu d'une fenêtre vide.

### Plus de `.cmd`, plus de PowerShell caché

`FLXSL Sound.cmd` et `launch.ps1` ont été supprimés de la livraison. Le fichier qui
déclenchait la détection Avast **IDP.Generic** n'existe plus. Il n'y a plus de
`powershell -ExecutionPolicy Bypass -WindowStyle Hidden` dans le paquet : c'était
exactement la forme qu'un antivirus surveille.

### Antivirus et SmartScreen

Un exécutable Electron non signé peut encore être signalé par un antivirus ou par
SmartScreen. C'est un faux positif lié à l'absence de certificat commercial, pas à
un comportement du logiciel. Dans le cas normal :

1. copier le dossier livré dans un emplacement stable ;
2. lancer `FLXSL Sound.exe` ;
3. si SmartScreen affiche « Windows a protégé votre PC », cliquer sur
   **Informations complémentaires**, puis **Exécuter quand même** ;
4. si un antivirus signale encore l'exécutable, le restaurer depuis la quarantaine
   et ajouter **le dossier** en exception une seule fois.

Aucune exception n'est nécessaire pour les fichiers `.bat`, `.cmd` ou PowerShell :
ils ne sont plus livrés. Pour faire retirer un faux positif, le formulaire Avast est
ici : `https://www.avast.com/false-positive-file-form.php`. Le formulaire Microsoft
est ici : `https://www.microsoft.com/en-us/wdsi/filesubmission`.

### Ce qui ne change pas

Les seize familles de sources, le Flow, le mode DIRECT, les téléchargements, les
couvertures, la lecture Android native et le crédit FLXSL restent identiques à la
1.5.2. Android passe simplement en `versionCode 10` / `versionName 1.5.3` pour rester
aligné avec Windows.

---

## Nouveautés de la version 1.5.2

### HearThis

HearThis rejoint le catalogue avec des mixes, des DJ sets et des titres complets.
La recherche utilise l'API publique `api-v2.hearthis.at` et la lecture s'appuie sur
`stream_url`, jamais sur les extraits de 30 secondes. Les mixes longs restent lisibles
et téléchargeables ; les fichiers sont complets, sans DRM.

### Openverse élargi

Openverse ne se limite plus à Jamendo : les fournisseurs qui exposent un fichier audio
complet sont acceptés, avec une durée minimale de 35 secondes. Les banques de sons
dont l'URL n'est qu'un extrait (freesound) sont écartées. Le fournisseur d'origine
reste visible dans le genre, et le badge affiche **Openverse**.

### Flow par ambiance

Le Flow part des titres aimés. Six ambiances — Mix, Triste, Chill, Content,
Focus, Love — changent l'ordre : les likes qui portent les mots-clés passent
devant. La file se complète ensuite avec les voisins réels de ces likes : même
artiste résolu, autres titres, une seule version par morceau. Les webradios
restent exclues.

### Nouvelles webradios

Radio Paradise (Main, Mellow, Rock, Global, Beyond), Radio Swiss (Classic, Jazz, Pop)
et KEXP Seattle rejoignent Radio Browser, SomaFM, Radio France et NTS. Toutes sont
des flux continus : badge **DIRECT**, aucune durée, aucun téléchargement, aucune
entrée dans le Flow.

### Android

HearThis, Openverse et les webradios passent par le lecteur natif Android. NTS et
Radio Swiss ont été validés en lecture directe. Le téléchargement Openverse utilise
les en-têtes attendus par le CDN Jamendo.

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

## Contenu de la livraison Windows

| Fichier | Rôle |
| --- | --- |
| `FLXSL Sound.exe` | Application complète : serveur local + fenêtre |
| `COMMENCER-ICI.txt` | Les quatre réflexes au premier lancement |
| `bin/yt-dlp.exe` | Résolution YouTube |
| `web/` | Interface et code partagé |
| `docs/` | Captures des guides |
| `GUIDE-WINDOWS.html` | Guide illustré |
| `INSTALLATION-WINDOWS.md` | Guide texte |
| `README-1.5.4.md` | Ce document |
| `SHA256SUMS.txt` | Empreintes de vérification |
| `!-AVERTISSEMENT-IMPORTANT.txt` | Crédit et droits |

Aucun `.cmd`, aucun `.bat`, aucun script PowerShell n'est nécessaire au lancement.

---

## Installation Windows

### 01 · Ouvrir le dossier

Le dossier livré est déjà prêt. Ne sépare pas l'exécutable des fichiers voisins :
`locales/`, `resources/` et les dll servent au fonctionnement normal. Déplace le
dossier entier si besoin.

### 02 · Lancer

Double-cliquez sur **`FLXSL Sound.exe`**. La fenêtre s'ouvre après le démarrage du
serveur local sur `127.0.0.1` (port 47821, ou le suivant s'il est occupé). Aucune
installation, aucun droit administrateur.

### 03 · SmartScreen

Si Windows affiche « Windows a protégé votre PC », cliquez sur **Informations
complémentaires**, puis **Exécuter quand même**.

### 04 · Antivirus

Le fichier `.cmd` qui déclenchait `IDP.Generic` n'est plus livré. Si l'exécutable
non signé est encore signalé, restaurez-le et ajoutez le dossier en exception une
seule fois. Le logiciel ne contient ni publicité ni télémétrie.

---

## Installation Android

1. Copier `FLXSL-Sound.apk` sur le téléphone.
2. Autoriser l'installation depuis cette source si Android le demande.
3. Installer, puis ouvrir **FLXSL Sound**.
4. La version affichée doit être **1.5.4 · code 11**.

L'APK est signé avec la clé de développement FLXSL. Android peut afficher un
avertissement d'installation hors Play Store : c'est attendu.

---

## Données et désinstallation

- Données Windows : `%APPDATA%\FLXSL Sound` (favoris, playlists, couvertures,
  téléchargements, journal).
- Données Android : stockage interne de l'application.
- Windows : supprimer le dossier suffit ; les données restent dans `%APPDATA%` si
  vous voulez les conserver.
- Android : désinstaller l'application efface ses données.

---

## Questions courtes

**L'application demande-t-elle un compte ?**
Non. Aucun compte FLXSL, aucun abonnement. Les favoris, playlists, couvertures et
téléchargements sont stockés localement.

**Faut-il lancer un fichier avant l'exécutable ?**
Non. C'était le rôle de `FLXSL Sound.cmd` en 1.5.2. En 1.5.3, l'exécutable démarre
lui-même le serveur local. Un seul double-clic.

**Où sont enregistrés les titres téléchargés ?**
Dans `%APPDATA%\FLXSL Sound`, pas dans le dossier Musique. Ils restent lisibles hors
ligne et disparaissent si vous effacez les données de l'application.

**Comment fonctionne le mode Flow ?**
Il ouvre sur un titre aimé puis enchaîne surtout des découvertes : les artistes
réels de vos likes (puis ceux que vous écoutez hors Flow), leur catalogue, une
seule version par morceau. Un like revient environ tous les quinze titres, et
pas avant 60 titres. Le Flow retient les artistes écoutés jusqu'au bout et écarte
ceux que vous sautez deux fois. Les ambiances Mix, Triste, Chill, Content, Focus
et Love pondèrent l'ordre sans changer le contenu. Aucune recherche d'ambiance
libre, donc pas de catalogue étranger. Les webradios sont exclues. Un titre lancé
manuellement quitte le Flow.

**Pourquoi les webradios n'ont-elles pas de bouton de téléchargement ?**
Un direct est un flux continu, sans début ni fin. Il affiche **DIRECT** à la place de
la durée et ne peut pas être enregistré par l'application.

**Que faire si le port 47821 est occupé ?**
L'application réutilise un serveur FLXSL existant, ou bascule sur 47822–47824. Le
journal indique le port retenu dans `%APPDATA%\FLXSL Sound\flxsl-sound.log`.

**Que faire si YouTube ne trouve rien ?**
Vérifiez `bin/yt-dlp.exe`, relancez l'application ou mettez yt-dlp à jour. Le reste du
catalogue fonctionne sans lui.

**Pourquoi Avast bloque-t-il encore l'exécutable ?**
Un binaire Electron non signé peut être classé par heuristique. Le déclencheur
`IDP.Generic` de la 1.5.2 était le `.cmd` avec PowerShell caché ; il a été supprimé.
Signalez le fichier à Avast ou Microsoft avec le formulaire ci-dessus pour faire
corriger l'heuristique.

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
