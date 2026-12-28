addArt({
  season: "autumn",
  full: true,
  title: "お月見",
  motif: "大きな満月、うさぎ、月見だんご、すすきと「お月見」",
  motion: "月がゆっくり明滅し、うさぎがはね、すすきが揺れ、雲が流れる",
  reduced: "アニメーションを止める",
  root: ".tsukimi",
  colors: { moon: "月", rabbit: "うさぎ", dango: "だんご", stand: "三方", susuki: "すすき", cloud: "雲", greet: "文言" },
  palettes: [
    { name: "定番", colors: { moon: "#e0aa00", rabbit: "#8d949e", dango: "#a8a090", stand: "#a0703a", susuki: "#b8904a", cloud: "#9fb0c4", greet: "#b8862a" } },
    { name: "青い夜", colors: { moon: "#d9c060", rabbit: "#7f9ac4", dango: "#98a4b8", stand: "#6f7f9a", susuki: "#7f94b8", cloud: "#8fa4c9", greet: "#5f7fc0" } },
    { name: "赤い月", colors: { moon: "#d9603f", rabbit: "#a08a8a", dango: "#b8a098", stand: "#9e6755", susuki: "#b87a4a", cloud: "#b8a0a8", greet: "#c2512b" } },
    { name: "うす紫", colors: { moon: "#c9a0d9", rabbit: "#a89ab8", dango: "#b0a4b8", stand: "#8a6fa0", susuki: "#a08ab0", cloud: "#b8a8d0", greet: "#8a6fc4" } },
  ],
  html: String.raw`
<div class="tsukimi" aria-hidden="true">
  <pre class="moon">        _..-----.._
     .-'   .     o '-.
   .'   o     ( )     '.
  /  .     .        .   \
 |     ( )     o         |
 |  .        .     ( )   |
 |      o              . |
  \  .      ( )    o    /
   '.    .        .   .'
     '-._   o     _.-'
         ''-----''</pre>
  <i class="cloud" style="top:22%;animation-duration:60s;animation-delay:-20s">   ~~~===~~~~
~~~~=====~~~~~~~</i>
  <i class="cloud" style="top:44%;animation-duration:80s;animation-delay:-64s">~~~~====~~~
   ~~~~~~=====~~~</i>
  <pre class="susuki" style="left:1%">   .:;,     ,;:.
  ;:'  \   /  ':;
 :'  ,;:\ |:;,  ':
     :'  \|/ ':
      \   |   /
       \  |  /
        \ | /
         \|/</pre>
  <pre class="susuki" style="left:17%;animation-delay:-1.5s">   .:;,     ,;:.
  ;:'  \   /  ':;
 :'  ,;:\ |:;,  ':
     :'  \|/ ':
      \   |   /
       \  |  /
        \ | /
         \|/</pre>
  <pre class="susuki" style="right:1%;animation-delay:-.8s">   .:;,     ,;:.
  ;:'  \   /  ':;
 :'  ,;:\ |:;,  ':
     :'  \|/ ':
      \   |   /
       \  |  /
        \ | /
         \|/</pre>
  <pre class="rabbit" style="left:38%">  /\ /\
  || ||
 ( o.o )
 (  "  )*
  U   U</pre>
  <pre class="rabbit" style="left:47%;animation-delay:-.6s">  /\ /\
  || ||
 ( o.o )
 (  "  )*
  U   U</pre>
  <pre class="dango" style="left:58%">      O
     OOO
    OOOOO
  <span class="stand">\=======/</span>
    <span class="stand">|___|</span></pre>
  <div class="greet" style="right:23%;bottom:14px">お月見</div>
</div>
`,
  css: `
.tsukimi { position: fixed; inset: 0; z-index: 50; overflow: hidden; pointer-events: none; user-select: none; font: 13px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }
.tsukimi pre, .tsukimi i { position: absolute; margin: 0; font: inherit; white-space: pre; }
.tsukimi .greet { position: absolute; right: 28px; font-size: 14px; font-weight: 600; color: {{greet}}; animation: tsukimi-bob 2.4s ease-in-out infinite; }
@keyframes tsukimi-bob { 50% { transform: translateY(-4px); } }
.tsukimi .moon { top: 5%; right: 12%; color: {{moon}}; animation: tsukimi-glow 6s ease-in-out infinite; }
.tsukimi .cloud { left: -160px; color: {{cloud}}; animation: tsukimi-cloud 60s linear infinite; }
.tsukimi .susuki { bottom: 0; color: {{susuki}}; transform-origin: bottom; animation: tsukimi-sway 5s ease-in-out infinite; }
.tsukimi .rabbit { bottom: 2px; color: {{rabbit}}; animation: tsukimi-hop 2.4s ease-in-out infinite; }
.tsukimi .dango { bottom: 2px; color: {{dango}}; }
.tsukimi .stand { color: {{stand}}; }
@keyframes tsukimi-glow { 50% { opacity: .6; } }
@keyframes tsukimi-cloud { to { left: 105%; } }
@keyframes tsukimi-sway { 0%, 100% { transform: skewX(-3deg); } 50% { transform: skewX(5deg); } }
@keyframes tsukimi-hop { 0%, 50%, 100% { transform: translateY(0); } 15% { transform: translateY(-22px); } 30% { transform: translateY(0); } 38% { transform: translateY(-9px); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .tsukimi * { animation: none !important; } }`,
});
