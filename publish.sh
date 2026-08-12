#!/bin/bash
# ============================================================
# ポートフォリオサイトの変更を GitHub Pages に反映するスクリプト
#
# 使い方: ターミナルでこのフォルダに移動して
#   bash publish.sh
#
# ※ 編集は portfolio250620 直下のHTMLで行い、
#   dist/ にコピーしてから実行してください。
#
# このスクリプトは push の前に、CSS・JSの読み込みURLへ
# 「?v=日時」を自動で付け直します（キャッシュ対策）。
# URL自体が毎回変わるので、閲覧者に古いCSSが残りません。
# 直下のHTMLには付きません。dist/ にコピーされたものだけ書き換えます。
# ============================================================
cd "$(dirname "$0")" || exit 1

STAMP=$(date '+%Y%m%d%H%M')

# 既に ?v=... が付いていれば新しい値に差し替える
for f in *.html; do
  [ -e "$f" ] || continue
  sed -i '' -E \
    -e "s#(href=\"common\.css)(\?v=[0-9]+)?\"#\1?v=${STAMP}\"#g" \
    -e "s#(href=\"case\.css)(\?v=[0-9]+)?\"#\1?v=${STAMP}\"#g" \
    -e "s#(src=\"assets/scripts\.js)(\?v=[0-9]+)?\"#\1?v=${STAMP}\"#g" \
    "$f"
done
echo "キャッシュ対策: CSS/JS に ?v=${STAMP} を付与しました"

git add -A
if git commit -m "更新: $(date '+%Y-%m-%d %H:%M')"; then
  git push
  echo ""
  echo "push完了！ 1〜2分後に反映されます → https://k1412018.github.io/portfolio/"
else
  echo "変更がないので、何もしませんでした。"
fi
