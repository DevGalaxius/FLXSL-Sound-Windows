# Construit FLXSL Sound pour Android sans Gradle.
# Le script découvre le SDK et le JDK via ANDROID_HOME / JAVA_HOME, ou via les
# emplacements standard. Aucun chemin personnel ni mot de passe de signature
# officiel n'est présent ici : l'APK produit est signé par une clé locale.
#
# Prérequis : Windows, PowerShell 5.1+ (7 recommandé), Android SDK
# (platforms/android-35, build-tools/34.0.0), JDK 17+ avec javac et keytool.
#
# Usage :
#   pwsh -File .\scripts\build-android.ps1
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\build-android.ps1
#   pwsh -File .\scripts\build-android.ps1 -VersionName 1.5.4 -VersionCode 11

param(
  [string]$SdkRoot = $env:ANDROID_HOME,
  [string]$JdkRoot = $env:JAVA_HOME,
  [string]$VersionName = "1.5.4",
  [int]$VersionCode = 11
)

$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$Web = Join-Path $Root "web"
$App = Join-Path $Root "app\src\main"
$Build = Join-Path $Root "build"

function Find-AndroidSdk {
  param([string]$Hint)
  $candidates = @()
  if ($Hint) { $candidates += $Hint }
  if ($env:ANDROID_SDK_ROOT) { $candidates += $env:ANDROID_SDK_ROOT }
  if ($env:LOCALAPPDATA) { $candidates += (Join-Path $env:LOCALAPPDATA "Android\Sdk") }
  if ($env:ProgramFiles) { $candidates += (Join-Path $env:ProgramFiles "Android\Sdk") }
  $candidates += "C:\Android\Sdk"
  foreach ($c in $candidates) {
    if ($c -and (Test-Path (Join-Path $c "platforms")) -and (Test-Path (Join-Path $c "build-tools"))) {
      return (Resolve-Path $c).Path
    }
  }
  throw "SDK Android introuvable. Définissez ANDROID_HOME ou installez le SDK."
}

function Find-Jdk {
  param([string]$Hint)
  $candidates = @()
  if ($Hint) { $candidates += $Hint }
  if ($env:JAVA_HOME) { $candidates += $env:JAVA_HOME }
  if ($env:ProgramFiles) {
    $candidates += (Get-ChildItem (Join-Path $env:ProgramFiles "Java") -Directory -ErrorAction SilentlyContinue |
      Sort-Object Name -Descending | ForEach-Object { $_.FullName })
    $candidates += (Get-ChildItem (Join-Path $env:ProgramFiles "Eclipse Adoptium") -Directory -ErrorAction SilentlyContinue |
      Sort-Object Name -Descending | ForEach-Object { $_.FullName })
  }
  foreach ($c in $candidates) {
    if ($c -and (Test-Path (Join-Path $c "bin\javac.exe")) -and (Test-Path (Join-Path $c "bin\keytool.exe"))) {
      return (Resolve-Path $c).Path
    }
  }
  throw "JDK introuvable. Définissez JAVA_HOME vers un JDK 17 ou plus récent."
}

$SdkRoot = Find-AndroidSdk $SdkRoot
$JdkRoot = Find-Jdk $JdkRoot

$platform = Get-ChildItem (Join-Path $SdkRoot "platforms") -Directory |
  Where-Object { Test-Path (Join-Path $_.FullName "android.jar") } |
  Sort-Object Name -Descending | Select-Object -First 1
if (-not $platform) { throw "Aucune plateforme Android trouvée dans $SdkRoot\platforms." }

$buildTools = Get-ChildItem (Join-Path $SdkRoot "build-tools") -Directory |
  Sort-Object Name -Descending | Select-Object -First 1
if (-not $buildTools) { throw "Aucun build-tools trouvé dans $SdkRoot\build-tools." }

