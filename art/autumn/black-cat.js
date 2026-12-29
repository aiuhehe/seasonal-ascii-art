addArt({
  season: "autumn",
  title: "黒猫",
  motif: "黒猫と「Happy Halloween!」",
  motion: "目がまばたきし、しっぽが揺れ、文言がふわふわ上下",
  reduced: "アニメーションを止める",
  root: ".kuroneko-box",
  colors: { cat: "ねこ", eye: "目", fence: "塀", greet: "文言" },
  palettes: [
    { name: "黒猫", colors: { cat: "#78708f", eye: "#d9a400", fence: "#a0703a", greet: "#e07b1a" } },
    { name: "茶トラ", colors: { cat: "#cf8436", eye: "#4f9d5d", fence: "#8a7a6a", greet: "#b8642a" } },
    { name: "白猫", colors: { cat: "#8f98a6", eye: "#3f8fd9", fence: "#a89a8a", greet: "#6f7a8c" } },
    { name: "むらさき", colors: { cat: "#945dbb", eye: "#6bbf3a", fence: "#826b9b", greet: "#945dbb" } },
  ],
  html: String.raw`
  <div class="kuroneko-box" aria-hidden="true">
    <div class="kuroneko">
      <div class="greet"><span>Happy</span><br><span style="animation-delay:.3s">Halloween!</span></div>
<pre>   /\_/\
  ( <span class="eye">o</span>.<span class="eye">o</span> )  <span class="tail">_</span>
   ) ~ (    <span class="tail">\</span>
  /     \    <span class="tail">|</span>
 (  | |  )__/
<span class="fence">==|====|====|====</span>
  <span class="fence">|    |    |</span></pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .kuroneko-box)) { position: relative; }
.kuroneko-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.kuroneko { position: absolute; top: 12px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.kuroneko pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{cat}}; }
.kuroneko .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.kuroneko .greet span { display: inline-block; animation: kuroneko-bob 2.4s ease-in-out infinite; }
@keyframes kuroneko-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.kuroneko .eye { display: inline-block; color: {{eye}}; animation: kuroneko-blink 4s linear infinite; }
.kuroneko .tail { display: inline-block; animation: kuroneko-tail 1.8s ease-in-out infinite; }
.kuroneko .fence { color: {{fence}}; }
@keyframes kuroneko-blink { 0%, 90%, 100% { transform: scaleY(1); } 95% { transform: scaleY(.1); } }
@keyframes kuroneko-tail { 0%, 100% { transform: translateX(-2px); } 50% { transform: translateX(3px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .kuroneko * { animation: none !important; } }`,
});
