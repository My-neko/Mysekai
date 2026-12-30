document.addEventListener("DOMContentLoaded", () => {

    // =====================
    // 要素取得
    // =====================

    const eventMode = document.getElementById("event-mode");
    const cheerfulTeam = document.getElementById("cheerful-team");

    const roundName = document.getElementById("round-name");
    const roundCount = document.getElementById("round-count");

    const memberCount = document.getElementById("member-count");

    const roomNumber = document.getElementById("room-number");

    const hostValue = document.getElementById("host-value");
    const memberValue = document.getElementById("member-value");

    const templateText = document.getElementById("template-text");

    const createButton = document.getElementById("create-button");

    const resultArea = document.getElementById("result-area");
    const resultText = document.getElementById("result-text");

    const copyButton = document.getElementById("copy-button");
    const xButton = document.getElementById("x-button");

    // =====================
    // モード別データ
    // =====================

    const ROUND_NAMES = {
        normal: [
            "🦐周回",
            "高速🦐周回",
            "ロスエン周回",
            "Sage周回",
            "ロスエンまたはSage周回",
            "ビバハピ周回",
            "おまかせ周回",
            "👗3DMV周回"
        ],
        cheerful: [
            "🎉 チアフル周回"
        ]
    };

    const DEFAULT_NORMAL_TEXT =
    `スタンプ他と同じ
    sf、難易度気にしません
    部屋主のおつさきにて解散
    立て直し→もう一回+おつさき

    #プロセカ募集 #プロセカ協力`;

        const DEFAULT_CHEERFUL_TEXT =
    `スタンプ他と同じ
    部屋主のおつさきにて解散
    立て直し→もう一回+おつさき

    #プロセカ募集  #プロセカ協力`;    
    function syncRoundNameOptions(mode) {
        if (!roundName) return;

        const list = ROUND_NAMES[mode] || ROUND_NAMES.normal;
        const prevValue = roundName.value;

        roundName.innerHTML = list
            .map((name) => `<option value="${name}">${name}</option>`)
            .join("");

        if (list.includes(prevValue)) {
            roundName.value = prevValue;
        }
    }

    function syncModeUI() {
        const mode = eventMode && eventMode.value === "cheerful" ? "cheerful" : "normal";
        const isCheerful = mode === "cheerful";

        document.querySelectorAll(".cheerful-only").forEach((el) => {
            el.style.display = isCheerful ? "" : "none";
        });

        syncRoundNameOptions(mode);

        if (templateText) {
            const current = templateText.value.trim();
            if (isCheerful && current === DEFAULT_NORMAL_TEXT.trim()) {
                templateText.value = DEFAULT_CHEERFUL_TEXT;
            } else if (!isCheerful && current === DEFAULT_CHEERFUL_TEXT.trim()) {
                templateText.value = DEFAULT_NORMAL_TEXT;
            }
        }
    }

    if (eventMode) {
        eventMode.addEventListener("change", syncModeUI);
    }
    syncModeUI();

    // =====================
    // 募集文を作成
    // =====================

    createButton.addEventListener("click", () => {
        const mode = eventMode && eventMode.value === "cheerful" ? "cheerful" : "normal";
        const name = roundName.value;
        const count = roundCount.value;
        const members = memberCount.value;
        const room = roomNumber.value || "未入力";
        const host = hostValue.value || "未入力";
        const member = memberValue.value || "未入力";
        const text = templateText.value;

        // 周回回数が入力されている場合だけ表示
        let roundTitle =
            mode === "cheerful" && !name.includes("チアフル")
                ? `【チアフル】${name}`
                : name;
        if (count) {
            roundTitle += ` ${count}`;
        }

        const extraLines = [];
        if (mode === "cheerful") {
            const team = cheerfulTeam ? cheerfulTeam.value.trim() : "";
            if (team) extraLines.push(`チーム：${team}`);
        }

        // =====================
        // 募集文
        // =====================

        const headerLines = [
            roundTitle,
            ...extraLines,
            `@  ${members}人`,
            `🔑 ${room}`,
            `主：${host}`,
            `募：${member}`
        ];

        const result = `${headerLines.join("\n")}\n\n${text}`;

        // 結果を表示
        resultText.value = result;
        resultArea.classList.add("show");

        // 結果までスクロール
        resultArea.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    // =====================
    // コピー
    // =====================

    copyButton.addEventListener("click", async () => {
        if (!resultText.value) {
            return;
        }

        try {
            await navigator.clipboard.writeText(resultText.value);
            copyButton.textContent = "✅ コピーしました！";
        } catch (error) {
            copyButton.textContent = "❌ コピーできませんでした";
        }

        setTimeout(() => {
            copyButton.textContent = "📋 コピー";
        }, 1500);
    });

    // =====================
    // Xへ送る
    // =====================
    xButton.addEventListener("click", () => {
        const result = resultText.value.trim();

        if (!result) {
            alert("先に募集文を作成してください。");
            return;
        }

        const url = new URL("https://twitter.com/intent/tweet");
        url.searchParams.set("text", result);

        console.log("Xを開くURL:", url.toString());

        window.open(url.toString(), "_blank");
    });
});