addArt({
  season: "summer",
  title: "砂浜と波",
  motif: "砂浜のパラソルと打ち寄せる波、「Enjoy Summer!」",
  motion: "波が砂浜に打ち寄せては引き、カニが横歩きし、文言がふわふわ上下",
  reduced: "アニメーションを止める",
  root: ".umi-box",
  colors: { parasol: "パラソル", pole: "柄", wave: "波", foam: "波しぶき", sand: "砂", crab: "カニ", greet: "文言" },
  palettes: [
    { name: "真夏", colors: { parasol: "#e8573f", pole: "#a08060", wave: "#3f8fd9", foam: "#7fc0e8", sand: "#cfa86a", crab: "#e04848", greet: "#2f86c9" } },
    { name: "南国", colors: { parasol: "#e59a00", pole: "#a08060", wave: "#1fa99a", foam: "#7fd6c8", sand: "#d8b888", crab: "#e8703f", greet: "#1a9488" } },
    { name: "夕暮れ", colors: { parasol: "#c95f8f", pole: "#8a6f7a", wave: "#8a6fc4", foam: "#e8a08a", sand: "#c99a7a", crab: "#d9604a", greet: "#d0703f" } },
    { name: "ミント", colors: { parasol: "#4fae8c", pole: "#9a9080", wave: "#5fb0c6", foam: "#a3d9dc", sand: "#cbbf9a", crab: "#e58f7a", greet: "#3f9a8a" } },
  ],
  html: String.raw`
  <div class="umi-box" aria-hidden="true">
    <div class="umi-shore">
      <i class="sand"></i>
      <i class="wave"></i>
      <i class="foam"></i>
      <i class="crab">(V)o_o(V)</i>
    </div>
    <div class="umi">
      <div class="greet"><span>Enjoy</span><br><span style="animation-delay:.3s">Summer!</span></div>
<pre>       _.|._
    .-' /|\ '-.
   /___/_|_\___\
         <span class="pole">|</span>
         <span class="pole">|</span>
         <span class="pole">|</span>
         <span class="pole">|</span></pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .umi-box)) { position: relative; }
.umi-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.umi { position: absolute; top: 8px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.umi pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{parasol}}; }
.umi .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.umi .greet span { display: inline-block; animation: umi-bob 2.4s ease-in-out infinite; }
@keyframes umi-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.umi-shore { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.umi { top: auto; bottom: 14px; }
.umi .greet { padding-bottom: 30px; }
.umi .pole { color: {{pole}}; }
.umi-shore i { position: absolute; left: -40px; font: 12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; white-space: pre; }
.umi-shore .wave { bottom: 34px; color: {{wave}}; animation: umi-wave 5s ease-in-out infinite; }
.umi-shore .foam { bottom: 25px; color: {{foam}}; animation: umi-wave 5s ease-in-out .25s infinite; }
.umi-shore .sand { bottom: 2px; color: {{sand}}; }
.umi-shore .crab { bottom: 3px; left: 30%; color: {{crab}}; animation: umi-crab 9s ease-in-out infinite; }
@keyframes umi-wave { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(28px, 20px); } }
@keyframes umi-crab { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(90px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .umi *, .umi-shore * { animation: none !important; } }`,
  js: `
const umiLines = { wave: "~~-._.-~~-.__.-", foam: " . o  ° .  o .  ", sand: ". :  .  , .   : " };
for (const name in umiLines) {
  document.querySelector(".umi-shore ." + name).textContent = umiLines[name].repeat(30);
}
`,
});
