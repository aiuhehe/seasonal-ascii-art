addArt({
  season: "winter",
  full: true,
  title: "サンタの夜空",
  motif: "トナカイのそりで夜空を渡るサンタと「Merry Christmas!」",
  motion: "そりが画面を横切り、星がまたたき、雪が降り、町の灯りがゆらぐ",
  reduced: "アニメーションを止め、雪は非表示にする",
  root: ".santa-night",
  colors: { santa: "サンタ", sleigh: "そり", deer: "トナカイ", star: "星", town: "町", lamp: "灯り", snow: "雪", greet: "文言" },
  palettes: [
    { name: "定番", colors: { santa: "#d14040", sleigh: "#a0703a", deer: "#a07850", star: "#d9a800", town: "#6f7f98", lamp: "#e0a800", snow: "#9fc4e8", greet: "#d14233" } },
    { name: "緑", colors: { santa: "#3f8f5a", sleigh: "#a0703a", deer: "#8a7a5a", star: "#d9a800", town: "#7f8f7a", lamp: "#e0a800", snow: "#a8ccb8", greet: "#2f8f5b" } },
    { name: "青い夜", colors: { santa: "#4f7fd0", sleigh: "#7f8fb0", deer: "#8a98b8", star: "#a8b8e0", town: "#6f7fa8", lamp: "#d9c050", snow: "#9fb8e8", greet: "#4f7fd0" } },
    { name: "ゴールド", colors: { santa: "#c98a1b", sleigh: "#a8842c", deer: "#a08050", star: "#e0aa00", town: "#98885f", lamp: "#e0aa00", snow: "#d8c48e", greet: "#a8842c" } },
  ],
  html: String.raw`
<div class="santa-night" aria-hidden="true">
  <pre class="ride">       <span class="santa">_*</span>
      <span class="santa">/__\</span>               <span class="deer">\|/</span>         <span class="deer">\|/</span>
 <span class="santa">.##.</span> <span class="santa">(o.o)</span>              <span class="deer">(')&gt;</span>        <span class="deer">(')&gt;</span>
<span class="santa">.####.(###)</span>~~~~~~~~<span class="deer">(____)/</span>~~~~~<span class="deer">(____)/</span>
\__________)        <span class="deer">|| ||</span>       <span class="deer">|| ||</span>
'==========='</pre>
  <pre class="house" style="left:4%">       <span class="smoke">~</span>
  ____||_
 /_______\
 | <span class="lamp">[]</span> <span class="lamp">[]</span> |
 |___<span class="lamp">[]</span>__|</pre>
  <pre class="house" style="left:20%">       <span class="smoke">~</span>
  ____||_
 /_______\
 | <span class="lamp">[]</span> <span class="lamp">[]</span> |
 |___<span class="lamp">[]</span>__|</pre>
  <pre class="house" style="left:47%">       <span class="smoke">~</span>
  ____||_
 /_______\
 | <span class="lamp">[]</span> <span class="lamp">[]</span> |
 |___<span class="lamp">[]</span>__|</pre>
  <pre class="house" style="left:70%">       <span class="smoke">~</span>
  ____||_
 /_______\
 | <span class="lamp">[]</span> <span class="lamp">[]</span> |
 |___<span class="lamp">[]</span>__|</pre>
  <pre class="house" style="right:3%">       <span class="smoke">~</span>
  ____||_
 /_______\
 | <span class="lamp">[]</span> <span class="lamp">[]</span> |
 |___<span class="lamp">[]</span>__|</pre>
  <pre class="house" style="left:14%">    /\
   /  \
  /_  _\
   /  \
  /____\
    ||</pre>
  <pre class="house" style="left:38%">    /\
   /  \
  /_  _\
   /  \
  /____\
    ||</pre>
  <pre class="house" style="left:62%">    /\
   /  \
  /_  _\
   /  \
  /____\
    ||</pre>
  <div class="greet" style="left:0;right:0;text-align:center;top:10%">Merry Christmas!</div>
</div>
`,
  css: `
.santa-night { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.santa-night pre, .santa-night i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.santa-night .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: santa-night-bob 2.4s ease-in-out infinite; }
@keyframes santa-night-bob { 50% { transform: translateY(-4px); } }
.santa-night .ride { top: 24%; left: -380px; color: {{sleigh}}; animation: santa-night-ride 18s linear infinite; }
.santa-night .santa { color: {{santa}}; }
.santa-night .deer { color: {{deer}}; }
.santa-night .star { color: {{star}}; animation: santa-night-twinkle 3s ease-in-out infinite; }
.santa-night .house { bottom: 0; color: {{town}}; }
.santa-night .lamp { color: {{lamp}}; animation: santa-night-lamp 3s ease-in-out infinite; }
.santa-night .smoke { opacity: .6; }
.santa-night .flake { top: -20px; color: {{snow}}; animation: santa-night-fall linear infinite; }
@keyframes santa-night-ride { 25% { transform: translateY(-20px) rotate(-3deg); } 50% { transform: translateY(12px) rotate(2deg); } 75% { transform: translateY(-14px) rotate(-3deg); } to { left: 105%; } }
@keyframes santa-night-twinkle { 50% { opacity: .15; } }
@keyframes santa-night-lamp { 50% { opacity: .5; } }
@keyframes santa-night-fall { to { transform: translate(24px, 112vh); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .santa-night * { animation: none !important; } .santa-night .flake { display: none; } }`,
  js: String.raw`
for (let i = 0; i < 34; i++) {
  const star = document.createElement("i");
  star.className = "star";
  star.textContent = [".", "+", "*", "·"][i % 4];
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 55 + "%";
  star.style.animationDelay = -Math.random() * 3 + "s";
  document.querySelector(".santa-night").prepend(star);
}

const santaChars = ["*", "·", ".", "❄", "·", "+"];
for (let i = 0; i < 30; i++) {
  const piece = document.createElement("i");
  piece.className = "flake";
  piece.textContent = santaChars[i % santaChars.length];
  piece.style.left = Math.random() * 110 - 5 + "%";
  piece.style.fontSize = 9 + Math.random() * 10 + "px";
  piece.style.animationDuration = 7 + Math.random() * 9 + "s";
  piece.style.animationDelay = -Math.random() * 16 + "s";
  document.querySelector(".santa-night").append(piece);
}
`,
});
