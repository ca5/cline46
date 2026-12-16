// CLine46 実機レイアウト (config/CLine46.json) & 最新キーマップ (config/CLine46.keymap) 定義
// このファイルを基準にビジュアルキーボード描画・次打鍵ガイド・苦手キー分析を行います。
(function () {
const CLINE46_LAYOUT = [
  // Row 1 (y=1): Left 0..5, Right 6..11
  { id: 0,  x: 0,  y: 0, hand: "L", finger: "L-pinky" },
  { id: 1,  x: 1,  y: 0, hand: "L", finger: "L-ring" },
  { id: 2,  x: 2,  y: 0, hand: "L", finger: "L-middle" },
  { id: 3,  x: 3,  y: 0, hand: "L", finger: "L-index" },
  { id: 4,  x: 4,  y: 0, hand: "L", finger: "L-index" },
  { id: 5,  x: 5,  y: 0, hand: "L", finger: "L-index" },
  { id: 6,  x: 9,  y: 0, hand: "R", finger: "R-index" },
  { id: 7,  x: 10, y: 0, hand: "R", finger: "R-index" },
  { id: 8,  x: 11, y: 0, hand: "R", finger: "R-middle" },
  { id: 9,  x: 12, y: 0, hand: "R", finger: "R-ring" },
  { id: 10, x: 13, y: 0, hand: "R", finger: "R-pinky" },
  { id: 11, x: 14, y: 0, hand: "R", finger: "R-pinky" },

  // Row 2 (y=2): Left 12..17, Right 18..23
  { id: 12, x: 0,  y: 1, hand: "L", finger: "L-pinky" },
  { id: 13, x: 1,  y: 1, hand: "L", finger: "L-ring" },
  { id: 14, x: 2,  y: 1, hand: "L", finger: "L-middle" },
  { id: 15, x: 3,  y: 1, hand: "L", finger: "L-index" },
  { id: 16, x: 4,  y: 1, hand: "L", finger: "L-index" },
  { id: 17, x: 5,  y: 1, hand: "L", finger: "L-index" },
  { id: 18, x: 9,  y: 1, hand: "R", finger: "R-index" },
  { id: 19, x: 10, y: 1, hand: "R", finger: "R-index" },
  { id: 20, x: 11, y: 1, hand: "R", finger: "R-middle" },
  { id: 21, x: 12, y: 1, hand: "R", finger: "R-ring" },
  { id: 22, x: 13, y: 1, hand: "R", finger: "R-pinky" },
  { id: 23, x: 14, y: 1, hand: "R", finger: "R-pinky" },

  // Row 3 (y=3): Left 24..29, Right 30..35
  { id: 24, x: 0,  y: 2, hand: "L", finger: "L-pinky" },
  { id: 25, x: 1,  y: 2, hand: "L", finger: "L-ring" },
  { id: 26, x: 2,  y: 2, hand: "L", finger: "L-middle" },
  { id: 27, x: 3,  y: 2, hand: "L", finger: "L-index" },
  { id: 28, x: 4,  y: 2, hand: "L", finger: "L-index" },
  { id: 29, x: 5,  y: 2, hand: "L", finger: "L-index" },
  { id: 30, x: 9,  y: 2, hand: "R", finger: "R-index" },
  { id: 31, x: 10, y: 2, hand: "R", finger: "R-index" },
  { id: 32, x: 11, y: 2, hand: "R", finger: "R-middle" },
  { id: 33, x: 12, y: 2, hand: "R", finger: "R-ring" },
  { id: 34, x: 13, y: 2, hand: "R", finger: "R-pinky" },
  { id: 35, x: 14, y: 2, hand: "R", finger: "R-pinky" },

  // Row 4 (y=4): Left 36..41, Right 42..45 (x=10..11 is trackball)
  { id: 36, x: 1,  y: 3, hand: "L", finger: "L-ring" },
  { id: 37, x: 2,  y: 3, hand: "L", finger: "L-middle" },
  { id: 38, x: 3,  y: 3, hand: "L", finger: "L-index" },
  { id: 39, x: 4,  y: 3, hand: "L", finger: "L-thumb" },
  { id: 40, x: 5,  y: 3, hand: "L", finger: "L-thumb" },
  { id: 41, x: 6,  y: 3, hand: "L", finger: "L-thumb" },
  { id: 42, x: 8,  y: 3, hand: "R", finger: "R-thumb" },
  { id: 43, x: 9,  y: 3, hand: "R", finger: "R-thumb" },
  { id: 44, x: 12, y: 3, hand: "R", finger: "R-ring" },
  { id: 45, x: 13, y: 3, hand: "R", finger: "R-pinky" },
];

const KEY_IDS = {
  LSHIFT: 24,
  RSHIFT: 35,
  THUMB_SHIFT: 41,
  LT2_LANG2: 39,
  LT1_SPACE: 40,
  MO3_SCROLL: 34,
  ENTER: 42,
  BACKSPACE: 43,
  ESC: 36,
  TAB: 0,
};

// 各レイヤーの表示ラベル（46キー順）
const LAYERS = {
  0: {
    name: "L0: Default (Mac US)",
    shortName: "L0 Default",
    keys: [
      { top: "Tab" }, { top: "Q" }, { top: "W" }, { top: "E" }, { top: "R" }, { top: "T" },
      { top: "Y" }, { top: "U" }, { top: "I" }, { top: "O" }, { top: "P" }, { top: "[", sub: "{" },

      { top: "Ctrl" }, { top: "A" }, { top: "S" }, { top: "D" }, { top: "F" }, { top: "G" },
      { top: "H" }, { top: "J" }, { top: "K" }, { top: "L" }, { top: "-", sub: "_" }, { top: "]", sub: "}" },

      { top: "Shift" }, { top: "Z" }, { top: "X" }, { top: "C" }, { top: "V" }, { top: "B" },
      { top: "N" }, { top: "M" }, { top: ",", sub: "<" }, { top: ".", sub: ">" }, { top: "L3", sub: "SCRL", isLayer: true }, { top: "Shift" },

      { top: "Esc" }, { top: "Opt", sub: "Win:Win" }, { top: "Cmd", sub: "Win:Alt" },
      { top: "英数", sub: "Hold L4", isLayer: true },
      { top: "Space", sub: "Hold L2", isLayer: true },
      { top: "かな", sub: "Hold Sft", isLayer: true },
      { top: "Enter", sub: "Hold L6", isLayer: true }, { top: "BS" }, { top: "9" }, { top: "Del" },
    ],
  },
  2: {
    name: "L2: Num & Symbols (Hold Space)",
    shortName: "L2 Num/Sym",
    keys: [
      { top: "^" }, { top: "=" }, { top: "7" }, { top: "8" }, { top: "9" }, { top: "@" },
      { top: "(" }, { top: '"' }, { top: ")" }, { top: ";" }, { top: "!" }, { top: "?" },

      { top: "-" }, { top: "+" }, { top: "4" }, { top: "5" }, { top: "6" }, { top: "#" },
      { top: "[" }, { top: "'" }, { top: "]" }, { top: ":" }, { top: "&" }, { top: "|" },

      { top: "/" }, { top: "*" }, { top: "1" }, { top: "2" }, { top: "3" }, { top: "_" },
      { top: "/" }, { top: "\\" }, { top: "`" }, { top: "~" }, { top: "$" }, { top: "%" },

      { top: "Esc" }, { top: "0" }, { top: "." },
      { top: "▽", dim: true }, { top: "L2", sub: "HOLD", isLayer: true }, { top: "▽", dim: true },
      { top: "Enter" }, { top: "BS" }, { top: "Del" }, { top: "▽", dim: true },
    ],
  },
  4: {
    name: "L4: Mac Mouse / Shortcuts (Hold 英数)",
    shortName: "L4 Mac Mouse",
    keys: [
      { top: "▽", dim: true }, { top: "▽", dim: true }, { top: "F7" }, { top: "F8" }, { top: "F9" }, { top: "F10" },
      { top: "Redo", sub: "⌘⇧Z" }, { top: "Copy", sub: "⌘C" }, { top: "Paste", sub: "⌘V" }, { top: "Cut", sub: "⌘X" }, { top: "Close", sub: "⌘W" }, { top: "NewTab", sub: "⌘T" },

      { top: "▽", dim: true }, { top: "▽", dim: true }, { top: "F4" }, { top: "F5" }, { top: "F6" }, { top: "F11" },
      { top: "Undo", sub: "⌘Z" }, { top: "MB1" }, { top: "↑" }, { top: "MB2" }, { top: "Find", sub: "⌘F" }, { top: "Reload", sub: "⌘R" },

      { top: "▽", dim: true }, { top: "▽", dim: true }, { top: "F1" }, { top: "F2" }, { top: "F3" }, { top: "F12" },
      { top: "All", sub: "⌘A" }, { top: "←" }, { top: "↓" }, { top: "→" }, { top: "Back", sub: "⌘[" }, { top: "Fwd", sub: "⌘]" },

      { top: "▽", dim: true }, { top: "▽", dim: true }, { top: "▽", dim: true },
      { top: "L4", sub: "HOLD", isLayer: true }, { top: "▽", dim: true }, { top: "▽", dim: true },
      { top: "Enter" }, { top: "BS" }, { top: "Home", sub: "⌘←" }, { top: "End", sub: "⌘→" },
    ],
  },
  6: {
    name: "L6: Mac Magnet (Hold Enter)",
    shortName: "L6 Magnet",
    keys: [
      { top: "▽", dim: true }, { top: "左上", sub: "1/4" }, { top: "上半分", sub: "⌃⌥↑" }, { top: "右上", sub: "1/4" }, { top: "前画面", sub: "⌃⌥⌘←" }, { top: "次画面", sub: "⌃⌥⌘→" },
      { top: "▽", dim: true }, { top: "左2/3", sub: "⌃⌥E" }, { top: "中央", sub: "⌃⌥C" }, { top: "右2/3", sub: "⌃⌥T" }, { top: "▽", dim: true }, { top: "▽", dim: true },

      { top: "▽", dim: true }, { top: "左半分", sub: "⌃⌥←" }, { top: "最大化", sub: "⌃⌥↵" }, { top: "右半分", sub: "⌃⌥→" }, { top: "中央", sub: "⌃⌥C" }, { top: "戻す", sub: "⌃⌥⌫" },
      { top: "▽", dim: true }, { top: "左1/3", sub: "⌃⌥D" }, { top: "中1/3", sub: "⌃⌥F" }, { top: "右1/3", sub: "⌃⌥G" }, { top: "▽", dim: true }, { top: "▽", dim: true },

      { top: "▽", dim: true }, { top: "左下", sub: "1/4" }, { top: "下半分", sub: "⌃⌥↓" }, { top: "右下", sub: "1/4" }, { top: "▽", dim: true }, { top: "▽", dim: true },
      { top: "▽", dim: true }, { top: "前画面", sub: "⌃⌥⌘←" }, { top: "戻す", sub: "⌃⌥⌫" }, { top: "次画面", sub: "⌃⌥⌘→" }, { top: "▽", dim: true }, { top: "▽", dim: true },

      { top: "▽", dim: true }, { top: "▽", dim: true }, { top: "▽", dim: true },
      { top: "▽", dim: true }, { top: "最大化", sub: "⌃⌥↵" }, { top: "▽", dim: true },
      { top: "L6", sub: "HOLD", isLayer: true }, { top: "戻す", sub: "⌃⌥⌫" }, { top: "▽", dim: true }, { top: "▽", dim: true },
    ],
  },
};

// 文字 → CLine46 入力レシピ (layer, keyId, shift, label, altHint)
function buildCharMap() {
  const map = new Map();

  // Layer 0 direct alpha
  const l0Alpha = [
    ["q", 1], ["w", 2], ["e", 3], ["r", 4], ["t", 5],
    ["y", 6], ["u", 7], ["i", 8], ["o", 9], ["p", 10],
    ["a", 13], ["s", 14], ["d", 15], ["f", 16], ["g", 17],
    ["h", 18], ["j", 19], ["k", 20], ["l", 21],
    ["z", 25], ["x", 26], ["c", 27], ["v", 28], ["b", 29],
    ["n", 30], ["m", 31],
  ];

  for (const [ch, id] of l0Alpha) {
    const hand = CLINE46_LAYOUT[id].hand;
    map.set(ch, {
      char: ch,
      layer: 0,
      keyId: id,
      modifiers: [],
      baseLabel: ch.toUpperCase(),
      recipe: `Tap [${ch.toUpperCase()}]`,
    });
    const upper = ch.toUpperCase();
    const shiftId = hand === "L" ? KEY_IDS.RSHIFT : KEY_IDS.LSHIFT;
    map.set(upper, {
      char: upper,
      layer: 0,
      keyId: id,
      modifiers: [shiftId],
      baseLabel: upper,
      recipe: `Shift + [${upper}]`,
    });
  }

  // Layer 0 direct symbols & whitespace
  map.set(" ", {
    char: " ",
    layer: 0,
    keyId: KEY_IDS.LT1_SPACE,
    modifiers: [],
    baseLabel: "Space",
    recipe: "Tap [Space]",
  });
  map.set("\n", {
    char: "\n",
    layer: 0,
    keyId: KEY_IDS.ENTER,
    modifiers: [],
    baseLabel: "Enter",
    recipe: "Tap [Enter]",
  });
  map.set("\t", {
    char: "\t",
    layer: 0,
    keyId: KEY_IDS.TAB,
    modifiers: [],
    baseLabel: "Tab",
    recipe: "Tap [Tab]",
  });

  const l0Symbols = [
    ["[", 11, "[", "L0 右上端 (L1 H位置も可)"],
    ["]", 23, "]", "L0 右中端 (L1 K位置も可)"],
    ["-", 22, "-", "L0 Lの右 (L1 Ctrl位置も可)"],
    [",", 32, ",", "L0 Mの右"],
    [".", 33, ".", "L0 ,の右 (L1 Alt位置も可)"],
  ];
  for (const [ch, id, lbl, note] of l0Symbols) {
    map.set(ch, {
      char: ch,
      layer: 0,
      keyId: id,
      modifiers: [],
      baseLabel: lbl,
      recipe: `Tap [${lbl}]`,
      note,
    });
  }

  // Layer 0 + Shift symbols
  const l0ShiftSymbols = [
    ["{", 11, "[", "Shift + ["],
    ["}", 23, "]", "Shift + ]"],
    ["<", 32, ",", "Shift + ,"],
    [">", 33, ".", "Shift + ."],
  ];
  for (const [ch, id, lbl, recipe] of l0ShiftSymbols) {
    map.set(ch, {
      char: ch,
      layer: 0,
      keyId: id,
      modifiers: [KEY_IDS.LSHIFT],
      baseLabel: lbl,
      recipe,
    });
  }

  // Layer 1 (Hold Space) numbers & 1-tap symbols
  const l1Map = [
    ["^", 0, "Tab"],
    ["=", 1, "Q"],
    ["7", 2, "W"],
    ["8", 3, "E"],
    ["9", 4, "R"],
    ["@", 5, "T"],
    ["(", 6, "Y"],
    ['"', 7, "U"],
    [")", 8, "I"],
    [";", 9, "O"],
    ["!", 10, "P"],
    ["?", 11, "["],

    ["+", 13, "A"],
    ["4", 14, "S"],
    ["5", 15, "D"],
    ["6", 16, "F"],
    ["#", 17, "G"],
    ["'", 19, "J"],
    [":", 21, "L"],
    ["&", 22, "-"],
    ["|", 23, "]"],

    ["*", 25, "Z"],
    ["1", 26, "X"],
    ["2", 27, "C"],
    ["3", 28, "V"],
    ["_", 29, "B"],
    ["/", 30, "N", "左手 Shift 位置でも可"],
    ["\\", 31, "M"],
    ["`", 32, ","],
    ["~", 33, "."],
    ["$", 34, "L3"],
    ["%", 35, "RShift"],

    ["0", 37, "Opt"],
  ];

  for (const [ch, id, posHint, note] of l1Map) {
    map.set(ch, {
      char: ch,
      layer: 2,
      keyId: id,
      modifiers: [KEY_IDS.LT1_SPACE],
      baseLabel: posHint,
      recipe: `Hold [Space] + [${posHint}]`,
      note: note || `L2 (${posHint}の位置)`,
    });
  }

  return map;
}

const CHAR_RECIPE_MAP = buildCharMap();

function getRecipeForChar(ch) {
  return CHAR_RECIPE_MAP.get(ch) || null;
}

function getDisplayChar(ch) {
  if (ch === " ") return "␣";
  if (ch === "\n") return "↵";
  if (ch === "\t") return "⇥";
  return ch;
}

window.CLineKeymap = {
  CLINE46_LAYOUT,
  KEY_IDS,
  LAYERS,
  CHAR_RECIPE_MAP,
  getRecipeForChar,
  getDisplayChar,
};
})();
