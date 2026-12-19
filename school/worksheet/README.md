# ワークシート（A4・2ページ）

```
worksheet.pdf　配る紙
sheet.html　　 もと。直したらPDFを作り直す
```

## ★ 両面印刷してください

```
表　PART 1　3つの問い（スライド20〜22）
裏　PART 2　自分の目標を決めよう（スライド43・44）
```

表に「この3つは、裏で使います」、裏に「表に書いた3つを、もう一度見てから」と
書いてあります。**別々の紙にすると、この一文が意味を失います。**

## 作り直すとき

```
/usr/local/bin/python3.13 -c "
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1243/chrome-linux64/chrome',args=['--no-sandbox'])
    pg=b.new_page(); pg.goto('file:///home/user/shiorin-trainer/school/worksheet/sheet.html')
    pg.pdf(path='/home/user/shiorin-trainer/school/worksheet/worksheet.pdf',format='A4',print_background=True); b.close()"
```

書体はIPAゴシック。このコンテナに明朝体が入っていないため、
スライドの明朝とは揃いません。**書き込む紙なので、ゴシックで問題ありません。**

## 配るタイミング

**スライド20の前。** 19が終わったところで配る。
先に配ると、PART 2 を見て「難しそう」と身構えます。

## 回収

**回収しません。** 本人に持ち帰ってもらうものです。
写真を撮るなら、書いた中身ではなく**手元と机の引き**で。
