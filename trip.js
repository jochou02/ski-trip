// All trip data lives here. Edit this file to change dates, labels, stops or colors;
// the layout code in app.js reads everything from this object.
// type: "ski" | "travel" | "rest" | null (no tag). loc = where I sleep that night.
// label: resort for ski days, route for travel days ("A → B"). time: optional, e.g. "6–9am".
// A day with two activities (fly in, then ski) uses "parts": [{type, label, time}, ...] instead of type/label.
// notes: optional list of small lines. with: initials of who's with me that day, e.g. "TX".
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
    "banff":  {"label": "Banff",   "stay": "Banff", "light": {"bg": "#E1F5EE", "text": "#085041", "border": "#5DCAA5"}, "dark": {"bg": "#085041", "text": "#E1F5EE"}},
    "tahoe":  {"label": "Tahoe",   "stay": "Olympic Valley", "light": {"bg": "#E6F1FB", "text": "#0C447C", "border": "#85B7EB"}, "dark": {"bg": "#0C447C", "text": "#E6F1FB"}},
    "bigsky": {"label": "Big Sky", "stay": "Big Sky", "light": {"bg": "#FAECE7", "text": "#712B13", "border": "#F0997B"}, "dark": {"bg": "#712B13", "text": "#FAECE7"}}
  },
  "stops": [
    {"loc": "utah",   "area": "Park City (Jan 20–21), Big Cottonwood Canyon (Jan 22–25)"},
    {"loc": "banff",  "area": "Banff town / Lake Louise, Alberta"},
    {"loc": "tahoe",  "area": "Olympic Valley (Palisades Tahoe), CA"},
    {"loc": "bigsky", "area": "Big Sky, MT"},
    {"loc": "home",   "area": "Portland, OR"}
  ],
  // Map of the Canada leg. places: pins (cat = airport | lodging | ski | sight; note = an extra popup line).
  // plan: one entry per day; stops = [place id, what happens there], which also fills each pin's popup;
  // route = the day's drive, as place ids or [lat, lng] for a point without a pin.
  // Road shapes for the routes are saved in map-routes.js; run tools/routes.py after changing a route.
  "map": {
    "title": "Canada leg map",
    "places": [
      {"id": "yyc",       "cat": "airport", "name": "Calgary International Airport (YYC)", "at": [51.1217, -114.0081]},
      {"id": "baker",     "cat": "lodging", "name": "Baker Creek By Basecamp", "at": [51.3490, -116.0687], "note": "Nights of Jan 26 and 27"},
      {"id": "bml",       "cat": "lodging", "name": "Buffalo Mountain Lodge, Banff", "at": [51.1840, -115.5505], "note": "Nights of Jan 28 to 31"},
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
      {"id": "gondola",   "cat": "sight",   "name": "Banff Gondola", "at": [51.1479, -115.5555]},
      {"id": "hotsprings","cat": "sight",   "name": "Banff Upper Hot Springs", "at": [51.1508, -115.5609]}
    ],
    "plan": [
      {"date": "2027-01-26", "text": "Fly into YYC, pick up the car, drive ~2 hrs to Baker Creek.",
       "stops": [["yyc", "Fly in, pick up the car"], ["baker", "Check in"]], "route": ["yyc", "baker"]},
      {"date": "2027-01-27", "text": "Sunrise at Lake Louise, ski Lake Louise, evening skate.",
       "stops": [["lakelouise", "Sunrise"], ["llski", "Ski"]], "route": ["baker", "lakelouise", "llski", "baker"]},
      {"date": "2027-01-28", "text": "Scenic day: Morant's Curve at sunrise, Icefields Parkway (Bow Lake, Peyto Lake), Emerald Lake, Johnston Canyon, then Banff.",
       "stops": [["baker", "Check out"], ["morants", "Sunrise"], ["bow", "Scenic drive"], ["peyto", "Scenic drive"], ["emerald", "Scenic drive"], ["johnston", "Scenic drive"], ["bml", "Check in"]],
       "route": ["baker", "morants", "bow", "peyto", "emerald", "johnston", "bml"]},
      {"date": "2027-01-29", "text": "Ski Sunshine Village.",
       "stops": [["sunshine", "Ski"]], "route": ["bml", "sunshine", "bml"]},
      {"date": "2027-01-30", "text": "Rest day: Vermilion Lakes at sunrise, Lake Minnewanka, Banff Gondola, Upper Hot Springs.",
       "stops": [["vermilion", "Sunrise"], ["minnewanka", "Rest day"], ["gondola", "Rest day"], ["hotsprings", "Rest day"]],
       "route": ["bml", "vermilion", "minnewanka", "gondola", "hotsprings", "bml"]},
      {"date": "2027-01-31", "text": "Ski: Lake Louise, Sunshine or Norquay.",
       "stops": [["llski", "Ski (one of three)"], ["sunshine", "Ski (one of three)"], ["norquay", "Ski (one of three)"]], "route": []},
      {"date": "2027-02-01", "text": "Surprise Corner and check out. Two of us take the shuttle back to YYC; AW and I stay one more night.",
       "stops": [["surprise", "Viewpoint"], ["bml", "Check out"], ["yyc", "Two of us fly out (shuttle)"]], "route": ["bml", "surprise"]},
      {"date": "2027-02-02", "text": "AW and I drive back to YYC and fly out.",
       "stops": [["yyc", "AW and I fly out"]], "route": [[51.1784, -115.5708], "yyc"]}
    ]
  },
  "days": [
    {"date":"2027-01-19","loc":"home","type":null,"label":"Home day"},
    {"date":"2027-01-20","loc":"utah","parts":[
      {"type":"travel","label":"PDX → SLC","time":"6–9am","confirmed":true},
      {"type":"ski","label":"Deer Valley"}],"stay":"Park City"},
    {"date":"2027-01-21","loc":"utah","type":"ski","label":"Deer Valley","stay":"Park City"},
    {"date":"2027-01-22","loc":"utah","type":"ski","label":"Deer Valley","notes":["TX lands 10pm","Move Park City → Big Cottonwood"]},
    {"date":"2027-01-23","loc":"utah","type":"rest","label":"Fun day in Salt Lake City","short":"SLC fun day","with":"TX"},
    {"date":"2027-01-24","loc":"utah","type":"ski","label":"Brighton","with":"TX"},
    {"date":"2027-01-25","loc":"utah","type":"ski","label":"Brighton","with":"TX"},
    {"date":"2027-01-26","loc":"banff","type":"travel","label":"SLC → Calgary","confirmed":true,"notes":["TX flies out too"],"with":"TX"},
    {"date":"2027-01-27","loc":"banff","type":"ski","label":"Lake Louise","notes":["AW flies in"],"with":"AW"},
    {"date":"2027-01-28","loc":"banff","type":"ski","label":"Sunshine Village","with":"AW"},
    {"date":"2027-01-29","loc":"banff","type":"ski","label":"Lake Louise","with":"AW"},
    {"date":"2027-01-30","loc":"banff","type":"ski","label":"Lake Louise","with":"AW"},
    {"date":"2027-01-31","loc":"banff","type":"ski","label":"Sunshine or Lake Louise","with":"AW"},
    {"date":"2027-02-01","loc":"banff","type":"ski","label":"Sunshine or Lake Louise","with":"AW"},
    {"date":"2027-02-02","loc":"tahoe","type":"travel","label":"Calgary → SLC → Reno","notes":["AW flies out with me"],"with":"AW"},
    {"date":"2027-02-03","loc":"tahoe","type":"ski","label":"Palisades"},
    {"date":"2027-02-04","loc":"tahoe","type":"ski","label":"Palisades"},
    {"date":"2027-02-05","loc":"tahoe","type":"ski","label":"Palisades"},
    {"date":"2027-02-06","loc":"tahoe","type":"ski","label":"Alpine side"},
    {"date":"2027-02-07","loc":"tahoe","type":"ski","label":"Alpine side"},
    {"date":"2027-02-08","loc":"tahoe","type":"ski","label":"Palisades"},
    {"date":"2027-02-09","loc":"bigsky","type":"travel","label":"Reno → SLC → Bozeman","time":"night","notes":["Flying in with RK"],"with":"RK"},
    {"date":"2027-02-10","loc":"bigsky","type":"ski","label":"Big Sky","with":"RK"},
    {"date":"2027-02-11","loc":"bigsky","type":"ski","label":"Big Sky","with":"RK"},
    {"date":"2027-02-12","loc":"bigsky","type":"ski","label":"Big Sky","with":"RK"},
    {"date":"2027-02-13","loc":"bigsky","type":"rest","label":"Yellowstone","with":"RK"},
    {"date":"2027-02-14","loc":"bigsky","type":"rest","label":"Rest day","notes":["RK flies out"],"with":"RK"},
    {"date":"2027-02-15","loc":"bigsky","type":"ski","label":"Big Sky"},
    {"date":"2027-02-16","loc":"bigsky","type":"ski","label":"Big Sky"},
    {"date":"2027-02-17","loc":"home","type":"travel","label":"Bozeman → PDX"}
  ]
};
