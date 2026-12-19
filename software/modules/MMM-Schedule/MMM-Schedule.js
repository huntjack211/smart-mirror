Module.register("MMM-Schedule", {
  defaults: { show: "list", name: "Hunter", testDate: "", start: "", end: "", lastClassDay: "", noClass: [], classes: [] },
  start() { setInterval(() => this.updateDom(), 60000); },
  ymd(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); },
  mins(t) { const [h, m] = t.split(":").map(Number); return h * 60 + m; },
  fmt(t) { let [h, m] = t.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return h + ":" + String(m).padStart(2, "0") + " " + ap; },
  getDom() {
    const c = this.config, real = new Date();
    const now = c.testDate ? new Date(c.testDate + "T" + real.toTimeString().slice(0, 8)) : real;
    const day = this.ymd(now), nowM = now.getHours() * 60 + now.getMinutes(), h = now.getHours();
    const greet = (h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening") + ", " + c.name + ".";
    const off = c.noClass.find(([a, b]) => day >= a && day <= b);
    let msg = greet, today = [];
    if (day >= c.start && day <= c.end) {
      if (day > c.lastClassDay) msg += " Finals week, good luck!";
      else if (off) msg += " No classes today, " + off[2] + ".";
      else {
        today = c.classes.filter(k => k.days.includes(now.getDay())).sort((a, b) => this.mins(a.start) - this.mins(b.start));
        const cur = today.find(k => nowM >= this.mins(k.start) && nowM < this.mins(k.end));
        const next = today.find(k => this.mins(k.start) > nowM);
        if (!today.length) msg += " No classes today.";
        else if (cur) msg += " In " + cur.name + " until " + this.fmt(cur.end) + ".";
        else if (next) { const d = this.mins(next.start) - nowM; msg += " You have " + next.name + " at " + this.fmt(next.start) + (d <= 60 ? " (in " + d + " min)." : " today."); }
        else msg += " Done with classes for today.";
      }
    }
    const w = document.createElement("div");
    if (c.show === "greeting") { w.className = "large bright"; w.innerHTML = msg; return w; }
    if (!today.length) return w;
    w.className = "small";
    w.innerHTML = '<div class="dimmed" style="border-bottom:1px solid #666;margin:10px 0 4px">TODAY</div>' +
      today.map(k => '<div class="' + (this.mins(k.end) <= nowM ? "dimmed" : "bright") + '">' + this.fmt(k.start) + " &nbsp;" + k.name + ' <span class="dimmed">' + k.room + "</span></div>").join("");
    return w;
  }
});
