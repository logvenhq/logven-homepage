// The site's small behaviours. The page works without any of them.
(() => {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero: a swell of weight crosses the title once. The text keeps its layout and turns transparent
  // while a copy of each letter, held in place, plays over it.
  async function titleSwell() {
    const title = document.querySelector("[data-swell]");
    if (!title || still) return;
    const { font, letterSpacing, lineHeight } = getComputedStyle(title);
    const leading = parseFloat(lineHeight);
    await document.fonts.load(font);
    const pen = document.createElement("canvas").getContext("2d");
    pen.font = font;
    const wide = (text) => pen.measureText(text).width + text.length * parseFloat(letterSpacing);
    const { width } = title.getBoundingClientRect();
    const range = document.createRange();
    const texts = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    const letters = [];
    let line = "";
    let top = -Infinity;
    let row = -1;
    while (texts.nextNode()) {
      const text = texts.currentNode;
      [...text.data].forEach((ch, i) => {
        range.setStart(text, i);
        range.setEnd(text, i + 1);
        const at = range.getBoundingClientRect().top;
        if (at - top > leading / 2) {
          top = at;
          row += 1;
          line = "";
        }
        line = (line + ch).trimStart();
        if (ch.trim()) letters.push({ ch, x: wide(line) - wide(ch), y: row * leading });
      });
    }
    const fronts = letters.map(({ x, y }) => x + y * 1.5);
    const first = Math.min(...fronts);
    const reach = Math.max(...fronts) - first;
    const layer = document.createElement("span");
    layer.className = "swell";
    layer.setAttribute("aria-hidden", "true");
    letters.forEach(({ ch, x, y }, i) => {
      const p = (fronts[i] - first) / reach;
      const at = (p + Math.acos(1 - 2 * p) / Math.PI) / 2;
      const letter = document.createElement("span");
      letter.textContent = ch;
      letter.style.cssText = `left:${x}px;top:${y}px;width:${wide(ch)}px;--at:${at.toFixed(4)}`;
      layer.append(letter);
    });
    const resized = new ResizeObserver(() => {
      if (title.getBoundingClientRect().width !== width) settle();
    });
    const settle = () => {
      resized.disconnect();
      layer.remove();
      title.classList.remove("is-swelling");
    };
    title.append(layer);
    title.classList.add("is-swelling");
    resized.observe(title);
    Promise.allSettled(layer.getAnimations({ subtree: true }).map((a) => a.finished)).then(settle);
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
    pricing.addEventListener("change", () => {
      pricing.classList.add("is-switched");
      set(checked());
    });
  }

  // Calls step every few seconds, only while its card is on screen, and never in step with another.
  let stepped = 0;
  function nowAndThen(pace, step) {
    let timer = 0;
    const wait = (delay = pace + Math.random() * 1500) => {
      timer = setTimeout(() => {
        const gap = stepped + 1500 - performance.now();
        if (gap > 0) return wait(gap);
        stepped = performance.now();
        step();
        wait();
      }, delay);
    };
    return (live) => {
      clearTimeout(timer);
      if (live) wait();
    };
  }

  const timing = (node) => {
    const style = getComputedStyle(node);
    return { duration: parseFloat(style.getPropertyValue("--dur-reveal")), easing: style.getPropertyValue("--ease").trim() };
  };

  const fadeIn = (node) => node.animate({ opacity: [0, 1] }, timing(node));

  // The sensor terminal: the oldest reading comes back as the newest and eases in.
  function readingStream(log) {
    const after = (time, seconds) => {
      const total = time.split(":").reduce((sum, part) => sum * 60 + Number(part), 0) + seconds;
      return [total / 3600, total / 60, total].map((n, i) => String(Math.floor(n % (i ? 60 : 24))).padStart(2, "0")).join(":");
    };
    return nowAndThen(2500, () => {
      const lines = [...log.querySelectorAll(".term__line")];
      const reading = lines.shift();
      const newest = lines[lines.length - 1];
      reading.firstElementChild.textContent = after(newest.firstElementChild.textContent, 4 + Math.floor(Math.random() * 6));
      newest.after(reading);
      const rise = { translate: [`0 ${reading.offsetHeight}px`, "0 0"] };
      lines.forEach((line) => line.animate(rise, timing(log)));
      reading.animate({ ...rise, opacity: [0, 1] }, timing(log));
    });
  }

  // The shop: a new order arrives as pending, then turns paid.
  function orderFeed(table) {
    const count = table.parentElement.querySelector(".mock__tabs small");
    let waiting = null;
    const mark = (cell, label, tone) => {
      const badge = cell.querySelector(".badge");
      badge.className = `badge badge--${tone}`;
      badge.textContent = label;
      fadeIn(badge);
    };
    return nowAndThen(4200, () => {
      if (waiting) {
        mark(waiting, "Paid", "ok");
        waiting = null;
        return;
      }
      const cells = [...table.querySelectorAll(":scope > span")];
      const row = cells.splice(-4);
      row[0].textContent = `#${Number(cells[0].textContent.slice(1)) + 1}`;
      mark(row[2], "Pending", "warn");
      cells[0].before(...row);
      count.textContent = Number(count.textContent) + 1;
      const drop = { translate: [`0 -${row[0].offsetHeight}px`, "0 0"] };
      cells.forEach((cell) => cell.animate(drop, timing(table)));
      row.forEach((cell) => cell.animate({ ...drop, opacity: [0, 1] }, timing(table)));
      waiting = row[2];
    });
  }

  // Each card's drawing loops while it is on screen; a copy of each line carries its pulse.
  function liveCards() {
    if (still || !("IntersectionObserver" in window)) return;
    const streams = new Map();
    const io = new IntersectionObserver((entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        target.classList.toggle("is-live", isIntersecting);
        streams.get(target)?.(isIntersecting);
      }),
    );
    document.querySelectorAll(".tile, .chapter, .feature__card").forEach((card, index) => {
      card.style.setProperty("--phase", `${((index * 2.3) % 5).toFixed(1)}s`);
      card.querySelectorAll(".flow__wires > path, .keep__edge, .lines__art > g:first-child > path").forEach((wire, i) => {
        const pulse = wire.cloneNode();
        pulse.setAttribute("class", "pulse");
        pulse.setAttribute("pathLength", "100");
        pulse.style.setProperty("--i", i);
        wire.after(pulse);
      });
      [
        [".term", readingStream],
        [".mock__table--orders", orderFeed],
      ].forEach(([selector, start]) => {
        const node = card.querySelector(selector);
        if (node) streams.set(card, start(node));
      });
      io.observe(card);
    });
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

  titleSwell();
  heroTilt();
  rollingPrices();
  liveCards();
  carousels();
})();
