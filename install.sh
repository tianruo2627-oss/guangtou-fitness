#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILLS_SRC="$ROOT_DIR/skills"

if [ ! -d "$SKILLS_SRC" ]; then
  echo "Error: skills directory not found at $SKILLS_SRC" >&2
  exit 1
fi

TARGETS=(
  "$HOME/.gemini/config/skills"
  "$HOME/.claude/skills"
)

CODEX_ROOT="${CODEX_HOME:-$HOME/.codex}"
if [ -d "$CODEX_ROOT" ]; then
  TARGETS+=("$CODEX_ROOT/skills")
fi

for target in "${TARGETS[@]}"; do
  mkdir -p "$target"
  for d in "$SKILLS_SRC"/*/; do
    name="$(basename "$d")"
    rm -rf "$target/$name"
    cp -R "$d" "$target/$name"
  done
  echo "[OK] Installed skills to $target"
done

echo ""
echo "安装完成！反重力（Antigravity）免重启立即生效。"
echo "新开对话发送「带我做条健身视频」即可弹窗选择风格开工。"
