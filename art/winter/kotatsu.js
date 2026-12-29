addArt({
  season: "winter",
  title: "こたつとみかん",
  motif: "こたつとみかん、「Stay Warm!」",
  motion: "湯のみから湯気が立ち、文言がふわふわ上下、雪が降る",
  reduced: "アニメーションを止め、雪は非表示にする",
  root: ".kotatsu-box",
  colors: { futon: "布団", table: "天板", mikan: "みかん", basket: "かご", cup: "湯のみ", greet: "文言", snow: "雪" },
  palettes: [
    { name: "定番", colors: { futon: "#c8504a", table: "#9c6b3b", mikan: "#ee8a1d", basket: "#a8844f", cup: "#5f8f7a", greet: "#d14233", snow: "#9fc4e8" } },
    { name: "藍", colors: { futon: "#4f76b0", table: "#8f6e4d", mikan: "#ee8a1d", basket: "#a8844f", cup: "#6f8fb0", greet: "#4975bb", snow: "#a8c4e0" } },
    { name: "抹茶", colors: { futon: "#6b8f4a", table: "#8c704b", mikan: "#e8902a", basket: "#b0905f", cup: "#8a7a5a", greet: "#5b7f3b", snow: "#b8ccd8" } },
    { name: "もも", colors: { futon: "#d9809f", table: "#a87f6a", mikan: "#f0954a", basket: "#c0a080", cup: "#8fa8b8", greet: "#c4587e", snow: "#e8c0d0" } },
  ],
  html: String.raw`
  <div class="kotatsu-box" aria-hidden="true">
    <div class="kotatsu-fall" id="kotatsu-fall"></div>
    <div class="kotatsu">
      <div class="greet"><span>Stay</span><br><span style="animation-delay:.3s">Warm!</span></div>
<pre>     <span class="steam">~</span>     <span class="mikan">o</span>
    <span class="cup">[_]</span>  <span class="basket">(</span><span class="mikan">ooo</span><span class="basket">)</span>
 <span class="table">.=======</span><span class="basket">\___/</span><span class="table">=======.</span>
  / # # # # # # # # \
 / # # # # # # # # # \
/_____________________\
</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .kotatsu-box)) { position: relative; }
.kotatsu-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.kotatsu { position: absolute; top: 16px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.kotatsu pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{futon}}; }
.kotatsu .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.kotatsu .greet span { display: inline-block; animation: kotatsu-bob 2.4s ease-in-out infinite; }
@keyframes kotatsu-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.kotatsu-fall { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.kotatsu .table { color: {{table}}; }
.kotatsu .mikan { color: {{mikan}}; }
.kotatsu .basket { color: {{basket}}; }
.kotatsu .cup { color: {{cup}}; }
.kotatsu .steam { display: inline-block; color: {{cup}}; animation: kotatsu-steam 2.4s ease-out infinite; }
.kotatsu-fall i { position: absolute; top: -16px; font-style: normal; color: {{snow}}; opacity: .8; animation: kotatsu-fall linear infinite; }
@keyframes kotatsu-steam { 0% { opacity: 0; transform: translateY(3px); } 40% { opacity: 1; } 100% { opacity: 0; transform: translateY(-7px); } }
@keyframes kotatsu-fall { to { transform: translate(18px, 220px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .kotatsu *, .kotatsu-fall * { animation: none !important; } .kotatsu-fall { display: none; } }`,
  js: `
const kotatsuFall = document.getElementById("kotatsu-fall");
for (let i = 0; i < 16; i++) {
  const flake = document.createElement("i");
  flake.textContent = i % 3 ? "·" : "*";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = 9 + Math.random() * 8 + "px";
  flake.style.animationDuration = 7 + Math.random() * 8 + "s";
  flake.style.animationDelay = -Math.random() * 15 + "s";
  kotatsuFall.append(flake);
}
`,
});
