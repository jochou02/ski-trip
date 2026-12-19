// Saves each day's driving route for the Canada map into map-routes.js.
// Run from the repo root after changing a "route" in trip.js:  node tools/routes.mjs
// Uses the public OSRM demo router (router.project-osrm.org); only place coordinates are sent.
import fs from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync("trip.js", "utf8"), ctx);
const M = ctx.window.TRIP.map;
const at = Object.fromEntries(M.places.map((p) => [p.id, p.at]));
const out = {};
for (const day of M.plan) {
  if (!day.route || day.route.length < 2) continue;
  const pts = day.route.map((r) => (typeof r === "string" ? at[r] : r));
  if (pts.some((p) => !p)) throw new Error(`${day.date}: unknown place in route`);
  const url = "https://router.project-osrm.org/route/v1/driving/" +
    pts.map(([lat, lng]) => `${lng},${lat}`).join(";") + "?overview=full&geometries=polyline";
  const res = await fetch(url);
  const j = await res.json();
  if (j.code !== "Ok") throw new Error(`${day.date}: ${j.code} ${j.message || ""}`);
  const r = j.routes[0];
  out[day.date] = { km: Math.round(r.distance / 1000), min: Math.round(r.duration / 60), line: r.geometry };
  console.log(day.date, out[day.date].km, "km", out[day.date].min, "min", r.geometry.length, "chars");
  await new Promise((ok) => setTimeout(ok, 1100)); // the demo server allows about one request a second
}
fs.writeFileSync("map-routes.js",
  "// Made by tools/routes.mjs from the routes in trip.js (road shapes from OSRM, OpenStreetMap data). Don't edit by hand.\n" +
  "window.TRIP_ROUTES = " + JSON.stringify(out, null, 1) + ";\n");
