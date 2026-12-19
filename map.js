// Canada leg map. Reads TRIP.map from trip.js and the road shapes from map-routes.js.
(function () {
  const M = window.TRIP.map, ROUTES = window.TRIP_ROUTES || {};
  const box = document.getElementById("map");
  if (!M || !box || !window.L) return;

  const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dt = (s) => new Date(s + "T12:00:00Z");
  const longDay = (s) => { const d = dt(s); return `${DOW[d.getUTCDay()]} ${MON[d.getUTCMonth()]} ${d.getUTCDate()}`; };
  const shortDay = (s) => { const d = dt(s); return `${DOW[d.getUTCDay()]} ${d.getUTCDate()}`; };

  // Categories: color + a small icon inside the pin (Lucide-style strokes).
  const CATS = {
    airport: { name: "Airport", color: "#C9C7BE",
      icon: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>' },
    lodging: { name: "Lodging", color: "#5DCAA5",
      icon: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>' },
    ski: { name: "Ski resort", color: "#85B7EB",
      icon: '<path d="M3 17 17 3"/><path d="M7 21 21 7"/><path d="M17 3c1.5-.5 2.5.5 2 2"/><path d="M21 7c.5 1.5-.5 2.5-2 2"/><circle cx="6" cy="6" r="1.6"/><path d="M14 20 18 16"/>' },
    sight: { name: "Sightseeing", color: "#F2B75B",
      icon: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>' }
  };
  const svg = (paths) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  // Which days each place appears on, from the plan.
  const visits = {};
  for (const day of M.plan) for (const [id, what] of day.stops || []) (visits[id] ||= []).push([day.date, what]);

  const map = L.map(box, { scrollWheelZoom: false, zoomSnap: 0.25, maxZoom: 16 });
  // Esri dark basemap (no key needed): gray roads/water, dark hillshade for the mountains, labels on top.
  const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services/";
  map.createPane("shade").style.zIndex = 210;
  map.createPane("labels").style.zIndex = 450;
  map.getPane("labels").style.pointerEvents = "none";
  L.tileLayer(ESRI + "Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16,
    attribution: 'Tiles &copy; Esri, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
  L.tileLayer(ESRI + "Elevation/World_Hillshade_Dark/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, pane: "shade", opacity: 0.45, className: "shade" }).addTo(map);
  L.tileLayer(ESRI + "Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, pane: "labels" }).addTo(map);

  const markers = {};
  for (const p of M.places) {
    const c = CATS[p.cat];
    const icon = L.divIcon({ className: "pin-wrap", iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -12],
      html: `<span class="pin pin-${p.cat}" style="--pin:${c.color}">${svg(c.icon)}</span>` });
    const rows = (visits[p.id] || []).map(([d, w]) => `<li><b>${longDay(d)}</b> · ${esc(w)}</li>`).join("");
    const popup = `<div class="pop-cat" style="color:${c.color}">${c.name}</div><div class="pop-name">${esc(p.name)}</div>` +
      (p.note ? `<div class="pop-note">${esc(p.note)}</div>` : "") + (rows ? `<ul class="pop-days">${rows}</ul>` : "");
    markers[p.id] = L.marker(p.at, { icon, title: p.name, riseOnHover: true, zIndexOffset: p.cat === "lodging" ? 500 : 0 })
      .bindPopup(popup, { maxWidth: 260 }).addTo(map);
  }

  // Decode an OSRM polyline (precision 5).
  const decode = (s) => {
    const pts = []; let i = 0, lat = 0, lng = 0;
    while (i < s.length) {
      for (const k of [0, 1]) {
        let shift = 0, out = 0, b;
        do { b = s.charCodeAt(i++) - 63; out |= (b & 31) << shift; shift += 5; } while (b >= 32);
        const v = out & 1 ? ~(out >> 1) : out >> 1;
        if (k === 0) lat += v; else lng += v;
      }
      pts.push([lat / 1e5, lng / 1e5]);
    }
    return pts;
  };
  const lines = {};
  for (const [d, r] of Object.entries(ROUTES)) lines[d] = decode(r.line);

  // Legend
  document.getElementById("map-legend").innerHTML = Object.values(CATS).map((c) =>
    `<li><span class="pin pin-sm" style="--pin:${c.color}">${svg(c.icon)}</span>${c.name}</li>`).join("") +
    `<li><span class="route-key"></span>Day's drive</li>`;

  // Day buttons: "All", then one per day. A day shows its drive and dims the other pins.
  const daysEl = document.getElementById("map-days"), planEl = document.getElementById("map-plan");
  daysEl.innerHTML = `<button type="button" data-day="" aria-pressed="true">All</button>` +
    M.plan.map((d) => `<button type="button" data-day="${d.date}" aria-pressed="false">${shortDay(d.date)}</button>`).join("");

  const all = L.latLngBounds(M.places.map((p) => p.at));
  const fit = (b, o) => map.fitBounds(b, Object.assign(box.clientWidth < 500
    ? { paddingTopLeft: [16, 16], paddingBottomRight: [16, 40] } : { paddingTopLeft: [36, 30], paddingBottomRight: [36, 44] }, o));
  let routeLayer = null;
  const show = (date) => {
    map.closePopup();
    if (routeLayer) { routeLayer.remove(); routeLayer = null; }
    daysEl.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.day === date)));
    const day = M.plan.find((d) => d.date === date);
    const on = new Set(day ? (day.stops || []).map((s) => s[0]).concat((day.route || []).filter((r) => typeof r === "string")) : M.places.map((p) => p.id));
    for (const [id, m] of Object.entries(markers)) m.getElement()?.classList.toggle("dim", !on.has(id));
    if (!day) {
      planEl.innerHTML = `<span class="muted">Tap a pin for what happens there, or pick a day to see its drive.</span>`;
      fit(all);
      return;
    }
    const r = ROUTES[date];
    planEl.innerHTML = `<b>${longDay(date)}</b> ${esc(day.text)}` + (r ? ` <span class="muted">· ~${r.km} km of driving</span>` : "");
    let b = L.latLngBounds([...on].map((id) => markers[id].getLatLng()));
    if (lines[date]) {
      routeLayer = L.layerGroup([
        L.polyline(lines[date], { color: "#161615", weight: 7, opacity: 0.8, interactive: false }),
        L.polyline(lines[date], { color: "#F1EFE8", weight: 3.5, opacity: 0.95, interactive: false })
      ]).addTo(map);
      b = b.extend(L.latLngBounds(lines[date]));
    }
    fit(b, { maxZoom: 13 });

  };
  // Keep the map's idea of its size right if the page reflows (fonts, phone rotation).
  if (window.ResizeObserver) new ResizeObserver(() => map.invalidateSize()).observe(box);
  daysEl.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.day); });
  show("");
})();
