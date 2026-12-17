/*
  Renders everything in entries.js into #log. Each capture's annotation form
  follows its status under the Capture Rule (see method.html):
    chains -> marginalia, isolated clusters -> grid, single isolated -> words
    on the image, detail-level claims -> crop and enlarge, one sequence with
    no words, and out-of-scope captures -> the plain caption below.
  Every capture also gets a separate, collapsible record.

  The log is paginated: a start page, one page per leg, one page per chain
  (a version at a time), the last stop, and a Log page for everything
  outside the legs. See the router at the bottom of this file.
*/

(function () {
  const RELATIONSHIP_LABELS = { revised: "Revised", contested: "Contested", both: "Revised + Contested" };

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function formatDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  function img(item) {
    const i = el("img");
    i.src = item.image;
    i.alt = item.alt || "";
    i.loading = "lazy";
    i.decoding = "async";
    if (item.w && item.h) { i.width = item.w; i.height = item.h; }
    return i;
  }

  /* ---------- arrival: how long each version took to reach me ---------- */
  const ARRIVAL = typeof arrival !== "undefined" ? arrival : {};
  const READER = typeof reader !== "undefined" ? reader : {};

  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

  function parseLocal(s) {
    if (!s) return null;
    const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/);
    if (!m) return null;
    return { date: new Date(+m[1], +m[2] - 1, +m[3], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0), hasTime: !!m[4] };
  }

  function dayIndex(d) { return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }

  function plural(n, word) { return `${n} ${word}${n === 1 ? "" : "s"}`; }

  function formatDuration(mins) {
    if (mins < 60) return plural(mins, "min");
    const h = Math.floor(mins / 60), m = mins % 60;
    if (h < 24) return m ? `${plural(h, "hr")} ${m} min` : plural(h, "hr");
    const d = Math.floor(h / 24), hr = h % 24;
    if (d < 7) return hr ? `${plural(d, "day")}, ${plural(hr, "hr")}` : plural(d, "day");
    return plural(d, "day");
  }

  // Returns { text, short, minutes, days } or null when there's no arrival entry.
  function arrivalFor(item) {
    const a = ARRIVAL[item.id];
    if (!a) return null;
    const cap = parseLocal(item.record && item.record.captured);
    const pub = parseLocal(a.pub);
    const after = a.basis === "updated" ? "after the update" : "after publishing";
    if ((a.basis === "published" || a.basis === "updated") && pub && pub.hasTime && cap) {
      const mins = Math.max(0, Math.round((cap.date - pub.date) / 60000));
      const tz = a.tz ? " (time zone not shown)" : "";
      return { text: `Reached me ${formatDuration(mins)} ${after}${tz}`, short: formatDuration(mins), minutes: mins, days: Math.floor(mins / 1440) };
    }
    if ((a.basis === "date" || a.basis === "updated") && pub && cap) {
      const days = dayIndex(cap.date) - dayIndex(pub.date);
      const ref = a.basis === "updated" ? "the update" : "the date on the capture";
      const text = days === 0 ? `Reached me the same day as ${ref}` : `Reached me ${plural(days, "day")} after ${ref}`;
      return { text, short: days === 0 ? "same day" : plural(days, "day"), minutes: null, days };
    }
    if (a.basis === "stamp") {
      return { text: `Stamped “${a.stamp}” when I captured it`, short: `“${a.stamp}”`, minutes: null, days: null };
    }
    return { text: "I couldn't see a publish time", short: "no time shown", minutes: null, days: null };
  }

  /* ---------- record: kept separate from the annotation ---------- */
  function buildRecord(item) {
    const d = el("details", "record");
    d.appendChild(el("summary", null, "Record"));
    const dl = el("dl");
    const r = item.record || {};
    const arr = arrivalFor(item);
    [["Source", r.source], ["Format", r.format], ["Byline", r.byline], ["Published", r.published], ["Captured", r.captured], ["Arrival", arr && arr.text], ["File", item.id]]
      .forEach(([k, v]) => { if (!v) return; dl.appendChild(el("dt", null, k)); dl.appendChild(el("dd", null, v)); });
    const fi = item.firstImpression || (ARRIVAL[item.id] && ARRIVAL[item.id].firstImpression);
    dl.appendChild(el("dt", null, "First impression"));
    dl.appendChild(el("dd", fi ? null : "not-recorded", fi || "Not recorded at the time"));
    if (item.redaction) { dl.appendChild(el("dt", null, "Redacted")); dl.appendChild(el("dd", null, item.redaction)); }
    d.appendChild(dl);
    return d;
  }

  function buildSources(item) {
    if (!item.sources || !item.sources.length) return null;
    const wrap = el("div", "source-notes");
    item.sources.forEach(s => {
      const p = el("p", "source-note");
      p.appendChild(el("span", "source-label", "Checked · "));
      const a = el("a", null, s.text);
      a.href = s.url; a.target = "_blank"; a.rel = "noopener";
      p.appendChild(a);
      wrap.appendChild(p);
    });
    return wrap;
  }

  function buildMultiRecord(items) {
    const wrap = el("div", "record-group");
    items.forEach(it => {
      const r = buildRecord(it);
      r.querySelector("summary").textContent = `Record · ${it.record.source} · ${formatDate(it.date)}`;
      wrap.appendChild(r);
    });
    return wrap;
  }

  /* ---------- marginalia plate (chains) ---------- */
  function buildPlate(item) {
    const fig = el("figure", "plate");
    const frame = el("div", "plate-image");
    frame.appendChild(img(item));
    const notes = el("ol", "plate-notes");
    (item.marks || []).forEach((m, i) => {
      const pin = el("span", "pin", String(i + 1));
      pin.style.left = m.x + "%";
      pin.style.top = m.y + "%";
      pin.setAttribute("aria-hidden", "true");
      frame.appendChild(pin);
      const li = el("li", "plate-note");
      li.dataset.y = m.y;
      li.appendChild(el("span", "note-num", String(i + 1)));
      li.appendChild(el("span", "note-text", m.note));
      notes.appendChild(li);
    });
    fig.appendChild(frame);
    fig.appendChild(notes);
    fig.appendChild(svgLayer());
    const cap = el("figcaption", "plate-meta");
    cap.appendChild(el("span", "capture-date", `${formatDate(item.date)} · ${item.record.source}`));
    const arr = arrivalFor(item);
    if (arr) cap.appendChild(el("span", "arrival-line", `${arr.text} · ${item.record.format}`));
    const fi = item.firstImpression || (ARRIVAL[item.id] && ARRIVAL[item.id].firstImpression);
    if (fi) {
      const p = el("p", "first-impression");
      p.appendChild(el("span", "fi-label", "What made me stop · "));
      p.appendChild(document.createTextNode(fi));
      cap.appendChild(p);
    }
    const src = buildSources(item);
    if (src) cap.appendChild(src);
    cap.appendChild(buildRecord(item));
    fig.appendChild(cap);
    fig.id = "cap-" + slug(item.id);
    fig.dataset.layout = "marginalia";
    return fig;
  }

  function svgLayer() {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", "leaders");
    s.setAttribute("aria-hidden", "true");
    return s;
  }

  function buildConnector(text, contests, onCompare) {
    const wrap = el("div", "change-connector" + (contests ? " contests" : ""));
    const arrow = el("span", "change-arrow", contests ? "⌁" : "↓");
    arrow.setAttribute("aria-hidden", "true");
    wrap.appendChild(arrow);
    wrap.appendChild(el("p", "change-text", text));
    if (onCompare) {
      const b = el("button", "compare-btn", "Compare with the one before");
      b.type = "button";
      b.addEventListener("click", onCompare);
      wrap.appendChild(b);
    }
    return wrap;
  }

  // First sentence of a point-of-change note, without its label.
  function shortChange(text) {
    if (!text) return "";
    const t = text.replace(/^(Point of change|Diverges):\s*/i, "");
    const m = t.match(/^.*?[.?](?=\s|$)/);
    return m ? m[0] : t;
  }

  function chainSpan(chain) {
    let first = null, last = null;
    chain.items.forEach(it => {
      const a = ARRIVAL[it.id];
      const p = a && (a.basis === "published" || a.basis === "date") ? parseLocal(a.pub) : null;
      if (p && (!first || p.date < first)) first = p.date;
      const c = parseLocal(it.record && it.record.captured);
      if (c && (!last || c.date > last)) last = c.date;
    });
    if (!first || !last) return null;
    const fmt = d => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    return { first: fmt(first), last: fmt(last), days: dayIndex(last) - dayIndex(first) };
  }

  /* ---------- overview strip: the whole chain in one row ---------- */
  function buildOverview(chain, current) {
    const wrap = el("div", "chain-overview");
    const head = el("div", "overview-head");
    head.appendChild(el("span", "block-label", `Overview · ${plural(chain.items.length, "version")}`));
    const cmp = el("button", "compare-btn", "Compare side by side");
    cmp.type = "button";
    cmp.addEventListener("click", () => openCompare(chain, 1));
    head.appendChild(cmp);
    wrap.appendChild(head);

    const row = el("ol", "overview-row");
    chain.items.forEach((it, i) => {
      if (i > 0) {
        const contests = it.role === "contests";
        const li = el("li", "ov-change" + (contests ? " is-contest" : ""));
        const b = el("button", "ov-change-btn");
        b.type = "button";
        b.setAttribute("aria-label", `Compare version ${i} and ${i + 1}`);
        if (contests) b.appendChild(el("span", "ov-turn", "Turns contested"));
        b.appendChild(el("span", "ov-change-text", shortChange(it.change) || "→"));
        b.addEventListener("click", () => openCompare(chain, i));
        li.appendChild(b);
        row.appendChild(li);
      }
      const li = el("li", "ov-step" + (current === i + 1 ? " is-current" : ""));
      const a = el("a", "ov-step-link");
      a.href = chainHref(chain, i + 1);
      if (current === i + 1) a.setAttribute("aria-current", "step");
      const t = el("img");
      t.src = it.image; t.alt = ""; t.loading = "lazy"; t.decoding = "async";
      a.appendChild(t);
      a.appendChild(el("span", "ov-num", String(i + 1)));
      a.appendChild(el("span", "ov-date", formatDate(it.date)));
      a.appendChild(el("span", "ov-source", it.record.source));
      const arr = arrivalFor(it);
      if (arr) a.appendChild(el("span", "ov-lag", arr.short));
      a.setAttribute("aria-label", `Version ${i + 1}: ${it.record.source}, ${formatDate(it.date)}. Open it.`);
      li.appendChild(a);
      row.appendChild(li);
    });

    // the last stop on every chain
    const end = el("li", "ov-reader");
    end.appendChild(el("span", "ov-reader-label", "Reader"));
    if (READER.place) end.appendChild(el("span", "ov-reader-place", READER.place));
    const span = chainSpan(chain);
    if (span) end.appendChild(el("span", "ov-reader-span", `First version ${span.first}. Last one reached me ${span.last}. ${plural(span.days, "day")}.`));
    row.appendChild(end);
    wrap.appendChild(row);
    return wrap;
  }

  /* ---------- compare: two neighboring versions in view at once ---------- */
  let dialog, dlgState = null;

  function compareFigure(item, n) {
    const f = el("figure", "cmp-fig");
    const i = el("img");
    i.src = item.image; i.alt = item.alt || "";
    f.appendChild(i);
    const c = el("figcaption");
    c.appendChild(el("span", "capture-date", `${n} · ${formatDate(item.date)} · ${item.record.source}`));
    const arr = arrivalFor(item);
    if (arr) c.appendChild(el("span", "arrival-line", arr.text));
    f.appendChild(c);
    return f;
  }

  function renderCompare() {
    const { chain, i } = dlgState;
    const prev = chain.items[i - 1], cur = chain.items[i];
    const body = dialog.querySelector(".cmp-body");
    body.innerHTML = "";
    dialog.querySelector(".cmp-title").textContent = chain.title || "";
    dialog.querySelector(".cmp-count").textContent = `Change ${i} of ${chain.items.length - 1}`;
    const pair = el("div", "cmp-pair");
    pair.appendChild(compareFigure(prev, i));
    pair.appendChild(compareFigure(cur, i + 1));
    body.appendChild(pair);
    const contests = cur.role === "contests";
    const note = el("div", "cmp-note" + (contests ? " contests" : ""));
    if (contests) note.appendChild(el("span", "ov-turn", "Turns contested"));
    note.appendChild(el("p", "change-text", cur.change || ""));
    dialog.querySelector(".cmp-note-slot").replaceChildren(note);
    dialog.querySelector(".cmp-prev").disabled = i <= 1;
    dialog.querySelector(".cmp-next").disabled = i >= chain.items.length - 1;
    body.scrollTop = 0;
  }

  function ensureDialog() {
    if (dialog) return dialog;
    dialog = el("dialog", "compare");
    dialog.setAttribute("aria-label", "Compare versions");
    const top = el("div", "cmp-top");
    const titles = el("div", "cmp-titles");
    titles.appendChild(el("span", "cmp-count block-label"));
    titles.appendChild(el("h2", "cmp-title chain-title"));
    top.appendChild(titles);
    const close = el("button", "cmp-close", "Close");
    close.type = "button";
    close.addEventListener("click", () => dialog.close());
    top.appendChild(close);
    dialog.appendChild(top);
    dialog.appendChild(el("div", "cmp-body"));
    const foot = el("div", "cmp-foot");
    foot.appendChild(el("div", "cmp-note-slot"));
    const nav = el("div", "cmp-nav");
    const p = el("button", "cmp-prev compare-btn", "← Earlier change"); p.type = "button";
    const n = el("button", "cmp-next compare-btn", "Next change →"); n.type = "button";
    p.addEventListener("click", () => { if (dlgState.i > 1) { dlgState.i--; renderCompare(); } });
    n.addEventListener("click", () => { if (dlgState.i < dlgState.chain.items.length - 1) { dlgState.i++; renderCompare(); } });
    nav.appendChild(p); nav.appendChild(n);
    foot.appendChild(nav);
    dialog.appendChild(foot);
    dialog.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") dialog.querySelector(".cmp-prev").click();
      if (e.key === "ArrowRight") dialog.querySelector(".cmp-next").click();
    });
    dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
    document.body.appendChild(dialog);
    return dialog;
  }

  function openCompare(chain, i) {
    if (chain.items.length < 2) return;
    ensureDialog();
    dlgState = { chain, i: Math.min(Math.max(1, i), chain.items.length - 1) };
    renderCompare();
    if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
  }

  /* ---------- sequence, no words ---------- */
  function buildSequence(seq) {
    const s = el("section", "sequence-block");
    s.appendChild(el("h2", "block-label", "Sequence"));
    const row = el("div", "sequence-row");
    row.style.gridTemplateColumns = `repeat(${seq.items.length}, minmax(0, 1fr))`;
    row.style.maxWidth = (seq.items.length * 260) + "px";
    seq.items.forEach(it => { const f = el("figure", "seq-frame"); f.appendChild(img(it)); row.appendChild(f); });
    s.appendChild(row);
    s.appendChild(buildMultiRecord(seq.items));
    return s;
  }

  /* ---------- grid, one caption ---------- */
  function buildGrid(g) {
    const s = el("div", "grid-block");
    s.appendChild(el("h3", "block-label", g.title));
    const grid = el("div", "thumb-grid");
    g.items.forEach(it => { const f = el("figure", "thumb"); f.appendChild(img(it)); grid.appendChild(f); });
    s.appendChild(grid);
    s.appendChild(el("p", "grid-caption", g.caption));
    s.appendChild(buildMultiRecord(g.items));
    return s;
  }

  /* ---------- crop and enlarge ---------- */
  function buildCrop(item) {
    const fig = el("figure", "plate crop-plate");
    const frame = el("div", "plate-image");
    frame.appendChild(img(item));
    const details = el("div", "crop-details");
    item.boxes.forEach((b, i) => {
      const box = el("span", "crop-box");
      Object.assign(box.style, { left: b.x0 + "%", top: b.y0 + "%", width: (b.x1 - b.x0) + "%", height: (b.y1 - b.y0) + "%" });
      box.dataset.i = i;
      frame.appendChild(box);
      const d = el("div", "crop-detail");
      d.dataset.i = i;
      d.appendChild(el("span", "crop-label", b.label));
      const di = el("img");
      di.src = b.detail;
      di.alt = `Enlarged detail: ${b.label}`;
      di.loading = "lazy";
      d.appendChild(di);
      details.appendChild(d);
    });
    details.appendChild(el("p", "crop-annotation", item.annotation));
    if (item.watch) details.appendChild(el("p", "watch-note", item.watch));
    fig.appendChild(frame);
    fig.appendChild(details);
    fig.appendChild(svgLayer());
    const cap = el("figcaption", "plate-meta");
    cap.appendChild(el("span", "capture-date", `${formatDate(item.date)} · ${item.record.source}`));
    cap.appendChild(buildRecord(item));
    fig.appendChild(cap);
    fig.dataset.layout = "crop";
    return fig;
  }

  /* ---------- words on the image ---------- */
  function buildWordsCard(item) {
    const fig = el("figure", "capture words-card isolated-card");
    const frame = el("div", "words-frame");
    frame.appendChild(img(item));
    const w = el("span", "words", item.words.text);
    w.style.left = item.words.x + "%";
    w.style.top = item.words.y + "%";
    frame.appendChild(w);
    fig.appendChild(frame);
    const cap = el("figcaption");
    cap.appendChild(el("span", "capture-date", `${formatDate(item.date)} · ${item.record.source}`));
    if (item.watch) cap.appendChild(el("p", "watch-note", item.watch));
    cap.appendChild(buildRecord(item));
    fig.appendChild(cap);
    return fig;
  }

  /* ---------- caption below (out of scope, on purpose) ---------- */
  function buildPlainCard(item) {
    const fig = el("figure", "capture plain-card");
    fig.appendChild(img(item));
    const cap = el("figcaption");
    cap.appendChild(el("span", "capture-date", `${formatDate(item.date)} · ${item.record.source}`));
    cap.appendChild(el("p", "capture-text", item.caption));
    cap.appendChild(buildRecord(item));
    fig.appendChild(cap);
    return fig;
  }

  /* ---------- leader lines ---------- */
  function drawLeaders(plate) {
    const svg = plate.querySelector("svg.leaders");
    if (!svg) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const frame = plate.querySelector(".plate-image");
    const wide = plate.classList.contains("is-wide");
    const pr = plate.getBoundingClientRect();
    svg.setAttribute("width", pr.width);
    svg.setAttribute("height", pr.height);
    if (!wide) return;
    const fr = frame.getBoundingClientRect();
    const line = (pts, cls) => {
      const p = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
      p.setAttribute("points", pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" "));
      p.setAttribute("class", cls || "");
      svg.appendChild(p);
    };
    if (plate.dataset.layout === "marginalia") {
      const pins = plate.querySelectorAll(".pin");
      const notes = plate.querySelectorAll(".plate-note");
      pins.forEach((pin, i) => {
        const n = notes[i];
        if (!n) return;
        const a = pin.getBoundingClientRect();
        const b = n.getBoundingClientRect();
        const ax = a.left + a.width / 2 - pr.left, ay = a.top + a.height / 2 - pr.top;
        const ex = fr.right - pr.left + 6;
        const by = b.top + 11 - pr.top, bx = b.left - pr.left - 6;
        line([[ax, ay], [ex, ay], [bx - 10, by], [bx, by]]);
      });
    } else if (plate.dataset.layout === "crop") {
      plate.querySelectorAll(".crop-box").forEach(box => {
        const d = plate.querySelector(`.crop-detail[data-i="${box.dataset.i}"] img`);
        if (!d) return;
        const a = box.getBoundingClientRect(), b = d.getBoundingClientRect();
        line([[a.right - pr.left, a.top + a.height / 2 - pr.top], [b.left - pr.left, b.top + b.height / 2 - pr.top]], "crop-leader");
      });
    }
  }

  function layoutMarginalia(plate) {
    const wide = plate.getBoundingClientRect().width >= 520;
    plate.classList.toggle("is-wide", wide);
    const notes = plate.querySelectorAll(".plate-note");
    const list = plate.querySelector(".plate-notes");
    if (!list) return drawLeaders(plate);
    if (!wide) { notes.forEach(n => (n.style.top = "")); list.style.height = ""; return drawLeaders(plate); }
    const h = plate.querySelector(".plate-image").getBoundingClientRect().height;
    let floor = 0;
    notes.forEach(n => {
      let top = Math.max((parseFloat(n.dataset.y) / 100) * h - 11, floor);
      n.style.top = top + "px";
      floor = top + n.getBoundingClientRect().height + 10;
    });
    list.style.height = Math.max(h, floor) + "px";
    drawLeaders(plate);
  }

  function layoutAll() {
    document.querySelectorAll(".plate").forEach(p => {
      if (p.dataset.layout === "marginalia") layoutMarginalia(p);
      else { p.classList.toggle("is-wide", p.getBoundingClientRect().width >= 520); drawLeaders(p); }
    });
  }

  /* ============================================================
     JOURNEY ROUTER (Nov 2026)
     The log reads as pages instead of one long scroll. Every view
     has its own link:
       #/                     start: the legs and the chain index
       #/leg/<id>             a leg's opener and its chains
       #/chain/<slug>[/<n>]   one chain, one version at a time
       #/last-stop            the ending
       #/log[/<tab>]          everything outside the legs
     Old links (#chain-…, #leg-…, #last-stop, #show-…) still land in
     the right place.
     ============================================================ */

  const JOURNEY = typeof journey !== "undefined" ? journey : null;
  const C = typeof chains !== "undefined" ? chains : [];
  const S = typeof sequences !== "undefined" ? sequences : [];
  const G = typeof grids !== "undefined" ? grids : [];
  const X = typeof crops !== "undefined" ? crops : [];
  const I = typeof isolatedCaptures !== "undefined" ? isolatedCaptures : [];
  const O = typeof outOfScope !== "undefined" ? outOfScope : [];

  function chainSlug(c) { return slug(c.title || c.items[0].id); }
  function chainHref(c, n) { return "#/chain/" + chainSlug(c) + (n && n > 1 ? "/" + n : ""); }

  function chainStartDate(chain) {
    return chain.items.reduce((min, it) => (it.date < min ? it.date : min), chain.items[0].date);
  }

  // Splits chains into legs in journey order. Anything not listed goes to "unplaced".
  function groupChains() {
    const byTitle = new Map(C.map(c => [c.title, c]));
    const used = new Set();
    const groups = [];
    if (JOURNEY) {
      JOURNEY.legs.forEach(leg => {
        const list = leg.chains.map(t => byTitle.get(t)).filter(Boolean);
        list.forEach(c => used.add(c));
        groups.push({ id: leg.id, name: leg.name, title: leg.title, opener: leg.opener, chains: list });
      });
    }
    const rest = C.filter(c => !used.has(c)).sort((a, b) => chainStartDate(b).localeCompare(chainStartDate(a)));
    const u = (JOURNEY && JOURNEY.unplaced) || {};
    groups.push({ id: "unplaced", name: null, title: u.title || "Not placed in a leg yet", opener: u.note ? [u.note] : null, chains: rest, unplaced: true });
    return groups;
  }

  const GROUPS = groupChains();
  const LEGS = GROUPS.filter(g => !g.unplaced && g.chains.length);
  const UNPLACED = GROUPS.find(g => g.unplaced);
  const JOURNEY_CHAINS = LEGS.flatMap(g => g.chains);

  function groupOf(chain) { return GROUPS.find(g => g.chains.includes(chain)); }
  function findChain(s) { return C.find(c => chainSlug(c) === s); }

  const ALL = [];
  C.forEach(c => ALL.push(...c.items));
  S.forEach(s => ALL.push(...s.items));
  G.forEach(g => ALL.push(...g.items));
  ALL.push(...X, ...I, ...O);

  /* ---------- small shared pieces ---------- */
  function link(cls, text, href) { const a = el("a", cls, text); a.href = href; return a; }

  function pageHead(label, title, intro) {
    const h = el("header", "view-head");
    if (label) h.appendChild(el("p", "leg-label", label));
    if (title) h.appendChild(el("h1", "view-title", title));
    (intro || []).forEach(p => h.appendChild(el("p", "leg-opener", p)));
    return h;
  }

  function thumbStrip(items, max) {
    const row = el("div", "thumb-strip");
    items.slice(0, max).forEach(it => {
      const t = el("img");
      t.src = it.image; t.alt = ""; t.loading = "lazy"; t.decoding = "async";
      row.appendChild(t);
    });
    return row;
  }

  function chainCard(c, n) {
    const a = el("a", "chain-card ci-" + c.relationship);
    a.href = chainHref(c);
    a.dataset.rel = c.relationship;
    a.appendChild(thumbStrip(c.items, 4));
    const body = el("span", "chain-card-body");
    const top = el("span", "chain-card-top");
    if (n) top.appendChild(el("span", "chain-card-n", String(n).padStart(2, "0")));
    top.appendChild(el("span", `chain-tag chain-tag-${c.relationship}`, RELATIONSHIP_LABELS[c.relationship] || c.relationship));
    body.appendChild(top);
    body.appendChild(el("span", "chain-card-title", c.title));
    body.appendChild(el("span", "chain-card-meta", plural(c.items.length, "version")));
    a.appendChild(body);
    return a;
  }

  // Previous / next across the whole journey: leg opener → its chains → next leg … → last stop.
  function journeySteps() {
    const steps = [{ href: "#/", label: "Start" }];
    LEGS.forEach((g, gi) => {
      steps.push({ href: "#/leg/" + g.id, label: `Leg ${gi + 1} · ${g.name}` });
      g.chains.forEach(c => steps.push({ href: chainHref(c), label: c.title, chain: c }));
    });
    steps.push({ href: "#/last-stop", label: "The last stop" });
    return steps;
  }
  const STEPS = journeySteps();

  function pager(prev, next) {
    const nav = el("nav", "pager");
    nav.setAttribute("aria-label", "Journey");
    if (prev) {
      const a = link("pager-link pager-prev", "", prev.href);
      a.appendChild(el("span", "pager-dir", "← Previous"));
      a.appendChild(el("span", "pager-label", prev.label));
      nav.appendChild(a);
    } else nav.appendChild(el("span"));
    if (next) {
      const a = link("pager-link pager-next", "", next.href);
      a.appendChild(el("span", "pager-dir", "Next →"));
      a.appendChild(el("span", "pager-label", next.label));
      nav.appendChild(a);
    }
    return nav;
  }

  function stepPager(href) {
    const i = STEPS.findIndex(s => s.href === href);
    return pager(i > 0 ? STEPS[i - 1] : null, i >= 0 && i < STEPS.length - 1 ? STEPS[i + 1] : null);
  }

  function offRamp(isLastLeg) {
    const r = (JOURNEY && (isLastLeg && JOURNEY.offRampLast ? JOURNEY.offRampLast : JOURNEY.offRamp)) || {};
    const d = el("div", "off-ramp");
    d.appendChild(link("off-ramp-link", r.link || "Take me to the last stop", "#/last-stop"));
    if (r.note) d.appendChild(el("p", "off-ramp-note", r.note));
    return d;
  }

  // Dots for every chain in the journey, grouped by leg. The current one is lit.
  function journeyMap(current) {
    const wrap = el("nav", "journey-map");
    wrap.setAttribute("aria-label", "Where you are in the journey");
    LEGS.forEach((g, gi) => {
      const leg = el("div", "jm-leg" + (current && g.chains.includes(current) ? " is-here" : ""));
      leg.appendChild(link("jm-leg-name", `${gi + 1} · ${g.name}`, "#/leg/" + g.id));
      const dots = el("div", "jm-dots");
      g.chains.forEach(c => {
        const a = link("jm-dot ci-" + c.relationship + (c === current ? " is-current" : ""), "", chainHref(c));
        a.setAttribute("aria-label", c.title);
        a.title = c.title;
        if (c === current) a.setAttribute("aria-current", "page");
        dots.appendChild(a);
      });
      leg.appendChild(dots);
      wrap.appendChild(leg);
    });
    const end = link("jm-end", "Last stop", "#/last-stop");
    wrap.appendChild(end);
    return wrap;
  }

  /* ---------- view: start ---------- */
  function viewStart(view) {
    const legsWrap = el("section", "leg-cards");
    legsWrap.appendChild(el("p", "block-label", `The journey · ${LEGS.length} legs · ${JOURNEY_CHAINS.length} chains`));
    const grid = el("div", "leg-card-grid");
    LEGS.forEach((g, gi) => {
      const a = link("leg-card", "", "#/leg/" + g.id);
      a.appendChild(el("span", "leg-label", `Leg ${gi + 1} · ${g.name}`));
      a.appendChild(el("span", "leg-card-title", g.title));
      a.appendChild(thumbStrip(g.chains.map(c => c.items[0]), 5));
      a.appendChild(el("span", "chain-card-meta", plural(g.chains.length, "chain")));
      grid.appendChild(a);
    });
    legsWrap.appendChild(grid);
    const actions = el("div", "start-actions");
    if (LEGS.length) actions.appendChild(link("start-btn", "Start the journey →", "#/leg/" + LEGS[0].id));
    actions.appendChild(link("inline-link", "Skip to the last stop", "#/last-stop"));
    actions.appendChild(link("inline-link", "Open the log", "#/log"));
    legsWrap.appendChild(actions);
    const slot = document.getElementById("journey-start") || view;
    slot.replaceChildren(legsWrap);
  }

  /* ---------- view: a leg ---------- */
  function viewLeg(view, id) {
    const gi = LEGS.findIndex(g => g.id === id);
    if (gi < 0) return viewStart(view);
    const g = LEGS[gi];
    view.appendChild(journeyMap(null));
    view.appendChild(pageHead(`Leg ${gi + 1} of ${LEGS.length} · ${g.name}`, g.title, g.opener));
    const list = el("div", "chain-card-list");
    g.chains.forEach((c, i) => list.appendChild(chainCard(c, i + 1)));
    view.appendChild(list);
    const go = el("div", "start-actions");
    if (g.chains.length) go.appendChild(link("start-btn", `Begin with ${g.chains[0].title} →`, chainHref(g.chains[0])));
    view.appendChild(go);
    view.appendChild(stepPager("#/leg/" + g.id));
  }

  /* ---------- view: one chain, one version at a time ---------- */
  function viewChain(view, s, n) {
    const chain = findChain(s);
    if (!chain) return viewStart(view);
    const g = groupOf(chain);
    const total = chain.items.length;
    const v = Math.min(Math.max(1, n || 1), total);
    const it = chain.items[v - 1];

    if (g && !g.unplaced) view.appendChild(journeyMap(chain));

    const section = el("section", "chain chain-" + chain.relationship + " chain-page");
    section.dataset.rel = chain.relationship;
    const crumbs = el("p", "leg-label");
    if (g && !g.unplaced) {
      const gi = LEGS.indexOf(g);
      crumbs.appendChild(link("crumb", `Leg ${gi + 1} · ${g.name}`, "#/leg/" + g.id));
      crumbs.appendChild(document.createTextNode(` · Chain ${g.chains.indexOf(chain) + 1} of ${g.chains.length}`));
    } else if (g) {
      crumbs.appendChild(link("crumb", "Log · " + g.title, "#/log/unplaced"));
      crumbs.appendChild(document.createTextNode(` · ${g.chains.indexOf(chain) + 1} of ${g.chains.length}`));
    }
    section.appendChild(crumbs);
    const header = el("div", "chain-header");
    header.appendChild(el("span", `chain-tag chain-tag-${chain.relationship}`, RELATIONSHIP_LABELS[chain.relationship] || chain.relationship));
    if (chain.title) header.appendChild(el("h1", "chain-title", chain.title));
    section.appendChild(header);
    if (chain.divergencePoint) section.appendChild(el("p", "chain-divergence", `Diverges on: ${chain.divergencePoint}`));
    if (chain.note) section.appendChild(el("p", "chain-note", chain.note));
    if (total > 1) section.appendChild(buildOverview(chain, v));

    // the version in view
    const stage = el("div", "version-stage");
    stage.id = "version";
    const vbar = el("div", "version-bar");
    const prevV = el("a", "compare-btn version-prev", "← Earlier");
    const nextV = el("a", "compare-btn version-next", "Next →");
    if (v > 1) prevV.href = chainHref(chain, v - 1); else prevV.setAttribute("aria-disabled", "true");
    if (v < total) nextV.href = chainHref(chain, v + 1); else nextV.setAttribute("aria-disabled", "true");
    vbar.appendChild(prevV);
    vbar.appendChild(el("span", "version-count block-label", `Version ${v} of ${total}`));
    vbar.appendChild(nextV);
    stage.appendChild(vbar);
    if (v > 1 && it.change) stage.appendChild(buildConnector(it.change, it.role === "contests", () => openCompare(chain, v - 1)));
    stage.appendChild(buildPlate(it));
    if (total > 1) {
      const vbar2 = vbar.cloneNode(true);
      vbar2.classList.add("is-bottom");
      stage.appendChild(vbar2);
    }
    section.appendChild(stage);
    view.appendChild(section);

    if (g && !g.unplaced) {
      const lastInLeg = g.chains[g.chains.length - 1] === chain;
      if (lastInLeg && LEGS.indexOf(g) < LEGS.length - 1) view.appendChild(offRamp(false));
      view.appendChild(stepPager(chainHref(chain)));
    } else if (g) {
      const i = g.chains.indexOf(chain);
      const prev = i > 0 ? { href: chainHref(g.chains[i - 1]), label: g.chains[i - 1].title } : { href: "#/log/unplaced", label: "Back to the log" };
      const next = i < g.chains.length - 1 ? { href: chainHref(g.chains[i + 1]), label: g.chains[i + 1].title } : { href: "#/log/unplaced", label: "Back to the log" };
      view.appendChild(pager(prev, next));
    }
  }

  /* ---------- view: the last stop ---------- */
  function median(nums) {
    const a = nums.slice().sort((x, y) => x - y), m = Math.floor(a.length / 2);
    return a.length % 2 ? a[m] : Math.round((a[m - 1] + a[m]) / 2);
  }

  function platformOf(it) {
    const f = (it.record && it.record.format) || "", s = (it.record && it.record.source) || "";
    if (/^Apple News/.test(f) || /Apple News/.test(s)) return "Apple News";
    if (/Google/.test(f) || /via Google/.test(s) || /notification/i.test(f)) return "Google, from a notification or search";
    if (/Facebook/.test(f)) return "Facebook";
    if (/Instagram/.test(f)) return "Instagram";
    if (/^Web article/.test(f)) return "A web browser";
    return "Other";
  }

  function buildLastStop() {
    const sec = el("section", "last-stop");
    sec.id = "last-stop";
    sec.appendChild(el("h1", "view-title", "The last stop"));
    sec.appendChild(el("p", "isolated-note",
      `Every chain on this log ends with me. Each version here is the one that reached me, one reader${READER.place ? " in the " + READER.place : ""}. Here's how all ${ALL.length} captures got to me.`));

    const tally = {};
    ALL.forEach(it => { const p = platformOf(it); tally[p] = (tally[p] || 0) + 1; });
    const rows = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    const max = rows.length ? rows[0][1] : 1;
    const list = el("ul", "tally");
    rows.forEach(([name, n]) => {
      const li = el("li", "tally-row");
      li.appendChild(el("span", "tally-name", name));
      const bar = el("span", "tally-bar");
      bar.style.setProperty("--w", (n / max * 100).toFixed(1) + "%");
      bar.setAttribute("aria-hidden", "true");
      li.appendChild(bar);
      li.appendChild(el("span", "tally-n", String(n)));
      list.appendChild(li);
    });
    sec.appendChild(list);

    // delays, from chain captures only, where the record shows a clock time
    const timed = [], dated = [];
    C.forEach(c => c.items.forEach(it => {
      const a = arrivalFor(it);
      if (!a) return;
      if (a.minutes != null) timed.push({ it, c, mins: a.minutes });
      else if (a.days != null) dated.push({ it, c, days: a.days });
    }));
    if (timed.length) {
      const longest = timed.reduce((m, x) => (x.mins > m.mins ? x : m));
      const overDay = timed.filter(x => x.mins >= 1440).length;
      const stats = el("dl", "stop-stats");
      [
        ["Chain captures with a clock time", String(timed.length)],
        ["Median delay", formatDuration(median(timed.map(x => x.mins)))],
        ["Took a day or more", `${overDay} of ${timed.length}`],
        ["Longest", `${formatDuration(longest.mins)} · ${longest.it.record.source} · ${longest.c.title}`]
      ].forEach(([k, v]) => { stats.appendChild(el("dt", null, k)); stats.appendChild(el("dd", null, v)); });
      if (dated.length) {
        const oldest = dated.reduce((m, x) => (x.days > m.days ? x : m));
        stats.appendChild(el("dt", null, "Counted in days instead"));
        stats.appendChild(el("dd", null, `${dated.length} more. The oldest was ${plural(oldest.days, "day")} old when it reached me · ${oldest.it.record.source}`));
      }
      sec.appendChild(stats);
      sec.appendChild(el("p", "isolated-note", "I count each delay from the publish or update time on the capture to the moment I took the screenshot. If a capture only shows a date, or a stamp like “1d,” I left it out of the clock-time numbers."));
    }
    const E = JOURNEY && JOURNEY.ending;
    if (E) {
      const box = el("div", "stop-ending");
      if (E.title) box.appendChild(el("h2", "stop-ending-title", E.title));
      (E.text || []).forEach(t => box.appendChild(el("p", null, t)));
      sec.appendChild(box);
    }
    return sec;
  }

  function viewLastStop(view) {
    view.appendChild(journeyMap(null));
    view.appendChild(buildLastStop());
    const actions = el("div", "start-actions");
    actions.appendChild(link("start-btn", "Back to the start", "#/"));
    actions.appendChild(link("inline-link", "Open the log", "#/log"));
    view.appendChild(actions);
  }

  /* ---------- view: the log (everything outside the legs) ---------- */
  const byNewest = (a, b) => b.date.localeCompare(a.date);
  const LOG_TABS = [
    { id: "unplaced", label: "Not placed yet", count: () => UNPLACED.chains.length },
    { id: "isolated", label: "Isolated", count: () => I.length },
    { id: "grids", label: "Grids", count: () => G.length },
    { id: "crops", label: "Crops", count: () => X.length },
    { id: "sequence", label: "Sequence", count: () => S.length },
    { id: "out", label: "Out of scope", count: () => O.length }
  ].filter(t => t.count() > 0);

  function viewLog(view, tab) {
    const t = LOG_TABS.find(x => x.id === tab) || LOG_TABS[0];
    view.appendChild(pageHead("The log", "Everything outside the legs", [
      "This is where captures wait. New chains sit here until I decide which leg they belong to. Isolated captures haven't linked to another version yet. I keep them instead of throwing them out, in case a link turns up later."
    ]));
    const tabs = el("nav", "log-tabs");
    tabs.setAttribute("aria-label", "Log sections");
    LOG_TABS.forEach(x => {
      const a = link("log-tab", "", "#/log/" + x.id);
      a.appendChild(document.createTextNode(x.label + " "));
      a.appendChild(el("span", "tag-count", String(x.count())));
      if (x === t) a.setAttribute("aria-current", "page");
      tabs.appendChild(a);
    });
    view.appendChild(tabs);
    const panel = el("section", "log-panel");
    view.appendChild(panel);

    if (!t) { panel.appendChild(el("p", "empty", "Nothing here yet.")); return; }
    if (t.id === "unplaced") {
      if (UNPLACED.opener) UNPLACED.opener.forEach(p => panel.appendChild(el("p", "isolated-note", p)));
      const list = el("div", "chain-card-list");
      UNPLACED.chains.forEach(c => list.appendChild(chainCard(c)));
      panel.appendChild(list);
    } else if (t.id === "isolated") {
      panel.appendChild(el("p", "isolated-note", "I've logged these, but I haven't found a linked version yet. Each one gets a few words inside the frame. Tap one to open it."));
      panel.appendChild(thumbGallery(I.slice().sort(byNewest), buildWordsCard));
    } else if (t.id === "grids") {
      panel.appendChild(el("p", "isolated-note", "When a few isolated captures make a pattern together, they're annotated as a group, with one caption for the pile."));
      G.forEach(g => panel.appendChild(buildGrid(g)));
    } else if (t.id === "crops") {
      panel.appendChild(el("p", "isolated-note", "When the claim is all in one line, I show the whole capture small and the detail enlarged."));
      const cropWrap = el("div", "crop-list");
      X.slice().sort(byNewest).forEach(x => cropWrap.appendChild(buildCrop(x)));
      panel.appendChild(cropWrap);
    } else if (t.id === "sequence") {
      S.forEach(s => panel.appendChild(buildSequence(s)));
    } else if (t.id === "out") {
      panel.appendChild(el("p", "isolated-note", "I kept these on file, but they're outside the argument. They get the plain caption on purpose. Tap one to open it."));
      panel.appendChild(thumbGallery(O, buildPlainCard));
    }
  }

  /* ---------- thumbnail gallery + viewer ---------- */
  let viewer, viewerState = null;

  function thumbGallery(items, builder) {
    const grid = el("ul", "gallery");
    items.forEach((it, i) => {
      const li = el("li");
      const b = el("button", "gallery-item");
      b.type = "button";
      const t = el("img");
      t.src = it.image; t.alt = ""; t.loading = "lazy"; t.decoding = "async";
      b.appendChild(t);
      b.appendChild(el("span", "ov-date", formatDate(it.date)));
      b.appendChild(el("span", "ov-source", it.record.source));
      b.setAttribute("aria-label", `${it.record.source}, ${formatDate(it.date)}. Open it.`);
      b.addEventListener("click", () => openViewer(items, i, builder));
      li.appendChild(b);
      grid.appendChild(li);
    });
    return grid;
  }

  function renderViewer() {
    const { items, i, builder } = viewerState;
    viewer.querySelector(".cmp-count").textContent = `${i + 1} of ${items.length}`;
    const body = viewer.querySelector(".cmp-body");
    body.replaceChildren(builder(items[i]));
    body.querySelectorAll("img").forEach(x => (x.loading = "eager"));
    viewer.querySelector(".cmp-prev").disabled = i <= 0;
    viewer.querySelector(".cmp-next").disabled = i >= items.length - 1;
    body.scrollTop = 0;
  }

  function openViewer(items, i, builder) {
    if (!viewer) {
      viewer = el("dialog", "compare viewer");
      viewer.setAttribute("aria-label", "Capture");
      const top = el("div", "cmp-top");
      top.appendChild(el("span", "cmp-count block-label"));
      const close = el("button", "cmp-close", "Close"); close.type = "button";
      close.addEventListener("click", () => viewer.close());
      top.appendChild(close);
      viewer.appendChild(top);
      viewer.appendChild(el("div", "cmp-body"));
      const foot = el("div", "cmp-foot");
      const nav = el("div", "cmp-nav");
      const p = el("button", "cmp-prev compare-btn", "← Previous"); p.type = "button";
      const n = el("button", "cmp-next compare-btn", "Next →"); n.type = "button";
      p.addEventListener("click", () => { if (viewerState.i > 0) { viewerState.i--; renderViewer(); } });
      n.addEventListener("click", () => { if (viewerState.i < viewerState.items.length - 1) { viewerState.i++; renderViewer(); } });
      nav.appendChild(p); nav.appendChild(n);
      foot.appendChild(nav);
      viewer.appendChild(foot);
      viewer.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft") p.click();
        if (e.key === "ArrowRight") n.click();
      });
      viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
      document.body.appendChild(viewer);
    }
    viewerState = { items, i, builder };
    renderViewer();
    if (typeof viewer.showModal === "function") viewer.showModal(); else viewer.setAttribute("open", "");
  }

  /* ---------- start page: chain index + filters ---------- */
  function buildIndex() {
    const slot = document.getElementById("chain-index");
    if (!slot) return;
    slot.innerHTML = "";
    const groups = GROUPS.filter(g => g.chains.length);
    const total = groups.reduce((n, g) => n + g.chains.length, 0);
    slot.appendChild(el("p", "block-label", `All chains · ${total}`));
    const wrap = el("div", "chain-index-legs");
    groups.forEach(g => {
      const col = el("div", "ci-leg");
      col.dataset.leg = g.id;
      const gi = LEGS.indexOf(g);
      col.appendChild(link("ci-leg-name", g.unplaced ? g.title : `${gi + 1} · ${g.name}`, g.unplaced ? "#/log/unplaced" : "#/leg/" + g.id));
      const ol = el("ol", "chain-index-list");
      g.chains.forEach(c => {
        const li = el("li", "ci-item ci-" + c.relationship);
        li.dataset.rel = c.relationship;
        const a = link(null, "", chainHref(c));
        a.appendChild(el("span", "ci-mark"));
        a.appendChild(el("span", "ci-title", c.title));
        a.appendChild(el("span", "ci-count", String(c.items.length)));
        li.appendChild(a);
        ol.appendChild(li);
      });
      col.appendChild(ol);
      wrap.appendChild(col);
    });
    slot.appendChild(wrap);
  }

  const FILTER_MATCH = {
    revised: rel => rel === "revised" || rel === "both",
    contested: rel => rel === "contested" || rel === "both",
    both: rel => rel === "both"
  };
  const FILTER_LABELS = { revised: "revised", contested: "contested", both: "revised + contested" };
  const COUNTS = {
    revised: C.filter(c => FILTER_MATCH.revised(c.relationship)).length,
    contested: C.filter(c => FILTER_MATCH.contested(c.relationship)).length,
    both: C.filter(c => FILTER_MATCH.both(c.relationship)).length,
    isolated: G.reduce((n, g) => n + g.items.length, 0) + X.length + I.length
  };
  let currentFilter = null;

  function applyFilter(f) {
    currentFilter = f;
    document.querySelectorAll("#chain-index .ci-item").forEach(s => (s.hidden = !!f && !FILTER_MATCH[f](s.dataset.rel)));
    document.querySelectorAll("#chain-index .ci-leg").forEach(col => (col.hidden = ![...col.querySelectorAll(".ci-item")].some(i => !i.hidden)));
    document.querySelectorAll(".legend [data-filter]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === f)));
    const status = document.getElementById("filter-status");
    if (status) {
      status.innerHTML = "";
      status.hidden = !f;
      if (f) {
        status.appendChild(el("span", null, `Showing ${plural(COUNTS[f], "chain")} tagged ${FILTER_LABELS[f]}. `));
        const all = el("button", "inline-link link-btn", "Show every chain");
        all.type = "button";
        all.addEventListener("click", () => applyFilter(null));
        status.appendChild(all);
      }
    }
  }

  function wireFilters() {
    document.querySelectorAll(".legend [data-filter]").forEach(b => {
      const f = b.dataset.filter;
      const ct = b.querySelector(".tag-count");
      if (ct) ct.textContent = String(COUNTS[f]);
      b.addEventListener("click", () => {
        if (f === "isolated") { location.hash = "#/log/isolated"; return; }
        applyFilter(currentFilter === f ? null : f);
        const idx = document.getElementById("chain-index");
        if (idx && currentFilter) idx.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ---------- routing ---------- */
  function legacy(hash) {
    let m;
    if ((m = hash.match(/^#chain-(.+)$/))) return "#/chain/" + m[1];
    if ((m = hash.match(/^#leg-(.+)$/))) return m[1] === "unplaced" ? "#/log/unplaced" : "#/leg/" + m[1];
    if (hash === "#last-stop") return "#/last-stop";
    if (hash === "#show-isolated") return "#/log/isolated";
    if ((m = hash.match(/^#cap-(.+)$/))) {
      for (const c of C) {
        const i = c.items.findIndex(it => slug(it.id) === m[1]);
        if (i >= 0) return chainHref(c, i + 1);
      }
    }
    return null;
  }

  let lastRoute = null;

  function route() {
    const hash = location.hash || "#/";
    const old = legacy(hash);
    if (old) { location.replace(old); return; }
    let filterFromHash = null;
    const fm = hash.match(/^#show-(revised|contested|both)$/);
    if (fm) filterFromHash = fm[1];

    const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const kind = fm ? "" : (parts[0] || "");
    const view = document.getElementById("log");
    const header = document.querySelector(".site-header");
    view.innerHTML = "";
    document.body.dataset.view = kind || "start";

    if (kind === "leg") viewLeg(view, parts[1]);
    else if (kind === "chain") viewChain(view, parts[1], parseInt(parts[2], 10));
    else if (kind === "last-stop") viewLastStop(view);
    else if (kind === "log") viewLog(view, parts[1]);
    else viewStart(view);

    const isStart = document.body.dataset.view === "start";
    if (header) header.hidden = !isStart;
    document.querySelectorAll(".site-nav a[data-nav]").forEach(a => {
      const on = (a.dataset.nav === "log" && kind === "log") || (a.dataset.nav === "journey" && kind !== "log");
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (isStart && filterFromHash) applyFilter(filterFromHash);

    // Titles for the tab and for screen readers
    const h = view.querySelector("h1");
    document.title = h && !isStart ? `${h.textContent} · Signal Drift` : "Signal Drift";

    // A new chain or page starts at the top. Stepping through versions
    // keeps the overview in place and brings the version into view.
    const sameChain = kind === "chain" && lastRoute && lastRoute[0] === "chain" && lastRoute[1] === parts[1];
    if (sameChain) {
      const stage = document.getElementById("version");
      if (stage && stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
    lastRoute = [kind, parts[1]];

    // keep the version in view lit in the thread strip
    const row = view.querySelector(".overview-row"), cur = view.querySelector(".ov-step.is-current");
    if (row && cur) row.scrollLeft = Math.max(0, cur.offsetLeft - row.offsetLeft - (row.clientWidth - cur.offsetWidth) / 2);

    view.querySelectorAll(".plate img").forEach(i => i.addEventListener("load", layoutAll, { once: true }));
    requestAnimationFrame(layoutAll);
    document.dispatchEvent(new CustomEvent("signaldrift:render"));
  }

  function init() {
    if (!ALL.length) {
      document.getElementById("log").innerHTML = "<p class='empty'>No captures yet.</p>";
      return;
    }
    buildIndex();
    wireFilters();
    window.addEventListener("hashchange", route);
    let t;
    window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(layoutAll, 120); });
    window.addEventListener("load", layoutAll);
    // arrow keys step through versions on a chain page
    document.addEventListener("keydown", e => {
      if (document.body.dataset.view !== "chain" || e.target.closest("input, textarea, dialog") || e.metaKey || e.ctrlKey || e.altKey) return;
      const sel = e.key === "ArrowLeft" ? ".version-prev" : e.key === "ArrowRight" ? ".version-next" : null;
      const a = sel && document.querySelector(sel + "[href]");
      if (a) { e.preventDefault(); location.hash = a.getAttribute("href"); }
    });
    route();
  }

  window.SignalDriftLayout = () => layoutAll();
  init();
})();
