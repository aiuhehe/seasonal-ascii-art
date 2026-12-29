const SEASONS = { all: "すべて", spring: "春", summer: "夏", autumn: "秋", winter: "冬" };
const gallery = document.getElementById("gallery");
const statusBox = document.getElementById("status");
const cards = [];
let background = "dark";
let statusTimer;

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

// CSS 内の {{色の名前}} を置き換える
const fill = (css, toValue) => css.replace(/\{\{(\w+)\}\}/g, (_, key) => toValue(key));

function buildCss(art, colors) {
  const hide = `@media (max-width: 900px) { ${art.root} { display: none; } }`;
  return `${fill(art.css.trim(), key => colors[key])}\n${hide}\n${art.reducedCss.trim()}`;
}

const buildHtml = art => art.full
  ? `<!-- body の直下に置く -->${art.html.trimEnd()}`
  : `<header>\n${art.html.replace(/^\n|\n$/g, "")}\n  （既存のヘッダーの中身）\n</header>`;

function buildPrompt(art, colors) {
  const place = art.full ? "ページ全体（body の直下）" : "【置き場所（例: ヘッダー右上）】";
  const layout = art.full
    ? "position: fixed で画面全体に重ねる"
    : "飾り専用の外枠を position: absolute で重ね、overflow: hidden は外枠だけに付ける。header などの既存要素の position や overflow は上書きせず、親要素に position の指定が無いときだけ relative を付ける";
  return `【対象ファイル】の${place}に、季節の飾りを追加してください。
モチーフと文言: ${art.motif}

作り方の条件:
- 画像・絵文字・SVG は使わず、等幅フォントの文字で描いたアスキーアートにする
- 色と動きは CSS だけで付ける（${art.motion}）
- クリックや文字選択の対象にしない（pointer-events: none / user-select: none）
- 読み上げソフトには読ませない（aria-hidden="true"）
- 画面幅 900px 以下では非表示にする
- prefers-reduced-motion: reduce のときは${art.reduced}
- 既存のレイアウトを押し広げない（${layout}）

下の実装を参考に、このプロジェクトの書き方（CSS の置き場所、フレームワーク）に合わせてください。

${buildAll(art, colors)}`;
}

function buildAll(art, colors) {
  const parts = [`HTML:\n${buildHtml(art)}`, `CSS:\n${buildCss(art, colors)}`];
  if (art.js) parts.push(`JavaScript:\n${art.js.trim()}`);
  return parts.join("\n\n") + "\n";
}

// プレビューは iframe に隔離する。900px 以下の非表示ルールだけは外す
function previewDoc(art, colors) {
  const vars = Object.entries(colors).map(([k, v]) => `--${k}:${v}`).join(";");
  return `<!DOCTYPE html><html lang="ja" data-bg="${background}" style="${vars}"><head><style>
body { margin: 0; background: #fff; }
[data-bg="dark"] body { background: #000; }
.paused * { animation-play-state: paused !important; }
header { height: 132px; background: #fff; }
[data-bg="dark"] header { background: #000; }
${fill(art.css, key => `var(--${key})`)}
${art.reducedCss}
</style></head><body>${art.full ? art.html : `<header>${art.html}</header>`}
<script>${art.js || ""}
addEventListener("message", e => {
  const root = document.documentElement;
  root.dataset.bg = e.data.background;
  root.classList.toggle("paused", !e.data.visible);
  for (const [k, v] of Object.entries(e.data.colors)) root.style.setProperty("--" + k, v);
});
</script></body></html>`;
}

function notify(text) {
  statusBox.textContent = text;
  statusBox.classList.add("show");
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => statusBox.classList.remove("show"), 1800);
}

async function copy(text, label) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = el("textarea", { value: text });
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) return notify("コピーできませんでした。「コードを見る」から選択してください");
  }
  notify(`${label}をコピーしました`);
}

function createCard(art) {
  const colors = { ...art.palettes[0].colors };
  const frame = el("iframe", { title: `${art.title}のプレビュー`, tabIndex: -1 });
  let visible = false;
  const code = el("pre", { tabIndex: 0 });
  const inputs = {};

  const paletteButtons = art.palettes.map(palette => {
    const dots = el("span", { className: "dots" });
    for (const value of Object.values(palette.colors)) {
      const dot = el("i");
      dot.style.background = value;
      dots.append(dot);
    }
    const button = el("button", { type: "button" }, dots, palette.name);
    button.onclick = () => { Object.assign(colors, palette.colors); update(); };
    return button;
  });

  const pickers = Object.entries(art.colors).map(([key, label]) => {
    const input = inputs[key] = el("input", { type: "color" });
    input.oninput = () => { colors[key] = input.value; update(); };
    return el("label", {}, input, label);
  });

  const copyButton = (text, make, className = "") =>
    el("button", { type: "button", className, onclick: () => copy(make(), text) }, `${text}をコピー`);

  const send = () => frame.contentWindow?.postMessage({ colors, background, visible }, "*");
  function update() {
    for (const key in inputs) inputs[key].value = colors[key];
    art.palettes.forEach((palette, i) => {
      const same = Object.keys(colors).every(key => palette.colors[key] === colors[key]);
      paletteButtons[i].setAttribute("aria-pressed", same);
    });
    code.textContent = buildAll(art, colors);
    send();
  }
  frame.onload = send;
  // 画面に近づいたら読み込み、離れたら動きを止める（点数が増えても重くしない）
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame.srcdoc) frame.srcdoc = previewDoc(art, colors);
    else send();
  }, { rootMargin: "200px" }).observe(frame);

  const copies = el("div", { className: "copy" },
    copyButton("AIへの依頼文", () => buildPrompt(art, colors), "main"),
    copyButton("HTML", () => buildHtml(art)),
    copyButton("CSS", () => buildCss(art, colors)));
  if (art.js) copies.append(copyButton("JS", () => art.js.trim()));

  const node = el("article", { className: art.full ? "card full" : "card" }, frame,
    el("div", { className: "body" },
      el("div", { className: "title" }, el("h2", {}, art.title), el("span", { className: "season" }, art.full ? `${SEASONS[art.season]}・画面いっぱい` : SEASONS[art.season])),
      el("div", { className: "palettes" }, ...paletteButtons),
      el("div", { className: "pickers" }, ...pickers),
      copies,
      el("details", {}, el("summary", {}, "コードを見る"), code)));
  update();
  cards.push({ node, season: art.season, size: art.full ? "full" : "header", send });
  return node;
}

function press(group, button) {
  for (const b of group.children) b.setAttribute("aria-pressed", b === button);
}

gallery.append(...ARTS.map(createCard));

const filter = { season: "all", size: "all" };
function applyFilter() {
  for (const card of cards) {
    card.node.hidden = Object.keys(filter).some(key => filter[key] !== "all" && card[key] !== filter[key]);
  }
}

const seasonGroup = document.getElementById("seasons");
for (const [key, label] of Object.entries(SEASONS)) {
  const button = el("button", { type: "button" }, label);
  button.setAttribute("aria-pressed", key === "all");
  button.onclick = () => {
    press(seasonGroup, button);
    filter.season = key;
    applyFilter();
  };
  seasonGroup.append(button);
}

const sizeGroup = document.getElementById("sizes");
for (const button of sizeGroup.children) {
  button.onclick = () => {
    press(sizeGroup, button);
    filter.size = button.dataset.size;
    applyFilter();
  };
}

const bgGroup = document.getElementById("backgrounds");
for (const button of bgGroup.children) {
  button.onclick = () => {
    press(bgGroup, button);
    background = button.dataset.bg;
    for (const card of cards) card.send();
  };
}
