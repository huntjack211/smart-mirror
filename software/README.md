# Smart Mirror Software

Runs on a Raspberry Pi 5 (1 GB), Raspberry Pi OS 64-bit, MagicMirror² managed by pm2.

## What's here
| Path | What it does |
|---|---|
| `config/config.js` | MagicMirror layout: clock, class schedule, weather (Open-Meteo, °F), compliments, now playing |
| `modules/MMM-Schedule/` | Custom module: greeting line with the next class, and a Today list of classes |
| `modules/MMM-NowPlaying/` | Custom module: reads AirPlay metadata from shairport-sync and shows cover, title, artist, play/pause |
| `scripts/screen.sh` | Screen on/off and rotation (portrait, 90°) with wlr-randr |
| `scripts/crontab.txt` | Screen off 11 pm, on 6 am, rotation at boot |

## Setup notes
- MagicMirror² installed with the sdetweil install script.
- AirPlay: `shairport-sync` with ALSA output `hdmi:CARD=vc4hdmi0,DEV=0` and the metadata pipe at `/tmp/shairport-sync-metadata` (cover art on).
- Wi-Fi only, Wi-Fi power save off.

## Coming next (needs the HAT)
Wake-word voice assistant, touch pad (TTP223 on GPIO23), auto-dimming (OPT3001), indoor temperature and humidity (HDC2080).
| `scripts/touch.sh` | Touch pad (TTP223 on GPIO23): tap to turn the screen off and on |
| `scripts/touch.service` | Starts the touch pad script at boot |
