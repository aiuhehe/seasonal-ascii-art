addArt({
  season: "summer",
  full: true,
  title: "梅雨のあじさい",
  motif: "雨に咲くあじさい、かたつむり、てるてる坊主",
  motion: "雨が降り、てるてる坊主が揺れ、かたつむりがゆっくり進み、水たまりに波紋が広がる",
  reduced: "アニメーションを止め、雨と波紋は非表示にする",
  root: ".tsuyu",
  colors: { rain: "雨", h1: "あじさい1", h2: "あじさい2", leaf: "葉", snail: "かたつむり", teru: "てるてる坊主", greet: "文言" },
  palettes: [
    { name: "青と紫", colors: { rain: "#8fb4d9", h1: "#5f7fd9", h2: "#a070d0", leaf: "#4f9d5d", snail: "#b8864a", teru: "#8d949e", greet: "#5f6fc0" } },
    { name: "ピンク", colors: { rain: "#a8c0d8", h1: "#e0709f", h2: "#c080d0", leaf: "#5fa070", snail: "#a87f6a", teru: "#98909a", greet: "#c74b7f" } },
    { name: "水色", colors: { rain: "#9fc4e0", h1: "#4fb0d0", h2: "#7f9fe0", leaf: "#4fa08a", snail: "#b89060", teru: "#8a9aa8", greet: "#2f86a9" } },
    { name: "モノトーン", colors: { rain: "#a0a8b4", h1: "#7f8a9a", h2: "#98a0b0", leaf: "#6f7a7f", snail: "#8a8580", teru: "#8d949e", greet: "#6d7581" } },
  ],
  html: String.raw`
<div class="tsuyu" aria-hidden="true">
  <pre class="hydrangea a" style="left:4%">     .o@o@o.
   .@o@o@o@o@.
   o@o@o@o@o@o
   '@o@o@o@o@'
     'o@o@o'
  <span class="leaf">.--.  |  .--.</span>
  <span class="leaf">'--.\ | /.--'</span>
       <span class="leaf">\|/</span></pre>
  <pre class="hydrangea b" style="left:19%">     .o@o@o.
   .@o@o@o@o@.
   o@o@o@o@o@o
   '@o@o@o@o@'
     'o@o@o'
  <span class="leaf">.--.  |  .--.</span>
  <span class="leaf">'--.\ | /.--'</span>
       <span class="leaf">\|/</span></pre>
  <pre class="hydrangea b" style="right:18%">     .o@o@o.
   .@o@o@o@o@.
   o@o@o@o@o@o
   '@o@o@o@o@'
     'o@o@o'
  <span class="leaf">.--.  |  .--.</span>
  <span class="leaf">'--.\ | /.--'</span>
       <span class="leaf">\|/</span></pre>
  <pre class="hydrangea a" style="right:3%">     .o@o@o.
   .@o@o@o@o@.
   o@o@o@o@o@o
   '@o@o@o@o@'
     'o@o@o'
  <span class="leaf">.--.  |  .--.</span>
  <span class="leaf">'--.\ | /.--'</span>
       <span class="leaf">\|/</span></pre>
  <pre class="snail">         .--.
 o o    / _ \
  \|   | (@) |
  (_)__ \___/ _
   \____________&gt;</pre>
  <pre class="teru" style="left:42%">   |
   |
  .-.
 (o.o)
  =|=
 /   \
 '~^~'</pre>
  <pre class="teru" style="left:56%;animation-delay:-1.4s">   |
   |
  .-.
 (o.o)
  =|=
 /   \
 '~^~'</pre>
  <i class="ripple" style="left:36%;animation-delay:-0s">(     )</i>
  <i class="ripple" style="left:48%;animation-delay:-0.9s">(     )</i>
  <i class="ripple" style="left:62%;animation-delay:-1.7s">(     )</i>
  <i class="ripple" style="left:70%;animation-delay:-0.4s">(     )</i>
  <div class="greet" style="left:0;right:0;text-align:center;top:52%">Rainy Days</div>
</div>
`,
  css: `
.tsuyu { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.tsuyu pre, .tsuyu i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.tsuyu .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: tsuyu-bob 2.4s ease-in-out infinite; }
@keyframes tsuyu-bob { 50% { transform: translateY(-4px); } }
.tsuyu .rain { top: -30px; color: {{rain}}; animation: tsuyu-rain linear infinite; }
.tsuyu .hydrangea { bottom: 0; }
.tsuyu .a { color: {{h1}}; }
.tsuyu .b { color: {{h2}}; }
.tsuyu .leaf { color: {{leaf}}; }
.tsuyu .snail { bottom: 4px; left: 60%; color: {{snail}}; animation: tsuyu-snail 40s linear infinite; }
.tsuyu .teru { top: 0; color: {{teru}}; transform-origin: top; animation: tsuyu-swing 3s ease-in-out infinite; }
.tsuyu .ripple { bottom: 2px; color: {{rain}}; animation: tsuyu-ripple 2.2s ease-out infinite; }
@keyframes tsuyu-rain { to { transform: translate(-30px, 115vh); } }
@keyframes tsuyu-snail { 0% { transform: translateX(0); } 95% { transform: translateX(-24vw); opacity: 1; } 98% { transform: translateX(-24vw); opacity: 0; } 99% { transform: translateX(0); opacity: 0; } }
@keyframes tsuyu-swing { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
@keyframes tsuyu-ripple { from { opacity: 1; transform: scaleX(.2); } to { opacity: 0; transform: scaleX(1.5); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .tsuyu * { animation: none !important; } .tsuyu .rain, .tsuyu .ripple { display: none; } }`,
  js: String.raw`
const tsuyuChars = ["/", "'", "/", "."];
for (let i = 0; i < 60; i++) {
  const piece = document.createElement("i");
  piece.className = "rain";
  piece.textContent = tsuyuChars[i % tsuyuChars.length];
  piece.style.left = Math.random() * 110 - 5 + "%";
  piece.style.fontSize = 10 + Math.random() * 6 + "px";
  piece.style.animationDuration = 0.9 + Math.random() * 0.8 + "s";
  piece.style.animationDelay = -Math.random() * 1.7000000000000002 + "s";
  document.querySelector(".tsuyu").append(piece);
}
`,
});
