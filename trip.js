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
