// From logven-site: the hero title's words fade in one after another, and the blog strip pages
// two posts at a time.
(() => {
  const title = document.querySelector("[data-words]");
  if (title && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
    document.documentElement.classList.add("js-words");
  }

  document.querySelectorAll(".journal").forEach((root) => {
    const track = root.querySelector("[data-track]");
    const prev = root.querySelector("[data-prev]");
    const next = root.querySelector("[data-next]");
    const step = () => (track.querySelector("li")?.getBoundingClientRect().width ?? 300) + 24;
    const sync = () => {
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    sync();
  });
})();
