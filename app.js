// Layout code. Reads window.TRIP from trip.js; no trip data here.
(function () {
  const T = window.TRIP;
  const DAY = 86400000;
  const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const TYPE_NAME = { ski: "Ski", travel: "Flight", rest: "Rest" };
  const TYPE_PLURAL = { ski: "ski days", travel: "travel days", rest: "rest days" };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Icons (Lucide-style strokes, 24x24).
  const PATHS = {
    ski: '<path d="M3 17 17 3"/><path d="M7 21 21 7"/><path d="M17 3c1.5-.5 2.5.5 2 2"/><path d="M21 7c.5 1.5-.5 2.5-2 2"/><circle cx="6" cy="6" r="1.6"/><path d="M14 20 18 16"/>',
    travel: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    rest: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>'
  };
  const USERS = '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>';
  const BED = '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>';
  const CHECK = '<path d="M20 6 9 17l-5-5"/>';
  const svg = (paths, name, w = 2) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${name}">${paths}</svg>`;
  const icon = (t) => t ? svg(PATHS[t], TYPE_NAME[t]) : "";
  const bed = svg(BED, "Staying in");
  const ok = `<span class="ok" title="Confirmed">${svg(CHECK, "Confirmed", 3.5)}</span>`;
  const okIf = (c) => c ? ok : "";
  const status = (c) => c ? `<span class="status status-ok">${ok}Confirmed</span>` : `<span class="status status-tbd">Tentative</span>`;
  // "with": initials of who's along that day, e.g. "TX".
  const withHtml = (who) => who ? `<span class="friends">${svg(USERS, "With")}<span class="with-word">With </span><span class="who">${esc(who)}</span></span>` : "";
  const tag = (t) => t ? `<span class="tag tag-${t}">${icon(t)}<span class="tag-text">${TYPE_NAME[t]}</span></span>` : "";

  // A day is either {type, label, time, confirmed} or {parts: [{type, label, time, confirmed}, ...]}.
  const parts = (d) => d.parts || (d.type || d.label ? [{ type: d.type, label: d.label, time: d.time, confirmed: d.confirmed }] : []);
  const flights = (d) => parts(d).filter((p) => p.type === "travel");
  const acts = (d) => parts(d).filter((p) => p.type !== "travel");
  const types = (d) => [...new Set(parts(d).map((p) => p.type).filter(Boolean))];
  const notes = (d) => d.notes || (d.note ? [d.note] : []);
  const stayOf = (d) => d.stay || T.locations[d.loc].stay || T.locations[d.loc].label;
  const tags = (d) => `<span class="tags">${types(d).map(tag).join("")}</span>`;
  const typeCls = (d) => types(d).map((t) => ` day-${t}`).join("");
  const dest = (route) => route.split("→").pop().trim();
  const plainText = (d) => parts(d).map((p) => p.label + (p.time ? " " + p.time : "") + (p.confirmed ? " (confirmed)" : ""))
    .concat(notes(d), ["Staying in " + stayOf(d) + (d.stayConfirmed ? " (confirmed)" : "")]).join("; ");

  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
  const iso = (t) => new Date(t).toISOString().slice(0, 10);
  const md = (t) => { const d = new Date(t); return `${MON[d.getUTCMonth()]} ${d.getUTCDate()}`; };
  const dowIdx = (t) => (new Date(t).getUTCDay() + 6) % 7; // Monday = 0

  // Theme and location colors -> CSS variables.
  const theme = T.theme || "dark";
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="color-scheme"]').content = theme === "auto" ? "light dark" : theme;
  const vars = (mode) => Object.entries(T.locations).map(([k, v]) =>
    `.loc-${k}{--bg:${v[mode].bg};--fg:${v[mode].text};--bd:${v[mode].border || v.light.border}}`).join("");
  const css = theme === "auto" ? vars("light") + "@media (prefers-color-scheme: dark){" + vars("dark") + "}" : vars(theme);
  document.head.insertAdjacentHTML("beforeend", `<style>${css}</style>`);

  const byDate = Object.fromEntries(T.days.map((d) => [d.date, d]));
  const start = parse(T.gridStart), end = parse(T.gridEnd);
  const sorted = [...T.days].sort((a, b) => a.date.localeCompare(b.date));
  const first = parse(sorted[0].date), last = parse(sorted[sorted.length - 1].date);

  document.title = T.trip;
  document.getElementById("title").textContent = T.trip;
  document.getElementById("range").textContent =
    `${md(first)} – ${md(last)}, ${new Date(last).getUTCFullYear()} · color = where I'm sleeping that night`;

  // Legend
  document.getElementById("legend").innerHTML =
    Object.entries(T.locations).map(([k, v]) => `<li><span class="swatch loc loc-${k}"></span>${esc(v.label)}</li>`).join("") +
    `<li class="sep"></li>` + Object.keys(PATHS).map((t) => `<li>${tag(t)}</li>`).join("") +
    `<li class="icons">Striped = flight day</li>` +
    `<li class="sep"></li><li class="icons">${ok}Confirmed (no ✓ = tentative)</li>` +
    `<li class="icons">${bed}Staying in</li>` +
    `<li class="icons"><span class="friends">${svg(USERS, "With")}Who's with me</span></li>`;

  // Grid (Mon–Sun). Every day has the same rows, in this order, so they line up across a week:
  // date + tags, flight, resort/activity, notes, where I'm staying, who's with me.
  const cellHtml = (d, num, week) => {
    const where = T.locations[d.loc].label;
    const fl = flights(d).map((p) => `<div class="line flight">${icon("travel")}<span>` +
      `<span class="full-t">${esc(p.label)}</span><span class="short-t">${esc(dest(p.label))}</span>` +
      (p.time ? `<span class="time">${esc(p.time)}</span>` : "") + `${okIf(p.confirmed)}</span></div>`).join("");
    const ac = acts(d).map((p, i) => `<div class="line act label-${p.type || "none"}">` +
      `<span class="full-t">${esc(p.label)}</span><span class="short-t">${esc(i === 0 && d.short ? d.short : p.label)}</span>` +
      (p.time ? `<span class="time">${esc(p.time)}</span>` : "") + `${okIf(p.confirmed)}</div>`).join("");
    return `<div class="cell loc loc-${d.loc}${typeCls(d)}" role="gridcell" data-week="${week}" data-date="${d.date}" tabindex="0" title="${esc(where)}: ${esc(plainText(d))}">
      <div class="s s-top"><span class="num">${num}</span>${tags(d)}</div>
      <div class="s s-flight">${fl}</div>
      <div class="s s-act">${ac}</div>
      <div class="s s-notes">${notes(d).map((n) => `<div class="note">${esc(n)}</div>`).join("")}</div>
      <div class="s s-stay"><div class="line stay">${bed}<span>${esc(stayOf(d))}${okIf(d.stayConfirmed)}</span></div></div>
      <div class="s s-with">${withHtml(d.with)}</div></div>`;
  };
  let g = DOW.map((d) => `<div class="dow" role="columnheader">${d}</div>`).join("");
  for (let i = 0; i < dowIdx(start); i++) g += `<div class="cell blank" data-week="0"></div>`;
  for (let t = start, week = 0; t <= end; t += DAY) {
    if (t !== start && dowIdx(t) === 0) week++;
    const d = byDate[iso(t)];
    const n = new Date(t).getUTCDate();
    const num = n === 1 || t === start ? md(t) : n;
    g += d ? cellHtml(d, num, week)
      : `<div class="cell empty" role="gridcell" data-week="${week}"><div class="s s-top"><span class="num">${num}</span></div></div>`;
  }
  const grid = document.getElementById("grid");
  grid.innerHTML = g;

  // Phone: tap a day to open its details in a card under that week.
  const phone = window.matchMedia("(max-width: 640px)");
  const closeCard = () => {
    grid.querySelector(".detail")?.remove();
    grid.querySelector(".cell.selected")?.classList.remove("selected");
  };
  const openCard = (cell) => {
    const was = cell.classList.contains("selected");
    closeCard();
    if (was) return;
    const d = byDate[cell.dataset.date], t = parse(d.date);
    cell.classList.add("selected");
    const row = grid.querySelectorAll(`[data-week="${cell.dataset.week}"]`);
    const card = document.createElement("div");
    card.className = `detail loc loc-${d.loc}`;
    card.innerHTML = `<div class="detail-head"><strong>${DOW[dowIdx(t)]} ${md(t)}</strong>
        <span>${esc(T.locations[d.loc].label)}</span>
        <button type="button" class="close" aria-label="Close">×</button></div>` +
      flights(d).map((p) => `<div class="detail-row">${tag("travel")}<span class="label-travel">${esc(p.label)}</span>` +
        (p.time ? `<span class="time">${esc(p.time)}</span>` : "") + status(p.confirmed) + `</div>`).join("") +
      acts(d).map((p) => `<div class="detail-row">${tag(p.type)}<span class="label-${p.type || "none"}">${esc(p.label)}</span>` +
        (p.time ? `<span class="time">${esc(p.time)}</span>` : "") + okIf(p.confirmed) + `</div>`).join("") +
      (notes(d).length ? `<ul class="detail-notes">${notes(d).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "") +
      `<div class="detail-row detail-stay"><span class="tag tag-stay">${bed}<span class="tag-text">Stay</span></span>` +
        `<span>${esc(stayOf(d))}</span>${status(d.stayConfirmed)}</div>` +
      (d.with ? `<div class="detail-row">${withHtml(d.with)}</div>` : "");
    card.querySelector(".close").addEventListener("click", closeCard);
    row[row.length - 1].after(card);
    card.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };
  grid.addEventListener("click", (e) => {
    const cell = e.target.closest(".cell[data-date]");
    if (cell && phone.matches) openCard(cell);
  });
  grid.addEventListener("keydown", (e) => {
    const cell = e.target.closest(".cell[data-date]");
    if (cell && phone.matches && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCard(cell); }
  });
  phone.addEventListener("change", closeCard);

  // Summary, counted from the data
  const count = (type) => T.days.filter((d) => types(d).includes(type)).length;
  const allFlights = T.days.flatMap(flights);
  document.getElementById("summary").innerHTML = Object.keys(PATHS)
    .map((t) => `<span>${tag(t)}<strong>${count(t)}</strong> ${count(t) === 1 ? TYPE_PLURAL[t].slice(0, -1) : TYPE_PLURAL[t]}</span>`).join("") +
    `<span>${ok}<strong>${allFlights.filter((p) => p.confirmed).length} of ${allFlights.length}</strong> flights confirmed</span>`;

  // Stops: date ranges built from the nights in the data
  const runs = (loc) => {
    const out = [];
    for (const d of sorted) {
      const t = parse(d.date), r = out[out.length - 1];
      if (d.loc !== loc) continue;
      if (r && r.end + DAY === t) r.end = t; else out.push({ start: t, end: t });
    }
    return out.map((r) => r.start === r.end
      ? (r.end === last ? `from ${md(r.start)}` : md(r.start))
      : `${md(r.start)} – ${md(r.end)}`).join(" and ");
  };
  document.getElementById("stops").innerHTML = T.stops.map((s) => `<li>
    <span class="swatch loc loc-${s.loc}"></span>
    <div><span class="name">${esc(T.locations[s.loc].label)}</span><span class="dates">${runs(s.loc)}</span></div>
    <div class="area">${esc(s.area)}</div></li>`).join("");
})();
