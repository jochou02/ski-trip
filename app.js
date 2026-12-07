// Layout code. Reads window.TRIP from trip.js; no trip data here.
(function () {
  const T = window.TRIP;
  const DAY = 86400000;
  const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const TYPE_NAME = { ski: "Ski", travel: "Flight", rest: "Rest" };
  const TYPE_PLURAL = { ski: "ski days", travel: "travel days", rest: "rest days" };

  // Icons (Lucide-style strokes, 24x24).
  const PATHS = {
    ski: '<path d="M3 17 17 3"/><path d="M7 21 21 7"/><path d="M17 3c1.5-.5 2.5.5 2 2"/><path d="M21 7c.5 1.5-.5 2.5-2 2"/><circle cx="6" cy="6" r="1.6"/><path d="M14 20 18 16"/>',
    travel: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    rest: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>'
  };
  const icon = (t) => t ? `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${TYPE_NAME[t]}">${PATHS[t]}</svg>` : "";

  const tag = (t) => t ? `<span class="tag tag-${t}">${icon(t)}<span class="tag-text">${TYPE_NAME[t]}</span></span>` : "";
  const labelHtml = (d) => `<span class="label label-${d.type || "none"}">${esc(d.label)}</span>` +
    (d.note ? `<span class="note">${esc(d.note)}</span>` : "");
  const typeCls = (d) => d.type ? ` day-${d.type}` : "";

  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d); };
  const iso = (t) => new Date(t).toISOString().slice(0, 10);
  const md = (t) => { const d = new Date(t); return `${MON[d.getUTCMonth()]} ${d.getUTCDate()}`; };
  const dowIdx = (t) => (new Date(t).getUTCDay() + 6) % 7; // Monday = 0
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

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
    `<li class="icons">Striped = flight day</li>`;

  // Grid (Mon–Sun)
  let g = DOW.map((d) => `<div class="dow" role="columnheader">${d}</div>`).join("");
  for (let i = 0; i < dowIdx(start); i++) g += `<div></div>`;
  for (let t = start; t <= end; t += DAY) {
    const d = byDate[iso(t)];
    const dt = new Date(t), n = dt.getUTCDate();
    const num = n === 1 || t === start ? md(t) : n;
    if (!d) { g += `<div class="cell empty" role="gridcell"><div class="top"><span class="num">${num}</span></div></div>`; continue; }
    const where = T.locations[d.loc].label;
    g += `<a class="cell loc loc-${d.loc}${typeCls(d)}" role="gridcell" href="#d-${d.date}" title="${esc(where)}: ${esc(d.label)}">
      <div class="top"><span class="num">${num}</span>${tag(d.type)}</div>
      ${labelHtml(d)}</a>`;
  }
  document.getElementById("grid").innerHTML = g;

  // Phone list, grouped by week
  let l = "";
  for (let t = first; t <= last; t += DAY) {
    if (dowIdx(t) === 0 || t === first) l += `<li class="week">Week of ${md(t - dowIdx(t) * DAY)}</li>`;
    const d = byDate[iso(t)];
    if (!d) continue;
    l += `<li id="d-${d.date}" class="loc loc-${d.loc}${typeCls(d)}"><span class="date">${DOW[dowIdx(t)]} ${md(t)}</span>
      <span class="what">${labelHtml(d)}<span class="where">${esc(T.locations[d.loc].label)}</span></span>${tag(d.type)}</li>`;
  }
  document.getElementById("list").innerHTML = l;

  // Summary, counted from the data
  const count = (type) => T.days.filter((d) => d.type === type).length;
  document.getElementById("summary").innerHTML = Object.keys(PATHS)
    .map((t) => `<span>${tag(t)}<strong>${count(t)}</strong> ${count(t) === 1 ? TYPE_PLURAL[t].slice(0, -1) : TYPE_PLURAL[t]}</span>`).join("");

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
