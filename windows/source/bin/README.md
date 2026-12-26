# yt-dlp

`yt-dlp.exe` n'est **pas versionné** dans ce dépôt : le binaire est volumineux
et évolue souvent.

Pour le récupérer avant un build ou un lancement depuis les sources :

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\fetch-yt-dlp.ps1
```

Le script place `yt-dlp.exe` dans ce dossier. L'archive de release Windows
contient déjà ce binaire ; vous n'avez rien à faire si vous utilisez le ZIP
officiel.

`yt-dlp` est un projet open source indépendant : <https://github.com/yt-dlp/yt-dlp>.
FLXSL Sound l'utilise localement pour résoudre les flux YouTube publics. Aucun
compte YouTube n'est demandé et aucun DRM n'est contourné.
