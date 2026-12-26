# FLXSL Sound - Guide d'installation iOS

**Version 1.5.4 · build 11 · `FLXSL-Sound-1.5.4-ios.ipa` · iOS 16+ · ARM64 · `com.flxsl.sound`**

> Version texte du guide « Installer sur iPhone » du site de présentation.
> Cette page se lit ou s'imprime ; l'IPA non signé est joint à la release v1.5.4.

---

## AVERTISSEMENT - OEUVRE PERSONNELLE FLXSL

**FLXSL Sound est une oeuvre personnelle créée par FlxSl.** Le nom FLXSL,
l'identité visuelle, l'interface et le code d'origine doivent rester clairement
attribués à **FlxSl**, de manière visible et non dissimulée.

**Toute modification, redistribution, revente ou présentation comme votre propre
création est interdite sans autorisation écrite de FlxSl.** Si vous modifiez ou
redistribuez ce logiciel, vous devez conserver le crédit « FLXSL Sound - créé par
FlxSl » bien visible, indiquer clairement vos modifications, ne pas masquer ni
remplacer l'identité FLXSL, et ne pas faire payer l'accès.

---

## Ce que vous téléchargez

| Élément | Valeur |
| --- | --- |
| Fichier | `FLXSL-Sound-1.5.4-ios.ipa` |
| Taille | 718 342 octets (0,69 Mio) |
| Version | 1.5.4 - build 11 |
| Bundle | `com.flxsl.sound` |
| Architecture | ARM64 (iPhone réel, pas de simulateur) |
| Système | iOS 16 ou plus récent |
| Signature | **non signé** - à signer avec votre identifiant Apple |
| Compte | Apple ID gratuit ou compte développeur Apple |
| SHA-256 | `DD895AD8AE987F4D36C9943AF84959BB266890029DC8E33350328D20089E1315` |

L'IPA n'est pas distribué sur l'App Store, TestFlight n'est pas utilisé et
aucune PWA n'est installée : c'est une application native (coque Swift,
WKWebView, AVPlayer) avec l'interface web embarquée.

