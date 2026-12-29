addArt({
  season: "summer",
  title: "スイカ",
  motif: "スイカと「Hello, Summer!」",
  motion: "種が順番にはね、文言がふわふわ上下",
  reduced: "アニメーションを止める",
  root: ".suika-box",
  colors: { flesh: "果肉", rind: "皮", seed: "種", greet: "文言" },
  palettes: [
    { name: "赤いスイカ", colors: { flesh: "#e2504f", rind: "#2f8f5b", seed: "#996a5e", greet: "#2f8f5b" } },
    { name: "黄色いスイカ", colors: { flesh: "#dba400", rind: "#4f9d3f", seed: "#956e3f", greet: "#4f9d3f" } },
    { name: "ソーダ", colors: { flesh: "#3fa3d9", rind: "#4f7fc4", seed: "#5f74a5", greet: "#3a86c2" } },
    { name: "ピンク", colors: { flesh: "#e8709a", rind: "#4fae8c", seed: "#a4607f", greet: "#d1588f" } },
  ],
  html: String.raw`
  <div class="suika-box" aria-hidden="true">
    <div class="suika">
      <div class="greet"><span>Hello,</span><br><span style="animation-delay:.3s">Summer!</span></div>
<pre>       <span class="flesh">/\</span>
      <span class="flesh">/::\</span>
     <span class="flesh">/:</span><span class="s1">'</span><span class="flesh">::\</span>
    <span class="flesh">/::</span><span class="s2">'</span><span class="flesh">:</span><span class="s3">'</span><span class="flesh">:\</span>
   <span class="flesh">/:</span><span class="s3">'</span><span class="flesh">::</span><span class="s1">'</span><span class="flesh">:::\</span>
  \==========/
   '--------'
</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .suika-box)) { position: relative; }
.suika-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.suika { position: absolute; top: 20px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.suika pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{rind}}; }
.suika .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.suika .greet span { display: inline-block; animation: suika-bob 2.4s ease-in-out infinite; }
@keyframes suika-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.suika .flesh { color: {{flesh}}; }
.suika .s1, .suika .s2, .suika .s3 { display: inline-block; color: {{seed}}; animation: suika-hop 1.8s ease-in-out infinite; }
.suika .s2 { animation-delay: .3s; }
.suika .s3 { animation-delay: .6s; }
@keyframes suika-hop { 0%, 40%, 100% { transform: translateY(0); } 20% { transform: translateY(-4px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .suika * { animation: none !important; } }`,
});
