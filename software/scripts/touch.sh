#!/bin/bash
pinctrl set 23 ip pd
last=lo
while true; do
  now=$(pinctrl get 23 | grep -o '| [a-z]*' | cut -c3-)
  if [ "$now" = hi ] && [ "$last" = lo ]; then
    /home/huntjack211/screen.sh toggle
    sleep 1
  fi
  last=$now
  sleep 0.05
done
