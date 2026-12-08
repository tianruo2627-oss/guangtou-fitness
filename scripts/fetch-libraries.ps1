# 一键拉取光头健身工作台配套的 4 大 Remotion 开源动画库 + 2 大 CC0 音效库
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

function Download-Repo($repo, $destDir) {
  if (Test-Path $destDir) {
    Write-Host "[SKIP] Already exists: $destDir"
    return
  }
  $parent = Split-Path -Parent $destDir
  New-Item -ItemType Directory -Force -Path $parent | Out-Null
  $zip = "$destDir.zip"
  $tmp = "${destDir}_tmp"
  Write-Host "[DOWN] $repo -> $destDir"
  curl.exe -L --retry 3 --connect-timeout 20 -sS -o $zip "https://github.com/$repo/archive/refs/heads/main.zip"
  if ($LASTEXITCODE -ne 0 -or !(Test-Path $zip) -or (Get-Item $zip).Length -lt 1000) {
    curl.exe -L --retry 3 --connect-timeout 20 -sS -o $zip "https://github.com/$repo/archive/refs/heads/master.zip"
  }
  Expand-Archive -Path $zip -DestinationPath $tmp -Force
  $inner = Get-ChildItem -Path $tmp | Select-Object -First 1
  Move-Item -Path $inner.FullName -Destination $destDir
  Remove-Item -Recurse -Force $tmp
  Remove-Item -Force $zip
  Write-Host "[OK]   $repo ready."
}

$libs = Join-Path $root 'remotion-libraries'
Download-Repo 'Remocn/remocn' (Join-Path $libs 'remocn')
Download-Repo 'lifeprompt-team/remotion-scenes' (Join-Path $libs 'remotion-scenes')
Download-Repo 'reactvideoeditor/remotion-templates' (Join-Path $libs 'reactvideoeditor-templates')
Download-Repo 'ali-abassi/remotion-templates' (Join-Path $libs 'ali-abassi-templates')

$sfx = Join-Path $root 'remotion-sfx'
Download-Repo 'wyzowl/sfx-kit' (Join-Path $sfx 'sfx-kit')
Download-Repo 'romainsimon/uisfx' (Join-Path $sfx 'uisfx')

Write-Host "`nAll libraries downloaded successfully."
