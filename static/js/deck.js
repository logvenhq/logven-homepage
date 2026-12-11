// The sales deck (/deck/): turns the list of slides into a deck. Nothing on the page but the deck:
// click, arrows or swipes move it, O shows every slide, F presents full screen, print saves a PDF. Each
// time a slide comes in, its title's words fade in, its drawings draw and its numbers count up.
(() => {
  const deck = document.querySelector("[data-deck]");
  if (!deck) return;

  const root = document.documentElement;
  const stage = deck.querySelector("[data-stage]");
  const slides = [...deck.querySelectorAll(".slide")];
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const total = slides.length;
  let current = -1;

  root.classList.add("js-deck");

  // Titles: one span per word, each a little later than the last. A <strong> keeps its words
  // together, and its pencil underline draws once its last word is in.
  slides.forEach((slide) => {
    slide.querySelectorAll("[data-words]").forEach((title) => {
      let i = 0;
      const delay = () => `${(0.15 + i++ * 0.055).toFixed(2)}s`;
      const split = (text) =>
        text
          .split(/(\s+)/)
          .map((w) => (w.trim() ? `<span class="word" style="animation-delay:${delay()}">${w}</span>` : w))
          .join("");
      title.setAttribute("aria-label", title.textContent.trim());
      title.innerHTML = [...title.childNodes]
        .map((node) => {
          if (node.nodeType === Node.TEXT_NODE) return split(node.textContent);
          const inner = split(node.textContent);
          return `<${node.localName} style="--u:${(0.35 + i * 0.055).toFixed(2)}s">${inner}</${node.localName}>`;
        })
        .join("");
      [...title.children].forEach((child) => child.setAttribute("aria-hidden", "true"));
    });
  });

  // Numbers count up from zero, easing out, in the same format they're written in.
  const counters = new Map();
  const countUp = (slide) => {
    slide.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const format = (n) => Math.round(n).toLocaleString("en-GB");
      cancelAnimationFrame(counters.get(el));
      if (still.matches) {
        el.textContent = format(target);
        return;
      }
      const delay = parseFloat(getComputedStyle(el.closest("[style*='--d']") ?? el).getPropertyValue("--d")) || 0.6;
      const start = performance.now() + delay * 1000;
      const length = 1400;
      el.textContent = format(0);
      const step = (now) => {
        const t = Math.min(Math.max((now - start) / length, 0), 1);
        el.textContent = format(target * (1 - Math.pow(1 - t, 3)));
        if (t < 1) counters.set(el, requestAnimationFrame(step));
      };
      counters.set(el, requestAnimationFrame(step));
    });
  };

  const pauseDrawings = (slide, play) =>
    slide.querySelectorAll("svg").forEach((svg) => {
      if (typeof svg.pauseAnimations !== "function") return;
      play && !still.matches ? svg.unpauseAnimations() : svg.pauseAnimations();
    });

  // Going forward the old slide fades out over the new one; going back the previous slide fades
  // in over the old one, which waits underneath.
  let settle;
  const turnClasses = ["is-leaving", "is-returning", "is-sinking"];
  function turn(from, to) {
    clearTimeout(settle);
    slides.forEach((s) => s.classList.remove(...turnClasses));
    if (from < 0 || from === to || isOverview()) return;
    if (to > from) slides[from].classList.add("is-leaving");
    else {
      slides[to].classList.add("is-returning");
      slides[from].classList.add("is-sinking");
    }
    settle = setTimeout(() => slides.forEach((s) => s.classList.remove(...turnClasses)), 850);
  }

  function go(target, { replay = true } = {}) {
    target = Math.max(0, Math.min(total - 1, target));
    if (target === current && !replay) return;
    const was = current;
    current = target;
    turn(was, current);

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-past", i < current);
      slide.classList.toggle("is-active", i === current);
      slide.setAttribute("aria-hidden", i === current || isOverview() ? "false" : "true");
      slide.inert = i !== current && !isOverview();
      if (i !== current) {
        slide.classList.remove("is-play");
        pauseDrawings(slide, false);
      }
    });

    const slide = slides[current];
    if (!isOverview() && deck.classList.contains("is-ready")) {
      // Restart its entrance: drop the class, force a reflow, add it back.
      slide.classList.remove("is-play");
      void slide.offsetWidth;
      slide.classList.add("is-play");
      countUp(slide);
      pauseDrawings(slide, true);
    }

    if (was !== current) history.replaceState(null, "", current ? `#${current + 1}` : location.pathname);
  }

  // Overview: every slide in a grid. View transitions morph each slide between its two places.
  const isOverview = () => deck.classList.contains("is-overview");
  // Names only for the length of the morph, so they cost nothing the rest of the time.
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

  // Clicking the slide moves on; in the overview it opens that slide. Links still work.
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

  // Full screen and print.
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

  // Swipes on touch screens.
  let touch = null;
  stage.addEventListener("touchstart", (e) => (touch = e.touches[0]), { passive: true });
  stage.addEventListener(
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

  // Start where the address says (#4), else on the cover.
  const fromHash = () => (parseInt(location.hash.slice(1), 10) || 1) - 1;
  window.addEventListener("hashchange", () => go(fromHash(), { replay: false }));
  go(fromHash());

  // Show the deck once the cover photo is decoded and a frame has painted, then play the slide.
  const cover = deck.querySelector(".cover__img");
  const ready = () =>
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        deck.classList.add("is-ready");
        go(current);
      }),
    );
  (cover?.decode ? cover.decode() : Promise.resolve()).then(ready, ready);
})();
