addArt({
  season: "autumn",
  full: true,
  title: "落ち葉と赤とんぼ",
  motif: "舞い散るもみじと落ち葉、赤とんぼ",
  motion: "もみじと落ち葉が揺れながら舞い落ち、赤とんぼが横切る",
  reduced: "アニメーションを止め、舞う葉と赤とんぼは非表示にする",
  root: ".ochiba",
  colors: { l1: "葉1", l2: "葉2", l3: "葉3", dragonfly: "赤とんぼ", ground: "積もった葉", greet: "文言" },
  palettes: [
    { name: "紅葉", colors: { l1: "#d9482f", l2: "#e88a1d", l3: "#d9a800", dragonfly: "#d23f35", ground: "#b8743a", greet: "#c2512b" } },
    { name: "いちょう", colors: { l1: "#dba400", l2: "#e8bf30", l3: "#b8a030", dragonfly: "#c8602d", ground: "#c99a30", greet: "#b0881a" } },
    { name: "ワイン", colors: { l1: "#c54a65", l2: "#c95f6f", l3: "#b87a5a", dragonfly: "#b65281", ground: "#a16559", greet: "#c64a69" } },
    { name: "森", colors: { l1: "#6f9a3f", l2: "#b8a030", l3: "#c9803a", dragonfly: "#d23f35", ground: "#8a7a4a", greet: "#5f8a3a" } },
  ],
  html: String.raw`
<div class="ochiba" aria-hidden="true">
  <i class="dragonfly" style="top:18%;animation-duration:22s;animation-delay:-6s">  \\ //
-----=8o
  // \\</i>
  <i class="dragonfly" style="top:46%;animation-duration:30s;animation-delay:-20s">  \\ //
-----=8o
  // \\</i>
  <i class="ground"></i>
  <div class="greet" style="bottom:30px">Autumn Leaves</div>
</div>
`,
  css: `
.ochiba { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.ochiba pre, .ochiba i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.ochiba .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: ochiba-bob 2.4s ease-in-out infinite; }
@keyframes ochiba-bob { 50% { transform: translateY(-4px); } }
.ochiba .leaf { top: -60px; animation: ochiba-fall linear infinite; }
.ochiba .leaf:nth-child(3n) { color: {{l1}}; }
.ochiba .leaf:nth-child(3n + 1) { color: {{l2}}; }
.ochiba .leaf:nth-child(3n + 2) { color: {{l3}}; }
.ochiba .dragonfly { left: -90px; color: {{dragonfly}}; animation: ochiba-fly 24s linear infinite; }
.ochiba .ground { bottom: 2px; left: 0; color: {{ground}}; }
@keyframes ochiba-fall { 25% { transform: translate(40px, 30vh) rotate(50deg); } 50% { transform: translate(-20px, 60vh) rotate(-30deg); } 75% { transform: translate(36px, 90vh) rotate(60deg); } to { transform: translate(0, 125vh) rotate(0); } }
@keyframes ochiba-fly { 20% { transform: translateY(20px); } 35% { transform: translateY(-14px); } 60% { transform: translateY(24px); } 80% { transform: translateY(-8px); } to { left: 105%; } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .ochiba * { animation: none !important; } .ochiba .leaf, .ochiba .dragonfly { display: none; } }`,
  js: String.raw`
document.querySelector(".ochiba .ground").textContent = "*%.&,*~.%*,&.~*".repeat(60);

const ochibaChars = ["%", "*", " \\|/\n-=*=-\n  |", "&", "~", " .^.\n<_ _>\n  |", "*"];
for (let i = 0; i < 42; i++) {
  const piece = document.createElement("i");
  piece.className = "leaf";
  piece.textContent = ochibaChars[i % ochibaChars.length];
  piece.style.left = Math.random() * 110 - 5 + "%";
  piece.style.fontSize = 11 + Math.random() * 7 + "px";
  piece.style.animationDuration = 8 + Math.random() * 9 + "s";
  piece.style.animationDelay = -Math.random() * 17 + "s";
  document.querySelector(".ochiba").append(piece);
}
`,
});
