const sched = {
  name: "Hunter",
  testDate: "",
  start: "2027-01-18", end: "2027-05-15", lastClassDay: "2027-05-08",
  noClass: [["2027-01-18", "2027-01-18", "MLK Day"], ["2027-03-14", "2027-03-21", "spring break"]],
  classes: [
    { name: "Control Systems", days: [1, 3, 5], start: "10:00", end: "10:50", room: "Dane Smith 123" },
    { name: "Senior Design II", days: [1], start: "17:00", end: "19:30", room: "ECE 210" },
    { name: "Microprocessors", days: [2, 4], start: "09:30", end: "10:45", room: "ME 218" },
    { name: "Electronics II", days: [2, 4], start: "11:00", end: "12:15", room: "ME 218" },
    { name: "Electronics II Lab", days: [3], start: "15:30", end: "18:00", room: "ECE 311" }
  ]
};
let config = {
  address: "localhost", port: 8080, basePath: "/",
  ipWhitelist: ["127.0.0.1", "::ffff:127.0.0.1", "::1"],
  useHttps: false, language: "en", locale: "en-US", timeFormat: 12, units: "imperial",
  modules: [
    { module: "alert" },
    { module: "MMM-NowPlaying", position: "bottom_center" },
    { module: "clock", position: "top_left" },
    { module: "MMM-Schedule", position: "top_left", config: { ...sched, show: "list" } },
    { module: "MMM-Schedule", position: "bottom_bar", config: { ...sched, show: "greeting" } },
    { module: "weather", position: "top_right", config: { weatherProvider: "openmeteo", type: "current", lat: 35.0844, lon: -106.6504, location: "Albuquerque, NM" } },
    { module: "weather", position: "top_right", header: "Weather Forecast", config: { weatherProvider: "openmeteo", type: "forecast", lat: 35.0844, lon: -106.6504 } },
    { module: "compliments", position: "bottom_bar", config: { compliments: {
      morning: ["Rise and grind.", "Today's a good day to build something.", "Coffee first, circuits second."],
      afternoon: ["Keep going, you're halfway there.", "Don't forget to eat lunch."],
      evening: ["Nice work today.", "Time to wind down.", "Get some sleep."],
      day_sunny: ["Perfect day to be outside."],
      rain: ["Grab an umbrella."], showers: ["Grab an umbrella."],
      snow: ["Drive careful, it's snowing."],
      "....-12-25": ["Merry Christmas!"], "....-01-01": ["Happy New Year!"]
    } } }
  ]
};
if (typeof module !== "undefined") { module.exports = config; }
