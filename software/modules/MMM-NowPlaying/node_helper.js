const NodeHelper = require("node_helper");
const fs = require("fs");
module.exports = NodeHelper.create({
  start() { this.state = {}; this.buf = ""; this.open(); },
  socketNotificationReceived() { this.send(); },
  send() { this.sendSocketNotification("NOW_PLAYING", this.state); },
  open() {
    const p = "/tmp/shairport-sync-metadata";
    if (!fs.existsSync(p)) return setTimeout(() => this.open(), 5000);
    const s = fs.createReadStream(p, { encoding: "utf8" });
    s.on("data", d => this.parse(d));
    s.on("end", () => setTimeout(() => this.open(), 1000));
    s.on("error", () => setTimeout(() => this.open(), 5000));
  },
  resume() {
    clearTimeout(this.pauseT);
    clearTimeout(this.goneT);
    if (this.state.playing && !this.state.paused) return;
    this.state.playing = true;
    this.state.paused = false;
    this.send();
  },
  pause() {
    clearTimeout(this.pauseT);
    clearTimeout(this.goneT);
    if (!this.state.playing) return;
    this.state.paused = true;
    this.send();
    this.goneT = setTimeout(() => { this.state.playing = false; this.send(); }, 1800000);
  },
  parse(d) {
    this.buf += d;
    const re = /<item><type>(\w+)<\/type><code>(\w+)<\/code><length>(\d+)<\/length>(?:\s*<data encoding="base64">\s*([\s\S]*?)<\/data>)?\s*<\/item>/g;
    let m, last = 0;
    while ((m = re.exec(this.buf))) {
      last = re.lastIndex;
      const code = Buffer.from(m[2], "hex").toString("ascii");
      const data = m[4] ? m[4].replace(/\s/g, "") : "";
      const txt = Buffer.from(data, "base64").toString("utf8");
      if (code === "minm") { this.state.title = txt; this.send(); }
      else if (code === "asar") { this.state.artist = txt; this.send(); }
      else if (code === "PICT" && data) {
        const type = data.startsWith("iVBOR") ? "png" : "jpeg";
        this.state.art = "data:image/" + type + ";base64," + data;
        this.send();
      }
      else if (["pbeg", "prsm", "prgr", "pres"].includes(code)) this.resume();
      else if (["pfls", "paus"].includes(code)) {
        clearTimeout(this.pauseT);
        this.pauseT = setTimeout(() => this.pause(), 300);
      }
      else if (code === "pend") this.pause();
    }
    this.buf = this.buf.slice(last);
    if (this.buf.length > 5e6) this.buf = "";
  }
});
