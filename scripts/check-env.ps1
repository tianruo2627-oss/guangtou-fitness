# 光头健身工作台一键环境自检脚本（Node / npm / Remotion 工程 / 本地动画与音效素材库 / 全局技能）
$ErrorActionPreference = "Continue"
$root = Split-Path -Parent $PSScriptRoot

Write-Host "=== 光头健身工作台 · 环境自检 ==="
Write-Host "工作台根目录：$root"
Write-Host ""

# 1. Node & npm
$nodeVer = & node -v 2>$null
$npmVer = & npm.cmd -v 2>$null
Write-Host ("[Node.js]   {0}" -f ($(if ($nodeVer) { "OK ($nodeVer)" } else { "MISSING - 请安装 Node.js 18+" })))
Write-Host ("[npm.cmd]   {0}" -f ($(if ($npmVer) { "OK (v$npmVer)" } else { "MISSING" })))

# 2. 两套 Remotion 工程依赖检查
foreach ($proj in @('健身科普', '动图视频')) {
  $pPath = Join-Path $root $proj
  $nm = Join-Path $pPath 'node_modules'
  $status = if (Test-Path $nm) { "OK (node_modules 就绪)" } else { "待安装 -> cd $proj; npm.cmd install" }
  Write-Host ("[工程] {0,-6} {1}" -f $proj, $status)
}

# 3. Remotion 内置 FFmpeg
$ffmpeg = Join-Path $root '健身科普\node_modules\@remotion\renderer\node_modules\@remotion\compositor-win32-x64-msvc\ffmpeg.exe'
Write-Host ("[FFmpeg]    {0}" -f ($(if (Test-Path $ffmpeg) { "OK (Remotion 内置可用)" } else { "未探测到内置 FFmpeg，安装依赖后自动就位" })))

# 4. 全局技能安装状态
$agySkills = Join-Path $env:USERPROFILE '.gemini\config\skills'
foreach ($sk in @('guangtou-fitness-launcher', 'vibe-knowledge', '动态视频')) {
  $ok = Test-Path (Join-Path $agySkills "$sk\SKILL.md")
  Write-Host ("[技能] {0,-26} {1}" -f $sk, ($(if ($ok) { "OK (已装入反重力)" } else { "未安装 -> 运行 .\install.ps1" })))
}

# 5. 外部动画库与 CC0 音效库
$libDir = Join-Path $root 'remotion-libraries'
$sfxDir = Join-Path $root 'remotion-sfx'
$libCount = if (Test-Path $libDir) { (Get-ChildItem -Directory $libDir).Count } else { 0 }
$sfxCount = if (Test-Path $sfxDir) { (Get-ChildItem -Directory $sfxDir).Count } else { 0 }
Write-Host ("[动画素材库] {0}/4 已就位{1}" -f $libCount, ($(if ($libCount -lt 4) { " -> 运行 .\scripts\fetch-libraries.ps1 一键补齐" } else { " (OK)" })))
Write-Host ("[CC0 音效库] {0}/2 已就位{1}" -f $sfxCount, ($(if ($sfxCount -lt 2) { " -> 运行 .\scripts\fetch-libraries.ps1 一键补齐" } else { " (OK)" })))
Write-Host ""
Write-Host "自检完成。"
