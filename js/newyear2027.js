(() => {
  const STORAGE_KEY = "mysekai_newyear2027_state_v2";

  const ITEM_ORDER = [
    "縁結びの招き猫",
    "開運だるま",
    "和みの手毬",
    "万福の小槌",
    "想いのカケラ",
    "甘酒",
    "クリスタル",
    "お正月無料ガチャチケ",
    "[2027新春]お正月無料ガチャチケット",
    "願いの雫"
  ];

  const SECTIONS = [
    {
      id: "live",
      title: "【ライブ】",
      options: [
        { id: "casual", name: "カジュアル", note: "①〜⑦10回チアフルクリア / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 100, "開運だるま": 100, "和みの手毬": 100, "甘酒": 1, "想いのカケラ": 170 } },
        { id: "regular", name: "レギュラー", note: "①〜⑦15回チアフルクリア / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 150, "開運だるま": 150, "和みの手毬": 150, "甘酒": 2, "想いのカケラ": 270 } },
        { id: "unlimited", name: "アンリミテッド", note: "①〜⑦30回チアフルクリア / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 250, "開運だるま": 250, "和みの手毬": 250, "甘酒": 3, "想いのカケラ": 370 } }
      ]
    },
    {
      id: "music",
      title: "【楽曲】",
      options: [
        { id: "casual", name: "カジュアル", note: "①〜⑦10種類クリア（オートライブ⭕️） / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 100, "開運だるま": 100, "和みの手毬": 100, "甘酒": 1, "想いのカケラ": 170 } },
        { id: "regular", name: "レギュラー", note: "①〜⑦25種類クリア（オートライブ⭕️） / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 150, "開運だるま": 150, "和みの手毬": 150, "甘酒": 2, "想いのカケラ": 270 } },
        { id: "unlimited", name: "アンリミテッド", note: "①〜⑦50種類クリア（オートライブ⭕️） / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 250, "開運だるま": 250, "和みの手毬": 250, "甘酒": 3, "想いのカケラ": 370 } }
      ]
    },
    {
      id: "live_bonus",
      title: "【ライブボーナス】",
      options: [
        { id: "casual", name: "カジュアル", note: "①〜⑦ライボ累計50消費 / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 100, "開運だるま": 100, "和みの手毬": 100, "甘酒": 1, "想いのカケラ": 170 } },
        { id: "regular", name: "レギュラー", note: "①〜⑦ライボ累計100消費 / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 150, "開運だるま": 150, "和みの手毬": 150, "甘酒": 2, "想いのカケラ": 270 } },
        { id: "unlimited", name: "アンリミテッド", note: "①〜⑦ライボ累計300消費 / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 250, "開運だるま": 250, "和みの手毬": 250, "甘酒": 3, "想いのカケラ": 370 } }
      ]
    },
    {
      id: "event",
      title: "【イベント】",
      options: [
        { id: "casual", name: "カジュアル", note: "①〜⑦イベントP累計100万（1/9 20:59まで） / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 100, "開運だるま": 100, "和みの手毬": 100, "甘酒": 1, "想いのカケラ": 170 } },
        { id: "regular", name: "レギュラー", note: "①〜⑦イベントP累計200万（1/9 20:59まで） / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 150, "開運だるま": 150, "和みの手毬": 150, "甘酒": 2, "想いのカケラ": 270 } },
        { id: "unlimited", name: "アンリミテッド", note: "①〜⑦イベントP累計300万（1/9 20:59まで） / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 250, "開運だるま": 250, "和みの手毬": 250, "甘酒": 3, "想いのカケラ": 370 } }
      ]
    },
    {
      id: "gacha_shop",
      title: "【ガチャ・ショップ】",
      options: [
        { id: "standard", name: "スタンダード", note: "①〜⑦ガチャ累計50回 / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 250, "開運だるま": 250, "和みの手毬": 250, "お正月無料ガチャチケ": 10, "願いの雫": 1, "想いのカケラ": 70 } },
        { id: "gold", name: "ゴールド", note: "ガチャ累計100回・ブル50回・福袋1種・パス、⑤～⑦ガチャ購入 / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 500, "開運だるま": 500, "和みの手毬": 500, "クリスタル": 1000, "[2027新春]お正月無料ガチャチケット": 20, "願いの雫": 2, "想いのカケラ": 70 } },
        { id: "diamond", name: "ダイヤモンド", note: "ガチャ累計200回・ブル100回・福袋2種・パス、⑤～⑦ガチャ購入 / ⑧全ミッションクリア", rewards: { "縁結びの招き猫": 750, "開運だるま": 750, "和みの手毬": 750, "クリスタル": 2000, "[2027新春]お正月無料ガチャチケット": 30, "願いの雫": 3, "想いのカケラ": 70 } }
      ]
    }
  ];

  const EXCHANGE_ITEMS = [
    {
      id: "unit_fukubukuro_vs",
      name: "ユニット福袋セット（VS）",
      limitText: "上限：1回",
      max: 1,
      note: "中身：ユニット想いの純結晶×1 / メモリア×2ずつ / ライボ回復×3",
      cost: { "縁結びの招き猫": 1000, "開運だるま": 1000, "和みの手毬": 1000 }
    },
    {
      id: "unit_fukubukuro_ln",
      name: "ユニット福袋セット（レオニ）",
      limitText: "上限：1回",
      max: 1,
      note: "中身：ユニット想いの純結晶×1 / メモリア×2ずつ / ライボ回復×3",
      cost: { "縁結びの招き猫": 1000, "開運だるま": 1000, "和みの手毬": 1000 }
    },
    {
      id: "unit_fukubukuro_mmj",
      name: "ユニット福袋セット（モモジャン）",
      limitText: "上限：1回",
      max: 1,
      note: "中身：ユニット想いの純結晶×1 / メモリア×2ずつ / ライボ回復×3",
      cost: { "縁結びの招き猫": 1000, "開運だるま": 1000, "和みの手毬": 1000 }
    },
    {
      id: "unit_fukubukuro_vbs",
      name: "ユニット福袋セット（ビビバス）",
      limitText: "上限：1回",
      max: 1,
      note: "中身：ユニット想いの純結晶×1 / メモリア×2ずつ / ライボ回復×3",
      cost: { "縁結びの招き猫": 1000, "開運だるま": 1000, "和みの手毬": 1000 }
    },
    {
      id: "unit_fukubukuro_wxs",
      name: "ユニット福袋セット（ワンダショ）",
      limitText: "上限：1回",
      max: 1,
      note: "中身：ユニット想いの純結晶×1 / メモリア×2ずつ / ライボ回復×3",
      cost: { "縁結びの招き猫": 1000, "開運だるま": 1000, "和みの手毬": 1000 }
    },
    {
      id: "unit_fukubukuro_25",
      name: "ユニット福袋セット（ニーゴ）",
      limitText: "上限：1回",
      max: 1,
      note: "中身：ユニット想いの純結晶×1 / メモリア×2ずつ / ライボ回復×3",
      cost: { "縁結びの招き猫": 1000, "開運だるま": 1000, "和みの手毬": 1000 }
    },
    {
      id: "vocal_ticket",
      name: "ボーカルカード交換チケット×1",
      limitText: "上限：2回",
      max: 2,
      cost: { "縁結びの招き猫": 100, "開運だるま": 100, "和みの手毬": 100 }
    },
    {
      id: "wish_drop",
      name: "願いの雫×1",
      limitText: "上限：3回",
      max: 3,
      cost: { "縁結びの招き猫": 150 }
    },
    {
      id: "mystery_seed",
      name: "ふしぎな種×10",
      limitText: "上限：3回",
      max: 3,
      cost: { "開運だるま": 150 }
    },
    {
      id: "skill_score",
      name: "スキルアップ用スコア（上級）×1",
      limitText: "上限：3回",
      max: 3,
      cost: { "和みの手毬": 150 }
    },
    {
      id: "practice_score",
      name: "練習用スコア（上級）×5",
      limitText: "上限：5回",
      max: 5,
      cost: { "縁結びの招き猫": 50 }
    },
    {
      id: "crystal",
      name: "クリスタル×100",
      limitText: "上限：5回",
      max: 5,
      cost: { "開運だるま": 50 }
    },
    {
      id: "virtual_coin",
      name: "バーチャルコイン×200",
      limitText: "上限：5回",
      max: 5,
      cost: { "和みの手毬": 50 }
    },
    {
      id: "miracle_gem",
      name: "ミラクルジェム×50",
      limitText: "上限：5回",
      max: 5,
      cost: { "縁結びの招き猫": 70 }
    },
    {
      id: "rainbow_memoria",
      name: "七色のメモリア×1",
      limitText: "上限：5回",
      max: 5,
      cost: { "開運だるま": 70 }
    },
    {
      id: "stone_machine",
      name: "石掘りマシン×1",
      limitText: "上限：3回",
      max: 3,
      cost: { "縁結びの招き猫": 50 }
    },
    {
      id: "chainsaw",
      name: "チェーンソー×1",
      limitText: "上限：3回",
      max: 3,
      cost: { "開運だるま": 50 }
    },
    {
      id: "lbo_drink",
      name: "ライブボーナスドリンク（大）×1",
      limitText: "上限：10回",
      max: 10,
      cost: { "和みの手毬": 50 }
    },
    {
      id: "coin_cat",
      name: "コイン×1（招き猫で交換）",
      limitText: "制限なし",
      max: null,
      cost: { "縁結びの招き猫": 1 }
    },
    {
      id: "coin_daruma",
      name: "コイン×1（だるまで交換）",
      limitText: "制限なし",
      max: null,
      cost: { "開運だるま": 1 }
    },
    {
      id: "coin_temari",
      name: "コイン×1（手毬で交換）",
      limitText: "制限なし",
      max: null,
      cost: { "和みの手毬": 1 }
    },
    {
      id: "cat_from_mallet",
      name: "縁結びの招き猫×1（小槌から交換）",
      limitText: "制限なし",
      max: null,
      cost: { "万福の小槌": 1 }
    },
    {
      id: "daruma_from_mallet",
      name: "開運だるま×1（小槌から交換）",
      limitText: "制限なし",
      max: null,
      cost: { "万福の小槌": 1 }
    },
    {
      id: "temari_from_mallet",
      name: "和みの手毬×1（小槌から交換）",
      limitText: "制限なし",
      max: null,
      cost: { "万福の小槌": 1 }
    }
  ];

  function defaultState() {
    return {
      stamps: {},
      extras: {
        login: true,
        exchange: true,
        bullCount: 0,
        selectList: false,
        premiumPresent: false,
        happinessPackage: false,
        gatherCat: 0,
        gatherDaruma: 0,
        gatherTemari: 0
      },
      exchangeCounts: {},
      convertMallet: true
    };
  }

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!parsed) return defaultState();
      const base = defaultState();
      return {
        stamps: parsed.stamps || {},
        extras: { ...base.extras, ...(parsed.extras || {}) },
        exchangeCounts: parsed.exchangeCounts || {},
        convertMallet: parsed.convertMallet !== undefined ? Boolean(parsed.convertMallet) : true
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  let state = loadState();

  function addReward(map, item, qty) {
    if (!qty) return;
    map[item] = (map[item] || 0) + qty;
  }

  function calcTotals() {
    const stampTotals = {};
    const grandTotals = {};
    let selectedCount = 0;

    for (const sec of SECTIONS) {
      const optId = state.stamps[sec.id];
      if (!optId) continue;
      const opt = sec.options.find(o => o.id === optId);
      if (!opt) continue;
      selectedCount++;
      for (const [item, qty] of Object.entries(opt.rewards)) {
        addReward(stampTotals, item, qty);
        addReward(grandTotals, item, qty);
      }
    }

    const ex = state.extras;
    if (ex.login) addReward(grandTotals, "縁結びの招き猫", 500);
    if (ex.exchange) {
      addReward(grandTotals, "開運だるま", 500);
      addReward(grandTotals, "和みの手毬", 500);
    }
    if (ex.bullCount > 0) addReward(grandTotals, "万福の小槌", ex.bullCount * 750);
    if (ex.selectList) addReward(grandTotals, "万福の小槌", 1000);
    if (ex.premiumPresent) addReward(grandTotals, "万福の小槌", 1000);
    if (ex.happinessPackage) addReward(grandTotals, "万福の小槌", 1000);
    if (ex.gatherCat > 0) addReward(grandTotals, "縁結びの招き猫", Number(ex.gatherCat) || 0);
    if (ex.gatherDaruma > 0) addReward(grandTotals, "開運だるま", Number(ex.gatherDaruma) || 0);
    if (ex.gatherTemari > 0) addReward(grandTotals, "和みの手毬", Number(ex.gatherTemari) || 0);

    return { stampTotals, grandTotals, selectedCount };
  }

  function calcExchange(grandTotals) {
    const cost = {
      "縁結びの招き猫": 0,
      "開運だるま": 0,
      "和みの手毬": 0,
      "万福の小槌": 0
    };

    for (const item of EXCHANGE_ITEMS) {
      const raw = Number(state.exchangeCounts[item.id]) || 0;
      const count = item.max !== null ? Math.min(Math.max(0, raw), item.max) : Math.max(0, raw);
      for (const [mat, unitCost] of Object.entries(item.cost)) {
        cost[mat] = (cost[mat] || 0) + count * unitCost;
      }
    }

    const mats = ["縁結びの招き猫", "開運だるま", "和みの手毬"];
    const owned = {
      "縁結びの招き猫": grandTotals["縁結びの招き猫"] || 0,
      "開運だるま": grandTotals["開運だるま"] || 0,
      "和みの手毬": grandTotals["和みの手毬"] || 0,
      "万福の小槌": grandTotals["万福の小槌"] || 0
    };

    let malletLeft = Math.max(0, owned["万福の小槌"] - cost["万福の小槌"]);
    const converted = { "縁結びの招き猫": 0, "開運だるま": 0, "和みの手毬": 0 };
    const remain = {};

    for (const mat of mats) {
      let diff = owned[mat] - cost[mat];
      if (state.convertMallet && diff < 0 && malletLeft > 0) {
        const useMallet = Math.min(-diff, malletLeft);
        malletLeft -= useMallet;
        converted[mat] = useMallet;
        diff += useMallet;
      }
      remain[mat] = diff;
    }
    remain["万福の小槌"] = owned["万福の小槌"] - cost["万福の小槌"] - (converted["縁結びの招き猫"] + converted["開運だるま"] + converted["和みの手毬"]);

    return { cost, owned, remain, converted };
  }

  function updateExchangeCardHighlights() {
    const cards = document.querySelectorAll(".ny-exchange-item, .exchange-card, .exchange-item");

    cards.forEach((card) => {
      const checkbox = card.querySelector('input[type="checkbox"]');
      const numberInput = card.querySelector('input[type="number"]');

      const isChecked = Boolean(checkbox && checkbox.checked);
      const count = numberInput ? Number(numberInput.value) : 0;
      const isActive = isChecked || (!Number.isNaN(count) && count > 0);

      card.classList.toggle("is-selected", isActive);
    });
  }

  function renderGrid(el, map, isGrand) {
    el.innerHTML = "";
    const keys = [
      ...ITEM_ORDER.filter(k => k in map),
      ...Object.keys(map).filter(k => !ITEM_ORDER.includes(k))
    ];
    if (keys.length === 0) {
      el.innerHTML = `<div class="ny-total-item${isGrand ? " is-grand" : ""}"><div class="name">まだ獲得なし</div><div class="val">0</div></div>`;
      return;
    }
    for (const key of keys) {
      const div = document.createElement("div");
      div.className = `ny-total-item${isGrand ? " is-grand" : ""}`;
      div.innerHTML = `<div class="name">${key}</div><div class="val">${map[key].toLocaleString()}</div>`;
      el.appendChild(div);
    }
  }

  function renderExchange(grandTotals) {
    const summaryEl = document.getElementById("exchange-summary");
    const listEl = document.getElementById("exchange-list");
    if (!summaryEl || !listEl) return;

    const { cost, owned, remain, converted } = calcExchange(grandTotals);
    const keys = ["縁結びの招き猫", "開運だるま", "和みの手毬", "万福の小槌"];

    summaryEl.innerHTML = keys.map(k => {
      const isShort = remain[k] < 0;
      const convNote = converted[k] ? `（小槌補填+${converted[k].toLocaleString()}）` : "";
      const remLabel = remain[k] < 0 ? `不足 ${Math.abs(remain[k]).toLocaleString()}` : `残 ${remain[k].toLocaleString()}`;
      return `
        <div class="ny-exchange-stat${isShort ? " is-shortage" : ""}">
          <div class="name">${k}</div>
          <div class="detail">所持 ${owned[k].toLocaleString()} / 消費 ${cost[k].toLocaleString()}${convNote}</div>
          <div class="remain">${remLabel}</div>
        </div>
      `;
    }).join("");

    listEl.innerHTML = EXCHANGE_ITEMS.map(item => {
      const val = Math.max(0, Number(state.exchangeCounts[item.id]) || 0);
      const costText = Object.entries(item.cost).map(([m, n]) => `${m}×${n}`).join(" / ");
      const isCheckbox = item.max === 1;
      const isSelected = val >= 1;

      const ctrlHtml = isCheckbox
        ? `
          <label class="ny-check-row" for="ex-cnt-${item.id}">
            <input type="checkbox" id="ex-cnt-${item.id}" ${val >= 1 ? "checked" : ""} />
            交換する（1回）
          </label>
        `
        : `
          <label for="ex-cnt-${item.id}">交換回数</label>
          <input type="number" id="ex-cnt-${item.id}" min="0"${item.max !== null ? ` max="${item.max}"` : ""} value="${val}" />
        `;

      return `
        <div class="ny-exchange-item${isSelected ? " is-selected" : ""}">
          <div>
            <div class="ny-exchange-item-title">${item.name}</div>
            <div class="ny-exchange-item-meta">${item.limitText}</div>
            <div class="ny-exchange-item-cost">必要：${costText}</div>
            ${item.note ? `<div class="ny-exchange-item-meta">${item.note}</div>` : ""}
          </div>
          <div class="ny-exchange-item-ctrl">${ctrlHtml}</div>
        </div>
      `;
    }).join("");

    for (const item of EXCHANGE_ITEMS) {
      const el = document.getElementById(`ex-cnt-${item.id}`);
      if (!el) continue;

      if (item.max === 1) {
        el.addEventListener("change", e => {
          state.exchangeCounts[item.id] = e.target.checked ? 1 : 0;
          saveState();
          const { grandTotals: latest } = calcTotals();
          renderExchange(latest);
        });
      } else {
        el.addEventListener("input", e => {
          let num = Math.max(0, Number(e.target.value) || 0);
          if (item.max !== null && num > item.max) {
            num = item.max;
            e.target.value = String(num);
          }
          state.exchangeCounts[item.id] = num;
          saveState();
          const { grandTotals: latest } = calcTotals();
          renderExchange(latest);
        });
      }
    }

    updateExchangeCardHighlights();
  }

  function renderTotals() {
    const { stampTotals, grandTotals, selectedCount } = calcTotals();
    document.getElementById("selected-count").textContent = `スタンプ選択中: ${selectedCount} / ${SECTIONS.length} 編`;
    renderGrid(document.getElementById("grand-totals-grid"), grandTotals, true);
    renderGrid(document.getElementById("stamp-totals-grid"), stampTotals, false);
    renderExchange(grandTotals);
  }

  function renderExtras() {
    const ex = state.extras;
    const root = document.getElementById("extras-root");
    root.innerHTML = `
      <div class="ny-extra-card">
        <label class="ny-check-row"><input type="checkbox" id="ex-login" ${ex.login ? "checked" : ""}> ① ログインキャンペーン</label>
        <div class="ny-extra-meta">2026/12/31 12:00 〜 2027/1/13 3:59</div>
        <div class="ny-extra-reward">縁結びの招き猫 ×500（最大）</div>
      </div>
      <div class="ny-extra-card">
        <label class="ny-check-row"><input type="checkbox" id="ex-exchange" ${ex.exchange ? "checked" : ""}> ③ 正月イベント交換所</label>
        <div class="ny-extra-meta">2026/12/31 15:00 〜 2027/1/19 20:59</div>
        <div class="ny-extra-reward">開運だるま ×500 / 和みの手毬 ×500（最大）</div>
      </div>
      <div class="ny-extra-card">
        <div style="font-weight:700;font-size:14px;color:#1d496b;">④ ブルガチャ</div>
        <div class="ny-extra-meta" style="margin-left:0;">ボーナス50・100で各750 ※ゴールド枠は獲得不可</div>
        <div class="ny-input-row">
          <span>達成回数（万福の小槌×750）</span>
          <select id="ex-bull">
            <option value="0" ${ex.bullCount == 0 ? "selected" : ""}>0回 (0)</option>
            <option value="1" ${ex.bullCount == 1 ? "selected" : ""}>1回 (750)</option>
            <option value="2" ${ex.bullCount == 2 ? "selected" : ""}>2回 (1,500)</option>
          </select>
        </div>
      </div>
      <div class="ny-extra-card">
        <label class="ny-check-row"><input type="checkbox" id="ex-select" ${ex.selectList ? "checked" : ""}> ⑤ 1/2セレクトリストガチャ</label>
        <div class="ny-extra-meta">2026/12/31 12:00 〜 2027/1/11 11:59</div>
        <div class="ny-extra-reward">万福の小槌 ×1,000</div>
      </div>
      <div class="ny-extra-card">
        <label class="ny-check-row"><input type="checkbox" id="ex-present" ${ex.premiumPresent ? "checked" : ""}> ⑥ プレミアムプレゼントガチャ</label>
        <div class="ny-extra-meta">2026/12/31 12:00 〜 2027/1/11 11:59</div>
        <div class="ny-extra-reward">万福の小槌 ×1,000</div>
      </div>
      <div class="ny-extra-card">
        <label class="ny-check-row"><input type="checkbox" id="ex-happy" ${ex.happinessPackage ? "checked" : ""}> ⑦ ハピネスパッケージガチャ</label>
        <div class="ny-extra-meta">2026/12/31 12:00 〜 2027/1/11 11:59</div>
        <div class="ny-extra-reward">万福の小槌 ×1,000</div>
      </div>
      <div class="ny-extra-card" style="grid-column: 1 / -1;">
        <div style="font-weight:700;font-size:14px;color:#1d496b;">⑧ マイセカイ 採取エリア（木・岩・鉱石）</div>
        <div class="ny-extra-meta" style="margin-left:0;">2026/12/31 17:00 〜 2027/1/11 4:59 / 採取で得た数を入力</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;">
          <div class="ny-input-row"><span>縁結びの招き猫</span><input type="number" min="0" id="ex-g-cat" value="${ex.gatherCat}"></div>
          <div class="ny-input-row"><span>開運だるま</span><input type="number" min="0" id="ex-g-daruma" value="${ex.gatherDaruma}"></div>
          <div class="ny-input-row"><span>和みの手毬</span><input type="number" min="0" id="ex-g-temari" value="${ex.gatherTemari}"></div>
        </div>
      </div>
    `;

    const bindCheck = (id, key) => {
      document.getElementById(id).addEventListener("change", e => {
        state.extras[key] = e.target.checked;
        saveState();
        renderTotals();
      });
    };
    bindCheck("ex-login", "login");
    bindCheck("ex-exchange", "exchange");
    bindCheck("ex-select", "selectList");
    bindCheck("ex-present", "premiumPresent");
    bindCheck("ex-happy", "happinessPackage");

    document.getElementById("ex-bull").addEventListener("change", e => {
      state.extras.bullCount = Number(e.target.value) || 0;
      saveState();
      renderTotals();
    });

    const bindNum = (id, key) => {
      document.getElementById(id).addEventListener("input", e => {
        state.extras[key] = Math.max(0, Number(e.target.value) || 0);
        saveState();
        renderTotals();
      });
    };
    bindNum("ex-g-cat", "gatherCat");
    bindNum("ex-g-daruma", "gatherDaruma");
    bindNum("ex-g-temari", "gatherTemari");
  }

  function renderSections() {
    const root = document.getElementById("sections-root");
    root.innerHTML = "";

    for (const sec of SECTIONS) {
      const card = document.createElement("section");
      card.className = "ny-section-card";

      const head = document.createElement("div");
      head.className = "ny-section-head";
      head.innerHTML = `<h2>${sec.title}</h2><span class="ny-limit">選択上限: 各1枚</span>`;
      card.appendChild(head);

      const choices = document.createElement("div");
      choices.className = "ny-choices";

      for (const opt of sec.options) {
        const isActive = state.stamps[sec.id] === opt.id;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `ny-choice-btn${isActive ? " active" : ""}`;
        btn.setAttribute("aria-pressed", String(isActive));

        const itemsHtml = Object.entries(opt.rewards)
          .map(([k, v]) => `<li>${k} ×${v}</li>`)
          .join("");

        btn.innerHTML = `
          <div class="ny-choice-title">${opt.name} ${isActive ? "✓" : ""}</div>
          <div class="ny-choice-note">${opt.note}</div>
          <ul class="ny-reward-list">${itemsHtml}</ul>
        `;

        btn.addEventListener("click", () => {
          if (state.stamps[sec.id] === opt.id) {
            delete state.stamps[sec.id];
          } else {
            state.stamps[sec.id] = opt.id;
          }
          saveState();
          renderTotals();
          renderSections();
        });

        choices.appendChild(btn);
      }

      card.appendChild(choices);
      root.appendChild(card);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const convertCheckbox = document.getElementById("ex-convert-mallet");
    if (convertCheckbox) {
      convertCheckbox.checked = state.convertMallet;
      convertCheckbox.addEventListener("change", e => {
        state.convertMallet = e.target.checked;
        saveState();
        renderTotals();
      });
    }

    const resetBtn = document.getElementById("reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state = defaultState();
        saveState();
        if (convertCheckbox) convertCheckbox.checked = state.convertMallet;
        renderTotals();
        renderExtras();
        renderSections();
      });
    }

    renderTotals();
    renderExtras();
    renderSections();
  });
})();