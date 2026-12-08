# 将光头健身全套技能安装到 反重力（Antigravity）本机全局目录（同时向下兼容 Claude / Codex）
$ErrorActionPreference = "Stop"
$skillsSrc = Join-Path $PSScriptRoot "skills"

if (-not (Test-Path $skillsSrc)) {
  Write-Error "未找到 skills 目录：$skillsSrc"
  exit 1
}

$targets = @(
  @{ Name = "反重力 (Antigravity)"; Path = (Join-Path $env:USERPROFILE ".gemini\config\skills") },
  @{ Name = "Claude Code";          Path = (Join-Path $env:USERPROFILE ".claude\skills") }
)

$codexRoot = if ($env:CODEX_HOME) { $env:CODEX_HOME } else { Join-Path $env:USERPROFILE ".codex" }
if (Test-Path $codexRoot) {
  $targets += @{ Name = "Codex"; Path = (Join-Path $codexRoot "skills") }
}

$skillDirs = Get-ChildItem -Directory $skillsSrc
foreach ($t in $targets) {
  New-Item -ItemType Directory -Force -Path $t.Path | Out-Null
  foreach ($d in $skillDirs) {
    $dest = Join-Path $t.Path $d.Name
    if (Test-Path $dest) { Remove-Item -Recurse -Force $dest }
    Copy-Item -Recurse -Force $d.FullName $dest
  }
  Write-Host "[OK] 已安装 $($skillDirs.Count) 个技能到 $($t.Name)：$($t.Path)"
}

Write-Host ""
Write-Host "已安装技能清单："
$skillDirs | ForEach-Object { Write-Host "  - $($_.Name)" }
Write-Host ""
Write-Host "安装完成！反重力（Antigravity）免重启立即生效。"
Write-Host "下次新开对话直接发送「带我做条健身视频」，即可弹窗选择风格开工。"
Write-Host "如需一键拉取 4 大开源动画库 + 2 大 CC0 音效库，请运行：powershell -ExecutionPolicy Bypass -File .\scripts\fetch-libraries.ps1"
