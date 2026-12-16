(function () {
  const { CLINE46_LAYOUT, KEY_IDS, LAYERS, getRecipeForChar, getDisplayChar } = window.CLineKeymap;
  const { CATEGORIES, getDrills } = window.CLineDrills;

  const STORAGE_KEY = "cline46_trainer_stats_v1";

  // 永続化する文字別統計: { [char]: { hits, misses, totalMs } }
  function loadStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveStats(stats) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // ignore storage quota errors
    }
  }

  const state = {
    categoryId: "symbols",
    submodeId: "brackets",
    count: 8,
    guideMode: "auto", // auto | onmiss | off | heatmap
    kbLayerOverride: "auto", // auto | "0" | "1" | "2"
    customDrills: null,

    drills: [],
    drillIdx: 0,
    cursor: 0,
    hadMissAtCursor: false,
    missedIndices: new Set(),

    startedAt: null,
    lastKeyAt: null,
    finished: false,
    imeActive: false,

    // セッション統計
    totalHits: 0,
    totalMisses: 0,
    combo: 0,
    maxCombo: 0,
    sessionChars: {}, // { [char]: { hits, misses, totalMs } }

    allStats: loadStats(),
  };

  // DOM
  const el = {
    categoryTabs: document.getElementById("category-tabs"),
    submodeSelect: document.getElementById("submode-select"),
    countSelect: document.getElementById("count-select"),
    guideMode: document.getElementById("guide-mode"),
    btnSkip: document.getElementById("btn-skip"),
    btnRestart: document.getElementById("btn-restart"),
    btnCustom: document.getElementById("btn-custom"),
    btnStatsReset: document.getElementById("btn-stats-reset"),

    metricWpm: document.getElementById("metric-wpm"),
    metricAcc: document.getElementById("metric-acc"),
    metricCombo: document.getElementById("metric-combo"),
    metricProgress: document.getElementById("metric-progress"),
    weakChips: document.getElementById("weak-chips"),

    imeWarning: document.getElementById("ime-warning"),
    promptDesc: document.getElementById("prompt-desc"),
    mistakeFeedback: document.getElementById("mistake-feedback"),
    typingBox: document.getElementById("typing-box"),
    promptText: document.getElementById("prompt-text"),
    nextPreview: document.getElementById("next-preview"),

    recipeBar: document.getElementById("recipe-bar"),
    recipeChar: document.getElementById("recipe-char"),
    recipeSteps: document.getElementById("recipe-steps"),
    recipeNote: document.getElementById("recipe-note"),

    stage: document.querySelector(".stage"),
    resultPanel: document.getElementById("result-panel"),
    resWpm: document.getElementById("res-wpm"),
    resCpm: document.getElementById("res-cpm"),
    resAcc: document.getElementById("res-acc"),
    resCombo: document.getElementById("res-combo"),
    resMiss: document.getElementById("res-miss"),
    resTime: document.getElementById("res-time"),
    resMissedList: document.getElementById("res-missed-list"),
    resSlowList: document.getElementById("res-slow-list"),
    btnPracticeWeak: document.getElementById("btn-practice-weak"),
    btnRetrySame: document.getElementById("btn-retry-same"),
    btnNextSet: document.getElementById("btn-next-set"),

    kbLayerName: document.getElementById("kb-layer-name"),
    kbGrid: document.getElementById("keyboard-grid"),
    kbTabs: document.querySelectorAll(".kb-tab"),

    customModal: document.getElementById("custom-modal"),
    customTextarea: document.getElementById("custom-textarea"),
    btnCustomCancel: document.getElementById("btn-custom-cancel"),
    btnCustomStart: document.getElementById("btn-custom-start"),
  };

  let keyElements = [];
  let feedbackTimer = null;
  let wpmTimer = null;

  function getWeakChars(statsObj, limit = 8) {
    const entries = Object.entries(statsObj)
      .filter(([, s]) => s.hits + s.misses >= 2)
      .map(([ch, s]) => {
        const total = s.hits + s.misses;
        const missRate = s.misses / total;
        const avgMs = s.hits > 0 ? s.totalMs / s.hits : 800;
        // ミス率を強く重み付けし、反応の遅さも加味
        const score = missRate * 100 + Math.min(avgMs, 1500) / 40;
        return { ch, missRate, avgMs, misses: s.misses, total, score };
      })
      .filter((x) => x.misses > 0 || x.avgMs > 380)
      .sort((a, b) => b.score - a.score);
    return entries.slice(0, limit);
  }

  function renderWeakChips() {
    const weak = getWeakChars(state.allStats, 6);
    if (weak.length === 0) {
      el.weakChips.textContent = "データ収集中（数問打つと自動表示）";
      return;
    }
    el.weakChips.innerHTML = "";
    for (const item of weak) {
      const span = document.createElement("span");
      span.className = "weak-chip";
      const pct = Math.round(item.missRate * 100);
      span.textContent = `${getDisplayChar(item.ch)} ${pct}%`;
      span.title = `ミス ${item.misses}/${item.total} (${pct}%) / 平均 ${Math.round(item.avgMs)}ms`;
      el.weakChips.appendChild(span);
    }
  }

  function renderCategoryTabs() {
    el.categoryTabs.innerHTML = "";
    for (const cat of CATEGORIES) {
      const btn = document.createElement("button");
      btn.className = "cat-tab" + (cat.id === state.categoryId ? " active" : "");
      btn.textContent = cat.name;
      btn.addEventListener("click", () => {
        state.categoryId = cat.id;
        state.submodeId = cat.submodes[0].id;
        state.customDrills = null;
        renderCategoryTabs();
        renderSubmodes();
        startSession();
      });
      el.categoryTabs.appendChild(btn);
    }
  }

  function renderSubmodes() {
    const cat = CATEGORIES.find((c) => c.id === state.categoryId);
    el.submodeSelect.innerHTML = "";
    for (const sub of cat.submodes) {
      const opt = document.createElement("option");
      opt.value = sub.id;
      opt.textContent = sub.name;
      if (sub.id === state.submodeId) opt.selected = true;
      el.submodeSelect.appendChild(opt);
    }
    el.promptDesc.textContent = state.customDrills ? "カスタム持ち込み問題" : cat.desc;
  }

  function buildKeyboardDom() {
    el.kbGrid.innerHTML = "";
    keyElements = [];
    for (const key of CLINE46_LAYOUT) {
      const div = document.createElement("div");
      div.className = "kb-key";
      if (key.id === 16 || key.id === 19) div.classList.add("is-home"); // F & J homing bars
      div.style.left = `calc(${key.x} * (var(--u) + var(--gap)))`;
      div.style.top = `calc(${key.y} * (var(--u) + var(--gap)))`;
      div.dataset.keyId = String(key.id);

      const top = document.createElement("span");
      top.className = "kb-key-top";
      const sub = document.createElement("span");
      sub.className = "kb-key-sub";

      div.appendChild(top);
      div.appendChild(sub);
      el.kbGrid.appendChild(div);
      keyElements[key.id] = { div, top, sub };
    }

    // Trackball visual at x=10..11, y=3 (19mm ball position on CLine46 right half)
    const ball = document.createElement("div");
    ball.className = "trackball";
    ball.textContent = "BALL";
    ball.style.left = `calc(10.18 * (var(--u) + var(--gap)))`;
    ball.style.top = `calc(2.96 * (var(--u) + var(--gap)))`;
    ball.style.width = `calc(1.62 * var(--u))`;
    ball.style.height = `calc(1.62 * var(--u))`;
    el.kbGrid.appendChild(ball);
  }

  function computeKeyHeatmap() {
    // 物理キー ID ごとの最大ミス率を算出
    const heat = new Map();
    for (const [ch, s] of Object.entries(state.allStats)) {
      const total = s.hits + s.misses;
      if (total < 2) continue;
      const recipe = getRecipeForChar(ch);
      if (!recipe) continue;
      const rate = s.misses / total;
      const prev = heat.get(recipe.keyId) || 0;
      if (rate > prev) heat.set(recipe.keyId, rate);
    }
    return heat;
  }

  function renderKeyboard() {
    const currentText = state.drills[state.drillIdx] || "";
    const targetChar = !state.finished ? currentText[state.cursor] : null;
    const recipe = targetChar ? getRecipeForChar(targetChar) : null;

    const showHint =
      !state.finished &&
      recipe &&
      (state.guideMode === "auto" || (state.guideMode === "onmiss" && state.hadMissAtCursor));

    let activeLayer = 0;
    if (state.kbLayerOverride !== "auto") {
      activeLayer = Number(state.kbLayerOverride);
    } else if (showHint && recipe) {
      activeLayer = recipe.layer;
    }

    const layerDef = LAYERS[activeLayer] || LAYERS[0];
    el.kbLayerName.textContent = layerDef.name;

    const heatmap = state.guideMode === "heatmap" ? computeKeyHeatmap() : null;

    for (let i = 0; i < CLINE46_LAYOUT.length; i++) {
      const { div, top, sub } = keyElements[i];
      const def = layerDef.keys[i] || { top: "" };
      top.textContent = def.top || "";
      sub.textContent = def.sub || "";

      div.classList.toggle("is-layer", Boolean(def.isLayer));
      div.classList.toggle("is-dim", Boolean(def.dim));
      div.classList.remove("hl-target", "hl-mod", "hl-ime", "heat-1", "heat-2", "heat-3", "heat-4");

      if (heatmap && heatmap.has(i)) {
        const rate = heatmap.get(i);
        if (rate >= 0.35) div.classList.add("heat-4");
        else if (rate >= 0.2) div.classList.add("heat-3");
        else if (rate >= 0.1) div.classList.add("heat-2");
        else if (rate > 0) div.classList.add("heat-1");
      }

      if (state.imeActive && i === KEY_IDS.LT2_LANG2) {
        div.classList.add("hl-ime");
      }

      if (showHint && recipe && state.kbLayerOverride === "auto") {
        if (recipe.keyId === i) {
          div.classList.add("hl-target");
        } else if (recipe.modifiers.includes(i)) {
          div.classList.add("hl-mod");
        }
      } else if (showHint && recipe && Number(state.kbLayerOverride) === recipe.layer) {
        if (recipe.keyId === i) div.classList.add("hl-target");
        else if (recipe.modifiers.includes(i)) div.classList.add("hl-mod");
      }
    }
  }

  function renderRecipeBar() {
    const currentText = state.drills[state.drillIdx] || "";
    const targetChar = !state.finished ? currentText[state.cursor] : null;
    if (!targetChar) {
      el.recipeChar.textContent = "✓";
      el.recipeSteps.innerHTML = "";
      el.recipeNote.textContent = "";
      return;
    }

    const recipe = getRecipeForChar(targetChar);
    el.recipeChar.textContent = getDisplayChar(targetChar);

    const shouldReveal =
      state.guideMode === "auto" ||
      state.guideMode === "heatmap" ||
      (state.guideMode === "onmiss" && state.hadMissAtCursor);

    if (!shouldReveal || !recipe) {
      el.recipeSteps.innerHTML =
        state.guideMode === "onmiss"
          ? `<span class="recipe-note">ブラインド中（ミスするとヒント表示）</span>`
          : `<span class="recipe-note">ガイド OFF</span>`;
      el.recipeNote.textContent = "";
      return;
    }

    const parts = [];
    if (recipe.layer === 2) {
      parts.push(`<span class="keycap-pill pill-mod">Hold Space (L2)</span>`);
      parts.push(`<span>+</span>`);
      parts.push(`<span class="keycap-pill pill-target">${escapeHtml(recipe.baseLabel)} の位置</span>`);
    } else if (recipe.modifiers.length > 0) {
      parts.push(`<span class="keycap-pill pill-mod">Shift</span>`);
      parts.push(`<span>+</span>`);
      parts.push(`<span class="keycap-pill pill-target">${escapeHtml(recipe.baseLabel)}</span>`);
    } else {
      parts.push(`<span class="keycap-pill pill-target">${escapeHtml(recipe.baseLabel)}</span>`);
    }

    el.recipeSteps.innerHTML = parts.join(" ");
    el.recipeNote.textContent = recipe.note || "";
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[m]);
  }

  function renderPrompt() {
    const text = state.drills[state.drillIdx] || "";
    const frag = document.createDocumentFragment();

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const span = document.createElement("span");
      span.className = "ch";
      if (ch === " ") span.classList.add("ch-space");

      if (i < state.cursor) {
        span.classList.add(state.missedIndices.has(i) ? "ch-done-had-miss" : "ch-done");
      } else if (i === state.cursor) {
        span.classList.add("ch-current");
        if (state.hadMissAtCursor) span.classList.add("ch-error");
      } else {
        span.classList.add("ch-todo");
      }

      span.textContent = ch;
      frag.appendChild(span);
    }

    el.promptText.innerHTML = "";
    el.promptText.appendChild(frag);

    const nextText = state.drills[state.drillIdx + 1];
    el.nextPreview.textContent = nextText ? `NEXT: ${nextText}` : "最後の問題です";
    el.metricProgress.textContent = `${Math.min(state.drillIdx + 1, state.drills.length)} / ${state.drills.length}`;

    renderRecipeBar();
    renderKeyboard();
  }

  function updateMetrics() {
    const elapsedMin = state.startedAt ? (Date.now() - state.startedAt) / 60000 : 0;
    const wpm = elapsedMin > 0.005 ? Math.round((state.totalHits / 5) / elapsedMin) : 0;
    const total = state.totalHits + state.totalMisses;
    const acc = total > 0 ? Math.round((state.totalHits / total) * 100) : 100;

    el.metricWpm.textContent = String(wpm);
    el.metricAcc.textContent = `${acc}%`;
    el.metricCombo.textContent = String(state.combo);
  }

  function recordCharStat(store, ch, isHit, deltaMs) {
    if (!store[ch]) store[ch] = { hits: 0, misses: 0, totalMs: 0 };
    if (isHit) {
      store[ch].hits += 1;
      if (deltaMs > 0 && deltaMs < 4000) {
        store[ch].totalMs += deltaMs;
      }
    } else {
      store[ch].misses += 1;
    }
  }

  function flashKey(keyId, ok) {
    const item = keyElements[keyId];
    if (!item) return;
    const cls = ok ? "flash-ok" : "flash-err";
    item.div.classList.remove("flash-ok", "flash-err");
    void item.div.offsetWidth;
    item.div.classList.add(cls);
    setTimeout(() => item.div.classList.remove(cls), 160);
  }

  function showMistake(expected, actual) {
    el.mistakeFeedback.textContent = `MISS: 押した [${getDisplayChar(actual)}] ≠ 正解 [${getDisplayChar(expected)}]`;
    el.typingBox.classList.remove("shake");
    void el.typingBox.offsetWidth;
    el.typingBox.classList.add("shake");
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      el.mistakeFeedback.textContent = "";
    }, 1500);
  }

  function finishSession() {
    state.finished = true;
    clearInterval(wpmTimer);
    saveStats(state.allStats);
    renderWeakChips();

    const elapsedSec = state.startedAt ? Math.max((Date.now() - state.startedAt) / 1000, 0.1) : 0.1;
    const elapsedMin = elapsedSec / 60;
    const wpm = Math.round((state.totalHits / 5) / elapsedMin);
    const cpm = Math.round(state.totalHits / elapsedMin);
    const total = state.totalHits + state.totalMisses;
    const acc = total > 0 ? Math.round((state.totalHits / total) * 100) : 100;

    el.resWpm.textContent = String(wpm);
    el.resCpm.textContent = String(cpm);
    el.resAcc.textContent = `${acc}%`;
    el.resCombo.textContent = String(state.maxCombo);
    el.resMiss.textContent = String(state.totalMisses);
    el.resTime.textContent = `${elapsedSec.toFixed(1)}s`;

    // ミス Top 6
    const missed = Object.entries(state.sessionChars)
      .filter(([, s]) => s.misses > 0)
      .sort((a, b) => b[1].misses - a[1].misses)
      .slice(0, 6);

    el.resMissedList.innerHTML =
      missed.length === 0
        ? `<span class="bd-meta">ノーミス！完璧です</span>`
        : missed
            .map(([ch, s]) => {
              const rec = getRecipeForChar(ch);
              return `<div class="bd-item"><span class="bd-char">${escapeHtml(getDisplayChar(ch))}</span><span class="bd-meta">${s.misses}回ミス${rec ? ` · ${escapeHtml(rec.recipe)}` : ""}</span></div>`;
            })
            .join("");

    // 遅かった文字 Top 6
    const slow = Object.entries(state.sessionChars)
      .filter(([, s]) => s.hits > 0 && s.totalMs > 0)
      .map(([ch, s]) => ({ ch, avg: Math.round(s.totalMs / s.hits) }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 6);

    el.resSlowList.innerHTML =
      slow.length === 0
        ? `<span class="bd-meta">-</span>`
        : slow
            .map(({ ch, avg }) => {
              const rec = getRecipeForChar(ch);
              return `<div class="bd-item"><span class="bd-char">${escapeHtml(getDisplayChar(ch))}</span><span class="bd-meta">${avg}ms${rec ? ` · ${escapeHtml(rec.recipe)}` : ""}</span></div>`;
            })
            .join("");

    el.resultPanel.classList.remove("hidden");
    renderKeyboard();
  }

  function startSession(reuseDrills = false) {
    clearInterval(wpmTimer);
    if (!reuseDrills) {
      if (state.customDrills && state.customDrills.length > 0) {
        state.drills = state.customDrills.slice();
      } else {
        const weakChars = getWeakChars(state.allStats, 8).map((x) => x.ch);
        state.drills = getDrills(state.categoryId, state.submodeId, state.count, weakChars);
      }
    }

    state.drillIdx = 0;
    state.cursor = 0;
    state.hadMissAtCursor = false;
    state.missedIndices = new Set();
    state.startedAt = null;
    state.lastKeyAt = null;
    state.finished = false;
    state.totalHits = 0;
    state.totalMisses = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.sessionChars = {};

    el.resultPanel.classList.add("hidden");
    el.mistakeFeedback.textContent = "";
    updateMetrics();
    renderPrompt();

    wpmTimer = setInterval(() => {
      if (state.startedAt && !state.finished) updateMetrics();
    }, 400);
  }

  function advanceDrill() {
    state.drillIdx += 1;
    state.cursor = 0;
    state.hadMissAtCursor = false;
    state.missedIndices = new Set();
    if (state.drillIdx >= state.drills.length) {
      finishSession();
    } else {
      renderPrompt();
    }
  }

  function handleKeyDown(e) {
    // モーダルやセレクトボックス操作中は無視
    if (!el.customModal.classList.contains("hidden")) return;
    const tag = document.activeElement?.tagName;
    if (tag === "TEXTAREA" || tag === "INPUT") return;

    // ブラウザのショートカット（Cmd/Ctrl + R など）は通す
    if (e.metaKey || e.ctrlKey) return;

    // IME 検知
    if (e.isComposing || e.key === "Process") {
      state.imeActive = true;
      el.imeWarning.classList.remove("hidden");
      renderKeyboard();
      return;
    }

    // 修飾キー単体は無視
    if (["Shift", "Alt", "Meta", "Control", "CapsLock", "Lang1", "Lang2"].includes(e.key)) {
      if (e.key === "Lang2") {
        state.imeActive = false;
        el.imeWarning.classList.add("hidden");
        renderKeyboard();
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      startSession(true);
      return;
    }

    if (state.finished) {
      if (e.key === "Enter") {
        e.preventDefault();
        startSession(false);
      }
      return;
    }

    // Space / Tab / ' / / のブラウザ既定挙動を抑止
    if (e.key === " " || e.key === "Tab" || e.key === "'" || e.key === "/") {
      e.preventDefault();
    }

    // セレクトにフォーカスが残っていたら外す
    if (tag === "SELECT" || tag === "BUTTON") {
      document.activeElement.blur();
    }

    if (e.key.length !== 1) return;

    if (state.imeActive) {
      state.imeActive = false;
      el.imeWarning.classList.add("hidden");
    }

    const now = Date.now();
    if (!state.startedAt) state.startedAt = now;
    const deltaMs = state.lastKeyAt ? now - state.lastKeyAt : 0;

    const text = state.drills[state.drillIdx];
    const expected = text[state.cursor];
    const expectedRecipe = getRecipeForChar(expected);

    if (e.key === expected) {
      state.totalHits += 1;
      state.combo += 1;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;

      recordCharStat(state.sessionChars, expected, true, deltaMs);
      recordCharStat(state.allStats, expected, true, deltaMs);
      state.lastKeyAt = now;

      if (expectedRecipe) flashKey(expectedRecipe.keyId, true);

      state.cursor += 1;
      state.hadMissAtCursor = false;

      if (state.cursor >= text.length) {
        saveStats(state.allStats);
        renderWeakChips();
        advanceDrill();
      } else {
        renderPrompt();
      }
      updateMetrics();
    } else {
      state.totalMisses += 1;
      state.combo = 0;
      state.hadMissAtCursor = true;
      state.missedIndices.add(state.cursor);

      recordCharStat(state.sessionChars, expected, false, 0);
      recordCharStat(state.allStats, expected, false, 0);

      const actualRecipe = getRecipeForChar(e.key);
      if (actualRecipe) flashKey(actualRecipe.keyId, false);

      showMistake(expected, e.key);
      renderPrompt();
      updateMetrics();
    }
  }

  // Event bindings
  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("compositionstart", () => {
    state.imeActive = true;
    el.imeWarning.classList.remove("hidden");
    renderKeyboard();
  });
  window.addEventListener("compositionend", () => {
    state.imeActive = false;
    el.imeWarning.classList.add("hidden");
    renderKeyboard();
  });

  el.submodeSelect.addEventListener("change", () => {
    state.submodeId = el.submodeSelect.value;
    state.customDrills = null;
    startSession();
  });

  el.countSelect.addEventListener("change", () => {
    state.count = Number(el.countSelect.value);
    startSession();
  });

  el.guideMode.addEventListener("change", () => {
    state.guideMode = el.guideMode.value;
    renderRecipeBar();
    renderKeyboard();
  });

  el.btnSkip.addEventListener("click", () => {
    if (!state.finished) advanceDrill();
  });

  el.btnRestart.addEventListener("click", () => startSession(true));

  el.btnRetrySame.addEventListener("click", () => startSession(true));
  el.btnNextSet.addEventListener("click", () => startSession(false));
  el.btnPracticeWeak.addEventListener("click", () => {
    state.categoryId = "weak";
    state.submodeId = "adaptive";
    state.customDrills = null;
    renderCategoryTabs();
    renderSubmodes();
    startSession(false);
  });

  el.kbTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      el.kbTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.kbLayerOverride = tab.dataset.layer;
      renderKeyboard();
    });
  });

  el.btnStatsReset.addEventListener("click", () => {
    if (!confirm("記録された苦手キー統計とヒートマップをリセットしますか？")) return;
    state.allStats = {};
    saveStats(state.allStats);
    renderWeakChips();
    renderKeyboard();
  });

  // Custom modal
  el.btnCustom.addEventListener("click", () => {
    el.customModal.classList.remove("hidden");
    el.customTextarea.focus();
  });

  el.btnCustomCancel.addEventListener("click", () => {
    el.customModal.classList.add("hidden");
  });

  el.btnCustomStart.addEventListener("click", () => {
    const lines = el.customTextarea.value
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (lines.length === 0) return;
    state.customDrills = lines;
    el.customModal.classList.add("hidden");
    el.promptDesc.textContent = `カスタム持ち込み問題 (${lines.length}問)`;
    startSession(false);
  });

  // Init
  buildKeyboardDom();
  renderCategoryTabs();
  renderSubmodes();
  renderWeakChips();
  startSession(false);
})();
