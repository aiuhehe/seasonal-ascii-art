addArt({
  season: "spring",
  full: true,
  title: "桜吹雪",
  motif: "両側から伸びる桜の枝と、画面いっぱいの桜吹雪",
  motion: "花びらが風に流されて舞い散り、枝がゆっくり揺れる",
  reduced: "アニメーションを止め、花びらは非表示にする",
  root: ".hanafubuki",
  colors: { blossom: "花", light: "花（淡）", branch: "枝", petal: "花びら", greet: "文言" },
  palettes: [
    { name: "桜", colors: { blossom: "#e27a9c", light: "#f0a3bb", branch: "#9c6953", petal: "#f0a3bb", greet: "#cf5f86" } },
    { name: "夜桜", colors: { blossom: "#b98be0", light: "#e0a5d8", branch: "#816e93", petal: "#d9b3e8", greet: "#a273cf" } },
    { name: "八重", colors: { blossom: "#d1477a", light: "#e87fa5", branch: "#9b6957", petal: "#e88bb0", greet: "#c54777" } },
    { name: "新緑", colors: { blossom: "#5fa04f", light: "#9fc45a", branch: "#946e46", petal: "#b0cf7a", greet: "#3f8a50" } },
  ],
  html: String.raw`
<div class="hanafubuki" aria-hidden="true">
  <pre class="bough l"><span class="branch">=====.__</span> @*o <span class="p">*@*</span>
 <span class="p">*@o</span>   <span class="branch">'--.__</span>o@* <span class="p">@o*</span>
@*o@* <span class="p">o@</span>    <span class="branch">'---.__</span>*@o
  <span class="p">@*o@*</span> *@o   <span class="p">*o@</span> <span class="branch">'--.</span>@*
   *@    <span class="p">@*o@</span>    @*o@ <span class="p">*</span>
          *       <span class="p">*@</span></pre>
  <pre class="bough r">     <span class="p">*@*</span> o*@ <span class="branch">__.=====</span>
 <span class="p">*o@</span> *@o<span class="branch">__.--'</span>   <span class="p">o@*</span>
 o@*<span class="branch">__.---'</span>    <span class="p">@o</span> *@o*@
*@<span class="branch">.--'</span> <span class="p">@o*</span>   o@* <span class="p">*@o*@</span>
 <span class="p">*</span> @o*@    <span class="p">@o*@</span>    @*
     <span class="p">@*</span>       *</pre>
  <div class="greet" style="bottom:20px">Cherry Blossoms</div>
</div>
`,
  css: `
.hanafubuki { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.hanafubuki pre, .hanafubuki i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.hanafubuki .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: hanafubuki-bob 2.4s ease-in-out infinite; }
@keyframes hanafubuki-bob { 50% { transform: translateY(-4px); } }
.hanafubuki .bough { top: 0; color: {{blossom}}; animation: hanafubuki-sway 6s ease-in-out infinite; }
.hanafubuki .l { left: 0; transform-origin: top left; }
.hanafubuki .r { right: 0; transform-origin: top right; }
.hanafubuki .p { color: {{light}}; }
.hanafubuki .branch { color: {{branch}}; }
.hanafubuki .petal { top: -20px; color: {{petal}}; animation: hanafubuki-fall linear infinite; }
@keyframes hanafubuki-sway { 0%, 100% { transform: rotate(-1deg); } 50% { transform: rotate(1.5deg); } }
@keyframes hanafubuki-fall { 25% { transform: translate(6vw, 28vh) rotate(90deg); } 50% { transform: translate(3vw, 56vh) rotate(200deg); } 75% { transform: translate(13vw, 84vh) rotate(290deg); } to { transform: translate(11vw, 112vh) rotate(400deg); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .hanafubuki * { animation: none !important; } .hanafubuki .petal { display: none; } }`,
  js: String.raw`
const hanafubukiChars = ["'", ",", "*", "o", ",", "."];
for (let i = 0; i < 56; i++) {
  const piece = document.createElement("i");
  piece.className = "petal";
  piece.textContent = hanafubukiChars[i % hanafubukiChars.length];
  piece.style.left = Math.random() * 110 - 5 + "%";
  piece.style.fontSize = 11 + Math.random() * 8 + "px";
  piece.style.animationDuration = 6 + Math.random() * 8 + "s";
  piece.style.animationDelay = -Math.random() * 14 + "s";
  document.querySelector(".hanafubuki").append(piece);
}
`,
});
