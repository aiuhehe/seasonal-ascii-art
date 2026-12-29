addArt({
  season: "winter",
  title: "バレンタインのハート",
  motif: "ハートと「Happy Valentine!」",
  motion: "大きなハートが鼓動し、小さなハートがのぼっていき、文言がふわふわ上下",
  reduced: "アニメーションを止め、小さなハートは非表示にする",
  root: ".valentine-box",
  colors: { heart: "ハート", fill: "中の模様", small: "小さなハート", greet: "文言" },
  palettes: [
    { name: "赤", colors: { heart: "#d13f55", fill: "#e88a9a", small: "#e88a9a", greet: "#cf3f59" } },
    { name: "ピンク", colors: { heart: "#e0709f", fill: "#f0a8c4", small: "#f0a8c4", greet: "#c74b7f" } },
    { name: "チョコ", colors: { heart: "#9f6849", fill: "#c09070", small: "#c98a6a", greet: "#a66541" } },
    { name: "紫", colors: { heart: "#9a5fc4", fill: "#c9a0e0", small: "#c9a0e0", greet: "#945dbb" } },
  ],
  html: String.raw`
  <div class="valentine-box" aria-hidden="true">
    <div class="valentine-up" id="valentine-up"></div>
    <div class="valentine">
      <div class="greet"><span>Happy</span><br><span style="animation-delay:.3s">Valentine!</span></div>
<pre>   .--. .--.
  /<span class="fill"> &lt;3 </span>'<span class="fill"> &lt;3 </span>\
  \<span class="fill">  &lt;3 &lt;3 </span>/
   '.<span class="fill"> &lt;3  </span>.'
     '. .'
       '</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .valentine-box)) { position: relative; }
.valentine-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.valentine { position: absolute; top: 20px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.valentine pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{heart}}; }
.valentine .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.valentine .greet span { display: inline-block; animation: valentine-bob 2.4s ease-in-out infinite; }
@keyframes valentine-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.valentine-up { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.valentine pre { animation: valentine-beat 1.4s ease-in-out infinite; }
.valentine .fill { color: {{fill}}; }
.valentine-up i { position: absolute; bottom: -20px; font-style: normal; color: {{small}}; animation: valentine-up linear infinite; }
@keyframes valentine-beat { 0%, 40%, 100% { transform: scale(1); } 15% { transform: scale(1.09); } 28% { transform: scale(1.02); } }
@keyframes valentine-up { 50% { transform: translate(10px, -90px); } to { transform: translate(-6px, -220px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .valentine *, .valentine-up * { animation: none !important; } .valentine-up { display: none; } }`,
  js: `
const valentineUp = document.getElementById("valentine-up");
for (let i = 0; i < 16; i++) {
  const heart = document.createElement("i");
  heart.textContent = "<3";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = 9 + Math.random() * 7 + "px";
  heart.style.animationDuration = 7 + Math.random() * 7 + "s";
  heart.style.animationDelay = -Math.random() * 14 + "s";
  valentineUp.append(heart);
}
`,
});
