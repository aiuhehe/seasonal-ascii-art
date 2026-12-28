addArt({
  season: "winter",
  full: true,
  title: "初日の出と富士山",
  motif: "富士山から昇る初日の出、鶴、雲と「謹賀新年」",
  motion: "太陽がゆっくり昇って光を放ち、鶴が渡り、雲が流れ、金の紙吹雪が舞う",
  reduced: "アニメーションを止め、紙吹雪は非表示にする",
  root: ".hatsuhi",
  colors: { sun: "太陽", ray: "光", snowcap: "雪", mountain: "山", crane: "鶴", cloud: "雲", gold: "紙吹雪", greet: "文言" },
  palettes: [
    { name: "元旦", colors: { sun: "#e0482f", ray: "#e8a020", snowcap: "#8fa8c0", mountain: "#5f7fa8", crane: "#7f8794", cloud: "#b0a8a0", gold: "#dba820", greet: "#d23f35" } },
    { name: "赤富士", colors: { sun: "#e8702f", ray: "#e0a800", snowcap: "#b0a0a0", mountain: "#bf5443", crane: "#8a7a7a", cloud: "#c9a898", gold: "#e0b030", greet: "#d04331" } },
    { name: "金", colors: { sun: "#d9a000", ray: "#e0b840", snowcap: "#b8a878", mountain: "#98823f", crane: "#a08a5a", cloud: "#c9b888", gold: "#dcb950", greet: "#a87f1f" } },
    { name: "藍", colors: { sun: "#e0705f", ray: "#e0a860", snowcap: "#8fb0d9", mountain: "#4975bb", crane: "#6f86a8", cloud: "#98accf", gold: "#c9a840", greet: "#4975bb" } },
  ],
  html: String.raw`
<div class="hatsuhi" aria-hidden="true">
  <pre class="sun">        <span class="ray">\    |    /</span>
     <span class="ray">\</span>   .-"""-.   <span class="ray">/</span>
        .'       '.
  <span class="ray">--</span>   /         \   <span class="ray">--</span>
       |           |
  <span class="ray">--</span>   \         /   <span class="ray">--</span>
        '.       .'
     <span class="ray">/</span>   '-...-'   <span class="ray">\</span>
        <span class="ray">/    |    \</span></pre>
  <pre class="fuji">                          <span class="cap">__.-^--^-.__</span>
                       <span class="cap">.-'  ' .  ' .  '-.</span>
                    <span class="cap">.-' .  /\  .  /\  .  '-.</span>
                 <span class="cap">.-'\/\  /  \/\  /  \/\  /\/'-.</span>
              .-'     \/       \/       \/     '-.
          _.-'                                    '-._
     __.-'                                            '-.__
__.-'                                                      '-.__</pre>
  <i class="cloud" style="top:30%;animation-duration:70s;animation-delay:-20s">  ___(~~~~)___
(~~~~~~~~~~~~~~)</i>
  <i class="cloud" style="top:54%;animation-duration:90s;animation-delay:-70s">   __(~~~)__
(~~~~~~~~~~~~)___</i>
  <i class="crane" style="top:14%;animation-duration:26s;animation-delay:-6s">  \\   //
---&gt;===o-</i>
  <i class="crane" style="top:26%;animation-duration:26s;animation-delay:-7s">  \\   //
---&gt;===o-</i>
  <i class="crane" style="top:20%;animation-duration:34s;animation-delay:-24s"> \\  //
--&gt;==o-</i>
  <div class="greet" style="right:6%;bottom:16%;font-size:16px">謹賀新年</div>
</div>
`,
  css: `
.hatsuhi { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.hatsuhi pre, .hatsuhi i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.hatsuhi .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: hatsuhi-bob 2.4s ease-in-out infinite; }
@keyframes hatsuhi-bob { 50% { transform: translateY(-4px); } }
.hatsuhi .sun { left: 14%; top: 14%; color: {{sun}}; animation: hatsuhi-rise 16s ease-in-out -3s infinite; }
.hatsuhi .ray { color: {{ray}}; animation: hatsuhi-ray 2.4s ease-in-out infinite; }
.hatsuhi .fuji { left: 50%; bottom: 0; transform: translateX(-50%); color: {{mountain}}; }
.hatsuhi .cap { color: {{snowcap}}; }
.hatsuhi .cloud { left: -170px; color: {{cloud}}; animation: hatsuhi-cloud 70s linear infinite; }
.hatsuhi .crane { left: -100px; color: {{crane}}; animation: hatsuhi-crane 26s linear infinite; }
.hatsuhi .gold { top: -20px; color: {{gold}}; animation: hatsuhi-fall linear infinite; }
@keyframes hatsuhi-rise { 0% { opacity: 0; transform: translateY(45vh); } 45%, 88% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(0); } }
@keyframes hatsuhi-ray { 50% { opacity: .2; } }
@keyframes hatsuhi-cloud { to { left: 105%; } }
@keyframes hatsuhi-crane { 25% { transform: translateY(-12px); } 50% { transform: translateY(8px); } 75% { transform: translateY(-10px); } to { left: 105%; } }
@keyframes hatsuhi-fall { to { transform: translate(40px, 112vh) rotate(300deg); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .hatsuhi * { animation: none !important; } .hatsuhi .gold { display: none; } }`,
  js: String.raw`
const hatsuhiChars = ["-", "*", "'", "+"];
for (let i = 0; i < 26; i++) {
  const piece = document.createElement("i");
  piece.className = "gold";
  piece.textContent = hatsuhiChars[i % hatsuhiChars.length];
  piece.style.left = Math.random() * 110 - 5 + "%";
  piece.style.fontSize = 10 + Math.random() * 6 + "px";
  piece.style.animationDuration = 8 + Math.random() * 8 + "s";
  piece.style.animationDelay = -Math.random() * 16 + "s";
  document.querySelector(".hatsuhi").append(piece);
}
`,
});
