# Journal des versions — FLXSL Sound Windows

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
