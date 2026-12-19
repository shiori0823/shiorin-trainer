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
  s.background = { color: bg || (dark ? C.deep : C.white) };
  if (phase) s.addText(phase, { isTextBox:true, x:0.5, y:0.26, w:8.4, h:0.3, margin:0,
    fontFace:F, fontSize:12, bold:true, charSpacing:2, color: dark ? C.pink : C.wine });
  s.addText(String(no), { isTextBox:true, x: numLeft ? 0.5 : W-1.1, y:H-0.34, w:0.6, h:0.28, margin:0,
    align: numLeft ? "left" : "right", fontFace:F, fontSize:11, color: dark ? "8A6870" : C.muted });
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
      color: dark ? C.pink : C.wine, valign:"middle", bold:true }));
    s.addText(t, T({ x: x+0.3, y: y + i*gap, w: w-0.3, h:0.44, fontSize:size,
      color: dark ? C.pale : color, valign:"middle" }));
  });
}
function numbered(s, items, { x=0.5, y=2.1, w=8.2, size=18, gap=0.62, dark=false } = {}) {
  items.forEach((t, i) => {
    s.addShape(pres.ShapeType.ellipse, { x, y: y + i*gap + 0.07, w:0.38, h:0.38,
      fill:{ color: dark ? C.pink : C.wine }, line:{ color: dark ? C.pink : C.wine } });
    s.addText(String(i+1), T({ x, y: y + i*gap + 0.07, w:0.38, h:0.38, fontSize:14, bold:true,
      color: dark ? C.deep : C.white, align:"center", valign:"middle" }));
    s.addText(t, T({ x: x+0.58, y: y + i*gap, w, h:0.52, fontSize:size,
      color: dark ? C.pale : C.soft, valign:"middle" }));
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
    const fill = isLast ? (dark ? C.pink : C.wine) : (dark ? "6B1C28" : C.rose);
    const col  = isLast ? (dark ? C.deep : C.white) : (dark ? C.pale : C.soft);
    s.addShape(pres.ShapeType.roundRect, { x, y:yy, w, h:boxH,
      fill:{ color:fill }, line:{ color:fill }, rectRadius:0.07 });
    s.addText(t, T({ x:x+0.3, y:yy, w:w-0.6, h:boxH, fontSize:size, color:col,
      align:"center", valign:"middle", bold:isLast }));
    if (i < items.length-1) s.addText("↓", T({ x, y:yy+boxH, w, h:gapH, fontSize:15,
      color: dark ? C.pink : C.wine, align:"center", valign:"middle", bold:true }));
  });
}
/* 2列の対比 */
function twocol(s, lh, lItems, rh, rItems, { y=1.9, size=17, gap=0.52, rowH=0.46 } = {}) {
  const cols = [
    { x:0.5, head:lh, items:lItems, tint:C.greyBg, headCol:C.grey,  txt:C.grey },
    { x:5.1, head:rh, items:rItems, tint:C.rose,   headCol:C.wine,  txt:C.soft },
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
  const s = slide(phase, { dark:true, numLeft:true });
  s.addShape(pres.ShapeType.rect, { x:0.5, y:1.45, w:0.9, h:0.045,
    fill:{ color:C.pink }, line:{ color:C.pink } });
  s.addText(text, T({ x:0.5, y:1.85, w:9, h:1.9, fontSize:size, bold:true, color:C.white,
    fontFace:FS, lineSpacing:size*1.45, valign:"top" }));
  if (sub) s.addText(sub, T({ x:0.5, y:3.85, w:9, h:1.1, fontSize:18, color:C.pale, lineSpacing:30 }));
  return s;
}

const P1 = "① メンタルは鍛えられるのか？";
const P2 = "② その目標は自分たちにとって適切か？";
const P3 = "③ 何のために、その目標を達成したいのか？";
const P4 = "④ 目標を毎日の行動に変える";
const P5 = "⑤ 自分との信頼関係を築く";
const P6 = "⑥ 今日から何をするか？";

async function build() {
  let s;

  /* ===== 01 表紙 ===== */
  s = slide(null, { bg:C.warm });
  title(s, "本番で自分を信じられる\n選手になるために", { x:0.7, y:1.25, w:8.6, size:40 });
  s.addShape(pres.ShapeType.rect, { x:0.7, y:3.36, w:1.3, h:0.045,
    fill:{ color:C.wine }, line:{ color:C.wine } });
  s.addText("毎日の行動が、心の強さをつくる。",
    T({ x:0.7, y:3.62, w:8.6, h:0.45, fontSize:19, bold:true, color:C.soft }));
  s.addText("佐藤 栞", T({ x:0.7, y:4.42, w:8.6, h:0.45, fontSize:17, color:C.muted }));

  /* ===== 02 つかみ ===== */
  s = ask("今日はクリスマス。\nなんでも手に入れられるとしたら、\n何をお願いしますか？", { size:30 });

  /* ===== 03 ゴール ===== */
  s = slide("はじめに");
  title(s, "今日のゴール", { size:32 });
  band(s, "自分たちが本当に達成したいと思う目標を見つけ、\nそのための行動が開始できる。",
    { y:2.45, h:1.7, size:25 });

  /* ===== 04 内容 ===== */
  s = slide("はじめに");
  title(s, "今日の内容", { size:30, y:0.7 });
  numbered(s, ["メンタルは鍛えられるのか？",
               "その目標は自分たちにとって適切か？",
               "何のために、その目標を達成したいのか？",
               "目標を毎日の行動に変える",
               "自分との信頼関係を築く",
               "今日から何をするか？"], { y:1.68, size:18, gap:0.6 });

  /* ===== 05 約束 ===== */
  s = slide("はじめに");
  title(s, "はじめに、2つだけ。", { size:30 });
  card(s, ["人と違う意見でも大丈夫。正解を答える必要はありません。",
           "話したくないことは、話さなくても大丈夫です。"],
       { y:2.15, gap:1.05, size:20, bold:true, col:C.ink });

  /* ===== 06 自己開示 ===== */
  s = slide(P1);
  title(s, "私は元々、メンタルが激弱でした。", { size:30 });
  body(s, "中学・高校の陸上部で、部長を経験しました。", { y:1.8, h:0.4, size:17, color:C.muted });
  card(s, ["部長だから、頑張らなければいけない。",
           "部長だから、みんなをまとめなければいけない。"],
       { y:2.32, gap:0.72, size:18 });
  band(s, "プレッシャーに押しつぶされ、\n毎日、毎食吐いてしまうほど苦しんでいました。",
    { y:3.9, h:1.2, size:19 });

  /* ===== 07 セーフガード ===== */
  s = slide(P1, { dark:true, numLeft:true });
  title(s, "苦しい時は、一人で抱え込まなくていい。", { y:1.5, size:32, color:C.white });
  body(s, "我慢する必要はありません。", { y:2.75, size:20, color:C.pale });
  band(s, "周りの信頼できる大人に、相談してくださいね。",
    { y:3.6, h:1.0, size:22, fill:C.pink, col:C.deep });

  /* ===== 08 出会い ===== */
  s = slide(P1);
  title(s, "パワーリフティングとの出会い", { size:30, y:0.72 });
  flow(s, ["自分で目標を決める。",
           "毎日のトレーニングを積み重ねる。",
           "少しずつ、自分を信じられるようになった。"],
       { y:1.82, boxH:0.78, gapH:0.36, size:19, x:1.5, w:7.0, last:true });

  /* ===== 09 いま ===== */
  s = slide(P1);
  title(s, "今はプレッシャーも、楽しいと思える。", { size:30 });
  card(s, ["2018年　全日本選手権 優勝", "2023年　全日本選手権 優勝"],
       { y:2.1, gap:0.78, size:20, bold:true, col:C.ink });
  band(s, "生まれつきメンタルが強かったわけでは、ありません。",
    { y:4.0, h:0.95, size:22 });

  /* ===== 10 章扉② ===== */
  s = slide(P2, { dark:true, numLeft:true });
  s.addText("②", T({ x:0.5, y:1.1, w:2, h:0.7, fontSize:30, bold:true, color:C.pink }));
  title(s, "その目標は、\n自分たちにとって適切か？", { y:1.75, size:34, color:C.white });
  band(s, "高い目標を掲げることが、強くなることではありません。",
    { y:4.2, h:0.9, size:20, fill:C.pink, col:C.deep });

  /* ===== 11 100kg ===== */
  s = slide(P2);
  title(s, "明日、100kgを挙げることを\n目標にしたら？", { size:30, h:1.6 });
  twocol(s, "現在のベンチプレス", ["50kg"], "目指している重量", ["100kg"],
         { y:2.5, size:26, rowH:0.9 });

  /* ===== 12 成長 ===== */
  s = slide(P2);
  title(s, "これって、成長していますよね？", { size:32 });
  flow(s, ["50kg", "55kg", "60kg"], { y:2.0, boxH:0.72, gapH:0.3, size:24, x:3.1, w:3.8, last:true });

  /* ===== 13 評価 ===== */
  s = slide(P2);
  title(s, "100kgという目標だけで、\n自分を評価したら？", { size:30, h:1.6 });
  card(s, ["今日も達成できなかった。",
           "明日も達成できなかった。",
           "練習を続けているのに、できない自分ばかりを見てしまう。"],
       { y:2.55, gap:0.72, size:19, tint:C.greyBg, col:C.grey });

  /* ===== 14 高すぎると ===== */
  s = slide(P2);
  title(s, "目標が高すぎると、\nなかなか達成できない。", { size:32, h:1.7 });
  band(s, "目標を達成できないということは、\n成長していないと感じてしまう。",
    { y:3.0, h:1.4, size:22 });

  /* ===== 15 階段 ===== */
  s = slide(P2);
  title(s, "目標までの階段をつくろう。", { size:34 });
  body(s, "目標を下げるのではなく、\n目標に向かうための階段をつくる。",
    { y:2.2, size:22, color:C.ink, ls:40, bold:true });
  [0,1,2,3].forEach(i => {
    s.addShape(pres.ShapeType.rect, { x:5.9+i*0.62, y:4.55-i*0.34, w:0.56, h:0.3+i*0.34,
      fill:{ color: i===3 ? C.wine : C.pale }, line:{ color: i===3 ? C.wine : C.pale } });
  });

  /* ===== 16 目的と目標 ===== */
  s = slide(P3);
  title(s, "目的と目標の違いは？", { size:32 });
  [["目的", "何のために？", "仲間と勝つ喜びを\n味わいたい", C.grey, C.greyBg, C.soft],
   ["目標", "何を達成する？", "花園出場",            C.wine,  C.rose,   C.ink ]]
  .forEach(([k, q, v, head, tint, txt], i) => {
    const x = 0.5 + i*4.6;
    s.addShape(pres.ShapeType.roundRect, { x, y:2.05, w:4.4, h:0.56,
      fill:{ color:head }, line:{ color:head }, rectRadius:0.06 });
    s.addText(k + "　" + q, T({ x:x+0.28, y:2.05, w:3.84, h:0.56, fontSize:15, bold:true,
      color:C.white, valign:"middle" }));
    s.addShape(pres.ShapeType.roundRect, { x, y:2.72, w:4.4, h:1.5,
      fill:{ color:tint }, line:{ color:tint }, rectRadius:0.06 });
    s.addText(v, T({ x:x+0.28, y:2.72, w:3.84, h:1.5, fontSize:21, bold:true,
      color:txt, align:"center", valign:"middle", lineSpacing:32 }));
  });

  /* ===== 17 なぜ花園 ===== */
  s = slide(P3);
  title(s, "なぜ、花園に出場したいのか？", { size:30 });
  bullets(s, ["仲間と勝つ喜びを味わいたい",
              "自分がどこまで成長できるのか挑戦したい",
              "お世話になった人に恩返しをしたい",
              "高校生活をやり切ったと思いたい"], { y:2.05, size:19, gap:0.66 });

  /* ===== 18 目的は違っていい ===== */
  s = slide(P3, { dark:true, numLeft:true });
  title(s, "同じ目標を持っていても、\n目的まで同じである必要はない。",
    { y:1.9, size:33, color:C.white });

  /* ===== 19 納得 ===== */
  s = slide(P3);
  title(s, "その目標は、\n自分も目指したいと思っていますか？", { size:29, h:1.7 });
  band(s, "誰かから提案された目標でも、\n自分自身が納得して目指すことが大切。",
    { y:3.1, h:1.35, size:21 });

  /* ===== 20–22 問い ===== */
  ask("なぜ、ラグビーを始めたのか？", { size:38, phase:P3 });
  ask("ラグビーをしていて、\nどんな時に楽しいと感じるのか？", { size:32, phase:P3 });
  ask("引退する時、\nどんな自分になっていたら嬉しい？",
      { size:32, phase:P3,
        sub:"どんな経験ができたら、「ラグビーをやっていてよかった」と思えるだろう？" });

  /* ===== 23 本音 ===== */
  s = slide(P3);
  title(s, "自分の本当の気持ちを知ろう。", { size:32 });
  card(s, ["かっこいい答えを書く必要はない。",
           "まだ分からなくてもいい。",
           "自分が大切にしたいことを考えよう。"],
       { y:2.25, gap:0.78, size:20, bold:true, col:C.ink });

  /* ===== 24 何が必要 ===== */
  s = slide(P4);
  title(s, "花園に出場するためには、何が必要？", { size:29 });
  bullets(s, ["筋力", "パスやタックルの技術", "走力", "チームの連携"],
          { y:2.1, size:20, gap:0.68 });

  /* ===== 25 数値目標 ===== */
  s = slide(P4);
  title(s, "数値目標をつくる", { size:32 });
  body(s, "何を、いつまでに、どのくらい伸ばしたいのか？", { y:1.85, h:0.4, size:18 });
  body(s, "例えば、同じ条件でのパス練習で。", { y:2.4, h:0.35, size:16, color:C.muted });
  flow(s, ["現在　10回中5回成功", "目標　10回中8回成功"],
       { y:2.9, boxH:0.72, gapH:0.3, size:20, x:2.6, w:4.8, last:true });

  /* ===== 26 行動目標 ===== */
  s = slide(P4);
  title(s, "行動目標をつくる", { size:32 });
  body(s, "数値目標を達成するために、何をするのか？", { y:1.85, h:0.4, size:18 });
  bullets(s, ["毎回の練習で意識するポイントを一つ決める",
              "練習後に振り返る",
              "分からないことは指導者に質問する"], { y:2.6, size:19, gap:0.62 });

  /* ===== 27 つながり ===== */
  s = slide(P4);
  title(s, "目標を、今日からできる行動に変える。", { size:28, y:0.68 });
  [["目的","仲間と勝つ喜びを味わいたい"],
   ["最終目標","花園出場"],
   ["数値目標","パス練習 10回中8回成功"],
   ["行動目標","練習で意識するポイントを一つ決める"]].forEach(([k,v], i) => {
    const yy = 1.72 + i*0.88;
    const lastRow = i === 3;
    s.addShape(pres.ShapeType.roundRect, { x:0.5, y:yy, w:1.8, h:0.62,
      fill:{ color: lastRow ? C.wine : C.pale }, line:{ color: lastRow ? C.wine : C.pale }, rectRadius:0.06 });
    s.addText(k, T({ x:0.5, y:yy, w:1.8, h:0.62, fontSize:15, bold:true,
      color: lastRow ? C.white : C.wine, align:"center", valign:"middle" }));
    s.addText(v, T({ x:2.5, y:yy, w:7, h:0.62, fontSize:19,
      color: lastRow ? C.ink : C.soft, bold:lastRow, valign:"middle" }));
    if (i < 3) s.addText("↓", T({ x:0.5, y:yy+0.62, w:1.8, h:0.26, fontSize:14,
      color:C.wine, align:"center", valign:"middle", bold:true }));
  });

  /* ===== 28 決められないこと ===== */
  s = slide(P4);
  title(s, "自分だけでは決められないことがある。", { size:29 });
  bullets(s, ["試合の勝敗", "相手の実力", "チームの人数", "周囲からの評価"],
          { y:1.95, size:19, gap:0.58 });
  band(s, "自分たちが頑張っていても、相手も頑張っている。",
    { y:4.35, h:0.85, size:20 });

  /* ===== 29 選べること ===== */
  s = slide(P4);
  title(s, "自分で選べることは何だろう？", { size:32 });
  bullets(s, ["練習前の準備", "練習中に意識すること", "仲間への声かけ", "日々の振り返り"],
          { y:2.1, size:20, gap:0.66 });

  /* ===== 30 相談していい ===== */
  s = slide(P4);
  title(s, "自分一人では解決できないことは、\n相談していい。", { size:30, h:1.7 });
  band(s, "仲間や指導者と一緒に考えることも、\n自分で選べる行動の一つ。",
    { y:3.1, h:1.35, size:21 });

  /* ===== 31 対比 ===== */
  s = slide(P4);
  title(s, "今の自分たちにも、できることは？", { size:29, y:0.72 });
  twocol(s, "自分だけでは決められないこと", ["試合の勝敗","相手の実力","チームの人数","周囲からの評価"],
            "自分で選べること", ["練習への準備","練習中に意識すること","仲間への声かけ","日々の振り返り"],
         { y:1.78, size:16, gap:0.5, rowH:0.44 });
  band(s, "結果を変えたいからこそ、自分で選べる行動に目を向ける。",
    { y:4.5, h:0.78, size:19 });

  /* ===== 32 問い ===== */
  ask("皆さんには、\n信頼している人がいますか？", { size:34, phase:P5 });

  /* ===== 33 信頼 ===== */
  s = slide(P5);
  title(s, "どんな人を、信頼できるだろう？", { size:32 });
  card(s, ["自分との約束を守ってくれる人。", "言ったことを行動に移してくれる人。"],
       { y:2.15, gap:0.82, size:20, bold:true, col:C.ink });
  band(s, "信頼は、日々の行動の積み重ねで育つ。", { y:4.15, h:0.85, size:21 });

  /* ===== 34 自分との関係 ===== */
  s = slide(P5);
  title(s, "自分との関係も、同じ。", { size:32, y:0.7 });
  flow(s, ["自分でやると決める。", "実行する。", "できたことに気づく。", "自己信頼が育つ。"],
       { y:1.72, boxH:0.62, gapH:0.3, size:19, last:true });

  /* ===== 35 問い ===== */
  ask("試合で本当に苦しくなった時、\n誰を頼りますか？", { size:33, phase:P5 });

  /* ===== 36 自分を信じる ===== */
  s = slide(P5);
  title(s, "自分を信じられる自分をつくる。", { size:32 });
  card(s, ["これだけ練習してきた。",
           "自分で決めたことに取り組んできた。",
           "だから、自分なら次の行動ができる。"],
       { y:2.25, gap:0.78, size:20, bold:true, col:C.ink });

  /* ===== 37 できなかったら ===== */
  s = slide(P5);
  title(s, "自分で決めたことが、できなかったら？", { size:29 });
  bullets(s, ["なぜできなかったのかを考える",
              "必要であれば行動を見直す",
              "もう一度始める"], { y:2.1, size:20, gap:0.66 });
  band(s, "これも、メンタルトレーニング。", { y:4.3, h:0.85, size:22 });

  /* ===== 38 定義 ===== */
  s = slide(P5);
  title(s, "メンタルトレーニングとは？", { size:30, y:0.68 });
  flow(s, ["自分の本音を知る", "今の自分を受け入れる", "自分で考え、行動する",
           "自己信頼 ― 自分を信じる力"],
       { y:1.7, boxH:0.62, gapH:0.3, size:19, last:true });

  /* ===== 39 事例 ===== */
  s = slide(P5);
  title(s, "失敗しても、自己ベストを更新した選手", { size:28 });
  body(s, "パワーリフティング選手の、実際の変化です。", { y:1.8, h:0.4, size:17, color:C.muted });
  card(s, ["失敗した試技があっても、残りの試技に取り組んだ。",
           "トータル自己ベスト ＋7.5kg"],
       { y:2.35, gap:0.82, size:20, bold:true, col:C.ink });
  s.addText("※ 競技の結果には、技術指導・トレーニング・周囲のサポートなど、いくつもの要因が関わっています。\n" +
            "　 メンタルトレーニングだけで記録が伸びた、という話ではありません。",
    T({ x:0.5, y:4.3, w:9, h:0.8, fontSize:13, color:C.muted, lineSpacing:21 }));

  /* ===== 40 ことば ===== */
  s = slide(P5, { dark:true, numLeft:true });
  s.addShape(pres.ShapeType.rect, { x:0.5, y:1.45, w:0.9, h:0.045,
    fill:{ color:C.pink }, line:{ color:C.pink } });
  title(s, "「この結果に0点を付けなかった\n　自分を褒めたい」", { y:1.9, size:32, color:C.white, x:0.5, w:9 });
  s.addText("大会終了後の、選手の言葉です。",
    T({ x:0.5, y:4.3, w:9, h:0.4, fontSize:16, color:C.pale }));

  /* ===== 41 ミス ===== */
  s = slide(P5);
  title(s, "試合中に、パスをミスしたら？", { size:32 });
  band(s, "そのミスをずっと引きずっていたら、\n次のプレーはどうなるだろう？",
    { y:2.5, h:1.35, size:22 });

  /* ===== 42 次のプレー ===== */
  s = slide(P5);
  title(s, "過ぎたプレーは変えられない。\n次のプレーは選べる。", { size:32, h:1.8 });
  band(s, "失敗しない選手になることだけではなく、\n失敗しても次に進める選手になる。",
    { y:3.15, h:1.35, size:21, fill:C.wine });

  /* ===== 43 個人ワーク ===== */
  s = slide(P6, { dark:true, numLeft:true });
  s.addText("個人ワーク", T({ x:0.5, y:0.95, w:4, h:0.45, fontSize:20, bold:true,
    color:C.pink, charSpacing:3 }));
  title(s, "自分の目標を決めよう", { y:1.5, size:32, color:C.white });
  [["目的","何のためにラグビーをする？"],
   ["最終目標","何を達成したい？"],
   ["数値目標","いつまでに、何を、どのくらい伸ばしたい？"],
   ["行動目標","そのために今日から何をする？"]].forEach(([k,v], i) => {
    const yy = 2.5 + i*0.66;
    s.addShape(pres.ShapeType.roundRect, { x:0.5, y:yy, w:1.9, h:0.56,
      fill:{ color:C.pink }, line:{ color:C.pink }, rectRadius:0.06 });
    s.addText(k, T({ x:0.5, y:yy, w:1.9, h:0.56, fontSize:15, bold:true,
      color:C.deep, align:"center", valign:"middle" }));
    s.addShape(pres.ShapeType.roundRect, { x:2.6, y:yy, w:6.9, h:0.56,
      fill:{ color:"6B1C28" }, line:{ color:"6B1C28" }, rectRadius:0.06 });
    s.addText(v, T({ x:2.9, y:yy, w:6.4, h:0.56, fontSize:17, color:C.pale, valign:"middle" }));
  });

  /* ===== 44 確認 ===== */
  s = slide(P6);
  title(s, "自分で決めた行動を、確認しよう。", { size:30 });
  bullets(s, ["具体的な行動になっている？",
              "自分で選べる行動になっている？",
              "今の生活の中で取り組めそう？"], { y:2.05, size:19, gap:0.64 });
  band(s, "自分自身が納得して決めることが大切。", { y:4.25, h:0.85, size:21 });

  /* ===== 45 一人ではできない ===== */
  s = slide(P6);
  title(s, "ラグビーは、一人ではできない。", { size:32 });
  body(s, "一人ひとりの目的が違っていても、\n共通の目標に向かって協力することはできる。",
    { y:2.1, size:20, ls:36 });
  band(s, "まずは、仲間の気持ちを知ることから。", { y:4.2, h:0.85, size:21 });

  /* ===== 46–49 チームワーク ===== */
  [["チームワーク ①", "自分たちが本当に目指したい目標は？",
    "花園出場という目標について、\n今、自分はどんな気持ちを持っている？"],
   ["チームワーク ②", "どんなチームになりたい？",
    "一人ひとりが大切にしたいことを共有しよう。"],
   ["チームワーク ③", "今の自分たちには何が必要？",
    "理想のチームと、今のチーム。\nその違いは何だろう？"],
   ["チームワーク ④", "チームとして、何から始める？",
    "次の練習から、\n自分たちが協力して取り組める行動を考えよう。"]
  ].forEach(([tag, head, sub]) => {
    const t = slide(P6, { dark:true, numLeft:true });
    t.addText(tag, T({ x:0.5, y:0.95, w:5, h:0.45, fontSize:19, bold:true,
      color:C.pink, charSpacing:3 }));
    title(t, head, { y:1.6, size:34, color:C.white });
    t.addText(sub, T({ x:0.5, y:3.3, w:9, h:1.3, fontSize:19, color:C.pale, lineSpacing:32 }));
  });

  /* ===== 50 今日から ===== */
  s = slide("おわりに");
  title(s, "メンタルトレーニングが\n始まるのは、今日から。", { size:32, h:1.8 });
  band(s, "筋肉が一日では強くならないように、\n心も一日では強くならない。",
    { y:3.15, h:1.35, size:22 });

  /* ===== 51 高校生活 ===== */
  s = slide("おわりに");
  title(s, "自分で選択してきた高校生活を。", { size:32, y:0.75 });
  body(s, "引退する時に、", { y:1.95, h:0.4, size:18, color:C.muted });
  flow(s, ["自分で考え、", "自分で決め、", "自分で行動してきた"],
       { y:2.5, boxH:0.6, gapH:0.26, size:20, x:3.0, w:4.0, last:true });
  s.addText("と思えるように。", T({ x:3.0, y:4.74, w:4.0, h:0.4, fontSize:18,
    color:C.muted, align:"right" }));

  /* ===== 52 結び ===== */
  s = slide(null, { dark:true, numLeft:true });
  s.addShape(pres.ShapeType.rect, { x:0.7, y:1.2, w:1.1, h:0.05,
    fill:{ color:C.pink }, line:{ color:C.pink } });
  title(s, "本番で自分を信じるために", { x:0.7, y:1.6, w:8.6, size:36, color:C.white });
  s.addText("今日、自分が何を考え、\n何を決め、\nどう行動するか。",
    T({ x:0.7, y:2.85, w:8.6, h:1.3, fontSize:20, color:C.pale, lineSpacing:34 }));
  band(s, "その一つひとつが、メンタルトレーニングです。",
    { x:0.7, y:4.35, w:8.6, h:0.85, size:21, fill:C.pink, col:C.deep });

  await pres.writeFile({ fileName: "school/deck/mental-highschool.pptx" });
  console.log("slides:", no);
}
build();
