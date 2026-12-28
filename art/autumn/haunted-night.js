addArt({
  season: "autumn",
  full: true,
  title: "おばけの夜",
  motif: "おばけ、墓場、枯れ木、コウモリのハロウィンの夜",
  motion: "おばけが下からゆらゆら浮かび上がって消え、コウモリが飛び交い、かぼちゃの灯りが揺らぐ",
  reduced: "アニメーションを止め、コウモリは非表示にする",
  root: ".obake",
  colors: { ghost: "おばけ", grave: "墓", tree: "枯れ木", pumpkin: "かぼちゃ", bat: "コウモリ", moon: "月", greet: "文言" },
  palettes: [
    { name: "定番", colors: { ghost: "#8a94a8", grave: "#7a7f8a", tree: "#8d6f53", pumpkin: "#e07b1a", bat: "#8269a6", moon: "#d9a800", greet: "#e07b1a" } },
    { name: "紫の夜", colors: { ghost: "#a88ad0", grave: "#7f6f9a", tree: "#826b9b", pumpkin: "#945dbb", bat: "#945dbb", moon: "#c9a0e0", greet: "#945dbb" } },
    { name: "緑の怪", colors: { ghost: "#6fb04f", grave: "#6f8a6f", tree: "#6f7a4a", pumpkin: "#a0b020", bat: "#4f8a5f", moon: "#b0c030", greet: "#5f9a2f" } },
    { name: "血の月", colors: { ghost: "#a88a8f", grave: "#8a6f6f", tree: "#a46455", pumpkin: "#d9482f", bat: "#c64a69", moon: "#d9402f", greet: "#d33e38" } },
  ],
  html: String.raw`
<div class="obake" aria-hidden="true">
  <pre class="moon">    _.--.
  .' .-'
 /  /
|  |
 \  \
  '. '-._
    '--''</pre>
  <pre class="ghost" style="left:14%">   .-.
  (o o)
  | O \
   \   \
    '~~~'</pre>
  <pre class="ghost" style="left:44%;animation-delay:-4s">  .-.
 (o o)
 | ~ |
 |   |
 '^^^'</pre>
  <pre class="ghost" style="left:78%;animation-delay:-8s">    .-.
   (o o)
   / O |
  /   /
 '~~~'</pre>
  <pre class="grave" style="left:26%">   .---.
  / RIP \
  |     |
 _|_____|_</pre>
  <pre class="grave" style="left:56%">   .---.
  / RIP \
  |     |
 _|_____|_</pre>
  <pre class="tree" style="left:3%"> \    \ |   /  /
  \_\  \|  /_/
     \_ | /
  \___ \|/  __/
      \ | _/
       \|/
        |
       /|\</pre>
  <pre class="tree" style="right:3%">  \  \   | /    /
   \_\  |/  /_/
      \ | _/
 \__  \|/ ___/
    \_ | /
      \|/
       |
      /|\</pre>
  <pre class="pumpkin" style="left:38%">    _||_
  /<span class="glow">^</span>    <span class="glow">^</span>\
  \ <span class="glow">vvvv</span> /</pre>
  <pre class="pumpkin" style="left:69%">    _||_
  /<span class="glow">^</span>    <span class="glow">^</span>\
  \ <span class="glow">vvvv</span> /</pre>
  <i class="bat" style="top:12%;animation-duration:13s;animation-delay:-2s">/\^v^/\</i>
  <i class="bat" style="top:30%;animation-duration:18s;animation-delay:-11s">^v^</i>
  <i class="bat" style="top:20%;animation-duration:16s;animation-delay:-7s">^v^  ^v^</i>
  <i class="bat" style="top:48%;animation-duration:21s;animation-delay:-15s">/\^v^/\</i>
  <i class="soil"></i>
  <div class="greet" style="left:0;right:0;text-align:center;top:14%">Boo!</div>
</div>
`,
  css: `
.obake { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.obake pre, .obake i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.obake .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: obake-bob 2.4s ease-in-out infinite; }
@keyframes obake-bob { 50% { transform: translateY(-4px); } }
.obake .moon { top: 6%; right: 16%; color: {{moon}}; }
.obake .ghost { bottom: 0; color: {{ghost}}; opacity: 0; animation: obake-rise 12s ease-in-out infinite; }
.obake .grave { bottom: 4px; color: {{grave}}; }
.obake .tree { bottom: 4px; color: {{tree}}; }
.obake .pumpkin { bottom: 6px; color: {{pumpkin}}; }
.obake .glow { color: {{moon}}; animation: obake-glow 2s ease-in-out infinite; }
.obake .bat { left: -70px; color: {{bat}}; animation: obake-fly 16s linear infinite; }
.obake .soil { left: 0; bottom: -2px; color: {{grave}}; }
@keyframes obake-rise { 0% { opacity: 0; transform: translate(0, 0); } 15% { opacity: 1; transform: translate(16px, -15vh); } 40% { transform: translate(-18px, -36vh); } 65% { opacity: .9; transform: translate(18px, -56vh); } 85%, 100% { opacity: 0; transform: translate(0, -76vh); } }
@keyframes obake-glow { 30% { opacity: .4; } 45% { opacity: .9; } 70% { opacity: .3; } }
@keyframes obake-fly { 25% { transform: translateY(24px); } 50% { transform: translateY(-14px); } 75% { transform: translateY(20px); } to { left: 105%; } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .obake * { animation: none !important; } .obake .bat { display: none; } }`,
  js: String.raw`
document.querySelector(".obake .soil").textContent = "_.,_,._.,".repeat(60);
`,
});
