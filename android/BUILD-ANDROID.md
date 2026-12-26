# Compiler FLXSL Sound pour Android

Le projet Android n'utilise pas Gradle : il compile directement avec les outils
du SDK Android (`aapt2`, `javac`, `d8`, `zipalign`, `apksigner`). Le script
public est une version nettoyée du script de production : **aucun chemin de
machine et aucun mot de passe de signature officiel**.

Le script fourni est prévu pour **Windows** : il appelle `aapt2.exe`, `d8.bat`,
`zipalign.exe` et `apksigner.bat`, propres au SDK Windows.

## Prérequis

| Outil | Version | Vérification |
| --- | --- | --- |
| Système | Windows 10/11 | — |
| PowerShell | 5.1+ (7 recommandé) | `$PSVersionTable.PSVersion` |
| Android SDK | platform `android-35` | `$env:ANDROID_HOME` |
| Build-tools | `34.0.0` | inclus dans le SDK |
| JDK | 17+ | `$env:JAVA_HOME` |
| Python + Pillow | optionnel | uniquement pour régénérer les icônes |

Le script cherche le SDK dans `ANDROID_HOME`, `ANDROID_SDK_ROOT`, puis dans les
emplacements standard. Il cherche le JDK dans `JAVA_HOME`, `Program Files\Java`
et `Program Files\Eclipse Adoptium`.

## Construire l'APK

```powershell
cd android\source
pwsh -File .\scripts\build-android.ps1
# ou, avec Windows PowerShell 5.1 :
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-android.ps1
```

Sortie :

```text
android/source/build/FLXSL-Sound-local.apk
```

Le script :

1. copie `web/` dans les assets et intègre les polices en base64 ;
2. compile les ressources avec `aapt2 compile` ;
3. lie le manifeste, les ressources et les assets avec `aapt2 link` ;
4. compile `MainActivity.java` avec `javac` ;
5. convertit les classes en `classes.dex` avec `d8` ;
6. ajoute le DEX à l'APK, aligne avec `zipalign` ;
7. génère une clé locale et un mot de passe aléatoire dans `build/`
   (`flxsl-local.keystore`, `flxsl-local-password.txt`) ;
8. signe et vérifie l'APK avec `apksigner`.

## Signature

La clé de release FLXSL **n'est pas publiée**. L'APK produit par ce script est
signé par une clé locale générée dans `build/` :

- il ne peut pas remplacer l'APK officiel sans désinstallation ;
- il ne doit pas être présenté comme un APK officiel ;
- il est destiné à la vérification, au développement et à un usage personnel.

Pour installer un APK local à côté de l'APK officiel, désinstallez d'abord la
version officielle. Les données locales seront perdues.

## Structure

```text
android/source/
  app/src/main/
    AndroidManifest.xml
    java/com/flxsl/sound/MainActivity.java
    res/                         icônes, styles, chaînes
  web/                           interface embarquée
  scripts/
    build-android.ps1
    make-icon.py                 régénération optionnelle des icônes
  build/                         sortie, ignorée par Git
```

## Régénérer les icônes

```powershell
python -m pip install pillow
python .\scripts\make-icon.py
```

Le script écrit les icônes dans `app/src/main/res/mipmap-*` et
`icon-512.png`. Les icônes déjà présentes dans le dépôt suffisent pour compiler.

## Dépannage

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| `SDK Android introuvable` | `ANDROID_HOME` absent | définir `ANDROID_HOME` vers le SDK |
| `JDK introuvable` | `JAVA_HOME` absent | installer un JDK 17 et définir `JAVA_HOME` |
| `aapt2 introuvable` | build-tools manquant | installer `build-tools;34.0.0` |
| `d8 a échoué` | classes Java incompatibles | vérifier `javac -source 8 -target 8` |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | signature différente | désinstaller l'APK officiel avant l'APK local |
| `INSTALL_FAILED_OLDER_SDK` | appareil sous Android 8 | utiliser Android 8.0 (API 26) ou plus |

## Version

Le manifeste contient `versionCode 11` et `versionName 1.5.4`. Le script accepte
aussi :

```powershell
pwsh -File .\scripts\build-android.ps1 -VersionName 1.5.4 -VersionCode 11
```

Ne changez pas ces valeurs pour un simple rebuild de packaging : la version
publique reste 1.5.4.
