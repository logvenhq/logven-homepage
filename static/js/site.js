// The site's small behaviours. The page works without any of them: the phone menu falls back to Contact, and
// revealed content is only hidden once this script has marked the page.
(() => {
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero: the title's words fade in one after another.
  function wordFade() {
    if (still) return;
    const title = document.querySelector("[data-words]");
    if (!title) return;
    title.setAttribute("aria-label", title.textContent.trim());
    let i = 0;
    const split = (text) =>
      text
        .split(/(\s+)/)
        .map((w) => (w.trim() ? `<span class="word" style="animation-delay:${(i++ * 0.06).toFixed(2)}s">${w}</span>` : w))
        .join("");
    // A <strong> keeps its words together.
    title.innerHTML = [...title.childNodes]
      .map((node) => {
        if (node.nodeType === Node.TEXT_NODE) return split(node.textContent);
        const inner = split(node.textContent);
        return `<${node.localName}>${inner}</${node.localName}>`;
      })
      .join("");
    [...title.children].forEach((child) => child.setAttribute("aria-hidden", "true"));
    root.classList.add("js-words");
  }

  // Header. On the homepage it starts with the links on the right and no button; once the hero's
  // buttons scroll under the bar, the links glide to the centre and the button fades in.
  // Phones: the button opens the links full screen, fading down one after another.
  function header() {
    const head = document.querySelector("[data-head]");
    if (!head) return;
    headerTop(head);
    const burger = head.querySelector("[data-burger]");
    if (!burger) return;
    const links = [...head.querySelectorAll(".gnav__link, .gnav__pilot")];
    links.forEach((el, i) => el.style.setProperty("--i", i));
    const behindMenu = document.querySelectorAll(".skip-link, .gnav__logo, #main-content, #footer");
    const phone = window.matchMedia("(max-width: 833px)");
    const setMenu = (on) => {
      burger.setAttribute("aria-expanded", String(on));
      burger.setAttribute("aria-label", on ? "Close menu" : "Menu");
      head.classList.toggle("is-menu", on);
      root.style.overflow = on ? "hidden" : "";
      behindMenu.forEach((el) => el.inert = on);
      if (on) links[0].focus();
    };
    burger.addEventListener("click", () => setMenu(!head.classList.contains("is-menu")));
    head.addEventListener("click", (e) => e.target.closest(".gnav__list a") && head.classList.contains("is-menu") && setMenu(false));
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !head.classList.contains("is-menu")) return;
      setMenu(false);
      burger.focus();
    });
    phone.addEventListener("change", () => setMenu(false));
  }

  function headerTop(head) {
    const heroActions = document.querySelector(".s-hero--home .actions");
    if (!heroActions || !("IntersectionObserver" in window)) return;
    const items = [...head.querySelectorAll(".gnav__item:not(.gnav__item--pilot)")];
    const wide = window.matchMedia("(min-width: 834px)");
    let settled = false; // The first reading (e.g. a reload mid-page) places the links at once.
    let glides = [];
    const setTop = (on) => {
      const first = !settled;
      settled = true;
      if (head.classList.contains("is-top") === on) return;
      // Glide the links from where they are, even mid-glide, to where they land (FLIP).
      const before = items.map((el) => el.getBoundingClientRect().left);
      glides.forEach((g) => g.cancel());
      head.classList.toggle("is-top", on);
      if (first || still || !wide.matches) return;
      const shifts = items.map((el, i) => before[i] - el.getBoundingClientRect().left);
      glides = items.map((el, i) =>
        el.animate([{ transform: `translateX(${shifts[i]}px)` }, { transform: "none" }], { duration: 560, easing: "cubic-bezier(0.22, 0.7, 0.18, 1)" }),
      );
    };
    head.classList.add("is-top");
    const io = new IntersectionObserver(([entry]) => setTop(entry.isIntersecting || entry.boundingClientRect.top > 0), {
      rootMargin: `-${head.offsetHeight}px 0px 0px`,
    });
    io.observe(heroActions);
  }

  // Prices roll like an odometer when the billing period changes: each digit is a column of 0–9
  // that slides to its new value, one after another. Without JS the CSS swaps the two values.
  function rollingPrices() {
    const pricing = document.querySelector(".pricing");
    if (!pricing) return;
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

  // Each section fades up as one block as it scrolls in.
  function reveal() {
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
  }

  // Move one card at a time in each carousel.
  function carousels() {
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
  }

  wordFade();
  header();
  rollingPrices();
  reveal();
  carousels();
})();
