addArt({
  season: "spring",
  title: "こいのぼり",
  motif: "こいのぼりと「Children's Day!」",
  motion: "吹き流しとこいが順番に風になびき、文言がふわふわ上下",
  reduced: "アニメーションを止める",
  root: ".koinobori-box",
  colors: { pole: "竿", streamer: "吹き流し", koi1: "こい1", koi2: "こい2", koi3: "こい3", greet: "文言" },
  palettes: [
    { name: "定番", colors: { pole: "#8a7a6a", streamer: "#8a5fc4", koi1: "#697689", koi2: "#dc4a4a", koi3: "#3f8fd9", greet: "#3f8f5a" } },
    { name: "青空", colors: { pole: "#8a94a0", streamer: "#5bb0d8", koi1: "#4975bb", koi2: "#3f8fd9", koi3: "#6fb0dc", greet: "#3a78c2" } },
    { name: "わかば", colors: { pole: "#8a7a5a", streamer: "#e0a800", koi1: "#41824c", koi2: "#6aa84f", koi3: "#9ab83a", greet: "#4f8a3f" } },
    { name: "パステル", colors: { pole: "#a89a9a", streamer: "#b98be0", koi1: "#6fa8dc", koi2: "#e8809f", koi3: "#e0a860", greet: "#c06fa8" } },
  ],
  html: String.raw`
  <div class="koinobori-box" aria-hidden="true">
    <div class="koinobori">
      <div class="greet"><span>Children's</span><br><span style="animation-delay:.3s">Day!</span></div>
<pre> <span class="star">(+)</span>
  |<span class="streamer">=[]~~~~~~~~~~~</span>
  |
  |<span class="koi1">=(@ )))))))))))&gt;&lt;</span>
  |
  |<span class="koi2">=(@ ))))))))&gt;&lt;</span>
  |<span class="koi3">=(@ )))))&gt;&lt;</span>
  |</pre>
    </div>
  </div>
`,
  css: `
/* 親要素に position の指定が無いときだけ効く */
:where(:has(> .koinobori-box)) { position: relative; }
.koinobori-box { position: absolute; inset: 0; overflow: hidden; pointer-events: none; user-select: none; }
.koinobori { position: absolute; top: 10px; right: 24px; display: flex; align-items: flex-end; gap: 14px; pointer-events: none; user-select: none; }
.koinobori pre { margin: 0; font: 11px/1.15 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{pole}}; }
.koinobori .greet { font: 600 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; color: {{greet}}; text-align: right; padding-bottom: 6px; white-space: nowrap; }
.koinobori .greet span { display: inline-block; animation: koinobori-bob 2.4s ease-in-out infinite; }
@keyframes koinobori-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.koinobori .star { display: inline-block; color: {{streamer}}; }
.koinobori .streamer, .koinobori .koi1, .koinobori .koi2, .koinobori .koi3 { display: inline-block; transform-origin: left center; animation: koinobori-swim 2.6s ease-in-out infinite; }
.koinobori .streamer { color: {{streamer}}; }
.koinobori .koi1 { color: {{koi1}}; animation-delay: .25s; }
.koinobori .koi2 { color: {{koi2}}; animation-delay: .5s; }
.koinobori .koi3 { color: {{koi3}}; animation-delay: .75s; }
@keyframes koinobori-swim { 0%, 100% { transform: rotate(-2deg) skewY(-1deg); } 50% { transform: rotate(4deg) skewY(2deg); } }
`,
  reducedCss: `@media (prefers-reduced-motion: reduce) { .koinobori * { animation: none !important; } }`,
});
