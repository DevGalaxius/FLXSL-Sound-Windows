# Journal des versions — FLXSL Sound Windows

## 1.5.5 — 26 décembre 2026

**Publication Windows. Statut Discord (Rich Presence).**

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
- Android et iOS restent en 1.5.4 ; le bloc Discord du Studio est masqué hors
  Windows.

## 1.5.4 — 10 décembre 2026

**Publication Windows et Android. Flow refondu, bibliothèque persistante.**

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
- Fenêtre : bornes recadrées sur l'écran actif et affichage de secours après 5 s
  si le premier rendu ne se présente pas. Journalisation des échecs de chargement
  et des processus de rendu terminés.
- Build Windows livré en dossier décompressé (`electron-builder --win --dir`) :
  l'auto-extracteur signé par heuristique Avast est abandonné. La release publie
  un ZIP du dossier `win-unpacked`.
- Chips d'ambiance FLXSL : carrés à bordure fine, accent rouge sur la sélection.
- Documentation 1.5.4 : installation, ports, SmartScreen, exception dossier
  Avast, vérification SHA-256 et compilation depuis les sources.
- Android : `versionCode 11` / `versionName 1.5.4`, sources identiques.

## 1.5.3 — 9 décembre 2026

**Publication Windows. Aucun changement de version de l'application.**

- Exécutable portable unique : `FLXSL Sound.exe` démarre le serveur local,
  vérifie sa santé et ouvre la fenêtre.
- Ports de secours `47822` à `47824` si `47821` est occupé ; réutilisation d'une
  instance FLXSL déjà lancée.
- Journal de démarrage dans `%APPDATA%\FLXSL Sound\flxsl-sound.log` et message
  d'erreur avec bouton **Ouvrir le journal**.
- Suppression des anciens `FLXSL Sound.cmd` et `launch.ps1` : plus de
  `powershell -ExecutionPolicy Bypass -WindowStyle Hidden` dans le paquet.
- Documentation mise à jour : installation, SmartScreen, faux positifs,
  vérification SHA-256 et compilation depuis les sources.
- Catalogue, Flow, DIRECT, téléchargements, Studio et crédit FLXSL inchangés
  par rapport à la 1.5.2.

## 1.5.2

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

## 1.4 et antérieurs

Voir l'historique du projet. Les versions antérieures ne sont plus distribuées
officiellement.
