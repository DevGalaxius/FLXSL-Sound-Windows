# Sécurité — FLXSL Sound

FLXSL Sound est une application locale, sur Windows, Android et iOS. Elle ne
demande aucun compte, n'envoie aucune télémétrie à FlxSl et ne contient aucun
secret de serveur.

## Signaler un problème

Si vous pensez avoir trouvé une vulnérabilité :

1. N'ouvrez pas une issue publique contenant des détails exploitables.
2. Utilisez l'onglet **Security** du dépôt GitHub pour ouvrir un avis privé
   (GitHub Security Advisory), ou contactez FlxSl via le profil GitHub
   `DevGalaxius`.
3. Indiquez la version, la plateforme et le système (Windows 10/11, modèle et
   version d'Android, modèle et version d'iOS), les étapes de reproduction et
   l'impact estimé.

## Périmètre

Sont concernés :

- **Windows** : l'exécutable, `windows/source/server.mjs`,
  `windows/source/presence.mjs`, le dossier `windows/source/web/` et le script
  de récupération de `yt-dlp` ;
- **Android** : l'APK, `android/source/app/`,
  `android/source/web/` et les scripts de build ;
- **iOS** : l'IPA, la coque Swift `ios/FLXSLSound/`, l'interface embarquée
  `ios/FLXSLSound/web/` et les scripts/CI de `ios/`.

Ne sont pas concernés : les services tiers (YouTube, SoundCloud, Audius,
Internet Archive, radios), leurs API et leurs contenus.

## Bonnes pratiques

- Téléchargez uniquement les fichiers depuis ce dépôt officiel
  (`DevGalaxius/FLXSL-Sound-Windows`) et ses releases.
- Vérifiez les empreintes SHA-256 publiées dans `SHA256SUMS.txt` et dans la
  release.
- N'exécutez pas un EXE, n'installez pas un APK ni un IPA trouvé sur un miroir
  inconnu.
- Windows : gardez `yt-dlp.exe` à jour, il est utilisé localement pour YouTube.
- Android : la clé de signature officielle FLXSL n'est pas publiée ; un APK
  compilé depuis les sources utilise une clé locale et ne peut pas remplacer
  l'APK officiel sans désinstallation.
- iOS : l'IPA officiel est non signé ; ne le signez qu'avec votre propre
  identifiant Apple via Sideloadly ou AltStore.
