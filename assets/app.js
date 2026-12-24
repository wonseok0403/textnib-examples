(() => {
  const byId = (id) => document.getElementById(id);
  const fields = [...document.querySelectorAll("[data-ko]")].map((node) => [node, node.textContent]);
  const sections = ["journal", "quotes", "widget"];
  const choice = new URLSearchParams(location.search).get("lang");
  let ko = choice === "ko" || (choice !== "en" && navigator.language.startsWith("ko"));
  const lang = () => (ko ? "ko" : "en");
  const t = (en, kr) => (ko ? kr : en);
  const sample = () => window.textNibSamples[lang()];
  const counter = (i, list) =>
    `${String(i + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
  const storageKey = () => `textnib.example.v1.${lang()}.${calendar.value}.${question}`;
  const drafts = new Map();
  const calendar = byId("calendar");
  const now = new Date();
  calendar.value = calendar.max = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
  const entry = byId("entry");
  let question = 0,
    quote = 0,
    offset = 0,
    theme = 0;
  let saved = null;

  function reportJournal(message) {
    byId("journalStatus").textContent = message;
    byId("erase").hidden = !saved;
    byId("save").disabled = !entry.value.trim() || entry.value === saved;
  }

  function journal() {
    const prompts = sample().journal;
    const day = byId("date");
    day.dateTime = calendar.value;
    day.textContent = new Date(`${calendar.value}T12:00:00`).toLocaleDateString(lang(), {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    byId("question").textContent = prompts[question].text;
    byId("index").textContent = counter(question, prompts);
    try {
      saved = localStorage.getItem(storageKey());
    } catch {
      saved = null;
    }
    entry.value = drafts.get(storageKey()) ?? saved ?? "";
    reportJournal(
      drafts.has(storageKey())
        ? unsaved()
        : saved
          ? localNote()
          : t("Only saved on this device.", "저장하면 이 기기에만 남아요."),
    );
  }
  const unsaved = () => t("Unsaved changes", "아직 저장하지 않았어요.");
  const localNote = () => t("Saved on this device.", "이 기기에 저장했어요.");
  entry.addEventListener("input", () => {
    if (entry.value === (saved ?? "")) drafts.delete(storageKey());
    else drafts.set(storageKey(), entry.value);
    reportJournal(
      drafts.has(storageKey())
        ? unsaved()
        : saved
          ? localNote()
          : t("Only saved on this device.", "저장하면 이 기기에만 남아요."),
    );
  });
  byId("save").onclick = () => {
    try {
      localStorage.setItem(storageKey(), entry.value);
      drafts.delete(storageKey());
      saved = entry.value;
      reportJournal(localNote());
    } catch {
      reportJournal(
        t(
          "Storage unavailable. Copy your entry before leaving.",
          "저장할 수 없어요. 창을 닫기 전에 글을 복사해 주세요.",
        ),
      );
    }
  };
  const dialog = byId("confirm");
  byId("erase").onclick = () => {
    dialog.returnValue = "";
    dialog.showModal();
  };
  dialog.onclose = () => {
    if (dialog.returnValue !== "erase") return;
    try {
      localStorage.removeItem(storageKey());
      drafts.delete(storageKey());
      journal();
      reportJournal(t("Entry deleted.", "기록을 삭제했어요."));
    } catch {
      reportJournal(t("Could not delete this entry.", "삭제할 수 없어요."));
    }
  };
  calendar.onchange = () => {
    if (!calendar.value || !calendar.validity.valid) calendar.value = byId("date").dateTime;
    journal();
  };
  byId("next").onclick = () => {
    question = (question + 1) % sample().journal.length;
    journal();
  };

  function quotes() {
    const list = sample().quote;
    const { text, author } = list[quote];
    byId("position").textContent = counter(quote, list);
    byId("words").textContent = `“${text}”`;
    byId("author").textContent = `— ${author}`;
    byId("quoteStatus").textContent = "";
  }
  byId("nextQuote").onclick = () => {
    quote = (quote + 1) % sample().quote.length;
    quotes();
  };
  async function copy(value, node, status) {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = t("Copied", "복사했어요.");
    } catch {
      if (node instanceof HTMLTextAreaElement) node.select();
      else window.getSelection().selectAllChildren(node);
      status.textContent = t(
        "Text selected. Use your device’s Copy command.",
        "선택한 내용을 직접 복사해 주세요.",
      );
    }
  }
  byId("copyQuote").onclick = () =>
    copy(
      `${byId("words").textContent}\n${byId("author").textContent}`,
      byId("words").parentNode,
      byId("quoteStatus"),
    );

  let stopWidget;
  function widget() {
    const title = t("Daily question", "매일의 질문");
    const source = `embed.html?lang=${lang()}&theme=${theme ? "midnight" : "paper"}`;
    stopWidget?.();
    stopWidget = window.renderTextNibWidget(
      byId("card"),
      sample().journal.map((row) => row.text),
      lang(),
      offset,
      Boolean(theme),
    );
    byId("snippet").value =
      `<iframe src="${source.replaceAll("&", "&amp;")}" title="${title}" width="100%" height="320" sandbox="allow-scripts" style="border:0"></iframe>`;
    byId("widgetStatus").textContent = "";
    for (const [name, selected] of [
      ["days", offset],
      ["themes", theme],
    ]) {
      [...byId(name).children].forEach((btn, i) => {
        btn.setAttribute("aria-pressed", String(i === selected));
        btn.onclick = () => {
          if (name === "days") offset = i;
          else theme = i;
          widget();
        };
      });
    }
  }
  byId("copyWidget").onclick = () => copy(byId("snippet").value, byId("snippet"), byId("widgetStatus"));
  function route() {
    const id = location.hash.slice(1);
    const active = sections.includes(id) ? id : "journal";
    for (const section of sections) byId(`view-${section}`).hidden = section !== active;
    for (const a of byId("nav").children) {
      if (a.hash === `#${active}`) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    if (active === "widget") widget();
    else stopWidget?.();
    const guide = byId("guide");
    const slug =
      active === "journal" ? "catalog/journal" : active === "quotes" ? "catalog/quote" : "widgets";
    const creative = active === "journal" ? "catalog_a" : active === "quotes" ? "catalog_b" : "widget_a";
    guide.href = `https://textnib.com${ko ? "/ko" : ""}/${slug}?utm_source=github&utm_medium=referral&utm_campaign=tn_developers_${lang()}&utm_content=${creative}`;
    guide.textContent =
      active === "widget"
        ? t("Build a hosted widget ↗", "서비스용 위젯 만들기 ↗")
        : t("Try the API ↗", "API 체험하기 ↗");
    document.title = `TextNib • ${document.querySelector("[aria-current]").textContent}`;
  }
  function translate() {
    document.documentElement.lang = lang();
    for (const [node, en] of fields) node.textContent = t(en, node.dataset.ko);
    byId("language").textContent = t("한국어", "English");
    byId("language").lang = t("ko", "en");
    byId("nav").ariaLabel = t("Examples", "예제");
    calendar.ariaLabel = t("Journal date", "일기 날짜");
    entry.placeholder = t("Start with one detail…", "생각나는 장면을 한 줄로 적어 보세요.");
    journal();
    quotes();
    route();
  }
  byId("language").onclick = () => {
    ko = !ko;
    translate();
  };
  window.addEventListener("hashchange", route);
  translate();
})();
