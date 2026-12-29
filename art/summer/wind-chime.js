addArt({
  season: "summer",
  title: "風鈴",
  motif: "金魚の風鈴と「Cool Breeze」",
  motion: "風鈴と短冊が風に揺れ、風が吹き抜け、文言がふわふわ上下",
  reduced: "アニメーションを止め、風は非表示にする",
  root: ".furin-box",
  colors: { glass: "ガラス", fish: "金魚", paper: "短冊", wind: "風", greet: "文言" },
  palettes: [
    { name: "涼風", colors: { glass: "#4f9fd0", fish: "#e0503f", paper: "#6fb0a0", wind: "#a8cce0", greet: "#2f86b9" } },
    { name: "朝顔", colors: { glass: "#7f7fd9", fish: "#d9609a", paper: "#8a6fc4", wind: "#c4c0e8", greet: "#6f6fc9" } },
    { name: "抹茶", colors: { glass: "#5f9f7a", fish: "#e0703f", paper: "#9ab04a", wind: "#b8d4c0", greet: "#4f8a5f" } },
    { name: "夕焼け", colors: { glass: "#e08a5f", fish: "#d9402f", paper: "#e0b050", wind: "#f0c8b0", greet: "#d0703f" } },
  ],
  html: String.raw`
  <div class="furin-box" aria-hidden="true">
    <div class="furin-wind">
      <i style="top:26px">~~~--~~~~-</i>
      <i style="top:58px;animation-delay:-3s">-~~~~---~~</i>
      <i style="top:92px;animation-delay:-5s">~~--~~~</i>
    </div>
    <div class="furin">
      <div class="greet"><span>Cool</span><br><span style="animation-delay:.3s">Breeze</span></div>
<pre>      |
    .-'-.
   /     \
  |  <span class="fish">&gt;&lt;&gt;</span>  |
   '.___.'
<span class="paper">      |
     [~]
     [~]
     [~]</span></pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .furin-box)) { position: relative; }
.furin-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.furin { position: absolute; top: 2px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.furin pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{glass}}; }
.furin .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.furin .greet span { display: inline-block; animation: furin-bob 2.4s ease-in-out infinite; }
@keyframes furin-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.furin-wind { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.furin pre { transform-origin: 45px 0; animation: furin-swing 3s ease-in-out infinite; }
.furin .fish { color: {{fish}}; }
.furin .paper { display: block; color: {{paper}}; transform-origin: 45px 0; animation: furin-swing 3s ease-in-out .3s infinite; }
.furin-wind i { position: absolute; left: -90px; font: 12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{wind}}; animation: furin-blow 7s ease-in infinite; }
@keyframes furin-swing { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(8deg); } }
@keyframes furin-blow { 0% { opacity: 0; } 30% { opacity: 1; transform: translateY(-6px); } 70% { opacity: 1; transform: translateY(6px); } 100% { left: 100%; opacity: 0; } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .furin *, .furin-wind * { animation: none !important; } .furin-wind { display: none; } }`,
});
