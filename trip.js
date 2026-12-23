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
      {"id": "mountaineer","cat": "lodging", "name": "Mountaineer Lodge, Lake Louise", "at": [51.4245, -116.1773], "note": "Nights of Jan 26 to 29 · free parking and hot tub, 5–7 min drive to the ski resort"},
      {"id": "aspen",     "cat": "lodging", "name": "Banff Aspen Lodge, Banff", "at": [51.1814, -115.5687], "note": "Nights of Jan 30 to Feb 1 · free parking; ski shuttle stop next door at The Kenrick"},
      {"id": "llski",     "cat": "ski",     "name": "Lake Louise Ski Resort", "at": [51.4419, -116.1622], "note": "Lifts 9:30am–4:30pm"},
      {"id": "sunshine",  "cat": "ski",     "name": "Banff Sunshine Village", "at": [51.0785, -115.7765], "note": "Lifts 9:30am–4:30pm · 20 min gondola from the base"},
      {"id": "norquay",   "cat": "ski",     "name": "Mt Norquay", "at": [51.2053, -115.6068], "note": "Lifts 9:30am–4:30pm"},
      {"id": "lakelouise","cat": "sight",   "name": "Lake Louise (lakeshore)", "at": [51.4117, -116.2337], "note": "Free skating rink, lit at night · free parking in winter"},
      {"id": "morants",   "cat": "sight",   "name": "Morant's Curve", "at": [51.3995, -116.1272], "note": "Small lot · freight trains are unscheduled"},
      {"id": "bow",       "cat": "sight",   "name": "Bow Lake", "at": [51.677, -116.459], "note": "Icefields Parkway"},
      {"id": "peyto",     "cat": "sight",   "name": "Peyto Lake Viewpoint", "at": [51.7171, -116.5076], "note": "Winter: walk from the lower lot, 1.2 km return"},
      {"id": "emerald",   "cat": "sight",   "name": "Emerald Lake", "at": [51.4434, -116.5308], "note": "Yoho National Park, BC · day parking before the bridge"},
      {"id": "johnston",  "cat": "sight",   "name": "Johnston Canyon", "at": [51.2455, -115.8399], "note": "Ice walk: Lower Falls ~1 hr, Upper Falls 2–2.5 hrs return"},
      {"id": "vermilion", "cat": "sight",   "name": "Vermilion Lakes", "at": [51.1808, -115.5942]},
      {"id": "minnewanka","cat": "sight",   "name": "Lake Minnewanka", "at": [51.2526, -115.4943], "note": "Day-use area · reach it past Two Jack Lake in winter"},
      {"id": "surprise",  "cat": "sight",   "name": "Surprise Corner", "at": [51.1677, -115.5598]},
      {"id": "hotsprings","cat": "sight",   "name": "Banff Upper Hot Springs", "at": [51.1508, -115.5609], "note": "10am–10pm, $19.75"}
    ],
    "plan": [
      {"date": "2027-01-26", "text": "Land 3:30pm, pick up the car, groceries in Canmore, at Lake Louise ~7:50pm.",
       "stops": [["yyc", "Fly in, pick up the car"], ["mountaineer", "Check in"]], "route": ["yyc", "mountaineer"]},
      {"date": "2027-01-27", "text": "Ski Lake Louise 9:30–4:30, then skate on the lake through sunset.",
       "stops": [["llski", "Ski"], ["lakelouise", "Skate at sunset"]], "route": ["mountaineer", "llski", "mountaineer", "lakelouise", "mountaineer"]},
      {"date": "2027-01-28", "text": "Ski Lake Louise 9:30–4:30, then Emerald Lake until sunset.",
       "stops": [["llski", "Ski"], ["emerald", "Until sunset"]], "route": ["mountaineer", "llski", "emerald", "mountaineer"]},
      {"date": "2027-01-29", "text": "Ski Lake Louise 9:30–4:30, Morant's Curve, then Fairview Lookout at sunset.",
       "stops": [["llski", "Ski"], ["morants", "After skiing"], ["lakelouise", "Fairview Lookout at sunset"]],
       "route": ["mountaineer", "llski", "morants", "lakelouise", "mountaineer"]},
      {"date": "2027-01-30", "text": "No skiing. Bow Lake at sunrise, Peyto Lake, Johnston Canyon, Lake Minnewanka, Vermilion Lakes at sunset, SnowDays on Bear Street.",
       "stops": [["mountaineer", "Check out"], ["bow", "Sunrise"], ["peyto", "Viewpoint walk"], ["johnston", "Ice walk"], ["minnewanka", "Afternoon"],
                 ["aspen", "Check in"], ["vermilion", "Sunset"]],
       "route": ["mountaineer", "bow", "peyto", "mountaineer", "johnston", "minnewanka", "aspen", "vermilion", "aspen"]},
      {"date": "2027-01-31", "text": "Ski Sunshine (free shuttle from next door), Upper Hot Springs in the evening.",
       "stops": [["sunshine", "Ski"], ["hotsprings", "Evening"]], "route": ["aspen", "hotsprings", "aspen"]},
      {"date": "2027-02-01", "text": "Ski Sunshine or Norquay (free shuttle), Surprise Corner at sunset.",
       "stops": [["sunshine", "Ski (one of two)"], ["norquay", "Ski (one of two)"], ["surprise", "Sunset"]], "route": ["aspen", "surprise", "aspen"]},
      {"date": "2027-02-02", "text": "Leave Banff 4:45am, ~2 hrs to YYC, fly out 9:30am.",
       "stops": [["aspen", "Check out"], ["yyc", "Fly out"]], "route": ["aspen", "yyc"]}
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
    {"date":"2027-01-26","loc":"lakelouise","type":"travel","label":"SLC → Calgary","time":"lands 3:30pm","confirmed":true,"plan":[
      ["Before","Buy daily group park passes online ($24.50/day for Jan 26 – Feb 1, print for the dashboard). Ice cleats for everyone (needed Fri and Sat)"],
      ["3:30pm","Land at YYC. Customs, bags, rental car: 45–75 min. Check the tires say M+S (required on the Icefields Parkway and in Yoho)"],
      ["~4:45pm","Drive west on Stoney Trail and Hwy 1. Calgary rush hour: add 15–20 min"],
      ["~6:15pm","Groceries in Canmore, ~30 min (the Lake Louise market is small and pricey). Sunset 6:22pm"],
      ["~6:45pm","Drive ~1 hr on to Lake Louise in the dark (divided highway)"],
      ["~7:50pm","Check in at Mountaineer Lodge"],
      ["8:15pm","Dinner at Bill Peyto's Café (~$20 mains, open to 9:30pm) or Timberwolf Pizza (to 10pm). Free hot tub at the lodge until 10pm"]]},
    {"date":"2027-01-27","loc":"lakelouise","type":"ski","label":"Lake Louise","plan":[
      ["8:45am","Drive 5–7 min to the resort (free parking)"],
      ["9:30am","Ski Lake Louise until last chair, 4:30pm"],
      ["5:00pm","Off the hill. Rent skates at Wilson Mountain Sports, Samson Mall (~$19, open to 6:30pm)"],
      ["5:30pm","Drive 10 min to the lakeshore (free parking in winter). Skate on the lake through sunset (6:26pm); the rink is lit after dark"],
      ["7:30pm","Dinner in the village: Timberwolf Pizza at the Lake Louise Inn (5–10pm)"]]},
    {"date":"2027-01-28","loc":"lakelouise","type":"ski","label":"Lake Louise","plan":[
      ["8:45am","Drive to the resort"],
      ["9:30am","Ski Lake Louise until 4:30pm"],
      ["5:00pm","Off the hill, drive ~40 min to Emerald Lake, Yoho (Hwy 1 over Kicking Horse Pass). Park in the day lot before the bridge"],
      ["5:40pm","Walk out on the frozen lake, or to Hamilton Falls (~30 min return), until sunset (6:27pm)"],
      ["6:45pm","Drive back ~40 min in the dark"],
      ["7:30pm","Cheap dinner in the village, hot tub at the lodge"]]},
    {"date":"2027-01-29","loc":"lakelouise","type":"ski","label":"Lake Louise","plan":[
      ["8:45am","Drive to the resort"],
      ["9:30am","Ski Lake Louise until 4:30pm"],
      ["5:00pm","Off the hill. Morant's Curve, 10 min drive: wait in the car for a train (freight, unscheduled), ~25 min"],
      ["5:35pm","Drive 15 min to the lakeshore. Fairview Lookout: 1.2 km up, ~25 min each way, cleats. At the top around sunset (6:28pm)"],
      ["6:55pm","Back at the lakeshore by dusk (7:05pm); bring headlamps"],
      ["7:30pm","Dinner, hot tub at the lodge"]]},
    {"date":"2027-01-30","loc":"banff","type":"rest","label":"Icefields + move to Banff","short":"Scenic day","plan":[
      ["8:20am","Check out, fill up on gas (no services on the parkway, no cell signal). Check 511 Alberta that it's open"],
      ["8:30am","Drive the Icefields Parkway ~40 min in the dawn light"],
      ["9:10am","Bow Lake at sunrise (9:26am): light on Crowfoot Mountain, walk on the lake, ~30 min"],
      ["9:50am","Peyto Lake viewpoint (Bow Summit, 7 min on): walk from the lower lot, 1.2 km / ~45 min return, cleats"],
      ["10:45am","Drive back ~50 min. Lunch to go in Lake Louise village"],
      ["12:15pm","Drive ~30 min to Johnston Canyon"],
      ["12:45pm","Johnston Canyon ice walk: Upper Falls 2.7 km each way, 2–2.5 hrs, cleats (Lower Falls only: ~1 hr)"],
      ["3:00pm","Drive ~40 min to Lake Minnewanka (the road comes in past Two Jack Lake; the west part of the loop is closed in winter)"],
      ["3:40pm","Lake Minnewanka and Two Jack Lake, ~1 hr"],
      ["4:40pm","Drive 20 min to Banff, check in at Banff Aspen Lodge"],
      ["5:55pm","Vermilion Lakes, 5 min drive: sunset on Mt Rundle (6:29pm)"],
      ["6:45pm","SnowDays on Bear Street (free fire pits and live music until 8pm), dinner in town"],
      ["If closed","Parkway closed? Do Morant's Curve and Johnston Canyon in the morning instead, then the Banff stops"]]},
    {"date":"2027-01-31","loc":"banff","type":"ski","label":"Sunshine Village","plan":[
      ["8:16am","Free ski shuttle from The Kenrick stop, next door (419 Banff Ave). ~40 min to the base, then the 20 min gondola up"],
      ["9:30am","Ski Sunshine until 4:30pm. Be on the gondola down by ~4:50"],
      ["5:15pm","Shuttle back from the base (the next one is 7:00pm)"],
      ["6:30pm","Banff Upper Hot Springs, 10 min drive ($19.75 each, last entry 9:30pm; quieter than Saturday)"],
      ["8:30pm","Dinner on Banff Ave"]]},
    {"date":"2027-02-01","loc":"banff","type":"ski","label":"Sunshine or Norquay","plan":[
      ["Morning","Sunshine: 8:16am shuttle from The Kenrick. Norquay: 8:58am shuttle, 15 min"],
      ["9:30am","Ski until 4:30pm"],
      ["Back","Sunshine: 5:15pm shuttle. Norquay: 4:00 or 5:00pm shuttle"],
      ["6:15pm","Surprise Corner, 5 min drive: Banff Springs hotel at sunset (6:32pm) as its lights come on, then Bow Falls"],
      ["7:15pm","Dinner on Banff Ave. Fill up on gas and pack the car tonight"],
      ["9:30pm","Early night: the alarm is ~4:15am"]]},
    {"date":"2027-02-02","loc":"tahoe","type":"travel","label":"Calgary → SLC → Reno","time":"9:30am","plan":[
      ["4:45am","Leave Banff. ~2 hrs to YYC in the dark (135 km); check 511 Alberta for road conditions first"],
      ["6:45am","Return the car at the Rental Car Centre, walk across to Departures"],
      ["7:00am","Check in and bag drop (2.5 hrs before). US customs is done at YYC and lets you in from 7:30am (2 hrs before)"],
      ["9:30am","Fly out"]]},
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
