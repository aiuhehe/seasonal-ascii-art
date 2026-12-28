addArt({
  season: "autumn",
  title: "ハロウィンのかぼちゃ",
  motif: "ジャック・オー・ランタンと「Happy Halloween!」",
  motion: "目と口がろうそくのように揺らぎ、文言がふわふわ上下、コウモリが横切る",
  reduced: "アニメーションを止め、コウモリは非表示にする",
  root: ".halloween-box",
  colors: { pumpkin: "かぼちゃ", glow: "目と口", stem: "へた", greet: "文言", bat: "コウモリ" },
  palettes: [
    { name: "定番", colors: { pumpkin: "#e07b1a", glow: "#e8b100", stem: "#5d8a3a", greet: "#945dbb", bat: "#826b9b" } },
    { name: "紫", colors: { pumpkin: "#945dbb", glow: "#6bbf3a", stem: "#5d8a3a", greet: "#945dbb", bat: "#a07cc0" } },
    { name: "白かぼちゃ", colors: { pumpkin: "#8f969f", glow: "#e07b1a", stem: "#7a8f5a", greet: "#6d7581", bat: "#8a93a0" } },
    { name: "赤", colors: { pumpkin: "#d14231", glow: "#e8a200", stem: "#6d7c3b", greet: "#d24133", bat: "#9f6661" } },
  ],
  html: String.raw`
  <div class="halloween-box" aria-hidden="true">
    <div class="halloween-bats">
      <i style="top:18px">^v^</i>
      <i style="top:44px;animation-duration:19s;animation-delay:-8s">^v^</i>
      <i style="top:88px;animation-duration:16s;animation-delay:-12s">^v^</i>
    </div>
    <div class="halloween">
      <div class="greet"><span>Happy</span><br><span style="animation-delay:.3s">Halloween!</span></div>
<pre>        <span class="stem">__</span>
    .--'  '--.
   /  <span class="glow">^</span>    <span class="glow">^</span>  \
  |     <span class="glow">vv</span>     |
   \  <span class="glow">\____/</span>  /
    '--------'</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .halloween-box)) { position: relative; }
.halloween-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.halloween { position: absolute; top: 8px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.halloween pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{pumpkin}}; }
.halloween .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; }
.halloween .greet span { display: inline-block; animation: halloween-bob 2.4s ease-in-out infinite; }
@keyframes halloween-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.halloween .stem { color: {{stem}}; }
.halloween .glow { color: {{glow}}; animation: halloween-glow 2s ease-in-out infinite; }
.halloween-bats { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.halloween-bats i { position: absolute; left: -40px; font: 12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{bat}}; animation: halloween-fly 14s linear infinite; }
@keyframes halloween-glow { 0%, 100% { opacity: 1; } 30% { opacity: .5; } 45% { opacity: .9; } 70% { opacity: .35; } }
@keyframes halloween-fly { 25% { transform: translateY(12px); } 50% { transform: translateY(-6px); } 75% { transform: translateY(10px); } to { left: 100%; } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .halloween *, .halloween-bats i { animation: none !important; } .halloween-bats { display: none; } }`,
});
