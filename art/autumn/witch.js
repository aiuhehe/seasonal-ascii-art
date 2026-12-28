addArt({
  season: "autumn",
  title: "ほうきに乗った魔女",
  motif: "ほうきに乗った魔女と「Trick or Treat!」",
  motion: "魔女がふわりと上下に飛び、星が順番にまたたく",
  reduced: "アニメーションを止める",
  root: ".witch-box",
  colors: { hat: "帽子・服", face: "顔", hair: "髪", broom: "ほうき", greet: "文言", star: "星" },
  palettes: [
    { name: "定番", colors: { hat: "#8b62b9", face: "#d98a4a", hair: "#e07b1a", broom: "#a0703a", greet: "#e07b1a", star: "#e0aa00" } },
    { name: "緑", colors: { hat: "#3f8f5a", face: "#b8894a", hair: "#c9582f", broom: "#91703d", greet: "#3f8f5a", star: "#c9b030" } },
    { name: "ピンク", colors: { hat: "#d1588f", face: "#d98a6a", hair: "#9a5fc4", broom: "#a8745a", greet: "#d1588f", star: "#e8a0c0" } },
    { name: "夜空", colors: { hat: "#5372c1", face: "#b0905f", hair: "#8a94b8", broom: "#7a7f9a", greet: "#5372c1", star: "#d8b84a" } },
  ],
  html: String.raw`
  <div class="witch-box" aria-hidden="true">
    <div class="witch-stars">
      <i style="top:14px;right:250px;animation-delay:-0s">*</i>
      <i style="top:34px;right:330px;animation-delay:-0.6s">.</i>
      <i style="top:92px;right:290px;animation-delay:-1.2s">+</i>
      <i style="top:70px;right:390px;animation-delay:-1.8s">*</i>
      <i style="top:18px;right:450px;animation-delay:-0.9s">+</i>
      <i style="top:100px;right:160px;animation-delay:-1.5s">.</i>
    </div>
    <div class="witch">
      <div class="greet"><span>Trick or</span><br><span style="animation-delay:.3s">Treat!</span></div>
<pre>         /\
        /  \
      _/____\_
        <span class="face">(..)</span><span class="hair">~~</span>
       &lt;(__)&gt;
  <span class="broom">-------</span>LL<span class="broom">-----&lt;&lt;&lt;</span></pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .witch-box)) { position: relative; }
.witch-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.witch { position: absolute; top: 14px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.witch pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{hat}}; }
.witch .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.witch .greet span { display: inline-block; animation: witch-bob 2.4s ease-in-out infinite; }
@keyframes witch-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.witch-stars { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.witch pre { animation: witch-fly 3.6s ease-in-out infinite; }
.witch .face { color: {{face}}; }
.witch .hair { color: {{hair}}; }
.witch .broom { color: {{broom}}; }
.witch-stars i { position: absolute; font: 12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{star}}; animation: witch-star 2.4s ease-in-out infinite; }
@keyframes witch-fly { 0%, 100% { transform: translate(0, 0) rotate(-2deg); } 50% { transform: translate(-8px, 12px) rotate(2deg); } }
@keyframes witch-star { 0%, 100% { opacity: 1; } 50% { opacity: .15; } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .witch, .witch *, .witch-stars * { animation: none !important; } }`,
});
