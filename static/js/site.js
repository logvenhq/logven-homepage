// The site's small behaviours. The page works without any of them: menus fall back to links, and
// revealed content is only hidden once this script has marked the page.
(() => {
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The cookie notice stays closed for the session once dismissed.
  function cookieNotice() {
    const cookieCard = document.querySelector(".cookie-card");
    if (!cookieCard) return;
    const key = "logven.cookieNoticeDismissed";
    const restoreNotice = () => {
      try {
        if (sessionStorage.getItem(key)) cookieCard.open = false;
      } catch { /* The native close control still works without storage. */ }
    };
    restoreNotice();
    window.addEventListener("pageshow", restoreNotice);
    cookieCard.addEventListener("toggle", () => {
      if (!cookieCard.open) {
        try { sessionStorage.setItem(key, "1"); } catch { /* Storage is optional. */ }
      }
    });
  }

  // Start narrow screens on the dashboard, with both sidebars a swipe away.
  function heroPreview() {
    const preview = document.querySelector(".s-hero__preview");
    if (!preview) return;
    // The left sidebar occupies one sixth of the capture. Keep the greeting in view.
    const capture = preview.querySelector(".s-hero__window");
    const dashboard = capture.offsetLeft - preview.offsetLeft + capture.clientWidth / 6;
    preview.scrollLeft = Math.min(dashboard, (preview.scrollWidth - preview.clientWidth) / 2);
  }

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

  // Header, like apple.com's: hovering a menu drops its flyout under the bar; the backdrop grows to
  // its height, its lines fade down in turn, and the page blurs. Moving to another menu swaps the
  // flyout and resizes; leaving the header closes it. Phones: the button opens every link full
  // screen, and a menu opens as its own screen with a back button.
  function header() {
    const head = document.querySelector("[data-head]");
    if (!head) return;
    // Switch columns as the top of the viewport reaches the window’s fade.
    const hero = document.querySelector(".s-hero--home");
    if (hero && "IntersectionObserver" in window) {
      const headerWidth = new IntersectionObserver(([entry]) => {
        head.classList.toggle("is-wide", entry.isIntersecting);
      }, { rootMargin: "-220px 0px 0px" });
      headerWidth.observe(hero);
    }

    const triggers = [...head.querySelectorAll("[data-menu]")];
    const flies = [...head.querySelectorAll("[data-fly]")];
    const burger = head.querySelector("[data-burger]");
    const behindMenu = document.querySelectorAll(".skip-link, .gnav__logo, #main-content, #footer");
    const menuLinks = head.querySelectorAll(".gnav__item > a");
    const phone = window.matchMedia("(max-width: 833px)");
    const hover = window.matchMedia("(hover: hover)");
    let current = null;
    let timer;

    flies.forEach((fly) => fly.querySelectorAll(".gnav__head, .gnav__card, .gnav__soon, .gnav__more").forEach((el, i) => el.style.setProperty("--i", i)));
    head.querySelectorAll(".gnav__link").forEach((el, i) => el.style.setProperty("--i", i));
    triggers.forEach((t) => {
      t.setAttribute("role", "button");
      t.setAttribute("aria-controls", `nav-${t.dataset.menu}`);
      t.setAttribute("aria-expanded", "false");
    });

    const show = (trigger) => {
      clearTimeout(timer);
      const fly = flies.find((f) => f.dataset.fly === trigger.dataset.menu);
      if (fly === current) return;
      head.classList.toggle("is-swapping", !!current && !phone.matches && !still);
      flies.forEach((f) => {
        f.classList.remove("is-closing");
        f.classList.toggle("is-active", f === fly);
        f.inert = f !== fly;
      });
      triggers.forEach((t) => t.setAttribute("aria-expanded", String(t === trigger)));
      head.style.setProperty("--fly-n", phone.matches ? 0 : fly.offsetHeight);
      head.classList.add("is-open");
      current = fly;
      fly.scrollTop = 0;
      if (phone.matches) menuLinks.forEach((link) => link.inert = true);
    };

    const hide = () => {
      clearTimeout(timer);
      if (!current) return;
      current.classList.toggle("is-closing", !phone.matches);
      current.classList.remove("is-active");
      current.inert = true;
      head.classList.remove("is-swapping");
      triggers.forEach((t) => t.setAttribute("aria-expanded", "false"));
      head.style.setProperty("--fly-n", 0);
      head.classList.remove("is-open");
      current = null;
      menuLinks.forEach((link) => link.inert = false);
    };

    const setMenu = (on) => {
      hide();
      burger.setAttribute("aria-expanded", String(on));
      head.classList.toggle("is-menu", on);
      burger.setAttribute("aria-label", on ? "Close menu" : "Menu");
      root.style.overflow = on ? "hidden" : "";
      // Only the visible menu screen and its close button belong in the phone tab order.
      behindMenu.forEach((el) => el.inert = on);
      if (on) menuLinks[0].focus();
    };

    triggers.forEach((t) => {
      t.addEventListener("pointerenter", () => {
        if (!hover.matches || phone.matches) return;
        clearTimeout(timer);
        if (current || still) show(t);
        else timer = setTimeout(() => show(t), 100);
      });
      t.addEventListener("click", (e) => {
        e.preventDefault();
        if (t.getAttribute("aria-expanded") === "true" && !phone.matches && (!hover.matches || e.detail === 0)) hide();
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
      timer = setTimeout(hide, still ? 0 : 60);
    });
    head.addEventListener("pointerenter", () => current && clearTimeout(timer));
    // The curtain is part of the header, so reaching it counts as leaving.
    const curtain = head.querySelector("[data-curtain]");
    curtain.addEventListener("pointerdown", hide);
    curtain.addEventListener("pointerenter", () => {
      if (!hover.matches || phone.matches) return;
      clearTimeout(timer);
      timer = setTimeout(hide, still ? 0 : 60);
    });
    head.querySelectorAll(".gnav__bar, .gnav__fly").forEach((el) => el.addEventListener("pointerenter", () => current && clearTimeout(timer)));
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
    head.addEventListener("focusin", (e) => {
      if (!phone.matches && current && !current.parentElement.contains(e.target)) hide();
    });
    head.addEventListener("focusout", (e) => !phone.matches && current && !head.contains(e.relatedTarget) && hide());
    phone.addEventListener("change", () => setMenu(false));
    window.addEventListener("resize", () => !phone.matches && hide());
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

  cookieNotice();
  heroPreview();
  wordFade();
  header();
  rollingPrices();
  reveal();
  carousels();
})();
