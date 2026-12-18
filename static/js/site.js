// The site's small behaviours. The page works without any of them: revealed content is only hidden once
// this script has marked the page.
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

  // Hero: the app mockup leans a hair towards the cursor, like a card.
  function heroTilt() {
    const shot = document.querySelector("[data-tilt]");
    if (!shot || still || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    const render = () => {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      shot.style.setProperty("--tilt-x", x.toFixed(3));
      shot.style.setProperty("--tilt-y", y.toFixed(3));
      frame = Math.abs(targetX - x) > 0.001 || Math.abs(targetY - y) > 0.001 ? requestAnimationFrame(render) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    shot.addEventListener("pointermove", (e) => {
      const r = shot.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      start();
    });
    shot.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      start();
    });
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
  heroTilt();
  rollingPrices();
  reveal();
  carousels();
})();
