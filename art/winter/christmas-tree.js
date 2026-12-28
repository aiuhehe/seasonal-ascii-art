addArt({
  season: "winter",
  title: "クリスマスツリー",
  motif: "クリスマスツリーと「Merry Christmas!」",
  motion: "電飾が順番に点滅、文言がふわふわ上下、雪が降る",
  reduced: "アニメーションを止め、雪は非表示にする",
  root: ".xmas-box",
  colors: { tree: "ツリー", star: "星・電飾1", light1: "電飾2", light2: "電飾3", trunk: "幹", greet: "文言", snow: "雪" },
  palettes: [
    { name: "定番", colors: { tree: "#2f8f5b", star: "#e8b100", light1: "#e04848", light2: "#4a90e2", trunk: "#8b5a2b", greet: "#c0392b", snow: "#9fc4e8" } },
    { name: "ホワイト", colors: { tree: "#8aa4bd", star: "#d9b44a", light1: "#6fa8dc", light2: "#b39ddb", trunk: "#9a8f86", greet: "#5f7f9f", snow: "#b4cfe6" } },
    { name: "ピンク", colors: { tree: "#d9709a", star: "#e8b100", light1: "#a45fc4", light2: "#4fb0c6", trunk: "#9c6b5a", greet: "#c74b7f", snow: "#efb3cb" } },
    { name: "ゴールド", colors: { tree: "#a8842c", star: "#e0aa00", light1: "#c9623f", light2: "#8f9a3a", trunk: "#956e3f", greet: "#a8842c", snow: "#d8c48e" } },
  ],
  html: String.raw`
  <div class="xmas-box" aria-hidden="true">
    <div class="snow" id="snow"></div>
    <div class="xmas">
      <div class="greet"><span>Merry</span><br><span style="animation-delay:.3s">Christmas!</span></div>
<pre>     <span class="star-top">★</span>
    /<span class="l1">o</span>\
   /<span class="l2">*</span> <span class="l3">o</span>\
  /<span class="l3">o</span> <span class="l1">*</span> <span class="l2">o</span>\
 /<span class="l1">*</span> <span class="l2">o</span> <span class="l3">*</span> <span class="l1">o</span>\
 ‾‾‾<span class="trunk">|_|</span>‾‾‾</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .xmas-box)) { position: relative; }
.xmas-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.xmas { position: absolute; top: 6px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.xmas pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, monospace; color: {{tree}}; }
.xmas .star-top { color: {{star}}; animation: twinkle 1.6s ease-in-out infinite; }
.xmas .l1 { color: {{light1}}; animation: twinkle 1.3s ease-in-out infinite; }
.xmas .l2 { color: {{star}}; animation: twinkle 1.3s ease-in-out .45s infinite; }
.xmas .l3 { color: {{light2}}; animation: twinkle 1.3s ease-in-out .9s infinite; }
.xmas .trunk { color: {{trunk}}; }
.xmas .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; }
.xmas .greet span { display: inline-block; animation: bob 2.4s ease-in-out infinite; }
.snow { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.snow i { position: absolute; top: -16px; font-style: normal; color: {{snow}}; opacity: .8; animation: fall linear infinite; }
@keyframes twinkle { 0%, 100% { opacity: 1; } 50% { opacity: .25; } }
@keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
@keyframes fall { to { transform: translate(18px, 220px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .xmas *, .snow i { animation: none !important; } .snow { display: none; } }`,
  js: `
const snow = document.getElementById("snow");
for (let i = 0; i < 18; i++) {
  const flake = document.createElement("i");
  flake.textContent = i % 3 ? "·" : "❄";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = 8 + Math.random() * 8 + "px";
  flake.style.animationDuration = 6 + Math.random() * 8 + "s";
  flake.style.animationDelay = -Math.random() * 14 + "s";
  snow.append(flake);
}
`,
});
