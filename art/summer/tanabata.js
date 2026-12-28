addArt({
  season: "summer",
  full: true,
  title: "七夕の天の川",
  motif: "天の川、流れ星、短冊のついた笹と「七夕」",
  motion: "星がまたたき、流れ星が走り、笹と短冊が揺れる",
  reduced: "アニメーションを止め、流れ星は非表示にする",
  root: ".tanabata",
  colors: { star: "星", river: "天の川", meteor: "流れ星", bamboo: "笹", t1: "短冊1", t2: "短冊2", greet: "文言" },
  palettes: [
    { name: "夜空", colors: { star: "#d9b030", river: "#6f9fd9", meteor: "#e8a200", bamboo: "#4f9d5d", t1: "#e0607f", t2: "#4f8fd0", greet: "#7f6fd0" } },
    { name: "紫", colors: { star: "#c9a0e0", river: "#8a7fd9", meteor: "#d9b84a", bamboo: "#5fa08a", t1: "#d970b0", t2: "#8a5fc4", greet: "#8a5fc4" } },
    { name: "銀", colors: { star: "#98a4b8", river: "#8fb0d0", meteor: "#7f98c0", bamboo: "#7f9a8a", t1: "#b0909f", t2: "#7f9ab8", greet: "#6f7f9a" } },
    { name: "金", colors: { star: "#d9a420", river: "#c9a860", meteor: "#e0b000", bamboo: "#7f9a4a", t1: "#d98a3a", t2: "#b8902a", greet: "#a87f1f" } },
  ],
  html: String.raw`
<div class="tanabata" aria-hidden="true">
  <pre class="bamboo l" style="left:2%">     \  |  /
  <span class="t1">[]</span>--\ | /--<span class="t2">[]</span>
  <span class="t1">[]</span>   \|/   <span class="t2">[]</span>
  ----\ | /----
   <span class="t2">[]</span>  \|/  <span class="t1">[]</span>
   <span class="t2">[]</span>   |   <span class="t1">[]</span>
  -----\|/-----
        |
        |
        |</pre>
  <pre class="bamboo r" style="right:2%;animation-delay:-2s">     \  |  /
  <span class="t1">[]</span>--\ | /--<span class="t2">[]</span>
  <span class="t1">[]</span>   \|/   <span class="t2">[]</span>
  ----\ | /----
   <span class="t2">[]</span>  \|/  <span class="t1">[]</span>
   <span class="t2">[]</span>   |   <span class="t1">[]</span>
  -----\|/-----
        |
        |
        |</pre>
  <i class="meteor" style="left:55%;top:6%;animation-delay:1s">*--==~~~- -</i>
  <i class="meteor" style="left:85%;top:14%;animation-delay:4.5s">*--==~~~- -</i>
  <i class="meteor" style="left:40%;top:24%;animation-delay:8s">*--==~~~- -</i>
  <div class="greet" style="left:0;right:0;text-align:center;bottom:20px">七夕</div>
</div>
`,
  css: `
.tanabata { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.tanabata pre, .tanabata i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.tanabata .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: tanabata-bob 2.4s ease-in-out infinite; }
@keyframes tanabata-bob { 50% { transform: translateY(-4px); } }
.tanabata .star { color: {{star}}; animation: tanabata-twinkle 3s ease-in-out infinite; }
.tanabata .river { color: {{river}}; }
.tanabata .meteor { color: {{meteor}}; opacity: 0; transform: rotate(-25deg); animation: tanabata-meteor 10s ease-in infinite; }
.tanabata .bamboo { bottom: 0; color: {{bamboo}}; transform-origin: bottom; animation: tanabata-sway 5s ease-in-out infinite; }
.tanabata .t1 { color: {{t1}}; }
.tanabata .t2 { color: {{t2}}; }
@keyframes tanabata-twinkle { 50% { opacity: .15; } }
@keyframes tanabata-meteor { 0% { opacity: 0; transform: translate(0, 0) rotate(-25deg); } 2% { opacity: 1; } 10%, 100% { opacity: 0; transform: translate(-320px, 150px) rotate(-25deg); } }
@keyframes tanabata-sway { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(3deg); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .tanabata * { animation: none !important; } .tanabata .meteor { display: none; } }`,
  js: String.raw`
const tanabataSky = document.querySelector(".tanabata");
for (let i = 0; i < 150; i++) {
  const star = document.createElement("i");
  const x = Math.random() * 100;
  const inRiver = i % 5 !== 0;
  // 天の川は左下から右上へ、中心ほど濃く星を集める
  const spread = (Math.random() + Math.random() + Math.random() - 1.5) * 30;
  star.className = inRiver ? "star river" : "star";
  star.textContent = [".", "·", "*", "+", "."][i % 5];
  star.style.left = x + "%";
  star.style.top = (inRiver ? 78 - x * 0.66 + spread : Math.random() * 85) + "%";
  star.style.animationDuration = 2 + Math.random() * 3 + "s";
  star.style.animationDelay = -Math.random() * 5 + "s";
  tanabataSky.prepend(star);
}
`,
});
