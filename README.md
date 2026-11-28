# AI利用アンケート（宝島ムック・北野93期）

ムック『AIで健康寿命を伸ばす』（仮題）の監修のための、スマホ向けアンケートページ。

公開URL: https://shinyaoku-futurology.github.io/ai-survey-takarajima/

## 中身
- `index.html` … 本体（1枚）
- `assets/` … メリン画像
- `og.jpg` … LINEなどに貼ったときのカード画像（1200×630）
- `apps-script/Code.gs` … 回答の受け口（Google Apps Script）。IDは入れていない

## 回答の入り先
`index.html` の `ENDPOINT` に、Apps Scriptウェブアプリの `/exec` のURLを入れる。空のままなら「テストモード」で、どこにも送らない。
手順は `apps-script/SETUP.md`。

## URL
- `?test=1` を付けると、回答の最後の列に「テスト」と入る
- LINEの中で録音できないとき用の「ブラウザで開きなおす」は、URLに `openExternalBrowser=1` を付ける（LINE公式の方法）

## 注意
秘密の情報はこのリポジトリに入れない。
