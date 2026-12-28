addArt({
  season: "summer",
  full: true,
  title: "打ち上げ花火（大輪）",
  motif: "夜空に次々と上がる打ち上げ花火と「Summer Night!」",
  motion: "火の玉が下から上がり、上空で放射状に開いて垂れながら消える。開く場所は毎回変わる",
  reduced: "アニメーションを止め、火の玉は非表示にする",
  root: ".hanabi-big",
  colors: { rocket: "火の玉", core: "中心", c1: "花火1", c2: "花火2", c3: "花火3", greet: "文言" },
  palettes: [
    { name: "夏祭り", colors: { rocket: "#e8a200", core: "#e8b100", c1: "#e8573f", c2: "#3f8fd9", c3: "#a65fd0", greet: "#d1495b" } },
    { name: "金", colors: { rocket: "#d9a020", core: "#e8c04a", c1: "#dba400", c2: "#c98a1b", c3: "#b8742a", greet: "#b57a14" } },
    { name: "青と白", colors: { rocket: "#7fb8e0", core: "#a8c4dc", c1: "#3f8fd9", c2: "#5bb8e8", c3: "#6f7fd9", greet: "#3a78c2" } },
    { name: "ネオン", colors: { rocket: "#3dbd8d", core: "#e8c800", c1: "#e8409a", c2: "#20b8c8", c3: "#7ac030", greet: "#d9409a" } },
  ],
  html: String.raw`
<div class="hanabi-big" aria-hidden="true">
  <div class="greet" style="bottom:20px">Summer Night!</div>
</div>
`,
  css: `
.hanabi-big { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.hanabi-big pre, .hanabi-big i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.hanabi-big .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: hanabi-big-bob 2.4s ease-in-out infinite; }
@keyframes hanabi-big-bob { 50% { transform: translateY(-4px); } }
.hanabi-big .shell { position: absolute; }
.hanabi-big .rocket { color: {{rocket}}; animation: hanabi-big-rise 5.4s linear infinite; }
.hanabi-big .spark { transform: translate(var(--x), var(--y)); animation: hanabi-big-burst 5.4s linear infinite; }
.hanabi-big .k0 { color: {{c1}}; }
.hanabi-big .k1 { color: {{c2}}; }
.hanabi-big .k2 { color: {{c3}}; }
.hanabi-big .core { color: {{core}}; }
@keyframes hanabi-big-rise {
  0% { opacity: 1; transform: translateY(85vh); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  27% { opacity: .9; transform: translateY(0); }
  28%, 100% { opacity: 0; transform: translateY(0); }
}
@keyframes hanabi-big-burst {
  0%, 27% { opacity: 0; transform: translate(0, 0); }
  28% { opacity: 1; transform: translate(0, 0); animation-timing-function: cubic-bezier(.1, .8, .3, 1); }
  55% { opacity: 1; transform: translate(var(--x), var(--y)); animation-timing-function: ease-in; }
  85%, 100% { opacity: 0; transform: translate(var(--x), calc(var(--y) + var(--drop))); }
}
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .hanabi-big * { animation: none !important; } .hanabi-big .rocket { display: none; } }`,
  js: String.raw`
const hanabiSky = document.querySelector(".hanabi-big");
const hanabiRays = ["-", "\\", "|", "/"];
for (let n = 0; n < 7; n++) {
  const shell = document.createElement("div");
  const delay = -n * 0.77 + "s";
  const size = 0.75 + Math.random() * 0.6;
  const willow = n % 3 === 2;
  shell.className = "shell k" + (n % 3);
  const add = (className, text) => {
    const piece = document.createElement("i");
    piece.className = className;
    piece.textContent = text;
    piece.style.animationDelay = delay;
    shell.append(piece);
    return piece;
  };
  const rocket = add("rocket", "|\n|\n'");
  // [粒の数, 半径, 文字]。文字が無い輪は、向きに合わせた線にする
  for (const [count, radius, char] of [[6, 18, "*"], [12, 42, ""], [16, 66, ""], [20, 90, willow ? ":" : "*"]]) {
    for (let k = 0; k < count; k++) {
      const angle = (k / count) * Math.PI * 2;
      const ray = hanabiRays[Math.round(angle / (Math.PI / 4)) % 4];
      const spark = add(radius === 18 ? "spark core" : "spark", char || ray);
      spark.style.setProperty("--x", Math.cos(angle) * radius * size + "px");
      spark.style.setProperty("--y", Math.sin(angle) * radius * size + "px");
      spark.style.setProperty("--drop", willow ? "70px" : "22px");
    }
  }
  const place = () => {
    shell.style.left = 8 + Math.random() * 84 + "%";
    shell.style.top = 18 + Math.random() * 38 + "%";
  };
  place();
  rocket.addEventListener("animationiteration", place);
  hanabiSky.append(shell);
}
`,
});
