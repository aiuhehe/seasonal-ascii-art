addArt({
  season: "winter",
  full: true,
  title: "雪の町",
  motif: "雪が降りしきる町、雪だるま、もみの木",
  motion: "雪が降り、煙突から煙がのぼり、窓の灯りがゆらぐ",
  reduced: "アニメーションを止め、雪は非表示にする",
  root: ".yuki",
  colors: { snow: "雪", house: "家", lamp: "灯り", tree: "もみの木", man: "雪だるま", scarf: "帽子・マフラー", greet: "文言" },
  palettes: [
    { name: "冬の夕方", colors: { snow: "#9fc4e8", house: "#a0704a", lamp: "#e0a800", tree: "#3f8a5f", man: "#8d9cb0", scarf: "#d14a4a", greet: "#4f7fb0" } },
    { name: "銀世界", colors: { snow: "#a8bccf", house: "#7f8fa4", lamp: "#c9b060", tree: "#7f9fa8", man: "#98a4b4", scarf: "#5f8fc4", greet: "#6f86a4" } },
    { name: "おとぎ話", colors: { snow: "#d8b0d0", house: "#c0607f", lamp: "#e8b030", tree: "#5fa07a", man: "#a898b8", scarf: "#8a5fc4", greet: "#c74b7f" } },
    { name: "夜", colors: { snow: "#8fa8d9", house: "#64749f", lamp: "#e8b800", tree: "#4f7f8a", man: "#8a98b8", scarf: "#7f6fd0", greet: "#5f7fc9" } },
  ],
  html: String.raw`
<div class="yuki" aria-hidden="true">
  <pre class="house" style="left:5%">       <span class="smoke">~</span>
  ____||_
 /_______\
 | <span class="lamp">[]</span> <span class="lamp">[]</span> |
 |___<span class="lamp">[]</span>__|</pre>
  <pre class="house" style="left:40%">       <span class="smoke">~</span>
  ____||_
 /_______\
 | <span class="lamp">[]</span> <span class="lamp">[]</span> |
 |___<span class="lamp">[]</span>__|</pre>
  <pre class="house" style="right:8%">       <span class="smoke">~</span>
  ____||_
 /_______\
 | <span class="lamp">[]</span> <span class="lamp">[]</span> |
 |___<span class="lamp">[]</span>__|</pre>
  <pre class="tree" style="left:18%">    /\
   /  \
  /_  _\
   /  \
  /____\
    ||</pre>
  <pre class="tree" style="left:26%">    /\
   /  \
  /_  _\
   /  \
  /____\
    ||</pre>
  <pre class="tree" style="left:53%">    /\
   /  \
  /_  _\
   /  \
  /____\
    ||</pre>
  <pre class="tree" style="right:22%">    /\
   /  \
  /_  _\
   /  \
  /____\
    ||</pre>
  <pre class="tree" style="right:1%">    /\
   /  \
  /_  _\
   /  \
  /____\
    ||</pre>
  <pre class="man" style="left:62%">     <span class="scarf">_|=|_</span>
     (o.o)
    <span class="scarf">=======</span>
  --(  :  )--
   (   :   )
    '-----'</pre>
  <i class="ground"></i>
  <div class="greet" style="right:24%;bottom:36%">Snowy Town</div>
</div>
`,
  css: `
.yuki { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.yuki pre, .yuki i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.yuki .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: yuki-bob 2.4s ease-in-out infinite; }
@keyframes yuki-bob { 50% { transform: translateY(-4px); } }
.yuki .flake { top: -20px; color: {{snow}}; animation: yuki-fall linear infinite; }
.yuki .house { bottom: 14px; color: {{house}}; }
.yuki .lamp { color: {{lamp}}; animation: yuki-lamp 3s ease-in-out infinite; }
.yuki .smoke { display: inline-block; color: {{man}}; animation: yuki-smoke 3s ease-out infinite; }
.yuki .tree { bottom: 14px; color: {{tree}}; }
.yuki .man { bottom: 14px; color: {{man}}; }
.yuki .scarf { color: {{scarf}}; }
.yuki .ground { left: 0; bottom: 0; color: {{snow}}; }
@keyframes yuki-fall { 50% { transform: translate(24px, 56vh); } to { transform: translate(4px, 112vh); } }
@keyframes yuki-lamp { 50% { opacity: .5; } }
@keyframes yuki-smoke { from { opacity: 1; transform: translateY(4px); } to { opacity: 0; transform: translate(6px, -14px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .yuki * { animation: none !important; } .yuki .flake { display: none; } }`,
  js: String.raw`
document.querySelector(".yuki .ground").textContent = "~^~-._.-~^~~-.__.-".repeat(60);

const yukiChars = ["*", "·", ".", "❄", "·", "+"];
for (let i = 0; i < 64; i++) {
  const piece = document.createElement("i");
  piece.className = "flake";
  piece.textContent = yukiChars[i % yukiChars.length];
  piece.style.left = Math.random() * 110 - 5 + "%";
  piece.style.fontSize = 9 + Math.random() * 10 + "px";
  piece.style.animationDuration = 7 + Math.random() * 9 + "s";
  piece.style.animationDelay = -Math.random() * 16 + "s";
  document.querySelector(".yuki").append(piece);
}
`,
});
