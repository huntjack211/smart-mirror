# Smart Mirror — Custom Raspberry Pi 5 HAT

A wall-mounted smart mirror built around a **custom 2-layer power and sensor board (HAT)** that I designed in KiCad and had fabricated and assembled by JLCPCB. One 19 V laptop brick powers everything: the HAT makes 5 V for the Raspberry Pi 5 and passes 19 V on to the monitor's driver board.

**Designer:** Hunter Jackson, Electrical Engineering, University of New Mexico

![HAT power simulation](docs/HAT_power_simulation.png)

## What the mirror does
- Time, date, weather, notes and indoor temperature/humidity on a two-way mirror
- **"Hey Mirror" voice assistant**: wake word on the Pi, speech-to-text, Claude API, spoken answer
- Apple Music via AirPlay through the monitor's speakers
- Auto-dimming from an ambient light sensor, motion wake, one-tap touch button

## Hardware

### Board 1 — Pi 5 HAT (65 × 56.5 mm, 2-layer)
| Block | Parts | Notes |
|---|---|---|
| 19 V input protection | 4 A fuse, P-MOSFET reverse-polarity switch with 10 V gate clamp, 22 V TVS, 47 µF bulk cap | Survives hot-plug and a reversed plug |
| 5 V buck converter | TI LMR33630 (3 A, 400 kHz), 10 µH shielded inductor, 4 × 22 µF | 5.17 V out, set by 100 k / 24 k divider |
| Back-power protection | Discrete ideal diode: matched PNP pair (DMMT5401) + 2 parallel P-MOSFETs | ~60 mV drop at 3 A |
| Sensors (I²C) | TI OPT3001 ambient light (0x44), TI HDC2080 humidity/temperature (0x40) | |
| Connectors | 2 × barrel jacks (19 V in / out), JST-XH for PIR, button, I²S mic, touch input | |
| Status | 3 LEDs, 6 test points | |

### Board 2 — Capacitive touch bar (150 × 20 mm, 2-layer) — designed, not yet ordered
Microchip AT42QT1070 (I²C), five 15 × 15 mm copper pads behind the glass, parts on the back side.

## Verification before ordering
- **ERC / DRC:** 0 errors, 0 unconnected; schematic and PCB in parity
- **Datasheet check:** every footprint's pad geometry and every pin checked against the manufacturer datasheet
- **Part-number audit:** caught three resistors assigned to the wrong LCSC part (would have placed 1 kΩ where 33 Ω / 10 kΩ was designed)
- **SPICE simulation (ngspice):**
  - Hot-plug: rail peaks ~18 V with the bulk cap vs 26 V without it
  - Reverse polarity: fully blocked
  - Buck at 3 A: ~11 mV ripple, 3.5 A inductor peak (9 A saturation)
  - Found a back-power gap (Pi on USB-C with the brick unplugged lets ~450 mA flow backwards) and a one-resistor fix that cuts it to 0.6 mA

## Repository layout
```
hardware/hat/           KiCad project for the HAT
hardware/hat/production Gerbers, BOM, placement file sent to JLCPCB
hardware/touch-bar/     KiCad project for the touch bar
docs/                   Schematic PDFs, simulation results
software/               Mirror software (coming soon)
```

## Status
- [x] Schematic, layout and review (Dec 2026)
- [ ] HAT fabrication and assembly (JLCPCB)
- [ ] Bring-up and testing in the lab
- [ ] Frame build and software
- [ ] Demo video

## Tools
KiCad 10 · JLCPCB Tools plugin · ngspice · Raspberry Pi 5 · Claude API
