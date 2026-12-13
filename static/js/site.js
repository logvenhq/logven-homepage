// The site's small behaviours. The page works without any of them: menus fall back to links, and
// revealed content is only hidden once this script has marked the page.
(() => {
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The header frosts once the page scrolls.
  const mark = () => root.classList.toggle("is-scrolled", window.scrollY > 4);
  window.addEventListener("scroll", mark, { passive: true });
  mark();

  // Hero: the title's words fade in one after another.
  const title = document.querySelector("[data-words]");
  if (title && !still) {
    title.setAttribute("aria-label", title.textContent.trim());
    let i = 0;
    const split = (text) =>
      text
        .split(/(\s+)/)
        .map((w) => (w.trim() ? `<span class="word" style="animation-delay:${(i++ * 0.06).toFixed(2)}s">${w}</span>` : w))
        .join("");
    // A <strong> keeps its words together; its underline appears with its last word.
    title.innerHTML = [...title.childNodes]
      .map((node) => {
        if (node.nodeType === Node.TEXT_NODE) return split(node.textContent);
        const inner = split(node.textContent);
        return `<${node.localName} style="--d:${((i - 1) * 0.06).toFixed(2)}s">${inner}</${node.localName}>`;
      })
      .join("");
    [...title.children].forEach((child) => child.setAttribute("aria-hidden", "true"));
    root.classList.add("js-words");
  }

  // Header menus: one panel that resizes and slides to the open pane, like attio.com.
  const head = document.querySelector("[data-head]");
  const panel = head?.querySelector("[data-menu-panel]");
  if (head && panel) {
    const bar = head.querySelector(".s-head__bar");
    const panes = [...panel.querySelectorAll("[data-pane]")];
    const triggers = [...head.querySelectorAll("[data-menu]")];
    const hover = window.matchMedia("(hover: hover)").matches;
    let current = null;
    let timer;

    triggers.forEach((t) => {
      t.setAttribute("role", "button");
      t.setAttribute("aria-haspopup", "true");
      t.setAttribute("aria-expanded", "false");
    });

    const open = (trigger) => {
      clearTimeout(timer);
      const pane = panel.querySelector(`[data-pane="${trigger.dataset.menu}"]`);
      if (pane === current) return;
      const index = panes.indexOf(pane);
      panes.forEach((p, i) => {
        p.style.setProperty("--from", i < index ? -1 : 1);
        p.classList.toggle("is-active", p === pane);
      });
      const box = bar.getBoundingClientRect();
      const at = trigger.getBoundingClientRect();
      const x = Math.max(0, Math.min(at.left - box.left - 12, box.width - pane.offsetWidth));
      panel.classList.toggle("is-snap", !current);
      panel.style.setProperty("--menu-w", `${pane.offsetWidth}px`);
      panel.style.setProperty("--menu-h", `${pane.offsetHeight}px`);
      panel.style.setProperty("--menu-x", `${x}px`);
      panel.classList.add("is-open");
      head.classList.add("is-open");
      triggers.forEach((t) => t.setAttribute("aria-expanded", String(t === trigger)));
      current = pane;
    };

    const close = () => {
      clearTimeout(timer);
      panel.classList.remove("is-open");
      head.classList.remove("is-open");
      triggers.forEach((t) => t.setAttribute("aria-expanded", "false"));
      panes.forEach((p) => p.classList.remove("is-active"));
      current = null;
    };

    const later = () => {
      clearTimeout(timer);
      timer = setTimeout(close, 160);
    };

    triggers.forEach((t) => {
      if (hover) t.addEventListener("pointerenter", () => open(t));
      t.addEventListener("click", (e) => {
        e.preventDefault();
        if (t.getAttribute("aria-expanded") === "true" && !hover) close();
        else open(t);
      });
      t.addEventListener("keydown", (e) => {
        if (e.key === " " || e.key === "ArrowDown") {
          e.preventDefault();
          open(t);
          panel.querySelector(".is-active a")?.focus();
        }
      });
    });

    // Links in the bar that aren't menus close it as the pointer arrives.
    head.querySelectorAll(".s-head__nav > a:not([data-menu]), .s-head__end > a").forEach((a) => {
      if (hover) a.addEventListener("pointerenter", later);
    });
    if (hover) {
      bar.addEventListener("pointerleave", later);
      panel.addEventListener("pointerenter", () => clearTimeout(timer));
    }
    panel.addEventListener("click", (e) => e.target.closest("a") && close());
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !current) return;
      const t = triggers.find((t) => t.getAttribute("aria-expanded") === "true");
      close();
      t?.focus();
    });
    document.addEventListener("pointerdown", (e) => current && !bar.contains(e.target) && close());
    head.addEventListener("focusout", (e) => current && !bar.contains(e.relatedTarget) && close());
    window.addEventListener("resize", close);

    // Phones: the burger opens a sheet with every link.
    const burger = head.querySelector("[data-burger]");
    const sheet = head.querySelector("[data-sheet]");
    const setSheet = (on) => {
      burger.setAttribute("aria-expanded", String(on));
      sheet.hidden = !on;
      head.classList.toggle("is-open", on);
      root.style.overflow = on ? "hidden" : "";
    };
    burger?.addEventListener("click", () => setSheet(sheet.hidden));
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || sheet.hidden) return;
      setSheet(false);
      burger.focus();
    });
    sheet?.addEventListener("click", (e) => e.target.closest("a") && setSheet(false));
  }

  // Sections rise into place as they scroll in.
  const reveals = document.querySelectorAll("[data-reveal]");
  if (reveals.length && "IntersectionObserver" in window) {
    root.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    reveals.forEach((el) => io.observe(el));
  }

  // The stage's window tilts upright as it scrolls into view.
  const stages = document.querySelectorAll("[data-tilt]");
  if (stages.length && !still) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      stages.forEach((s) => {
        const top = s.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.75)));
        s.style.setProperty("--p", p.toFixed(3));
      });
    };
    const ask = () => {
      if (!ticking) requestAnimationFrame(update);
      ticking = true;
    };
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    update();
  }

  // Carousels: the beliefs strip and the roadmap page one card at a time.
  document.querySelectorAll("[data-carousel]").forEach((box) => {
    const track = box.querySelector("[data-track]");
    const prev = box.querySelector("[data-prev]");
    const next = box.querySelector("[data-next]");
    const gap = () => parseFloat(getComputedStyle(track).columnGap) || 24;
    const step = () => (track.querySelector("li")?.getBoundingClientRect().width ?? 300) + gap();
    const sync = () => {
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: still ? "auto" : "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: still ? "auto" : "smooth" }));
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  });
})();
