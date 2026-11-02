# Nur lesende Pruefung der beiden HTML-Dateien; keine Installation / Ausfuehrung.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$expected = '609E6D719437B6B4ED4D375EFC5A9C3449407A8DFDCD0E1B993C3CC367E141A6'
$files = @(
  @{ Name = 'Baseline'; Path = (Join-Path $root 'baseline/deepseek_html_20261023_8d53da (6).html') },
  @{ Name = 'Arbeitskopie'; Path = (Join-Path $root 'app/nova-finance.html') }
)
foreach ($item in $files) {
  if (-not (Test-Path -LiteralPath $item.Path -PathType Leaf)) {
    Write-Host "FEHLT: $($item.Name)" -ForegroundColor Red
    continue
  }
  $hash = (Get-FileHash -LiteralPath $item.Path -Algorithm SHA256).Hash
  $matches = $hash -eq $expected
  Write-Host "$($item.Name): $hash"
  if ($matches) {
    Write-Host '  Identisch zur DeepSeek-Baseline: JA' -ForegroundColor Green
  } elseif ($item.Name -eq 'Arbeitskopie') {
    Write-Host '  Arbeitskopie weicht ab (nach freigegebenen Aenderungen moeglich).' -ForegroundColor Yellow
  } else {
    Write-Host '  WARNUNG: Unveraenderliche Baseline stimmt NICHT mit dem Original ueberein!' -ForegroundColor Red
  }
}
Write-Host 'Keine Dateien oder Browserdaten veraendert.'
