addArt({
  season: "summer",
  title: "打ち上げ花火",
  motif: "打ち上げ花火と「Summer Festival!」",
  motion: "花火が中心から外へ順番に光り、文言がふわふわ上下",
  reduced: "アニメーションを止める",
  root: ".hanabi-box",
  colors: { core: "中心", inner: "内側", outer: "外側", greet: "文言" },
  palettes: [
    { name: "夏祭り", colors: { core: "#e8a200", inner: "#e8573f", outer: "#3f8fd9", greet: "#d1495b" } },
    { name: "金菊", colors: { core: "#e0a100", inner: "#d18a1b", outer: "#b8742a", greet: "#b57a14" } },
    { name: "青", colors: { core: "#5bb8e8", inner: "#3f8fd9", outer: "#5a6fd0", greet: "#3a78c2" } },
    { name: "虹", colors: { core: "#e8a200", inner: "#3dab6d", outer: "#a65fd0", greet: "#d9508a" } },
  ],
  html: String.raw`
  <div class="hanabi-box" aria-hidden="true">
    <div class="hanabi">
      <div class="greet"><span>Summer</span><br><span style="animation-delay:.3s">Festival!</span></div>
<pre class="small">

 <span class="outer">\ | /</span>
 <span class="outer">-</span> <span class="core">*</span> <span class="outer">-</span>
 <span class="outer">/ | \</span></pre>
<pre>   <span class="outer">\</span>  <span class="outer">|</span>  <span class="outer">/</span>
    <span class="inner">\ | /</span>
 <span class="outer">--</span> <span class="inner">-</span> <span class="core">*</span> <span class="inner">-</span> <span class="outer">--</span>
    <span class="inner">/ | \</span>
   <span class="outer">/</span>  <span class="outer">|</span>  <span class="outer">\</span></pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .hanabi-box)) { position: relative; }
.hanabi-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.hanabi { position: absolute; top: 8px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.hanabi pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{outer}}; }
.hanabi .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; }
.hanabi .greet span { display: inline-block; animation: hanabi-bob 2.4s ease-in-out infinite; }
@keyframes hanabi-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.hanabi { top: 24px; }
.hanabi .core { color: {{core}}; animation: hanabi-burst 2.4s ease-out infinite; }
.hanabi .inner { color: {{inner}}; animation: hanabi-burst 2.4s ease-out .25s infinite; }
.hanabi .outer { color: {{outer}}; animation: hanabi-burst 2.4s ease-out .5s infinite; }
.hanabi .small { align-self: flex-start; }
.hanabi .small span { animation-delay: 1.2s; }
.hanabi .small .outer { color: {{inner}}; animation-delay: 1.45s; }
@keyframes hanabi-burst { 0% { opacity: .1; } 15%, 45% { opacity: 1; } 100% { opacity: .1; } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .hanabi * { animation: none !important; } }`,
});
