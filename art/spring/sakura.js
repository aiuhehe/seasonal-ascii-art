addArt({
  season: "spring",
  title: "桜の木",
  motif: "桜の木と「Hello, Spring!」",
  motion: "花が順番にゆらめき、文言がふわふわ上下、花びらが舞う",
  reduced: "アニメーションを止め、花びらは非表示にする",
  root: ".sakura-box",
  colors: { blossom: "花", light: "花（淡）", trunk: "幹", greet: "文言", petal: "花びら" },
  palettes: [
    { name: "桜", colors: { blossom: "#e27a9c", light: "#f0a3bb", trunk: "#9c6953", greet: "#cf5f86", petal: "#f0a3bb" } },
    { name: "夜桜", colors: { blossom: "#b98be0", light: "#e0a5d8", trunk: "#816e93", greet: "#a273cf", petal: "#d9b3e8" } },
    { name: "若葉", colors: { blossom: "#4f9d5d", light: "#8dbb4a", trunk: "#946e46", greet: "#3f8a50", petal: "#a3c76a" } },
    { name: "梅", colors: { blossom: "#cc4360", light: "#e36f7f", trunk: "#9b6957", greet: "#d13c60", petal: "#e88b98" } },
  ],
  html: String.raw`
  <div class="sakura-box" aria-hidden="true">
    <div class="sakura-fall" id="sakura-fall"></div>
    <div class="sakura">
      <div class="greet"><span>Hello,</span><br><span style="animation-delay:.3s">Spring!</span></div>
<pre>     .<span class="b1">*</span>@<span class="b2">*</span>.
   <span class="b2">*@</span>o<span class="b1">*@*</span>o<span class="b2">@*</span>
  @<span class="b1">*o@</span>*<span class="b2">@</span>*<span class="b1">o*@</span>*
    '*<span class="trunk">\|/</span>*'
       <span class="trunk">|</span>
      <span class="trunk">/|\</span></pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .sakura-box)) { position: relative; }
.sakura-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.sakura { position: absolute; top: 8px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.sakura pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{blossom}}; }
.sakura .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; }
.sakura .greet span { display: inline-block; animation: sakura-bob 2.4s ease-in-out infinite; }
@keyframes sakura-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.sakura .b1 { color: {{light}}; animation: sakura-sway 2.6s ease-in-out infinite; }
.sakura .b2 { color: {{light}}; animation: sakura-sway 2.6s ease-in-out 1.3s infinite; }
.sakura .trunk { color: {{trunk}}; }
@keyframes sakura-sway { 0%, 100% { opacity: 1; } 50% { opacity: .4; } }
.sakura-fall { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.sakura-fall i { position: absolute; top: -16px; font-style: normal; color: {{petal}}; opacity: .8; animation: sakura-fall linear infinite; }
@keyframes sakura-fall { to { transform: translate(-40px, 220px) rotate(200deg); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .sakura *, .sakura-fall i { animation: none !important; } .sakura-fall { display: none; } }`,
  js: `
const sakuraFall = document.getElementById("sakura-fall");
for (let i = 0; i < 16; i++) {
  const piece = document.createElement("i");
  piece.textContent = "',.*"[i % 4];
  piece.style.left = Math.random() * 100 + "%";
  piece.style.fontSize = 9 + Math.random() * 7 + "px";
  piece.style.animationDuration = 7 + Math.random() * 8 + "s";
  piece.style.animationDelay = -Math.random() * 15 + "s";
  sakuraFall.append(piece);
}
`,
});
