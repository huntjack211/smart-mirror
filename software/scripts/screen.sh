#!/bin/bash
ROT=90
export XDG_RUNTIME_DIR=/run/user/$(id -u)
export WAYLAND_DISPLAY=$(basename $(ls $XDG_RUNTIME_DIR/wayland-? | head -1))
OUT=$(wlr-randr | grep -m1 -o '^HDMI-A-[0-9]')
case "$1" in
  on) wlr-randr --output "$OUT" --on --transform $ROT ;;
  off) wlr-randr --output "$OUT" --off ;;
  toggle) if wlr-randr | grep -A8 "^$OUT" | grep -q "Enabled: yes"; then wlr-randr --output "$OUT" --off; else wlr-randr --output "$OUT" --on --transform $ROT; fi ;;
  *) wlr-randr --output "$OUT" --transform "$1" ;;
esac
