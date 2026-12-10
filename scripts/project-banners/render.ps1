# Renders every banner in banners.js to public/images/projects/<id>.webp (1600x900).
# Usage: .\render.ps1            (all banners)
#        .\render.ps1 -Id pothole (one banner)
param([string]$Id)

$here = $PSScriptRoot
$root = Resolve-Path "$here\..\.."
$out = Join-Path $here 'out'
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
New-Item -ItemType Directory -Force -Path $out | Out-Null

$ids = if ($Id) { @($Id) } else {
  Select-String -Path (Join-Path $here 'banners.js') -Pattern "id: '([^']+)'" -AllMatches |
    ForEach-Object { $_.Matches } | ForEach-Object { $_.Groups[1].Value }
}

$url = "file:///$($here -replace '\\','/')/banner.html"
foreach ($b in $ids) {
  $png = Join-Path $out "$b.png"
  Remove-Item $png -ErrorAction SilentlyContinue
  $p = Start-Process -FilePath $edge -PassThru -Wait -WindowStyle Hidden -ArgumentList @(
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--window-size=1600,900', '--virtual-time-budget=8000',
    "--user-data-dir=$out\profile", "--screenshot=$png", "$url`?id=$b")
  if (-not (Test-Path $png)) { Write-Warning "no screenshot for $b"; continue }
  Push-Location $root
  node -e "require('sharp')(process.argv[1]).webp({quality:86}).toFile(process.argv[2]).then(i=>console.log(process.argv[3], i.width+'x'+i.height, i.size, 'bytes'))" "$png" "public/images/projects/$b.webp" "$b"
  Pop-Location
}
