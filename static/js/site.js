// The site's small behaviours. The page works without any of them: menus fall back to links, and
// revealed content is only hidden once this script has marked the page.
(() => {
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // At the top of the page the header is clear; once the page scrolls it frosts.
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

  // Header, like apple.com's: hovering a menu drops its flyout under the bar; the backdrop grows to
  // its height, its lines fade down in turn, and the page blurs. Moving to another menu swaps the
  // flyout and resizes; leaving the header closes it. Phones: the button opens every link full
  // screen, and a menu opens as its own screen with a back button.
  const head = document.querySelector("[data-head]");
  if (head) {
    const triggers = [...head.querySelectorAll("[data-menu]")];
    const flies = [...head.querySelectorAll("[data-fly]")];
    const burger = head.querySelector("[data-burger]");
    const phone = window.matchMedia("(max-width: 833px)");
    const hover = window.matchMedia("(hover: hover)");
    let current = null;
    let timer;
    let settle;

    flies.forEach((fly) => fly.querySelectorAll(".gnav__head, .gnav__card, .gnav__soon, .gnav__more").forEach((el, i) => el.style.setProperty("--i", i)));
    head.querySelectorAll(".gnav__link").forEach((el, i) => el.style.setProperty("--i", i));
    triggers.forEach((t) => {
      t.setAttribute("role", "button");
      t.setAttribute("aria-haspopup", "true");
      t.setAttribute("aria-expanded", "false");
    });

    const show = (trigger) => {
      clearTimeout(timer);
      const fly = flies.find((f) => f.dataset.fly === trigger.dataset.menu);
      if (fly === current) return;
      const swap = current && !phone.matches && !still;
      flies.forEach((f) => f.classList.remove("is-enter-left", "is-enter-right", "is-exit-left", "is-exit-right"));
      if (swap) {
        // Like attio.com: moving right, the new menu enters from the right and the old exits left.
        const right = flies.indexOf(fly) > flies.indexOf(current);
        current.classList.add(right ? "is-exit-left" : "is-exit-right");
        fly.classList.add(right ? "is-enter-right" : "is-enter-left");
        head.classList.add("is-swapping");
      }
      flies.forEach((f) => f.classList.toggle("is-active", f === fly));
      triggers.forEach((t) => t.setAttribute("aria-expanded", String(t === trigger)));
      head.style.setProperty("--fly-n", phone.matches ? 0 : fly.offsetHeight);
      head.classList.add("is-open");
      current = fly;
      clearTimeout(settle);
      // The old menu keeps its exit state (faded out) until the next change.
      settle = setTimeout(() => {
        head.classList.remove("is-swapping");
        fly.classList.remove("is-enter-left", "is-enter-right");
      }, 240);
    };

    const hide = () => {
      clearTimeout(timer);
      flies.forEach((f) => f.classList.remove("is-enter-left", "is-enter-right", "is-exit-left", "is-exit-right"));
      flies.forEach((f) => f.classList.remove("is-active"));
      triggers.forEach((t) => t.setAttribute("aria-expanded", "false"));
      head.style.setProperty("--fly-n", 0);
      head.classList.remove("is-open");
      current = null;
    };

    const setMenu = (on) => {
      hide();
      burger.setAttribute("aria-expanded", String(on));
      head.classList.toggle("is-menu", on);
      root.style.overflow = on ? "hidden" : "";
    };

    triggers.forEach((t) => {
      t.addEventListener("pointerenter", () => {
        if (!hover.matches || phone.matches) return;
        clearTimeout(timer);
        timer = setTimeout(() => show(t), current ? 0 : 120);
      });
      t.addEventListener("click", (e) => {
        e.preventDefault();
        if (t.getAttribute("aria-expanded") === "true" && !phone.matches && !hover.matches) hide();
        else show(t);
        if (phone.matches) current?.querySelector("[data-back]")?.focus();
      });
      t.addEventListener("keydown", (e) => {
        if (e.key !== " " && e.key !== "ArrowDown") return;
        e.preventDefault();
        show(t);
        current?.querySelector(".gnav__card, .gnav__soon")?.focus();
      });
    });

    // Plain links in the bar close an open flyout as the pointer arrives.
    head.querySelectorAll(".gnav__link:not([data-menu]), .gnav__logo, .gnav__pilot").forEach((a) =>
      a.addEventListener("pointerenter", () => hover.matches && !phone.matches && hide()),
    );
    head.addEventListener("pointerleave", () => {
      if (!hover.matches || phone.matches) return;
      clearTimeout(timer);
      timer = setTimeout(hide, 120);
    });
    head.addEventListener("pointerenter", () => current && clearTimeout(timer));
    // The curtain is part of the header, so reaching it counts as leaving.
    const curtain = head.querySelector("[data-curtain]");
    curtain.addEventListener("pointerdown", hide);
    curtain.addEventListener("pointerenter", () => {
      if (!hover.matches || phone.matches) return;
      clearTimeout(timer);
      timer = setTimeout(hide, 120);
    });
    head.querySelectorAll(".gnav__bar, .gnav__fly").forEach((el) => el.addEventListener("pointerenter", () => current && !el.contains(document.activeElement) && clearTimeout(timer)));
    head.querySelectorAll("[data-back]").forEach((b) =>
      b.addEventListener("click", () => {
        const t = triggers.find((t) => t.getAttribute("aria-expanded") === "true");
        hide();
        t?.focus();
      }),
    );
    burger?.addEventListener("click", () => setMenu(!head.classList.contains("is-menu")));
    head.addEventListener("click", (e) => {
      if (!e.target.closest(".gnav__fly a, .gnav__link:not([data-menu]), .gnav__pilot")) return;
      if (head.classList.contains("is-menu")) setMenu(false);
      else hide();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (current) {
        const t = triggers.find((t) => t.getAttribute("aria-expanded") === "true");
        hide();
        t?.focus();
      } else if (head.classList.contains("is-menu")) {
        setMenu(false);
        burger.focus();
      }
    });
    head.addEventListener("focusout", (e) => !phone.matches && current && !head.contains(e.relatedTarget) && hide());
    phone.addEventListener("change", () => setMenu(false));
    window.addEventListener("resize", () => !phone.matches && hide());
  }

  // Title underlines: the same three pencil strokes as the CSS, drawn inline so the stroke can draw
  // itself along its path when its section comes in.
  const strokes = {
    a: "M3 7.5C40 5.2 82 4.6 120 5.4S176 7 197 5.6",
    b: "M2 6.2C35 8 70 7.6 108 6.4S168 4.4 198 6.9",
    c: "M4 5.8C50 4.4 96 7.6 140 6.6S184 5 194 6.2C199 6.9 198.5 8.6 193 8.9C181 9.3 166 8.8 152 8.9",
  };
  if (!still) {
    document.querySelectorAll(".block__title strong, .cta__title strong").forEach((el) => {
      const kind = el.matches(".block__title:nth-of-type(odd) strong:first-of-type, .cta__title strong:first-of-type")
        ? "c"
        : el.matches("strong:nth-of-type(2)") ? "b" : "a";
      el.insertAdjacentHTML(
        "beforeend",
        `<svg class="scribble" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true"><path d="${strokes[kind]}" pathLength="1"/></svg>`,
      );
      el.classList.add("has-scribble");
    });
  }

  // Prices roll like an odometer when the billing period changes: each digit is a column of 0–9
  // that slides to its new value, one after another. Without JS the CSS swaps the two values.
  const pricing = document.querySelector(".pricing");
  if (pricing) {
    const rolls = [...pricing.querySelectorAll(".plan__price")].flatMap((p) => {
      const annual = p.querySelector('[data-billing="annual"]');
      const monthly = p.querySelector('[data-billing="monthly"]');
      if (!annual || !monthly) return [];
      const values = { annual: annual.textContent, monthly: monthly.textContent };
      const roll = document.createElement("strong");
      roll.className = "roll";
      roll.innerHTML = [...values.annual]
        .map((ch, i) =>
          /\d/.test(ch)
            ? `<span class="roll__col" style="--d:${i * 60}ms"><span class="roll__strip">${"0123456789".split("").map((n) => `<span>${n}</span>`).join("")}</span></span>`
            : `<span>${ch}</span>`,
        )
        .join("");
      annual.replaceWith(roll);
      monthly.remove();
      return [{ roll, values }];
    });
    const set = (period) =>
      rolls.forEach(({ roll, values }) => {
        roll.setAttribute("aria-label", values[period]);
        const digits = [...values[period]].filter((ch) => /\d/.test(ch));
        roll.querySelectorAll(".roll__strip").forEach((strip, i) => strip.style.setProperty("--n", digits[i]));
      });
    const checked = () => pricing.querySelector('input[name="billing"]:checked')?.value || "annual";
    set(checked());
    pricing.addEventListener("change", () => set(checked()));
  }

  // Each section fades up as one block as it scrolls in; its title's underline draws in with it.
  const sections = new Set();
  document.querySelectorAll("[data-reveal], .block__title strong, .cta__title strong").forEach((el) => {
    const s = el.closest("section, [data-reveal]");
    if (s) sections.add(s.closest("section") || s);
  });
  if (sections.size && "IntersectionObserver" in window) {
    root.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          e.target.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    sections.forEach((el) => io.observe(el));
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