$AndroidJar = Join-Path $platform.FullName "android.jar"
$aapt2 = Join-Path $buildTools.FullName "aapt2.exe"
$d8 = Join-Path $buildTools.FullName "d8.bat"
$zipalign = Join-Path $buildTools.FullName "zipalign.exe"
$apksigner = Join-Path $buildTools.FullName "apksigner.bat"

foreach ($tool in @($AndroidJar, $aapt2, $d8, $zipalign, $apksigner)) {
  if (-not (Test-Path $tool)) { throw "Outil introuvable : $tool" }
}

$env:JAVA_HOME = $JdkRoot
$env:PATH = "$JdkRoot\bin;$($buildTools.FullName);$env:PATH"
$javac = Join-Path $JdkRoot "bin\javac.exe"
$keytool = Join-Path $JdkRoot "bin\keytool.exe"

Write-Host "SDK    : $SdkRoot"
Write-Host "JDK    : $JdkRoot"
Write-Host "Cible  : $($platform.Name) / $($buildTools.Name)"
Write-Host "Version: $VersionName (code $VersionCode)"

if (Test-Path $Build) { Remove-Item $Build -Recurse -Force }
New-Item -ItemType Directory -Force -Path "$Build\assets\web", "$Build\classes", "$Build\dex" | Out-Null

Write-Host "== ressources web =="
$webOut = "$Build\assets\web"
foreach ($file in @("index.html", "app.css", "app.js", "api.js", "offline.js")) {
  Copy-Item (Join-Path $Web $file) $webOut -Force
}
New-Item -ItemType Directory -Force -Path "$webOut\vendor", "$webOut\assets" | Out-Null
Copy-Item (Join-Path $Web "vendor\hls.min.js") "$webOut\vendor" -Force
Copy-Item (Join-Path $Web "assets\favicon.png") "$webOut\assets" -Force
Copy-Item (Join-Path $Web "assets\favicon-32.png") "$webOut\assets" -Force
Copy-Item (Join-Path $Web "assets\logo-mark.png") "$webOut\assets" -Force
Copy-Item (Join-Path $Web "assets\*.woff2") "$webOut\assets" -Force

# Les polices sont intégrées en base64 : la WebView Android ne charge pas
# toujours les fichiers locaux depuis file://.
$fonts = @(
  @{ Family = "Instrument Serif"; Weight = 400; Style = "normal"; File = "instrument-serif.woff2" },
  @{ Family = "Instrument Serif"; Weight = 400; Style = "italic"; File = "instrument-serif-italic.woff2" },
  @{ Family = "IBM Plex Sans";    Weight = "400 600"; Style = "normal"; File = "plex-sans-400.woff2" },
  @{ Family = "IBM Plex Mono";    Weight = 400; Style = "normal"; File = "plex-mono-400.woff2" },
  @{ Family = "IBM Plex Mono";    Weight = 500; Style = "normal"; File = "plex-mono-500.woff2" }
)
$sb = New-Object System.Text.StringBuilder
foreach ($f in $fonts) {
  $path = Join-Path (Join-Path $Web "assets") $f.File
  if (-not (Test-Path $path)) { throw "Police manquante : $path" }
  $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($path))
  [void]$sb.Append("@font-face{font-family:`"$($f.Family)`";font-style:$($f.Style);font-weight:$($f.Weight);font-display:swap;src:url(data:font/woff2;base64,$b64) format(`"woff2`");}`n")
}
[IO.File]::WriteAllText("$webOut\fonts.css", $sb.ToString(), (New-Object System.Text.UTF8Encoding($false)))

$indexPath = Join-Path $webOut "index.html"
$index = [IO.File]::ReadAllText($indexPath)
$linkTag = '  <link rel="stylesheet" href="fonts.css" />' + "`n  </head>"
$index = $index.Replace("</head>", $linkTag)
[IO.File]::WriteAllText($indexPath, $index, (New-Object System.Text.UTF8Encoding($false)))

Write-Host "== aapt2 =="
& $aapt2 compile --dir "$App\res" -o "$Build\res.zip"
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile a échoué." }

