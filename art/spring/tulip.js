addArt({
  season: "spring",
  title: "チューリップとちょうちょ",
  motif: "チューリップとちょうちょ、「Spring is here!」",
  motion: "花が順番に揺れ、ちょうちょが羽ばたきながら横切り、文言がふわふわ上下",
  reduced: "アニメーションを止め、ちょうちょは非表示にする",
  root: ".tulip-box",
  colors: { leaf: "茎・葉", f1: "花1", f2: "花2", f3: "花3", butterfly: "ちょうちょ", greet: "文言" },
  palettes: [
    { name: "赤・白・黄", colors: { leaf: "#4f9d5d", f1: "#dc4a4a", f2: "#98a0aa", f3: "#e0a800", butterfly: "#d9a020", greet: "#cf4f5f" } },
    { name: "ピンク", colors: { leaf: "#5fa070", f1: "#e8709a", f2: "#f0a3bb", f3: "#c74b7f", butterfly: "#b98be0", greet: "#d1588f" } },
    { name: "紫", colors: { leaf: "#5f9a7a", f1: "#8a5fc4", f2: "#b98be0", f3: "#6f6fd0", butterfly: "#e0a0c8", greet: "#8a5fc4" } },
    { name: "オレンジ", colors: { leaf: "#6b9a4a", f1: "#ee8a1d", f2: "#e8b100", f3: "#dc5f3a", butterfly: "#5fa8d0", greet: "#d9701a" } },
  ],
  html: String.raw`
  <div class="tulip-box" aria-hidden="true">
    <div class="tulip-sky">
      <i style="top:24px;animation-delay:-4s"><b>}i{</b></i>
      <i style="top:66px;animation-duration:21s;animation-delay:-13s"><b>}i{</b></i>
    </div>
    <div class="tulip">
      <div class="greet"><span>Spring</span><br><span style="animation-delay:.3s">is here!</span></div>
<pre>        <span class="f2">|V|</span>
  <span class="f1">|V|</span>   <span class="f2">\_/</span>   <span class="f3">|V|</span>
  <span class="f1">\_/</span>    |    <span class="f3">\_/</span>
   |    \|/    |
  \|/    |    \|/
 '''''''''''''''''
</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .tulip-box)) { position: relative; }
.tulip-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.tulip { position: absolute; top: 14px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.tulip pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{leaf}}; }
.tulip .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.tulip .greet span { display: inline-block; animation: tulip-bob 2.4s ease-in-out infinite; }
@keyframes tulip-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.tulip-sky { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.tulip .f1, .tulip .f2, .tulip .f3 { display: inline-block; animation: tulip-sway 3s ease-in-out infinite; }
.tulip .f1 { color: {{f1}}; }
.tulip .f2 { color: {{f2}}; animation-delay: .4s; }
.tulip .f3 { color: {{f3}}; animation-delay: .8s; }
.tulip-sky i { position: absolute; left: -40px; font: 13px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{butterfly}}; animation: tulip-fly 16s linear infinite; }
.tulip-sky b { display: inline-block; font-weight: 600; animation: tulip-flap .5s ease-in-out infinite; }
@keyframes tulip-sway { 0%, 100% { transform: translateX(-1px); } 50% { transform: translateX(2px); } }
@keyframes tulip-fly { 20% { transform: translateY(16px); } 40% { transform: translateY(-8px); } 60% { transform: translateY(14px); } 80% { transform: translateY(-6px); } to { left: 100%; } }
@keyframes tulip-flap { 0%, 100% { transform: scaleX(1); } 50% { transform: scaleX(.4); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .tulip *, .tulip-sky * { animation: none !important; } .tulip-sky { display: none; } }`,
});
