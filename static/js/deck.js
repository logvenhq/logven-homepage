(() => {
  const deck = document.querySelector("[data-deck]");
  if (!deck) return;

  const root = document.documentElement;
  const slides = [...deck.querySelectorAll(".slide")];
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const total = slides.length;
  let current = -1;

  root.classList.add("js-deck");

  deck.querySelectorAll("[data-words]").forEach((title) => {
    let i = 0;
    const split = (text) =>
      text
        .split(/(\s+)/)
        .map((w) => (w.trim() ? `<span class="word" style="animation-delay:${(0.05 + i++ * 0.04).toFixed(2)}s">${w}</span>` : w))
        .join("");
    title.setAttribute("aria-label", title.textContent.trim());
    title.innerHTML = [...title.childNodes]
      .map((node) => (node.nodeType === Node.TEXT_NODE ? split(node.textContent) : `<${node.localName}>${split(node.textContent)}</${node.localName}>`))
      .join("");
    [...title.children].forEach((child) => child.setAttribute("aria-hidden", "true"));
  });

  const isOverview = () => deck.classList.contains("is-overview");

  function go(target, { replay = true } = {}) {
    target = Math.max(0, Math.min(total - 1, target));
    if (target === current && !replay) return;
    const was = current;
    current = target;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
      slide.setAttribute("aria-hidden", i === current || isOverview() ? "false" : "true");
      slide.inert = i !== current && !isOverview();
      if (i !== current) slide.classList.remove("is-play");
    });

    const slide = slides[current];
    if (!isOverview()) {
      slide.classList.remove("is-play");
      void slide.offsetWidth;
      slide.classList.add("is-play");
    }

    if (was !== current) history.replaceState(null, "", current ? `#${current + 1}` : location.pathname);
  }

  const morph = (change) => {
    if (!document.startViewTransition || still.matches) return change();
    slides.forEach((slide, i) => (slide.style.viewTransitionName = `slide-${i + 1}`));
    document
      .startViewTransition(change)
      .finished.finally(() => slides.forEach((slide) => (slide.style.viewTransitionName = "")));
  };

  function overview(on) {
    if (on === isOverview()) return;
    morph(() => {
      deck.classList.toggle("is-overview", on);
      slides.forEach((slide) => {
        slide.inert = on ? false : slide !== slides[current];
        slide.setAttribute("aria-hidden", on || slide === slides[current] ? "false" : "true");
        if (on) slide.classList.remove("is-play");
      });
      if (!on) go(current);
    });
    if (on) slides[current].scrollIntoView({ block: "center" });
    else window.scrollTo(0, 0);
  }

  slides.forEach((slide, i) =>
    slide.addEventListener("click", (event) => {
      if (isOverview()) {
        current = i;
        overview(false);
        return;
      }
      if (event.target.closest("a")) return;
      go(current + 1, { replay: false });
    }),
  );

  const fullscreen = () => document.fullscreenElement || document.webkitFullscreenElement;
  const present = () => {
    if (fullscreen()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (deck.requestFullscreen || deck.webkitRequestFullscreen)?.call(deck);
  };

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (isOverview() && (key === "Escape" || key === "o" || key === "O")) return overview(false);
    if (key === "o" || key === "O") return overview(true);
    if (key === "f" || key === "F") return present();
    if (isOverview()) return;
    const moves = {
      ArrowRight: 1, ArrowDown: 1, PageDown: 1, " ": 1, Enter: 1,
      ArrowLeft: -1, ArrowUp: -1, PageUp: -1, Backspace: -1,
    };
    if (key in moves) {
      if (event.target.closest?.("button, a") && (key === " " || key === "Enter")) return;
      event.preventDefault();
      go(current + (event.shiftKey && key === " " ? -1 : moves[key]), { replay: false });
    } else if (key === "Home") go(0, { replay: false });
    else if (key === "End") go(total - 1, { replay: false });
  });

  let touch = null;
  deck.addEventListener("touchstart", (e) => (touch = e.touches[0]), { passive: true });
  deck.addEventListener(
    "touchend",
    (e) => {
      if (!touch || isOverview()) return;
      const dx = e.changedTouches[0].clientX - touch.clientX;
      const dy = e.changedTouches[0].clientY - touch.clientY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(current + (dx < 0 ? 1 : -1), { replay: false });
      touch = null;
    },
    { passive: true },
  );

  const fromHash = () => (parseInt(location.hash.slice(1), 10) || 1) - 1;
  window.addEventListener("hashchange", () => go(fromHash(), { replay: false }));
  go(fromHash());
})();
