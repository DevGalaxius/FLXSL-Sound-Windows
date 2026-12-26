# Journal des versions — FLXSL Sound

**Windows · Android · iOS**

## 1.5.6 — 26 décembre 2026

**Publication Windows. Bouton « Télécharger » sur le statut Discord.**

- Statut Discord : sous l'activité d'écoute, un bouton **« Télécharger »** ouvre
  `https://flxsl-sound.pages.dev`. Il est visible par les autres utilisateurs
  Discord (pas sur son propre profil), présent en lecture, en pause, en direct et
  pour un titre sans pochette ; il disparaît avec le statut à la fermeture du
  lecteur.
- Android et iOS restent en 1.5.4 ; le bloc Discord du Studio reste masqué hors
  Windows.
- Windows : exécutable portable 1.5.6 et archive ZIP complète (application,
  Android 1.5.4, iOS 1.5.4, documentation).

## 1.5.5 — 26 décembre 2026

**Publication Windows. Statut Discord (Rich Presence).** Android et iOS restent
en 1.5.4 ; le bloc Discord du Studio est masqué hors Windows.

- Statut Discord sous Windows : pendant l'écoute, le profil affiche « Écoute
  FLXSL Sound » avec le titre, l'artiste, la pochette et la barre de progression
  (pause sans barre, reprise à la position courante, webradios en direct sans
  fin, logo FLXSL Sound si le titre n'a pas de pochette).
- Réglage Studio → Discord : activation, champ Application ID (17 à 20 chiffres,
  validé), état lisible sous le champ (connecté, connexion, Discord introuvable,
  ID refusé, désactivé). Réglage conservé dans `%APPDATA%\FLXSL Sound\discord.json`.
- Connexion au client Discord par tube nommé local (`\\.\pipe\discord-ipc-0` à 9),
  reconnexion automatique avec backoff (4 s à 30 s, 5 min sur ID refusé),
  activité effacée à la fermeture. Aucun paquet réseau, aucune dépendance.
- `FLXSL_PORTS` force une autre plage de ports du serveur local (défaut inchangé
  47821 à 47824) ; `FLXSL_DISCORD_PIPE` et `FLXSL_DISCORD_CLIENT_ID` pour le
  diagnostic.
- Windows : exécutable portable 1.5.5 et archive ZIP complète (application,
  Android 1.5.4, iOS 1.5.4, documentation).

## 1.5.4 — 10 décembre 2026 (Windows, Android) · 25 décembre 2026 (iOS)

**Windows et Android : Flow découverte d'abord, bibliothèque persistante,
accueil instantané et recherche progressive. iOS : première version, coque
native Swift autour de l'interface 1.5.4.**

### Windows

- Bibliothèque écrite dans `%APPDATA%\FLXSL Sound\state.json`, avec
  `state.bak.json` en secours. Migration automatique de l'ancien état
  localStorage. Un changement de port ou un arrêt brutal ne vide plus la
  bibliothèque.
- Flow à la Deezer : découverte d'abord. Ouverture sur un titre aimé, puis
  artistes réels des likes (puis artistes écoutés hors Flow), catalogue résolu,
  reprises et réuploads écartés, une seule version par morceau.
- Un like revient environ tous les quinze titres et jamais avant 60 titres de
  Flow. Les likes ne bouclent plus.
- Aucune requête d'ambiance (« musique triste », « chill ») envoyée au
  catalogue : les ambiances Mix, Triste, Chill, Content, Focus et Love pondèrent
  seulement l'ordre des découvertes.
- Flow borné à la bibliothèque : les titres sans lien sont refusés, les anciennes
  files `flowSimilar` sans `flowV` sont purgées et reconstruites.
- Cyrillique pris en charge de bout en bout (recherche, affichage, graines,
  dédoublonnage). Les titres russes stockés avec des « ? » sont récupérés par
  identifiant au démarrage.
- Accueil instantané (rebuild du 14 décembre 2026) : le fil est conservé
  localement et s'affiche immédiatement au retour sur Accueil ; il n'est
  recalculé qu'après dix minutes ou lorsque les recherches et écoutes changent,
  en arrière-plan.
- Recherche progressive (rebuild du 14 décembre 2026) : chaque source s'affiche
  dès qu'elle répond ; les titres rapides apparaissent souvent sous la seconde,
  puis les catalogues lents complètent la liste sans bloquer l'affichage.
- Fenêtre : bornes recadrées sur l'écran actif et affichage de secours après 5 s
  si le premier rendu ne se présente pas. Journalisation des échecs de chargement
  et des processus de rendu terminés.
- Build Windows livré en dossier décompressé (`electron-builder --win --dir`) :
  l'auto-extracteur signé par heuristique Avast est abandonné. La release publie
  un ZIP du dossier `win-unpacked`.
- Chips d'ambiance FLXSL : carrés à bordure fine, accent rouge sur la sélection.
- Documentation 1.5.4 : installation, ports, SmartScreen, exception dossier
  Avast, vérification SHA-256 et compilation depuis les sources.

### Android

- `versionCode 11` / `versionName 1.5.4` ; même catalogue, Flow, DIRECT et
  seize sources que Windows.
- Accueil instantané : le fil est conservé localement et s'affiche immédiatement
  au retour sur Accueil, recalculé après dix minutes ou quand les recherches et
  écoutes changent.
- Recherche unifiée et progressive : un seul champ pour titres, artistes et
  styles ; chaque source s'affiche dès qu'elle répond, résultats dédupliqués.
- Flow découverte d'abord : ouverture sur un aimé, artistes réels des likes puis
  artistes écoutés hors Flow, une seule version par morceau, reprises et
  réuploads écartés ; un like revient environ tous les quinze titres, jamais
  avant 60 titres de Flow.
- Cyrillique pris en charge de bout en bout (recherche, affichage, Flow,
  dédoublonnage).
- Nouveau logo FLXSL (fond noir, coins arrondis) intégré à l'APK, à l'icône et
  à l'écran d'accueil.
- Application plus réactive : pont natif asynchrone, premier écran immédiat,
  résultats progressifs, pochettes différées ; la saisie et la suppression ne
  bloquent plus.

### iOS — première version (25 décembre 2026)

- Version 1.5.4, build 11, bundle `com.flxsl.sound`, ARM64, iOS 16+, IPA non
  signé produit par le workflow `macos-15`.
- Coque native Swift : WKWebView plein écran sur `flx://app/`, pont
  `FlxNative` (même API que le WebView Android), AVPlayer pour HLS et flux
  progressifs, écran verrouillé et Centre de contrôle, PHPicker pour les fonds
  image/vidéo et les couvertures, fonds dans `Documents/wall/`.
- Interface web 1.5.4 embarquée : mêmes seize sources, Flow découverte d'abord,
  DIRECT, accueil instantané, recherche progressive et cyrillique.
- Pas de téléchargement hors ligne sur iOS : WKWebView ne fournit pas Media
  Source Extensions ; toute la lecture en ligne passe par AVPlayer.
- Distribution : IPA non signé à signer avec son identifiant Apple via
  Sideloadly ou AltStore (profil gratuit de 7 jours) ; pas de PWA, pas d'App
  Store.

## 1.5.3 — 9 décembre 2026

**Publication Windows et Android. Alignement de version.**

- Windows : exécutable portable unique `FLXSL Sound.exe` qui démarre le serveur
  local, vérifie sa santé et ouvre la fenêtre.
- Ports de secours `47822` à `47824` si `47821` est occupé ; réutilisation d'une
  instance FLXSL déjà lancée.
- Journal de démarrage dans `%APPDATA%\FLXSL Sound\flxsl-sound.log` et message
  d'erreur avec bouton **Ouvrir le journal**.
- Suppression des anciens `FLXSL Sound.cmd` et `launch.ps1` : plus de
  `powershell -ExecutionPolicy Bypass -WindowStyle Hidden` dans le paquet.
- Documentation mise à jour : installation, SmartScreen, faux positifs,
  vérification SHA-256 et compilation depuis les sources.
- Android : `versionCode 10` / `versionName 1.5.3` ; catalogue, Flow, DIRECT,
  téléchargements, Studio et crédit FLXSL inchangés par rapport à la 1.5.2 ;
  documentation installation hors Play Store, Play Protect, vérification
  SHA-256 et compilation depuis les sources.

## 1.5.2

**Windows et Android.**

- Ajout de HearThis : mixes, DJ sets et titres complets.
- Openverse élargi aux catalogues Creative Commons avec fichier complet ;
  les extraits freesound sont écartés.
- Nouvelles webradios : Radio Paradise, Radio Swiss et KEXP.
- Lecteur natif Android pour Openverse et HearThis.
- Correctif CDN pour les téléchargements Openverse.

## 1.5.1

- Correctifs de lecture et de recherche.
- Amélioration de la compatibilité des flux.

## 1.5.0

- Flow : file de 24 titres basée sur les recherches, écoutes et favoris.
- ccMixter, Free Music Archive, Radio Browser, SomaFM, Radio France et NTS.
- Mode DIRECT : webradios sans durée, sans téléchargement et hors Flow.
- Studio : fond image/vidéo, voile, flou, saturation, accent et densité.
- Interface tactile compacte, recherche différée et clavier en superposition.

## 1.4 et antérieurs

Voir l'historique du projet. Les versions antérieures ne sont plus distribuées
officiellement.