& $aapt2 link -o "$Build\base.apk" -I $AndroidJar --manifest "$App\AndroidManifest.xml" `
  -R "$Build\res.zip" -A "$Build\assets" --auto-add-overlay `
  --min-sdk-version 26 --target-sdk-version 34 `
  --version-code $VersionCode --version-name $VersionName
if ($LASTEXITCODE -ne 0) { throw "aapt2 link a échoué." }

Write-Host "== javac =="
$sources = Get-ChildItem "$App\java" -Recurse -Filter *.java | ForEach-Object { $_.FullName }
& $javac -encoding UTF-8 -source 8 -target 8 -classpath $AndroidJar -d "$Build\classes" $sources
if ($LASTEXITCODE -ne 0) { throw "javac a échoué." }

Write-Host "== d8 =="
$classes = Get-ChildItem "$Build\classes" -Recurse -Filter *.class | ForEach-Object { $_.FullName }
& $d8 --lib $AndroidJar --min-api 26 --output "$Build\dex" $classes
if ($LASTEXITCODE -ne 0) { throw "d8 a échoué." }

Write-Host "== assemblage =="
$unsigned = "$Build\unsigned.apk"
Copy-Item "$Build\base.apk" $unsigned -Force
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open($unsigned, [System.IO.Compression.ZipArchiveMode]::Update)
[System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
  $zip, "$Build\dex\classes.dex", "classes.dex",
  [System.IO.Compression.CompressionLevel]::Optimal
) | Out-Null
$zip.Dispose()

& $zipalign -f 4 $unsigned "$Build\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "zipalign a échoué." }

Write-Host "== signature locale =="
$keystore = "$Build\flxsl-local.keystore"
$passFile = "$Build\flxsl-local-password.txt"
if (Test-Path $keystore) {
  if (-not (Test-Path $passFile)) {
    throw "Keystore local existant mais mot de passe introuvable : $passFile"
  }
  $storePass = (Get-Content $passFile -Raw).Trim()
  if (-not $storePass) { throw "Mot de passe local vide : $passFile" }
} else {
  # Mot de passe aléatoire, local à ce build. Il n'est jamais publié :
  # build/ est exclu par .gitignore.
  $rng = New-Object System.Security.Cryptography.RNGCryptoServiceProvider
  $bytes = New-Object byte[] 24
  $rng.GetBytes($bytes)
  $rng.Dispose()
  $storePass = ([Convert]::ToBase64String($bytes) -replace '[^A-Za-z0-9]', '')
  if ($storePass.Length -lt 16) { throw "Mot de passe local trop court." }
  [IO.File]::WriteAllText($passFile, $storePass, (New-Object Text.UTF8Encoding($false)))
  & $keytool -genkeypair -v -keystore $keystore -storepass $storePass -keypass $storePass `
    -alias flxsl-local -keyalg RSA -keysize 2048 -validity 10000 `
    -dname "CN=FLXSL Local Build, O=FLXSL, C=FR"
  if ($LASTEXITCODE -ne 0) { throw "keytool a échoué." }
}

$apk = "$Build\FLXSL-Sound-local.apk"
& $apksigner sign --ks $keystore --ks-pass "pass:$storePass" --key-pass "pass:$storePass" --out $apk "$Build\aligned.apk"
if ($LASTEXITCODE -ne 0) { throw "apksigner sign a échoué." }

& $apksigner verify --verbose --print-certs $apk
if ($LASTEXITCODE -ne 0) { throw "apksigner verify a échoué." }

$size = (Get-Item $apk).Length
Write-Host ""
Write-Host "APK   : $apk"
Write-Host "Taille: $size octets"
Write-Host ""
Write-Host "Cette APK est signée par une clé LOCALE, pas par la clé de release FLXSL."
Write-Host "Elle ne peut pas remplacer l'APK officiel sans désinstallation préalable."
