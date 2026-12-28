addArt({
  season: "summer",
  full: true,
  title: "海の中",
  motif: "魚とくらげが泳ぐ海の中と「Deep Blue」",
  motion: "魚が左右に泳ぎ、くらげがふわふわ漂い、泡がのぼり、海藻が揺れる",
  reduced: "アニメーションを止め、泡と魚は非表示にする",
  root: ".seabed",
  colors: { f1: "魚1", f2: "魚2", jelly: "くらげ", weed: "海藻", bubble: "泡", sand: "砂", greet: "文言" },
  palettes: [
    { name: "南の海", colors: { f1: "#e8803f", f2: "#3f8fd9", jelly: "#c97fc0", weed: "#3f9f6f", bubble: "#7fc0e8", sand: "#c9a86a", greet: "#2f86c9" } },
    { name: "深海", colors: { f1: "#5f7fd0", f2: "#4fb0c6", jelly: "#8a7fd9", weed: "#4f7f8f", bubble: "#8fa8d9", sand: "#7f8aa8", greet: "#5372c1" } },
    { name: "さんご", colors: { f1: "#e8607f", f2: "#f0954a", jelly: "#e08ab0", weed: "#c0606f", bubble: "#f0b8c0", sand: "#d8b088", greet: "#d1588f" } },
    { name: "ラムネ", colors: { f1: "#3fb0a0", f2: "#6fb0dc", jelly: "#8fc4d9", weed: "#6faa6a", bubble: "#a3d9dc", sand: "#b8c4b0", greet: "#3f9a8a" } },
  ],
  html: String.raw`
<div class="seabed" aria-hidden="true">
  <i class="fish go a" style="top:16%;animation-duration:24s;animation-delay:-3s">&gt;&lt;(((o&gt;</i>
  <i class="fish go b" style="top:42%;animation-duration:17s;animation-delay:-9s">&gt;&lt;&gt;  &gt;&lt;&gt;
   &gt;&lt;&gt;</i>
  <i class="fish back b" style="top:28%;animation-duration:28s;animation-delay:-14s">&lt;o)))&gt;&lt;</i>
  <i class="fish back a" style="top:60%;animation-duration:20s;animation-delay:-5s">&lt;&gt;&lt;   &lt;&gt;&lt;</i>
  <i class="fish go a" style="top:70%;animation-duration:32s;animation-delay:-22s">&gt;&lt;((((((o&gt;</i>
  <pre class="jelly" style="left:18%;top:26%">  .---.
 ( o o )
  )|(|(
  (|)|)
  )|(|(</pre>
  <pre class="jelly" style="left:74%;top:14%;animation-delay:-2.5s">  .---.
 ( o o )
  )|(|(
  (|)|)
  )|(|(</pre>
  <pre class="weed" style="left:6%;animation-delay:-0s">  )  (
 (    )
  )  (
 (    )
  )  (</pre>
  <pre class="weed" style="left:33%;animation-delay:-1s">  )  (
 (    )
  )  (
 (    )
  )  (</pre>
  <pre class="weed" style="left:58%;animation-delay:-2s">  )  (
 (    )
  )  (
 (    )
  )  (</pre>
  <pre class="weed" style="left:88%;animation-delay:-0.6s">  )  (
 (    )
  )  (
 (    )
  )  (</pre>
  <i class="sand"></i>
  <div class="greet" style="bottom:30px">Deep Blue</div>
</div>
`,
  css: `
.seabed { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.seabed pre, .seabed i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.seabed .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: seabed-bob 2.4s ease-in-out infinite; }
@keyframes seabed-bob { 50% { transform: translateY(-4px); } }
.seabed .a { color: {{f1}}; }
.seabed .b { color: {{f2}}; }
.seabed .go { left: -120px; animation: seabed-go 20s linear infinite; }
.seabed .back { right: -120px; animation: seabed-back 20s linear infinite; }
.seabed .jelly { color: {{jelly}}; animation: seabed-float 6s ease-in-out infinite; }
.seabed .weed { bottom: 14px; color: {{weed}}; transform-origin: bottom; animation: seabed-weed 4s ease-in-out infinite; }
.seabed .bubble { bottom: -20px; color: {{bubble}}; animation: seabed-rise linear infinite; }
.seabed .sand { bottom: 2px; left: 0; color: {{sand}}; }
@keyframes seabed-go { 50% { transform: translateY(14px); } to { left: 105%; } }
@keyframes seabed-back { 50% { transform: translateY(-14px); } to { right: 105%; } }
@keyframes seabed-float { 50% { transform: translate(12px, 26px); } }
@keyframes seabed-weed { 0%, 100% { transform: skewX(-6deg); } 50% { transform: skewX(6deg); } }
@keyframes seabed-rise { 50% { transform: translate(10px, -55vh); } to { transform: translate(0, -112vh); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .seabed * { animation: none !important; } .seabed .bubble, .seabed .fish { display: none; } }`,
  js: String.raw`
document.querySelector(".seabed .sand").textContent = "._.:~-.._.,-~:._".repeat(60);

const seabedChars = ["o", ".", "O", "°"];
for (let i = 0; i < 26; i++) {
  const piece = document.createElement("i");
  piece.className = "bubble";
  piece.textContent = seabedChars[i % seabedChars.length];
  piece.style.left = Math.random() * 110 - 5 + "%";
  piece.style.fontSize = 10 + Math.random() * 8 + "px";
  piece.style.animationDuration = 7 + Math.random() * 8 + "s";
  piece.style.animationDelay = -Math.random() * 15 + "s";
  document.querySelector(".seabed").append(piece);
}
`,
});
