const pptxgen = require("pptxgenjs");

/* 高校ラグビー部向け メンタルトレーニングセミナー（52枚）
   配色はしおりんの既存デッキと同じ。暗転スライドのアクセントはピンク。 */
const C = { wine:"7A1524", deep:"540E19", bright:"A02236", ink:"141416", soft:"3B3634",
            muted:"6B6360", white:"FFFFFF", warm:"F5F1F0", rose:"FAF3F4", line:"E1D9D9",
            pink:"F0B9C3", pale:"F2E7E9", grey:"8C8380", greyBg:"EFEBEA", navy:"1F2A37" };
const F  = "Yu Gothic";
const FS = "Yu Mincho";
const W = 10, H = 5.625;

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "佐藤 栞";
pres.title  = "本番で自分を信じられる選手になるために";

let no = 0;
function slide(phase, { dark = false, bg, numLeft = false } = {}) {
  no++;
  const s = pres.addSlide();
  s.background = { color: bg || (dark ? C.warm : C.white) };
  if (dark) s.addShape(pres.ShapeType.rect, { x:0, y:0, w:0.14, h:H,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  if (phase) s.addText(phase, { isTextBox:true, x:0.5, y:0.26, w:8.4, h:0.3, margin:0,
    fontFace:F, fontSize:12, bold:true, charSpacing:2, color:C.wine });
  s.addText(String(no), { isTextBox:true, x: numLeft ? 0.5 : W-1.1, y:H-0.34, w:0.6, h:0.28, margin:0,
    align: numLeft ? "left" : "right", fontFace:F, fontSize:11, color:C.muted });
  return s;
}
const T = (o) => Object.assign({ isTextBox:true, fontFace:F, margin:0, color:C.ink }, o);

function title(s, text, { y=0.85, w=9, size=32, color=C.ink, x=0.5, align="left", h=1.3 } = {}) {
  s.addText(text, T({ x, y, w, h, fontSize:size, bold:true, lineSpacing:size*1.45,
    color, align, valign:"top", fontFace:FS }));
}
function body(s, text, { x=0.5, y=1.95, w=9, h=2.6, size=18, color=C.soft, ls=30, bold=false } = {}) {
  s.addText(text, T({ x, y, w, h, fontSize:size, color, lineSpacing:ls, bold }));
}
function card(s, items, { x=0.5, y=2.2, w=9, size=18, gap=0.62, tint=C.rose, col=C.soft,
                          bold=false, pad=0.32 } = {}) {
  items.forEach((t, i) => {
    s.addShape(pres.ShapeType.roundRect, { x, y: y + i*gap, w, h: gap-0.1,
      fill:{ color: tint }, line:{ color: tint }, rectRadius:0.06 });
    s.addText(t, T({ x: x+pad, y: y + i*gap, w: w-pad*2, h: gap-0.1, fontSize:size,
      color: col, valign:"middle", bold }));
  });
}
function bullets(s, items, { x=0.5, y=2.0, w=9, size=18, gap=0.5, color=C.soft, dark=false } = {}) {
  items.forEach((t, i) => {
    s.addText("・", T({ x, y: y + i*gap, w:0.32, h:0.44, fontSize:size,
      color: C.wine, valign:"middle", bold:true }));
    s.addText(t, T({ x: x+0.3, y: y + i*gap, w: w-0.3, h:0.44, fontSize:size,
      color: color, valign:"middle" }));
  });
}
function numbered(s, items, { x=0.5, y=2.1, w=8.2, size=18, gap=0.62, dark=false } = {}) {
  items.forEach((t, i) => {
    s.addShape(pres.ShapeType.ellipse, { x, y: y + i*gap + 0.07, w:0.38, h:0.38,
      fill:{ color: C.wine }, line:{ color: C.wine } });
    s.addText(String(i+1), T({ x, y: y + i*gap + 0.07, w:0.38, h:0.38, fontSize:14, bold:true,
      color: C.white, align:"center", valign:"middle" }));
    s.addText(t, T({ x: x+0.58, y: y + i*gap, w, h:0.52, fontSize:size,
      color: C.ink, valign:"middle" }));
  });
}
function band(s, text, { x=0.5, y=4.3, w=9, h=0.95, size=20, mincho=true, fill=C.deep, col=C.white } = {}) {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, fill:{ color:fill }, line:{ color:fill }, rectRadius:0.08 });
  s.addText(text, T({ x: x+0.4, y, w: w-0.8, h, fontSize:size, bold:true, color:col,
    valign:"middle", lineSpacing:size*1.4, fontFace: mincho ? FS : F }));
}
/* 縦の流れ（↓でつなぐ） */
function flow(s, items, { x=2.1, y=1.9, w=5.8, size=19, boxH=0.62, gapH=0.34,
                          dark=false, last=false } = {}) {
  items.forEach((t, i) => {
    const yy = y + i*(boxH+gapH);
    const isLast = last && i === items.length-1;
    const fill = isLast ? C.wine : C.rose;
    const col  = isLast ? C.white : C.ink;
    s.addShape(pres.ShapeType.roundRect, { x, y:yy, w, h:boxH,
      fill:{ color:fill }, line:{ color:fill }, rectRadius:0.07 });
    s.addText(t, T({ x:x+0.3, y:yy, w:w-0.6, h:boxH, fontSize:size, color:col,
      align:"center", valign:"middle", bold:isLast }));
    if (i < items.length-1) s.addText("↓", T({ x, y:yy+boxH, w, h:gapH, fontSize:15,
      color: dark ? C.pink : C.wine, align:"center", valign:"middle", bold:true }));
  });
}
/* 2列の対比 */
function twocol(s, lh, lItems, rh, rItems, { y=1.9, size=17, gap=0.52, rowH=0.46, flip=false } = {}) {
  const A = { tint:C.greyBg, headCol:"6E6663" };
  const B = { tint:C.rose,   headCol:C.wine };
  const L = flip ? B : A, R = flip ? A : B;
  const cols = [
    { x:0.5, head:lh, items:lItems, tint:L.tint, headCol:L.headCol, txt:C.ink },
    { x:5.1, head:rh, items:rItems, tint:R.tint, headCol:R.headCol, txt:C.ink },
  ];
  cols.forEach(c => {
    s.addShape(pres.ShapeType.roundRect, { x:c.x, y, w:4.4, h:0.52,
      fill:{ color:c.headCol }, line:{ color:c.headCol }, rectRadius:0.06 });
    s.addText(c.head, T({ x:c.x+0.25, y, w:3.9, h:0.52, fontSize:15, bold:true,
      color:C.white, valign:"middle" }));
    c.items.forEach((t, i) => {
      const yy = y + 0.66 + i*gap;
      s.addShape(pres.ShapeType.roundRect, { x:c.x, y:yy, w:4.4, h:rowH,
        fill:{ color:c.tint }, line:{ color:c.tint }, rectRadius:0.05 });
      s.addText(t, T({ x:c.x+0.25, y:yy, w:3.9, h:rowH, fontSize:size,
        color:c.txt, valign:"middle" }));
    });
  });
}
/* 大きな問い（暗転） */
function ask(text, { size=36, sub=null, phase=null } = {}) {
  const s = slide(phase, { dark:true });
  s.addShape(pres.ShapeType.rect, { x:0.5, y:1.45, w:0.9, h:0.05,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  s.addText(text, T({ x:0.5, y:1.85, w:9, h:1.9, fontSize:size, bold:true, color:C.ink,
    fontFace:FS, lineSpacing:size*1.45, valign:"top" }));
  if (sub) s.addText(sub, T({ x:0.5, y:3.85, w:9, h:1.1, fontSize:18, color:C.soft, lineSpacing:30 }));
  return s;
}


const P1 = "① メンタルは、鍛えられる";
const P2 = "② 何のために、やるのか";
const P3 = "③ 目標のつくり方";
const P4 = "④ 目標を3種類に分ける";
const P5 = "⑤ 自分との信頼関係を築く";
const P6 = "⑥ 今日から何をするか";

async function build() {
  let s;

  /* ============ 表紙・つかみ ============ */
  s = slide(null, { bg:C.warm });
  title(s, "本番で自分を信じられる\n選手になるために", { x:0.7, y:1.25, w:8.6, size:40 });
  s.addShape(pres.ShapeType.rect, { x:0.7, y:3.36, w:1.3, h:0.045,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  s.addText("毎日の行動が、心の強さをつくる。",
    T({ x:0.7, y:3.62, w:8.6, h:0.45, fontSize:19, bold:true, color:C.soft }));
  s.addText("佐藤 栞", T({ x:0.7, y:4.42, w:8.6, h:0.45, fontSize:17, color:C.soft }));

  ask("今日はクリスマス。\nなんでも手に入れられるとしたら、\n何が欲しいですか？", { size:30 });

  /* ============ ① 私の話 ============ */
  s = slide(P1);
  title(s, "佐藤 栞", { size:40, y:1.5 });
  s.addText("さとう しおり", T({ x:0.5, y:1.15, w:9, h:0.35, fontSize:14, color:C.soft }));
  body(s, "ノーリミッツ岡山で、トレーナーをしています。", { y:2.75, size:20, color:C.ink });

  s = slide(P1);
  title(s, "競技実績", { size:30 });
  card(s, ["2018年度　57kg級　日本一",
           "2023年度　52kg級　日本一",
           "2024年度　スクワット 日本記録 142.5kg"],
       { y:2.0, gap:0.84, size:21, bold:true, col:C.ink });

  s = slide(P1);
  title(s, "こんなに記録を取っているんだから、\nさぞメンタルが強くて、\nプレッシャーに強いんでしょ？", { size:30, h:2.4 });
  body(s, "そう思うかもしれません。", { y:3.9, size:19, color:C.soft });

  s = slide(P1);
  title(s, "中学・高校は、陸上部でした。", { size:32 });
  body(s, "3年生が引退すると、部長に選ばれました。", { y:2.25, size:21, color:C.ink });

  s = slide(P1);
  title(s, "その日から。", { size:34 });
  band(s, "責任感とプレッシャーにより、\n毎日、毎食、吐き続けました。",
    { y:2.5, h:1.5, size:25 });

  s = slide(P1, { dark:true });
  title(s, "もし今、皆さんが同じ状況であるなら。", { y:1.5, size:30 });
  body(s, "信頼できる大人、\n自分の苦しさを理解してくれる大人に、", { y:2.5, size:20, color:C.soft, ls:34 });
  band(s, "相談してくださいね。", { y:3.9, h:0.95, size:24 });

  s = slide(P1);
  title(s, "そんなプレッシャーに負けていた私が、\n大人になって、\nパワーリフティングに出会いました。", { size:28, h:2.4 });

  s = slide(P1);
  title(s, "そこで、繰り返したこと。", { size:30, y:0.7 });
  flow(s, ["自分で決める", "行動する", "改善する", "また、挑戦する"],
       { y:1.72, boxH:0.62, gapH:0.3, size:20, x:2.6, w:4.8 });

  s = slide(P1);
  title(s, "世界大会まで、\nとても楽しいと思えるようになりました。", { size:30, h:1.8 });
  band(s, "プレッシャーを、楽しいと思えるメンタルを手に入れた。",
    { y:3.3, h:0.95, size:21 });

  s = slide(P1);
  title(s, "これは、特別なことではありません。", { size:32 });
  card(s, ["皆さんにも、できます。", "私も、今でも続けています。"],
       { y:2.25, gap:0.86, size:21, bold:true, col:C.ink });

  s = slide(P1, { dark:true });
  s.addShape(pres.ShapeType.rect, { x:0.5, y:1.45, w:0.9, h:0.05,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  title(s, "トレーニングで、\nメンタルは鍛えることができる。", { y:1.9, size:34 });
  band(s, "その方法を今日は、包み隠さず、すべてお伝えします。",
    { y:4.0, h:0.95, size:21 });

  /* ============ 今日のゴール ============ */
  s = slide("今日のゴール");
  title(s, "今日のゴール", { size:32 });
  band(s, "自分が本当に達成したいと思う目標を見つけ、\n行動を開始できる。",
    { y:2.45, h:1.7, size:25 });

  /* ============ ② 何のために ============ */
  s = slide(P2);
  title(s, "ラグビーで達成したい目標は、何でしょう？", { size:28 });
  card(s, ["花園出場？", "〇〇高校に勝つ？"],
       { y:2.3, gap:0.9, size:24, bold:true, col:C.ink });

  s = slide(P2);
  title(s, "それって、何のためですか？", { size:34 });
  card(s, ["充実した学校生活を送りたい", "自信をつけたい", "モテたい"],
       { y:2.1, gap:0.76, size:21, bold:true, col:C.ink });

  s = slide(P2, { dark:true });
  s.addShape(pres.ShapeType.rect, { x:0.5, y:1.45, w:0.9, h:0.05,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  title(s, "目的のために、目標はある。", { y:1.9, size:36 });
  band(s, "目標は一つでも、目的はそれぞれ違っていい。",
    { y:3.5, h:0.95, size:23 });

  s = slide(P2);
  title(s, "目的を考えるための、3つのワーク。", { size:30, y:0.72 });
  numbered(s, ["どんなきっかけで、ラグビーを始めましたか？",
               "どんな時に、楽しいと思いますか？",
               "高校の部活動を引退する時、どんな姿でいたいですか？"],
           { y:1.9, size:18, gap:0.8 });
  band(s, "かっこいい答えでなくていい。まだ分からなくてもいい。",
    { y:4.4, h:0.85, size:20 });

  ask("1　どんなきっかけで、\n　　ラグビーを始めましたか？",
      { size:34, phase:P2, sub:"立派な理由でなくて大丈夫。友達に誘われたから、でもいい。" });
  ask("2　どんな時に、\n　　楽しいと思いますか？",
      { size:34, phase:P2, sub:"「試合」ではなく、いつの、どの場面か。そこまで書いてみる。" });
  ask("3　高校の部活動を引退する時、\n　　どんな姿でいたいですか？",
      { size:31, phase:P2, sub:"勝つこと以外も書いていい。まだ分からなければ「分からない」と書く。" });

  s = slide(P2);
  title(s, "この3つの答えから、\n何のためにラグビーをするのかを\n考えてみましょう。", { size:30, h:2.4 });
  band(s, "それが、あなたの目的です。", { y:4.1, h:0.95, size:23 });

  /* ============ ③ 目標のつくり方 ============ */
  s = slide(P3);
  title(s, "その目的を達成するために、\nどんな目標が考えられるか。", { size:32, h:1.8 });

  s = slide(P3, { dark:true });
  s.addShape(pres.ShapeType.rect, { x:0.5, y:1.45, w:0.9, h:0.05,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  title(s, "ここで高すぎる目標を掲げると、\n自信を奪われてしまう。", { y:1.9, size:34 });

  s = slide(P3);
  title(s, "ベンチプレスが50kgの人。\n明日、100kgを挙げるという目標。", { size:29, h:1.7 });
  twocol(s, "今", ["50kg"], "明日の目標", ["100kg"], { y:2.75, size:26, rowH:0.95 });
  s.addText("これってどう？　できそうですか？",
    T({ x:0.5, y:4.5, w:9, h:0.45, fontSize:20, bold:true, color:C.wine }));

  s = slide(P3);
  title(s, "明日は55kg。来週は60kg。", { size:34 });
  flow(s, ["50kg", "55kg", "60kg"], { y:1.95, boxH:0.68, gapH:0.26, size:23, x:3.1, w:3.8, last:true });
  band(s, "成長は、していますよね。", { y:4.35, h:0.85, size:22 });

  s = slide(P3);
  title(s, "けど、100kgには全然届きません。", { size:32 });
  card(s, ["ずっと、ずーっと、目標が達成できない。",
           "ああ、自分ってダメだ。",
           "自信を失ってしまう。"],
       { y:2.3, gap:0.78, size:20, tint:C.greyBg, col:C.ink });

  s = slide(P3);
  title(s, "じゃあ、どうするか。", { size:34 });
  band(s, "一番達成したい目標の前に、どんな目標があるのか。\n時期と一緒に、設定しましょう。",
    { y:2.4, h:1.6, size:23 });

  s = slide(P3);
  title(s, "例えば、花園出場が最終目標だとしたら。", { size:28, y:0.72 });
  [["今　　　　", "いまの自分"], ["3月まで　", "ここまで上げる"],
   ["夏まで　　", "ここまで上げる"], ["花園予選　", "花園出場（最終目標）"]].forEach(([k,v], i) => {
    const yy = 1.82 + i*0.74;
    const lastRow = i === 3;
    s.addShape(pres.ShapeType.roundRect, { x:0.5+i*0.3, y:yy, w:1.7, h:0.6,
      fill:{ color: lastRow ? C.wine : C.pale }, line:{ color: lastRow ? C.wine : C.pale }, rectRadius:0.06 });
    s.addText(k, T({ x:0.5+i*0.3, y:yy, w:1.7, h:0.6, fontSize:14, bold:true,
      color: lastRow ? C.white : C.wine, align:"center", valign:"middle" }));
    s.addShape(pres.ShapeType.roundRect, { x:2.4+i*0.3, y:yy, w:7.1-i*0.3, h:0.6,
      fill:{ color: lastRow ? C.rose : C.warm }, line:{ color:C.line }, rectRadius:0.06 });
    s.addText(v, T({ x:2.7+i*0.3, y:yy, w:6.5-i*0.3, h:0.6, fontSize:17,
      color:C.ink, bold:lastRow, valign:"middle" }));
  });
  s.addText("※ いつまでに、を必ず入れる。",
    T({ x:0.5, y:4.9, w:9, h:0.4, fontSize:15, color:C.soft }));

  /* ============ ④ 目標を3種類に分ける ============ */
  s = slide(P4, { dark:true });
  s.addShape(pres.ShapeType.rect, { x:0.5, y:1.45, w:0.9, h:0.05,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  title(s, "目標が決まったら、\n3種類に分けて考えます。", { y:1.9, size:34 });
  numbered(s, ["結果目標", "数値目標", "行動目標"], { y:3.4, size:19, gap:0.56 });

  s = slide(P4);
  title(s, "今設定しているのは、\nおそらく「結果目標」です。", { size:32, h:1.8 });
  bullets(s, ["試合会場", "相手の強さ", "試合の勝敗"], { y:3.0, size:19, gap:0.54 });
  band(s, "自分では、コントロールすることができない。", { y:4.6, h:0.8, size:20 });

  s = slide(P4);
  title(s, "結果目標だけでは、\n前向きに取り組むことができません。", { size:29, h:1.8 });
  card(s, ["結果のことばかり考えると、試合中、とても不安になる。",
           "集中できない原因になる。"],
       { y:3.0, gap:0.82, size:19, tint:C.greyBg, col:C.ink });

  s = slide(P4);
  title(s, "自分でコントロールできることは？", { size:30, y:0.72 });
  twocol(s, "コントロールできないこと", ["試合の勝敗","相手の実力","試合会場","周囲からの評価"],
            "自分で選べること", ["練習への準備","練習中に意識すること","仲間への声かけ","日々の振り返り"],
         { y:1.78, size:16, gap:0.5, rowH:0.44 });
  band(s, "結果を変えたいからこそ、自分で選べる行動に目を向ける。",
    { y:4.5, h:0.78, size:19 });

  s = slide(P4);
  title(s, "自分一人では解決できないことは、\n相談していい。", { size:30, h:1.7 });
  band(s, "仲間や指導者と一緒に考えることも、\n自分で選べる行動の一つ。",
    { y:3.1, h:1.35, size:21 });

  s = slide(P4);
  title(s, "結果目標を叶えるための「数値目標」", { size:29 });
  bullets(s, ["ベンチプレスの記録を5kgアップする",
              "キックの成功率を85%にする",
              "100mの自己ベストを目指す"], { y:2.2, size:19, gap:0.66 });
  band(s, "何を、いつまでに、どのくらい。", { y:4.35, h:0.85, size:21 });

  s = slide(P4);
  title(s, "それを叶えるための「行動目標」", { size:30 });
  body(s, "ベンチプレスの記録を5kgアップするために、自分がどんな行動をするのか。",
    { y:1.85, h:0.5, size:17, color:C.soft });
  bullets(s, ["トレーニング前の柔軟を取り入れる",
              "ご飯を何グラム増やして食べる"], { y:2.6, size:20, gap:0.7 });

  s = slide(P4, { dark:true });
  title(s, "ここまで決めるのが、大切です。", { y:1.3, size:32 });
  card(s, ["毎日、いつ、どれくらいやるのか。",
           "できた・できないを、どう判断するのか。"],
       { y:2.5, gap:0.9, size:21, bold:true, col:C.ink, tint:C.white });

  s = slide(P4);
  title(s, "目的から、今日の行動まで。", { size:30, y:0.68 });
  [["目的","仲間と勝つ喜びを味わいたい"],
   ["結果目標","花園出場"],
   ["数値目標","ベンチプレスの記録を5kgアップ"],
   ["行動目標","トレーニング前の柔軟を取り入れる"]].forEach(([k,v], i) => {
    const yy = 1.72 + i*0.88;
    const lastRow = i === 3;
    s.addShape(pres.ShapeType.roundRect, { x:0.5, y:yy, w:1.9, h:0.62,
      fill:{ color: lastRow ? C.wine : C.pale }, line:{ color: lastRow ? C.wine : C.pale }, rectRadius:0.06 });
    s.addText(k, T({ x:0.5, y:yy, w:1.9, h:0.62, fontSize:15, bold:true,
      color: lastRow ? C.white : C.wine, align:"center", valign:"middle" }));
    s.addText(v, T({ x:2.6, y:yy, w:6.9, h:0.62, fontSize:19,
      color:C.ink, bold:lastRow, valign:"middle" }));
    if (i < 3) s.addText("↓", T({ x:0.5, y:yy+0.62, w:1.9, h:0.26, fontSize:14,
      color:C.wine, align:"center", valign:"middle", bold:true }));
  });

  /* ============ ⑤ 自分との信頼関係 ============ */
  ask("なぜ、行動目標を決めて\n毎日やることが大切なのか。",
      { size:33, phase:P5, sub:"やったら強くなるから。それはそうなんですが、もう一つあります。" });

  s = slide(P5);
  title(s, "筋トレを30回3セットやると決めた、\n2人の友人がいます。", { size:29, h:1.7 });
  twocol(s, "Aさん", ["毎日、決まった時間に","決まった回数を","やり続けた"],
            "Bさん", ["3日だけ頑張って","その後は","やらなくなった"],
         { y:2.75, size:17, gap:0.5, rowH:0.44, flip:true });

  ask("あなたは、どちらの友人を\n信頼したいと思いますか？", { size:34, phase:P5 });

  s = slide(P5, { dark:true });
  s.addShape(pres.ShapeType.rect, { x:0.5, y:1.45, w:0.9, h:0.05,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  title(s, "信頼は、約束を守ること、\n行動することで得られる。", { y:1.9, size:34 });
  band(s, "これは、自分との関係も同じです。", { y:4.0, h:0.95, size:23 });

  s = slide(P5);
  title(s, "自分との信頼関係の、育て方。", { size:30, y:0.62 });
  flow(s, ["自分でやると決める", "実行する", "できたことに気づく",
           "できなかったら、改善してやると決める", "自己信頼が育つ"],
       { y:1.5, boxH:0.58, gapH:0.26, size:18, x:1.9, w:6.2, last:true });

  ask("試合で本当に苦しくなった時、\n誰を頼りますか？", { size:33, phase:P5 });

  s = slide(P5);
  title(s, "自分を信じられる自分をつくる。", { size:32 });
  card(s, ["これだけ練習してきた。",
           "自分で決めたことに取り組んできた。",
           "だから、自分なら次の行動ができる。"],
       { y:2.25, gap:0.78, size:20, bold:true, col:C.ink });

  s = slide(P5);
  title(s, "メンタルトレーニングとは？", { size:30, y:0.68 });
  flow(s, ["自分の本音を知る", "今の自分を受け入れる", "自分で考え、行動する",
           "自己信頼 ― 自分を信じる力"],
       { y:1.7, boxH:0.62, gapH:0.3, size:19, last:true });

  s = slide(P5);
  title(s, "失敗しても、自己ベストを更新した選手", { size:28 });
  body(s, "パワーリフティング選手の、実際の変化です。", { y:1.8, h:0.4, size:17, color:C.soft });
  card(s, ["失敗した試技があっても、残りの試技に取り組んだ。",
           "トータル自己ベスト ＋7.5kg"],
       { y:2.35, gap:0.82, size:20, bold:true, col:C.ink });
  s.addText("※ 競技の結果には、技術指導・トレーニング・周囲のサポートなど、いくつもの要因が関わっています。\n" +
            "　 メンタルトレーニングだけで記録が伸びた、という話ではありません。",
    T({ x:0.5, y:4.3, w:9, h:0.8, fontSize:13, color:C.soft, lineSpacing:21 }));

  s = slide(P5, { dark:true });
  s.addShape(pres.ShapeType.rect, { x:0.5, y:1.45, w:0.9, h:0.05,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  title(s, "「この結果に0点を付けなかった\n　自分を褒めたい」", { y:1.9, size:32 });
  s.addText("大会終了後の、選手の言葉です。",
    T({ x:0.5, y:4.3, w:9, h:0.4, fontSize:16, color:C.soft }));

  s = slide(P5);
  title(s, "試合中に、パスをミスしたら？", { size:32 });
  band(s, "そのミスをずっと引きずっていたら、\n次のプレーはどうなるだろう？",
    { y:2.5, h:1.35, size:22 });

  s = slide(P5);
  title(s, "過ぎたプレーは変えられない。\n次のプレーは選べる。", { size:32, h:1.8 });
  band(s, "失敗しない選手になることだけではなく、\n失敗しても次に進める選手になる。",
    { y:3.15, h:1.35, size:21 });

  /* ============ ⑥ 今日から何をするか ============ */
  s = slide(P6, { dark:true });
  s.addText("個人ワーク", T({ x:0.5, y:0.95, w:4, h:0.45, fontSize:20, bold:true,
    color:C.wine, charSpacing:3 }));
  title(s, "自分の目標を決めよう", { y:1.5, size:32 });
  [["目的","何のためにラグビーをする？"],
   ["結果目標","何を達成したい？"],
   ["数値目標","いつまでに、何を、どのくらい伸ばしたい？"],
   ["行動目標","毎日、いつ、どれくらいやる？"]].forEach(([k,v], i) => {
    const yy = 2.5 + i*0.66;
    s.addShape(pres.ShapeType.roundRect, { x:0.5, y:yy, w:1.9, h:0.56,
      fill:{ color:C.wine }, line:{ color:C.wine }, rectRadius:0.06 });
    s.addText(k, T({ x:0.5, y:yy, w:1.9, h:0.56, fontSize:15, bold:true,
      color:C.white, align:"center", valign:"middle" }));
    s.addShape(pres.ShapeType.roundRect, { x:2.6, y:yy, w:6.9, h:0.56,
      fill:{ color:C.rose }, line:{ color:C.rose }, rectRadius:0.06 });
    s.addText(v, T({ x:2.9, y:yy, w:6.4, h:0.56, fontSize:17, color:C.ink, valign:"middle" }));
  });

  s = slide(P6);
  title(s, "自分で決めた行動を、確認しよう。", { size:30 });
  bullets(s, ["具体的な行動になっている？",
              "自分で選べる行動になっている？",
              "毎日、いつやるか決まっている？",
              "できた・できないを判断できる？"], { y:2.0, size:19, gap:0.6 });
  band(s, "自分自身が納得して決めることが大切。", { y:4.5, h:0.8, size:21 });

  s = slide(P6);
  title(s, "ラグビーは、一人ではできない。", { size:32 });
  body(s, "一人ひとりの目的が違っていても、\n共通の目標に向かって協力することはできる。",
    { y:2.1, size:20, ls:36 });
  band(s, "まずは、仲間の気持ちを知ることから。", { y:4.2, h:0.85, size:21 });

  [["チームワーク ①", "自分たちが本当に目指したい目標は？",
    "花園出場という目標について、\n今、自分はどんな気持ちを持っている？"],
   ["チームワーク ②", "どんなチームになりたい？",
    "一人ひとりが大切にしたいことを共有しよう。"],
   ["チームワーク ③", "今の自分たちには何が必要？",
    "理想のチームと、今のチーム。\nその違いは何だろう？"],
   ["チームワーク ④", "チームとして、何から始める？",
    "次の練習から、\n自分たちが協力して取り組める行動を考えよう。"]
  ].forEach(([tag, head, sub]) => {
    const t = slide(P6, { dark:true });
    t.addText(tag, T({ x:0.5, y:0.95, w:5, h:0.45, fontSize:19, bold:true,
      color:C.wine, charSpacing:3 }));
    title(t, head, { y:1.6, size:34 });
    t.addText(sub, T({ x:0.5, y:3.3, w:9, h:1.3, fontSize:19, color:C.soft, lineSpacing:32 }));
  });

  /* ============ おわりに ============ */
  s = slide("おわりに");
  title(s, "メンタルトレーニングが\n始まるのは、今日から。", { size:32, h:1.8 });
  band(s, "筋肉が一日では強くならないように、\n心も一日では強くならない。",
    { y:3.15, h:1.35, size:22 });

  s = slide("おわりに");
  title(s, "自分で選択してきた高校生活を。", { size:32, y:0.75 });
  body(s, "引退する時に、", { y:1.95, h:0.4, size:18, color:C.soft });
  flow(s, ["自分で考え、", "自分で決め、", "自分で行動してきた"],
       { y:2.5, boxH:0.6, gapH:0.26, size:20, x:3.0, w:4.0, last:true });
  s.addText("と思えるように。", T({ x:3.0, y:4.74, w:4.0, h:0.4, fontSize:18,
    color:C.soft, align:"right" }));

  s = slide(null, { dark:true });
  s.addShape(pres.ShapeType.rect, { x:0.7, y:1.2, w:1.1, h:0.05,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  title(s, "本番で自分を信じるために", { x:0.7, y:1.6, w:8.6, size:36 });
  s.addText("今日、自分が何を考え、\n何を決め、\nどう行動するか。",
    T({ x:0.7, y:2.85, w:8.6, h:1.3, fontSize:20, color:C.soft, lineSpacing:34 }));
  band(s, "その一つひとつが、メンタルトレーニングです。",
    { x:0.7, y:4.35, w:8.6, h:0.85, size:21 });

  await pres.writeFile({ fileName: "school/deck/mental-highschool.pptx" });
  console.log("slides:", no);
}
build();
