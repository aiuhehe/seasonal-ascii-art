addArt({
  season: "spring",
  title: "ひな祭り",
  motif: "お内裏様とおひな様、「ひなまつり」",
  motion: "ひな人形がそっと左右に揺れ、桃の花びらが舞い、文言がふわふわ上下",
  reduced: "アニメーションを止め、花びらは非表示にする",
  root: ".hina-box",
  colors: { face: "顔", m: "お内裏様", f: "おひな様", crown: "冠", step: "ひな壇", greet: "文言", petal: "花びら" },
  palettes: [
    { name: "定番", colors: { face: "#b88a6a", m: "#4478b5", f: "#d1507f", crown: "#d9a000", step: "#d23f35", greet: "#cf4f7f", petal: "#f0a3bb" } },
    { name: "若草", colors: { face: "#b08a6a", m: "#4f8f5a", f: "#e0809f", crown: "#c9a020", step: "#6f9a4a", greet: "#5f8f4a", petal: "#f0b8c8" } },
    { name: "紫", colors: { face: "#a88a8a", m: "#6d6db7", f: "#b070d0", crown: "#c9a040", step: "#945dbb", greet: "#945dbb", petal: "#d9b3e8" } },
    { name: "桃", colors: { face: "#c0907a", m: "#8a7fc0", f: "#e8709a", crown: "#dba840", step: "#e0809a", greet: "#d1588f", petal: "#f5b8cc" } },
  ],
  html: String.raw`
  <div class="hina-box" aria-hidden="true">
    <div class="hina-fall" id="hina-fall"></div>
    <div class="hina">
      <div class="greet"><span>ひな</span><br><span style="animation-delay:.3s">まつり</span></div>
<pre>    <span class="crown">_|_</span>         <span class="crown">\^/</span>
   <span class="a1">(o.o)</span>       <span class="a2">(-.-)</span>
   <span class="m">/|=|\</span>       <span class="f">/\=/\</span>
  <span class="m">/_|_|_\</span>     <span class="f">/_\_/_\</span>
 =====================
#######################
</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .hina-box)) { position: relative; }
.hina-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.hina { position: absolute; top: 20px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.hina pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{step}}; }
.hina .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.hina .greet span { display: inline-block; animation: hina-bob 2.4s ease-in-out infinite; }
@keyframes hina-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.hina-fall { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.hina .crown { color: {{crown}}; }
.hina .m { color: {{m}}; }
.hina .f { color: {{f}}; }
.hina .a1, .hina .a2 { display: inline-block; color: {{face}}; animation: hina-nod 3s ease-in-out infinite; }
.hina .a2 { animation-delay: -1.5s; }
.hina-fall i { position: absolute; top: -16px; font-style: normal; color: {{petal}}; animation: hina-fall linear infinite; }
@keyframes hina-nod { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(4deg); } }
@keyframes hina-fall { to { transform: translate(-30px, 220px) rotate(200deg); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .hina *, .hina-fall * { animation: none !important; } .hina-fall { display: none; } }`,
  js: `
const hinaFall = document.getElementById("hina-fall");
for (let i = 0; i < 16; i++) {
  const petal = document.createElement("i");
  petal.textContent = "',*."[i % 4];
  petal.style.left = Math.random() * 100 + "%";
  petal.style.fontSize = 9 + Math.random() * 7 + "px";
  petal.style.animationDuration = 7 + Math.random() * 8 + "s";
  petal.style.animationDelay = -Math.random() * 15 + "s";
  hinaFall.append(petal);
}
`,
});
