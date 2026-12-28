addArt({
  season: "winter",
  title: "節分の鬼",
  motif: "節分の鬼と「鬼は外 福は内」",
  motion: "豆が飛んできて鬼がのけぞり、文言がふわふわ上下",
  reduced: "アニメーションを止め、豆は非表示にする",
  root: ".setsubun-box",
  colors: { oni: "鬼", horn: "角・牙", eye: "目", bean: "豆", greet: "文言" },
  palettes: [
    { name: "赤鬼", colors: { oni: "#d14040", horn: "#d9a000", eye: "#946d46", bean: "#c08a3a", greet: "#d14233" } },
    { name: "青鬼", colors: { oni: "#3f7fc9", horn: "#d9a000", eye: "#637598", bean: "#c08a3a", greet: "#4975bb" } },
    { name: "緑鬼", colors: { oni: "#3f8f5a", horn: "#d9a000", eye: "#797942", bean: "#b8903a", greet: "#31854d" } },
    { name: "桃", colors: { oni: "#d9709a", horn: "#c98a4a", eye: "#9b6577", bean: "#c0905a", greet: "#c4587e" } },
  ],
  html: String.raw`
  <div class="setsubun-box" aria-hidden="true">
    <div class="setsubun-beans">
      <i style="top:30px;animation-delay:0s">o</i>
      <i style="top:42px;animation-delay:0.08s">o</i>
      <i style="top:52px;animation-delay:0.16s">.</i>
      <i style="top:36px;animation-delay:0.22s">o</i>
      <i style="top:60px;animation-delay:0.12s">o</i>
      <i style="top:46px;animation-delay:0.3s">.</i>
      <i style="top:26px;animation-delay:0.18s">o</i>
    </div>
    <div class="setsubun">
      <div class="greet"><span>鬼は外</span><br><span style="animation-delay:.3s">福は内</span></div>
<pre>    <span class="horn">^</span>     <span class="horn">^</span>
   <span class="horn">/_\</span>___<span class="horn">/_\</span>
  (  <span class="eye">\</span>   <span class="eye">/</span>  )
  |  <span class="eye">o</span>   <span class="eye">o</span>  |
  |  <span class="horn">V</span>---<span class="horn">V</span>  |
   \_______/</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .setsubun-box)) { position: relative; }
.setsubun-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.setsubun { position: absolute; top: 18px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.setsubun pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{oni}}; }
.setsubun .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.setsubun .greet span { display: inline-block; animation: setsubun-bob 2.4s ease-in-out infinite; }
@keyframes setsubun-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.setsubun-beans { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
.setsubun pre { animation: setsubun-ouch 2.4s ease-in-out infinite; }
.setsubun .horn { color: {{horn}}; }
.setsubun .eye { color: {{eye}}; }
.setsubun-beans i { position: absolute; right: 100%; font: 13px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{bean}}; animation: setsubun-throw 2.4s linear infinite; }
@keyframes setsubun-ouch { 0%, 30%, 100% { transform: rotate(0); } 45% { transform: translateX(6px) rotate(7deg); } 60% { transform: translateX(-2px) rotate(-3deg); } }
@keyframes setsubun-throw { 0% { right: 75%; opacity: 0; transform: translateY(0); } 8% { opacity: 1; } 25% { transform: translateY(-18px); } 42% { right: 110px; opacity: 1; transform: translateY(0); } 60%, 100% { right: 150px; opacity: 0; transform: translateY(50px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .setsubun *, .setsubun-beans * { animation: none !important; } .setsubun-beans { display: none; } }`,
});
