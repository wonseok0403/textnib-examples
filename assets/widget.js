// Shared by the preview and the single-file embed. Only the three sample prompts rotate.
window.renderTextNibWidget = function renderTextNibWidget(root, prompts, lang, offset, midnight) {
  root.lang = lang;
  root.classList.toggle("midnight", midnight);
  let timer;
  function update() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const day = now.getDate();
    // Count calendar dates, even on days with 23 or 25 hours.
    const date = new Date(Date.UTC(year, month, day + offset));
    const index = Math.floor(date.getTime() / 86400000);
    const stamp = root.querySelector("time");
    stamp.dateTime = date.toISOString().slice(0, 10);
    stamp.textContent = date.toLocaleDateString(lang, {
      month: "long",
      day: "numeric",
      weekday: "short",
      timeZone: "UTC",
    });
    root.querySelector("p").textContent =
      prompts[((index % prompts.length) + prompts.length) % prompts.length];
    clearTimeout(timer);
    timer = setTimeout(update, new Date(year, month, day + 1).getTime() - now.getTime() + 200);
  }
  const refresh = () => {
    if (!document.hidden) update();
  };
  document.addEventListener("visibilitychange", refresh);
  update();
  return () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
};
