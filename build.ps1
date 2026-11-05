# Rebuilds dist/ — the only folder that is deployed to Cloudflare Pages.
#   .\build.ps1
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$dist = Join-Path $root 'dist'

if (Test-Path $dist) { Remove-Item $dist -Recurse -Force }
New-Item -ItemType Directory -Path $dist | Out-Null
foreach ($f in 'index.html', 'robots.txt', 'sitemap.xml', '_headers') { Copy-Item (Join-Path $root $f) $dist }
foreach ($d in 'css', 'js', 'assets') { Copy-Item (Join-Path $root $d) $dist -Recurse }

# BOM-less UTF-8 read/write so non-ASCII characters survive untouched.
$stamp = Get-Date -Format 'yyyyMMdd-HHmm'
$page  = Join-Path $dist 'index.html'
$utf8  = New-Object System.Text.UTF8Encoding($false)
$html  = [System.IO.File]::ReadAllText($page, $utf8) -replace '(styles\.css|main\.js)\?v=[^"]*', ('$1?v=' + $stamp)
[System.IO.File]::WriteAllText($page, $html, $utf8)

$count = (Get-ChildItem $dist -Recurse -File).Count
Write-Host "dist/ rebuilt - $count files, version $stamp"
Write-Host "Manual deploy:  npx.cmd wrangler pages deploy `"$dist`" --project-name=ynsklasertech --branch=main"
