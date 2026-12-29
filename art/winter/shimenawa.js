addArt({
  season: "winter",
  title: "しめ縄",
  motif: "しめ縄と「謹賀新年」",
  motion: "紙垂と房が風に揺れ、橙がきらめき、文言がふわふわ上下",
  reduced: "アニメーションを止める",
  root: ".shimenawa-box",
  colors: { rope: "縄", daidai: "橙", leaf: "葉", shide: "紙垂", greet: "文言" },
  palettes: [
    { name: "定番", colors: { rope: "#b8923a", daidai: "#ee8a1d", leaf: "#3f9156", shide: "#8d949e", greet: "#d23f35" } },
    { name: "紅白", colors: { rope: "#d23f35", daidai: "#e0a100", leaf: "#3f9156", shide: "#98a0aa", greet: "#d23f35" } },
    { name: "金", colors: { rope: "#c09a2a", daidai: "#d97a1a", leaf: "#8f9a3a", shide: "#b8a878", greet: "#a87f1f" } },
    { name: "藍", colors: { rope: "#4f76b0", daidai: "#e58f3a", leaf: "#4f9a8c", shide: "#8aa4c4", greet: "#4975bb" } },
  ],
  html: String.raw`
  <div class="shimenawa-box" aria-hidden="true">
    <div class="shimenawa">
      <div class="greet"><span>謹賀</span><br><span style="animation-delay:.3s">新年</span></div>
<pre>         <span class="leaf">\\</span><span class="daidai">(@)</span><span class="leaf">//</span>
 (/////////////////////)
    <span class="t1">'|'</span> <span class="z1">/_</span> <span class="t2">'|'</span> <span class="z2">_\</span> <span class="t1">'|'</span>
    <span class="t1">|||</span> <span class="z1">/_</span> <span class="t2">|||</span> <span class="z2">_\</span> <span class="t1">|||</span>
        <span class="z1">/_</span>     <span class="z2">_\</span>
</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .shimenawa-box)) { position: relative; }
.shimenawa-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.shimenawa { position: absolute; top: 20px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.shimenawa pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{rope}}; }
.shimenawa .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.shimenawa .greet span { display: inline-block; animation: shimenawa-bob 2.4s ease-in-out infinite; }
@keyframes shimenawa-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.shimenawa .leaf { color: {{leaf}}; }
.shimenawa .daidai { color: {{daidai}}; animation: shimenawa-shine 1.8s ease-in-out infinite; }
.shimenawa .z1, .shimenawa .z2, .shimenawa .t1, .shimenawa .t2 { display: inline-block; animation: shimenawa-sway 2.8s ease-in-out infinite; }
.shimenawa .z1, .shimenawa .z2 { color: {{shide}}; }
.shimenawa .z2 { animation-delay: .4s; }
.shimenawa .t2 { animation-delay: .8s; }
@keyframes shimenawa-shine { 0%, 100% { opacity: 1; } 50% { opacity: .4; } }
@keyframes shimenawa-sway { 0%, 100% { transform: translateX(-1px); } 50% { transform: translateX(2px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .shimenawa * { animation: none !important; } }`,
});
