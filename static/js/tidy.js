// Housekeeping, inside the content column: dashed grey wires come in from the left, unevenly
// spaced: one sits in the wrong lane and crosses over to its own, two copies of a list merge,
// and one nobody uses stops at a dashed ring. A hairline is the nightly check. Past it the lanes
// become the rows of a plain sheet that ends on its last whole column.
// Small hairline ticks, like the hero ledger's rules, tie each finding to its note.
// Everything is drawn at the size it's shown, so lines, dots and dashes stay crisp. Below 720px
// the drawing runs edge to edge and the notes become a plain list under it.
(() => {
  const root = document.querySelector("[data-tidy]");
  if (!root) return;
  const svg = root.querySelector("[data-tidy-art]");
  const marks = {};
  root.querySelectorAll("[data-mark]").forEach((mark) => (marks[mark.dataset.mark] = mark));
  const NS = "http://www.w3.org/2000/svg";

  // Heights as shares of the drawing; x positions as shares of the content column.
  const LANES = [0.22, 0.33, 0.44, 0.55, 0.66, 0.77];
  const GATE = 0.56;
  const SETTLE = 0.52; // where the wires have found their lane
  // Each incoming wire: where it starts and which lane it ends in.
  const WIRES = [
    { from: 0.25, lane: 0 },
    { from: 0.3, lane: 1 },
    { from: 0.4, lane: 2 },
    { from: 0.49, lane: 2, merge: true },
    { from: 0.6, lane: 3 },
    { from: 0.09, lane: 4, moved: true },
    { from: 0.8, lane: 5 },
  ];
  const STALE = { from: 0.9, end: 0.33 };
  // Plain sheet data: columns cycle through these kinds, and each cell picks a value from its
  // row and column, so nothing repeats in view.
  const ITEMS = ["Oak shelf", "Linen sofa", "Desk lamp", "Wool rug", "Bed frame", "Side table", "Wall mirror", "Dining chair", "Bookcase", "Floor lamp", "Armchair"];
  const STORES = ["Oslo", "Lyon", "Leeds", "Ghent", "Turin", "Porto", "Malmö", "Graz", "Cork", "Bonn"];
  // Stores read like an enum column: each one keeps its own small coloured circle, in the order the
  // app gives an enum's options their colours (Sheets::Fields::Plain::ENUM_COLORS).
  const TINTS = ["green", "orange", "red", "blue", "yellow", "purple", "teal", "pink", "indigo", "gray"];
  const KINDS = [
    { width: 92, cell: (n) => `HW-${20400 + ((n * 97) % 600)}` },
    { width: 104, cell: (n) => ITEMS[(n * 7) % ITEMS.length] },
    { width: 86, dot: true, cell: (n) => STORES[(n * 3) % STORES.length] },
    { width: 56, num: true, cell: (n) => String(4 + ((n * 37) % 140)) },
    { width: 96, num: true, cell: (n) => `€${(19 + ((n * 131) % 1300)).toLocaleString("en")}.${n % 2 ? "90" : "00"}` },
    { width: 76, num: true, cell: (n) => `${1 + ((n * 11) % 28)} Nov` },
  ];

  const el = (name, attributes = {}, parent = svg) => {
    const node = document.createElementNS(NS, name);
    for (const key in attributes) node.setAttribute(key, attributes[key]);
    parent.appendChild(node);
    return node;
  };
  const r = (value) => Math.round(value * 10) / 10;

  const draw = () => {
    // Layout sizes, not the box on screen: a card may show the drawing scaled.
    const box = svg.getBoundingClientRect();
    const W = Math.round(root.offsetWidth);
    const H = Math.round(root.offsetHeight);
    if (!W || !H) return;
    const k = box.width / W;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.replaceChildren();

    // The content column.
    const container = root.parentElement;
    const column = container.getBoundingClientRect();
    const style = getComputedStyle(container);
    const x0 = (column.left - box.left) / k + parseFloat(style.paddingLeft);
    const cw = column.width / k - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const X = (f) => r(x0 + f * cw);
    const Y = (f) => r(f * H);
    const gate = X(GATE);
    const wide = W >= 720;
    root.classList.toggle("is-wide", wide);

    const wires = el("g", { class: "tidy__wires" });
    // Ticks and their dots sit above the wires.
    const ticks = el("g", { class: "tidy__ticks" });

    // Incoming wires, from the window edge into their lanes.
    WIRES.forEach((wire, i) => {
      const s = Y(wire.from);
      const lane = Y(LANES[wire.lane]);
      const bend = wire.moved
        ? `L${X(0.22)} ${s}C${X(0.38)} ${s} ${X(0.36)} ${lane} ${X(SETTLE)} ${lane}`
        : `L${X(0.26)} ${s}C${X(0.36)} ${s} ${X(0.40)} ${lane} ${X(SETTLE)} ${lane}`;
      const d = `M0 ${s}${bend}L${gate} ${lane}`;
      // A merged copy only runs until it has joined its twin.
      const visible = wire.merge ? `M0 ${s}${bend}L${X(SETTLE)} ${lane}` : d;
      // Before the check every wire is dashed; past it the sheet is solid.
      el("path", { d: visible, class: "tidy__wire tidy__wire--before" }, wires);
      el("path", { d: visible, class: "pulse", pathLength: 100, style: `--i:${i}` }, wires);
    });

    // The wire nobody uses: dashed, fading, ending in a dashed ring.
    const staleY = Y(STALE.from);
    el("path", { d: `M0 ${staleY}L${X(STALE.end) - 5} ${staleY}`, class: "tidy__wire tidy__wire--before" }, wires);
    el("circle", { cx: X(STALE.end), cy: staleY, r: 4.5, class: "tidy__ring" }, wires);

    // After the check: the lanes run on as sheet rows, ending on the last whole column. On
    // phones the sheet runs off the right edge instead, like the other drawings.
    let end = gate;
    const fits = (col) => (wide ? end + KINDS[col % KINDS.length].width <= W : end < W);
    for (let col = 0; fits(col); col += 1) end += KINDS[col % KINDS.length].width;
    LANES.forEach((laneShare) => {
      const y = Y(laneShare);
      el("path", { d: `M${gate} ${y}L${end} ${y}`, class: "tidy__wire" }, wires);
      el("circle", { cx: gate, cy: y, r: 2, class: "tidy__port" }, ticks);
    });
    // Columns: vertical hairlines between the first and last lane, cells filled with data.
    const top = Y(LANES[0]);
    const bottom = Y(LANES[LANES.length - 1]);
    const cells = el("g", { class: "tidy__cells" });
    let x = gate;
    for (let col = 0; ; col += 1) {
      const kind = KINDS[col % KINDS.length];
      const width = kind.width;
      if (x >= end) break;
      if (col > 0) el("path", { d: `M${r(x)} ${top}L${r(x)} ${bottom}`, class: "tidy__wire" }, wires);
      LANES.slice(1).forEach((laneShare, index) => {
        const y = (Y(LANES[index]) + Y(laneShare)) / 2;
        const n = index * 13 + col * 5 + 1;
        const value = kind.cell(n);
        let tx = kind.num ? x + width - 8 : x + 8;
        if (kind.dot) {
          const tint = TINTS[STORES.indexOf(value) % TINTS.length];
          el("circle", { cx: r(tx + 3.5), cy: r(y), r: 3.5, class: `tidy__dot tidy__dot--${tint}` }, cells);
          tx += 13;
        }
        el("text", { x: r(tx), y: r(y), class: kind.num ? "is-num" : "" }, cells).textContent = value;
      });
      x += width;
    }

    // The nightly check: a hairline like the rest.
    el("path", { d: `M${gate} ${Y(0.12)}L${gate} ${Y(0.88)}`, class: "tidy__check" });

    // Notes: a dot on the finding and a hairline up or down to its label.
    const note = (name, x, y, to) => {
      const mark = marks[name];
      if (!mark) return;
      if (!wide) {
        mark.removeAttribute("style");
        return;
      }
      // The hairline goes down first so the dot sits on top of it; at the flagged ring it
      // starts from the ring's edge rather than its centre.
      const end = Y(to);
      const start = name === "flagged" ? y + Math.sign(end - y) * 4.5 : y;
      el("path", { d: `M${x} ${start}L${x} ${end}`, class: "tidy__tick" }, ticks);
      if (name !== "flagged") el("circle", { cx: x, cy: y, r: 2.5, class: "tidy__anchor" }, ticks);
      const above = end < y;
      mark.style.left = `${x}px`;
      mark.style.top = above ? `${end}px` : "";
      mark.style.bottom = above ? "" : `${H - end}px`;
      mark.dataset.side = above ? "above" : "below";
    };
    note("moved", X(0.21), Y(0.09), 0.02);
    note("merged", X(SETTLE), Y(LANES[2]), 0.02);
    note("flagged", X(STALE.end), staleY, 0.98);

    root.classList.add("is-drawn");
  };

  new ResizeObserver(draw).observe(root);
})();
