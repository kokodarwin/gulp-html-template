# 静的コーディングテンプレート(PCファースト)

## バージョン
- Node.jsのバージョンはv14.18.1以降

## コマンド
- ターミナルにnpm iを入力
- node_modulesとpackage-lock.jsonが生成されます
- 続いてnpx gulpを入力でgulpが動きます

## 仕様
- srcフォルダ内でコーディングをします(html,scss,js,img)
- コーディングしたものがdistフォルダ内に出力されます
- プラグインのcssはcopy>cssの中に格納してください
- 動画ファイルはcopy>img>movieフォルダに格納してください
- 画像は自動で圧縮されます
- webpも自動で生成されます
- 納品時にはソースマップは不要なのでnpx gulp build --productionで削除できます
- distフォルダ内のファイルをサーバーにアップします

