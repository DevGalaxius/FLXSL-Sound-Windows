# Sécurité — FLXSL Sound Windows

FLXSL Sound est une application de bureau locale. Elle ne demande aucun compte,
n'envoie aucune télémétrie à FlxSl et ne contient aucun secret de serveur.

## Signaler un problème

Si vous pensez avoir trouvé une vulnérabilité :

1. N'ouvrez pas une issue publique contenant des détails exploitables.
2. Utilisez l'onglet **Security** du dépôt GitHub pour ouvrir un avis privé
   (GitHub Security Advisory), ou contactez FlxSl via le profil GitHub
   `DevGalaxius`.
3. Indiquez la version, le système, les étapes de reproduction et l'impact
   estimé.

## Périmètre

Sont concernés : l'exécutable Windows, `server.mjs`, le dossier `web/` et le
script de récupération de `yt-dlp`.

Ne sont pas concernés : les services tiers (YouTube, SoundCloud, Audius,
Internet Archive, radios), leurs API et leurs contenus.

## Bonnes pratiques

- Téléchargez uniquement les fichiers depuis ce dépôt officiel.
- Vérifiez les empreintes SHA-256 publiées dans la release.
- N'exécutez pas un EXE trouvé sur un miroir inconnu.
- Gardez `yt-dlp.exe` à jour : il est utilisé localement pour YouTube.
