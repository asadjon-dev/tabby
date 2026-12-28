# Builds tabby.zip from extension files only.
# Run from the tabby repo folder:  powershell -NoProfile -ExecutionPolicy Bypass -File build-zip.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = Join-Path $root 'tabby.zip'

$files = @(
  'manifest.json',
  'newtab.html',
  'newtab.js',
  'newtab.css',
  'i18n.js',
  'web-shim.js',
  'LICENSE',
  'README.md',
  'PRIVACY.md',
  'THIRD_PARTY_NOTICES.md'
)

# manifest icons plus the other icons folder files
$icons = Get-ChildItem -Path (Join-Path $root 'icons') -File
foreach ($f in $icons) { $files += "icons/$($f.Name)" }

foreach ($f in $files) {
  if (-not (Test-Path -LiteralPath (Join-Path $root $f))) { throw "Missing file: $f" }
}

$manifest = Get-Content -Raw -LiteralPath (Join-Path $root 'manifest.json') | ConvertFrom-Json
$version = $manifest.version

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
if (Test-Path -LiteralPath $out) { Remove-Item -LiteralPath $out }

$zip = [System.IO.Compression.ZipFile]::Open($out, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($f in $files) {
    # Forward slashes and no leading slash, so Chrome accepts the unpacked zip
    $entryName = $f -replace '\\', '/'
    [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip,
      (Join-Path $root $f),
      $entryName,
      [System.IO.Compression.CompressionLevel]::Optimal
    ) | Out-Null
  }
} finally {
  $zip.Dispose()
}

$size = [math]::Round((Get-Item -LiteralPath $out).Length / 1KB)
Write-Host "Built $out (Tabby v$version, $($files.Count) files, $size KB)"
