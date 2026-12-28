addArt({
  season: "winter",
  title: "鏡餅",
  motif: "鏡餅と「Happy New Year!」",
  motion: "橙がきらめき、文言がふわふわ上下、紙吹雪が舞う",
  reduced: "アニメーションを止め、紙吹雪は非表示にする",
  root: ".newyear-box",
  colors: { mochi: "餅", daidai: "橙", leaf: "葉", stand: "台", greet: "文言", confetti: "紙吹雪" },
  palettes: [
    { name: "紅白", colors: { mochi: "#8d949e", daidai: "#ee8a1d", leaf: "#3f9156", stand: "#d23f35", greet: "#d23f35", confetti: "#e0a92e" } },
    { name: "金", colors: { mochi: "#b08d3c", daidai: "#e0a100", leaf: "#7f8f3a", stand: "#96742a", greet: "#a87f1f", confetti: "#dcb950" } },
    { name: "藍", colors: { mochi: "#7f97b5", daidai: "#e58f3a", leaf: "#4f9a8c", stand: "#4975bb", greet: "#4975bb", confetti: "#8fb0d9" } },
    { name: "桃", colors: { mochi: "#c98aa0", daidai: "#f0954a", leaf: "#6faa6a", stand: "#c4587e", greet: "#c4587e", confetti: "#f0b3c5" } },
  ],
  html: String.raw`
  <div class="newyear-box" aria-hidden="true">
    <div class="newyear-fall" id="newyear-fall"></div>
    <div class="newyear">
      <div class="greet"><span>Happy</span><br><span style="animation-delay:.3s">New Year!</span></div>
<pre>       <span class="leaf">'</span>
      <span class="daidai">(o)</span>
     .---.
    (     )
   .-------.
  (         )
 <span class="stand">=============</span>
   <span class="stand">|_______|</span></pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .newyear-box)) { position: relative; }
.newyear-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.newyear { position: absolute; top: 8px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.newyear pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{mochi}}; }
.newyear .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; }
.newyear .greet span { display: inline-block; animation: newyear-bob 2.4s ease-in-out infinite; }
@keyframes newyear-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.newyear .leaf { color: {{leaf}}; }
.newyear .daidai { color: {{daidai}}; animation: newyear-shine 1.8s ease-in-out infinite; }
.newyear .stand { color: {{stand}}; }
@keyframes newyear-shine { 0%, 100% { opacity: 1; } 50% { opacity: .4; } }
.newyear-fall { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.newyear-fall i { position: absolute; top: -16px; font-style: normal; color: {{confetti}}; opacity: .8; animation: newyear-fall linear infinite; }
@keyframes newyear-fall { to { transform: translate(24px, 220px) rotate(200deg); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .newyear *, .newyear-fall i { animation: none !important; } .newyear-fall { display: none; } }`,
  js: `
const newyearFall = document.getElementById("newyear-fall");
for (let i = 0; i < 16; i++) {
  const piece = document.createElement("i");
  piece.textContent = "-*'+"[i % 4];
  piece.style.left = Math.random() * 100 + "%";
  piece.style.fontSize = 9 + Math.random() * 7 + "px";
  piece.style.animationDuration = 7 + Math.random() * 8 + "s";
  piece.style.animationDelay = -Math.random() * 15 + "s";
  newyearFall.append(piece);
}
`,
});
