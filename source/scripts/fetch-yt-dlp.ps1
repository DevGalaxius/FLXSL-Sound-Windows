# Télécharge la dernière version officielle de yt-dlp.exe dans source/bin/.
# Aucun chemin personnel n'est codé en dur : le script fonctionne depuis
# n'importe quel dossier où le dépôt a été cloné.

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$bin = Join-Path $root "bin"
$dest = Join-Path $bin "yt-dlp.exe"
$url = "https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe"

New-Item -ItemType Directory -Force -Path $bin | Out-Null

Write-Host "Téléchargement de yt-dlp.exe..."
Invoke-WebRequest -Uri $url -OutFile $dest -UseBasicParsing

$size = (Get-Item $dest).Length
if ($size -lt 1000000) {
  throw "Le fichier téléchargé semble invalide ($size octets)."
}

Write-Host "OK : $dest ($([math]::Round($size / 1MB, 1)) Mio)"
