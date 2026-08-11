#!/bin/bash
# ============================================================
# ポートフォリオサイトの変更を GitHub Pages に反映するスクリプト
#
# 使い方: ターミナルでこのフォルダに移動して
#   bash publish.sh
#
# ※ 編集は portfolio250620 直下のHTMLで行い、
#   dist/ にコピーしてから実行してください。
# ============================================================
cd "$(dirname "$0")" || exit 1
git add -A
if git commit -m "更新: $(date '+%Y-%m-%d %H:%M')"; then
  git push
  echo ""
  echo "push完了！ 1〜2分後に反映されます → https://k1412018.github.io/portfolio/"
else
  echo "変更がないので、何もしませんでした。"
fi