Téléchargement officiel :
[`FLXSL-Sound-1.5.4-ios.ipa`](https://github.com/DevGalaxius/FLXSL-Sound-Windows/releases/download/v1.5.4/FLXSL-Sound-1.5.4-ios.ipa).

## Prérequis

- Un **PC Windows 10/11** ou un **Mac** avec USB (ou le même Wi-Fi pour
  AltStore).
- Un **iPhone sous iOS 16+**, déverrouillé, avec le câble de données.
- Un **identifiant Apple** (un compte gratuit suffit).
- **Sideloadly** (Windows ou macOS) ou **AltStore / AltServer**.
- L'IPA téléchargé et vérifié.

Un compte Apple gratuit génère un profil de développement valable **7 jours** ;
Apple limite aussi le nombre d'applications auto-signées actives par appareil.
Un compte développeur Apple payant (99 $/an) signe pour un an et supprime la
limite de 7 jours.

## Étape 1 - Télécharger et vérifier l'IPA

Récupérez `FLXSL-Sound-1.5.4-ios.ipa` depuis la release officielle, puis
contrôlez son empreinte SHA-256 :

```powershell
Get-FileHash .\FLXSL-Sound-1.5.4-ios.ipa -Algorithm SHA256
```

```bash
shasum -a 256 FLXSL-Sound-1.5.4-ios.ipa
```

Empreinte attendue :

```text
DD895AD8AE987F4D36C9943AF84959BB266890029DC8E33350328D20089E1315  FLXSL-Sound-1.5.4-ios.ipa
```

Toute autre empreinte signifie que le fichier est incomplet ou altéré : ne
l'installez pas.

## Étape 2 - Installer Sideloadly ou AltStore

- **Sideloadly** : installez la version Windows ou macOS depuis
  [sideloadly.io](https://sideloadly.io/). Sur Windows, Sideloadly peut demander
  les pilotes Apple (iTunes / Apple Devices) pour reconnaître l'iPhone.
- **AltStore** : installez AltServer depuis [altstore.io](https://altstore.io/)
  sur le PC ou le Mac, puis AltStore sur l'iPhone. AltStore doit être rafraîchi
  lui-même tous les 7 jours et occupe l'une des places d'applications
  auto-signées.

## Étape 3 - Signer et poser l'IPA

1. Branchez l'iPhone, **déverrouillez-le** et acceptez « Faire confiance à cet
   ordinateur ».
2. Ouvrez Sideloadly (ou AltStore pour une installation sans fil).
3. Glissez `FLXSL-Sound-1.5.4-ios.ipa` dans la fenêtre, ou sélectionnez-le.
4. Saisissez votre identifiant Apple. Si Apple demande l'étape 2FA, tapez le
   code reçu ; Sideloadly peut aussi demander un mot de passe d'application.
5. Lancez la signature et attendez la fin de l'installation sur l'iPhone.
6. Si iOS 16 ou plus récent demande d'activer le **mode développeur** :
   `Réglages > Confidentialité et sécurité > Mode développeur`, activez-le puis
   redémarrez l'iPhone.
7. Faites confiance au profil : `Réglages > Général > VPN et gestion de
   l'appareil > Application du développeur` (votre Apple ID), puis
   **Faire confiance**.

L'application **FLXSL Sound** apparaît alors sur l'écran d'accueil.

## Étape 4 - Renouveler tous les 7 jours

Avec un identifiant Apple gratuit, le profil expire après **sept jours** :
l'application refuse de s'ouvrir. Rebranchez l'iPhone et relancez Sideloadly sur
le même IPA (ou laissez AltStore rafraîchir l'application). Ne supprimez pas
l'application avant la re-signature si vous voulez conserver ses données :
remplacez-la par la nouvelle signature. Un compte développeur Apple payant
supprime cette limite et signe un an.

## Après l'installation

- Toute la lecture passe par le lecteur natif **AVPlayer** : HLS SoundCloud,
  MP3, radios et flux ccMixter.
- Écran verrouillé et Centre de contrôle : titre, artiste, pochette, lecture,
  pause, suivant, précédent, position.
- Le pont natif `FlxNative` reprend l'API du WebView Android (résolution
  SoundCloud/Openverse/ccMixter, lecture, volume, fonds).
- Fonds image ou vidéo dans `Documents/wall/` ; pochettes de playlist
  recadrées en 720 px.
- Mode **DIRECT** pour les webradios : badge DIRECT, pas de durée, pas de
  téléchargement, jamais dans le Flow.

## Limites assumées sur iOS

- **Pas de téléchargement hors ligne** : WKWebView ne fournit pas Media Source
  Extensions. La lecture en ligne fonctionne, le stockage hors ligne non.
- **Pas de bloc Discord** : le statut Discord (Rich Presence) est une
  fonctionnalité Windows.
- L'IPA est **non signé** : sans signature par votre identifiant Apple, iOS
  refuse de l'installer.
- Le build n'est pas compilé sur Windows : la compilation se fait sur macOS
  (Xcode 16 + XcodeGen) ou par le workflow GitHub Actions
  `.github/workflows/ios.yml` (`macos-15`).

## Vérifier et compiler depuis les sources

```powershell
Get-FileHash .\FLXSL-Sound-1.5.4-ios.ipa -Algorithm SHA256
```

```bash
shasum -a 256 FLXSL-Sound-1.5.4-ios.ipa
```

Compilation (macOS, Xcode 16, XcodeGen) :

```bash
cd ios
./scripts/sync-web.sh
./scripts/build-ipa.sh
```

Le script produit `ios/build/FLXSLSound-1.5.4-unsigned.ipa`. Sans Mac, le
workflow `.github/workflows/ios.yml` construit l'artefact
`FLXSLSound-1.5.4-unsigned-ipa`. Détails : [`ios/README.md`](README.md).

## Dépannage

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| « Unable to install » / vérification échouée | Profil expiré, 2FA refusée ou IPA incomplet | Revérifier le SHA-256, relancer Sideloadly, accepter la 2FA |
| « Untrusted Developer » au lancement | Profil non approuvé | `Réglages > Général > VPN et gestion de l'appareil` puis Faire confiance |
| « Developer Mode Required » | iOS 16+ exige le mode développeur | `Réglages > Confidentialité et sécurité > Mode développeur`, redémarrer |
| L'application ne s'ouvre plus après 7 jours | Profil gratuit expiré | Re-signer avec Sideloadly ou rafraîchir avec AltStore |
| iPhone non détecté | Pilotes Apple manquants, câble ou confiance | Installer iTunes / Apple Devices, déverrouiller, accepter « Faire confiance » |
| « Unable to connect to device » | Câble ou port USB | Changer de câble/port, éviter les concentrateurs |
| Pas de téléchargement hors ligne | Limite WKWebView sans MSE | Utiliser la lecture en ligne (comportement normal sur iOS) |
| Pas de statut Discord | Fonctionnalité Windows uniquement | Utiliser la version Windows pour le Rich Presence |

## Crédits et licence

FLXSL Sound est une **oeuvre personnelle créée par FlxSl**. Voir
[`../CREDITS.md`](../CREDITS.md) et [`../LICENCE.md`](../LICENCE.md). Le code
source est publié pour la transparence et la vérification ; il ne constitue pas
une licence open source.
