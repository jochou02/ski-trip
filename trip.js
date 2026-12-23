// All trip data lives here. Edit this file to change dates, labels, stops or colors;
// the layout code in app.js reads everything from this object.
// type: "ski" | "travel" | "rest" | null (no tag). loc = where I sleep that night.
// label: resort for ski days, route for travel days ("A → B"). time: optional, e.g. "6–9am".
// A day with two activities (fly in, then ski) uses "parts": [{type, label, time}, ...] instead of type/label.
// notes: optional list of small lines, shown in the day card (tap a day), not on the calendar tile.
// plan: optional itinerary for the day card, as [time, what] pairs, e.g. ["8:00am", "Sunrise at the lake"].
// short: optional label for the small phone calendar (default: the resort, or a flight's destination).
// confirmed: true marks something booked (on a day, or on one of its parts); everything else shows as tentative.
// stay: where I sleep that night (town/area, no hotel names); defaults to the location's "stay".
// stayConfirmed: true once that night's lodging is booked.
window.TRIP = {
  "trip": "Ski trip 2027",
  "weekStart": "Monday",
  "gridStart": "2027-01-18",
  "gridEnd": "2027-02-21",
  "theme": "dark",            // "dark", "light", or "auto" (follow the phone/computer setting)
  "locations": {
    "home":   {"label": "Home",    "stay": "Home", "light": {"bg": "#F1EFE8", "text": "#444441", "border": "#B4B2A9"}, "dark": {"bg": "#444441", "text": "#F1EFE8"}},
    "utah":   {"label": "Utah",    "stay": "Big Cottonwood", "light": {"bg": "#EEEDFE", "text": "#3C3489", "border": "#AFA9EC"}, "dark": {"bg": "#3C3489", "text": "#EEEDFE"}},
    "lakelouise": {"label": "Lake Louise", "stay": "Lake Louise", "light": {"bg": "#FAEEDA", "text": "#633806", "border": "#EF9F27"}, "dark": {"bg": "#633806", "text": "#FAEEDA"}},
    "banff":  {"label": "Banff",   "stay": "Banff", "light": {"bg": "#E1F5EE", "text": "#085041", "border": "#5DCAA5"}, "dark": {"bg": "#085041", "text": "#E1F5EE"}},
    "tahoe":  {"label": "Tahoe",   "stay": "Olympic Valley", "light": {"bg": "#E6F1FB", "text": "#0C447C", "border": "#85B7EB"}, "dark": {"bg": "#0C447C", "text": "#E6F1FB"}},
    "bigsky": {"label": "Big Sky", "stay": "Big Sky", "light": {"bg": "#FAECE7", "text": "#712B13", "border": "#F0997B"}, "dark": {"bg": "#712B13", "text": "#FAECE7"}}
  },
  "stops": [
    {"loc": "utah",   "area": "Park City (Jan 20–21), Big Cottonwood Canyon (Jan 22–25)"},
    {"loc": "lakelouise", "area": "Lake Louise village, Alberta"},
    {"loc": "banff",  "area": "Banff town, Alberta"},
    {"loc": "tahoe",  "area": "Olympic Valley (Palisades Tahoe), CA"},
    {"loc": "bigsky", "area": "Big Sky, MT"},
    {"loc": "home",   "area": "Portland, OR"}
  ],
  // Map of the Canada leg. places: pins (cat = airport | lodging | ski | sight; note = an extra popup line).
  // plan: one entry per day; stops = [place id, what happens there], which also fills each pin's popup;
  // route = the day's drive, as place ids or [lat, lng] for a point without a pin.
  // Road shapes for the routes are saved in map-routes.js; run node tools/routes.mjs after changing a route.
  "map": {
    "title": "Canada leg map",
    "places": [
      {"id": "yyc",       "cat": "airport", "name": "Calgary International Airport (YYC)", "at": [51.1217, -114.0081], "note": "Rental car for the four of us"},
      {"id": "mountaineer","cat": "lodging", "name": "Mountaineer Lodge, Lake Louise", "at": [51.4245, -116.1773], "note": "Nights of Jan 26 to 29 · free parking, 5 min drive to the ski resort"},
      {"id": "aspen",     "cat": "lodging", "name": "Banff Aspen Lodge, Banff", "at": [51.1814, -115.5687], "note": "Nights of Jan 30 to Feb 1 · free parking; free SkiBig3 ski shuttle stop about 1 min walk"},
      {"id": "llski",     "cat": "ski",     "name": "Lake Louise Ski Resort", "at": [51.4419, -116.1622]},
      {"id": "sunshine",  "cat": "ski",     "name": "Banff Sunshine Village", "at": [51.0785, -115.7765]},
      {"id": "norquay",   "cat": "ski",     "name": "Mt Norquay", "at": [51.2053, -115.6068], "note": "Optional"},
      {"id": "lakelouise","cat": "sight",   "name": "Lake Louise (lakeshore)", "at": [51.4117, -116.2337]},
      {"id": "morants",   "cat": "sight",   "name": "Morant's Curve", "at": [51.3995, -116.1272]},
      {"id": "bow",       "cat": "sight",   "name": "Bow Lake", "at": [51.677, -116.459], "note": "Icefields Parkway"},
      {"id": "peyto",     "cat": "sight",   "name": "Peyto Lake Viewpoint", "at": [51.7171, -116.5076], "note": "Icefields Parkway"},
      {"id": "emerald",   "cat": "sight",   "name": "Emerald Lake", "at": [51.4434, -116.5308], "note": "Yoho National Park, BC"},
      {"id": "johnston",  "cat": "sight",   "name": "Johnston Canyon", "at": [51.2455, -115.8399]},
      {"id": "vermilion", "cat": "sight",   "name": "Vermilion Lakes", "at": [51.1808, -115.5942]},
      {"id": "minnewanka","cat": "sight",   "name": "Lake Minnewanka", "at": [51.2526, -115.4943], "note": "Day-use area at the west end"},
      {"id": "surprise",  "cat": "sight",   "name": "Surprise Corner", "at": [51.1677, -115.5598]},
      {"id": "gondola",   "cat": "sight",   "name": "Banff Gondola", "at": [51.1479, -115.5555], "note": "Optional"},
      {"id": "hotsprings","cat": "sight",   "name": "Banff Upper Hot Springs", "at": [51.1508, -115.5609]}
    ],
    "plan": [
      {"date": "2027-01-26", "text": "Fly into YYC, pick up the car, drive ~2 hrs to Lake Louise.",
       "stops": [["yyc", "Fly in, pick up the car"], ["mountaineer", "Check in"]], "route": ["yyc", "mountaineer"]},
      {"date": "2027-01-27", "text": "Sunrise at Lake Louise, ski Lake Louise, evening skate.",
       "stops": [["lakelouise", "Sunrise (or Fairview Lookout), evening skate"], ["llski", "Ski"]], "route": ["mountaineer", "lakelouise", "llski", "lakelouise", "mountaineer"]},
      {"date": "2027-01-28", "text": "Morant's Curve at sunrise, ski Lake Louise, Emerald Lake at dusk.",
       "stops": [["morants", "Sunrise"], ["llski", "Ski"], ["emerald", "Dusk"]],
       "route": ["mountaineer", "morants", "llski", "emerald", "mountaineer"]},
      {"date": "2027-01-29", "text": "Ski Lake Louise (optional Fairview Lookout hike at sunrise).",
       "stops": [["lakelouise", "Optional Fairview Lookout at sunrise"], ["llski", "Ski"]], "route": ["mountaineer", "llski", "mountaineer"]},
      {"date": "2027-01-30", "text": "No skiing. Icefields Parkway at sunrise (Bow Lake, Peyto Lake), Johnston Canyon, check in, Lake Minnewanka, Vermilion Lakes at sunset, Upper Hot Springs.",
       "stops": [["mountaineer", "Check out"], ["bow", "Sunrise"], ["peyto", "Viewpoint"], ["johnston", "Ice walk"], ["aspen", "Check in"],
                 ["minnewanka", "Afternoon"], ["vermilion", "Sunset"], ["hotsprings", "Evening"]],
       "route": ["mountaineer", "bow", "peyto", "johnston", "aspen", "minnewanka", "vermilion", "hotsprings", "aspen"]},
      {"date": "2027-01-31", "text": "Ski Sunshine Village (free SkiBig3 shuttle from near the hotel); Banff Gondola in the evening (optional).",
       "stops": [["sunshine", "Ski"], ["gondola", "Evening (optional)"]], "route": []},
      {"date": "2027-02-01", "text": "Ski Sunshine or Norquay (free SkiBig3 shuttle); free evening in Banff.",
       "stops": [["sunshine", "Ski (one of two)"], ["norquay", "Ski (one of two)"]], "route": []},
      {"date": "2027-02-02", "text": "Check out, Surprise Corner, drive to YYC and fly out.",
       "stops": [["aspen", "Check out"], ["surprise", "Viewpoint"], ["yyc", "Fly out"]], "route": ["aspen", "surprise", "yyc"]}
    ]
  },
  "days": [
    {"date":"2027-01-19","loc":"home","type":null,"label":"Home day"},
    {"date":"2027-01-20","loc":"utah","parts":[
      {"type":"travel","label":"PDX → SLC","time":"6–9am","confirmed":true},
      {"type":"ski","label":"Deer Valley"}],"stay":"Park City"},
    {"date":"2027-01-21","loc":"utah","type":"ski","label":"Deer Valley","stay":"Park City"},
    {"date":"2027-01-22","loc":"utah","type":"ski","label":"Deer Valley","notes":["Move Park City → Big Cottonwood"]},
    {"date":"2027-01-23","loc":"utah","type":"rest","label":"Fun day in Salt Lake City","short":"SLC fun day"},
    {"date":"2027-01-24","loc":"utah","type":"ski","label":"Brighton"},
    {"date":"2027-01-25","loc":"utah","type":"ski","label":"Brighton"},
    {"date":"2027-01-26","loc":"lakelouise","type":"travel","label":"SLC → Calgary","confirmed":true,"plan":[
      ["Afternoon","Land at YYC, pick up the rental car"],
      ["Evening","Drive ~2 hrs to Lake Louise, check in"]]},
    {"date":"2027-01-27","loc":"lakelouise","type":"ski","label":"Lake Louise","plan":[
      ["8:00am","Sunrise at Lake Louise (~8:25am)"],
      ["9:30am","Ski Lake Louise until last chair, 4:30pm (5 min drive)"],
      ["Evening","Skate on the lake"]]},
    {"date":"2027-01-28","loc":"lakelouise","type":"ski","label":"Lake Louise","plan":[
      ["8:00am","Morant's Curve at sunrise, 10 min drive"],
      ["9:30am","Ski Lake Louise until 4:30pm"],
      ["4:45pm","Drive ~40 min to Emerald Lake (Yoho) for dusk"]]},
    {"date":"2027-01-29","loc":"lakelouise","type":"ski","label":"Lake Louise","plan":[
      ["Optional","Fairview Lookout at sunrise: ~1 hr hike up from the lakeshore, start ~7:15 with headlamps"],
      ["9:30am","Ski Lake Louise until 4:30pm"],
      ["Evening","Fondue dinner at the Fairmont Chateau Lake Louise (book ahead), then a walk out on the lit-up lake"]]},
    {"date":"2027-01-30","loc":"banff","type":"rest","label":"Icefields + move to Banff","short":"Scenic day","plan":[
      ["7:30am","Check out, drive up the Icefields Parkway"],
      ["8:25am","Bow Lake at sunrise, then Peyto Lake viewpoint (short snowy walk)"],
      ["11:30am","Johnston Canyon ice walk, on the Bow Valley Parkway"],
      ["1:30pm","Check in at the hotel in Banff, lunch"],
      ["2:45pm","Lake Minnewanka"],
      ["4:30pm","Vermilion Lakes for sunset (~5:10pm)"],
      ["Evening","Banff Upper Hot Springs"]]},
    {"date":"2027-01-31","loc":"banff","type":"ski","label":"Sunshine Village","plan":[
      ["Morning","Free SkiBig3 shuttle from the stop by the hotel"],
      ["9:30am","Ski Sunshine Village until 4:30pm (Jackrabbit chair until 5pm)"],
      ["Evening","Banff Gondola (optional), dinner on Banff Ave"]]},
    {"date":"2027-02-01","loc":"banff","type":"ski","label":"Sunshine or Norquay","plan":[
      ["Morning","Free SkiBig3 shuttle from the stop by the hotel"],
      ["9:30am","Ski Sunshine Village or Mt Norquay until 4:30pm"],
      ["Evening","Free evening in Banff, pack up"]]},
    {"date":"2027-02-02","loc":"tahoe","type":"travel","label":"Calgary → SLC → Reno","plan":[
      ["Morning","Check out, Surprise Corner viewpoint"],
      ["Then","Drive ~1.5 hrs to YYC, return the car, fly out"]]},
    {"date":"2027-02-03","loc":"tahoe","type":"ski","label":"Palisades"},
    {"date":"2027-02-04","loc":"tahoe","type":"ski","label":"Palisades"},
    {"date":"2027-02-05","loc":"tahoe","type":"ski","label":"Palisades"},
    {"date":"2027-02-06","loc":"tahoe","type":"ski","label":"Alpine side"},
    {"date":"2027-02-07","loc":"tahoe","type":"ski","label":"Alpine side"},
    {"date":"2027-02-08","loc":"tahoe","type":"ski","label":"Palisades"},
    {"date":"2027-02-09","loc":"bigsky","type":"travel","label":"Reno → SLC → Bozeman","time":"night"},
    {"date":"2027-02-10","loc":"bigsky","type":"ski","label":"Big Sky"},
    {"date":"2027-02-11","loc":"bigsky","type":"ski","label":"Big Sky"},
    {"date":"2027-02-12","loc":"bigsky","type":"ski","label":"Big Sky"},
    {"date":"2027-02-13","loc":"bigsky","type":"rest","label":"Yellowstone"},
    {"date":"2027-02-14","loc":"bigsky","type":"rest","label":"Rest day"},
    {"date":"2027-02-15","loc":"bigsky","type":"ski","label":"Big Sky"},
    {"date":"2027-02-16","loc":"bigsky","type":"ski","label":"Big Sky"},
    {"date":"2027-02-17","loc":"home","type":"travel","label":"Bozeman → PDX"}
  ]
};
