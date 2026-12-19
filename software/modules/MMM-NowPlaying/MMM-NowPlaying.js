Module.register("MMM-NowPlaying", {
  start() { this.s = {}; this.sendSocketNotification("START"); },
  socketNotificationReceived(n, p) { if (n === "NOW_PLAYING") { this.s = p; this.updateDom(0); } },
  esc(t) { const d = document.createElement("div"); d.textContent = t || ""; return d.innerHTML; },
  getDom() {
    const w = document.createElement("div");
    if (!this.s.playing || !this.s.title) return w;
    const label = this.s.paused ? "⏸ PAUSED" : "♪ NOW PLAYING";
    w.style.cssText = "display:flex;align-items:center;gap:24px;text-align:left;margin-top:30px";
    w.innerHTML = (this.s.art ? '<img src="' + this.s.art + '" style="width:200px;height:200px;border-radius:10px' + (this.s.paused ? ';opacity:0.5' : '') + '">' : "") +
      '<div><div class="small dimmed">' + label + '</div><div class="large bright">' + this.esc(this.s.title) +
      '</div><div class="medium">' + this.esc(this.s.artist) + '</div></div>';
    return w;
  }
});
