# MrMikojo's Color Combo Picker - (Terminal)

A small terminal tool that pulls a random color combo from my game's palette.

## Credits

Palette sources:
- **The Japanese Dictionary of Color Combinations (Sawada)**
- **Atari 8-Bit Family GTIA Palette** (lospec.com/palette-list/atari-8-bit-family-gtia)

## How to run

Double-click `run.bat`, or open a terminal in this folder and run:

```
node random_combo.js
```

## What it does

Prompts for a combo size:

- **1** — random combo of any size
- **2-8** — exactly that many total colors (1 base + the rest combinations)

The largest combos in this file have 8 total colors (e.g., Pale Lemon Yellow, Raw Sienna, Sulpher Yellow, Black each have 7 combination colors).

After each combo is shown:

- **Enter** — pick another combo (returns to the size prompt)
- **Esc** — close the tool

## Example output

```
Combo size (1 = random, 2-8 = exact total colors): 4

Combo Name:  Lunar Node MK-I
Colors:
  - Pompeian Red (#ab2439)
  - Red (#a72144)
  - Citrine (#b09f36)
  - Olympic Blue (#5a82b3)

Press ENTER for another combo, or ESC to close:
```

All names and hex values come from `assets/textures/mechs/wada/colors.json` (Matt DesLauriers palette, MIT License).

Then prints one random combo:

```
BASE:  Pistachio Green (#648f7b)

COMBINES WITH:
  - Violet Blue (#40456a)
  - Eupatorium Purple (#bf5892)
```

All names and hex values come from `assets/textures/mechs/wada/colors.json` (Matt DesLauriers palette, MIT License).

## Web version

`index.html` is the same tool in the browser (color.mrmikojo.com): type a combo size, press **Enter**; **Enter** again for another combo, **Esc** to close (then **Enter** starts over). On a phone, tap the screen to type, and tap for another combo.

It is built from `web/template.html` with the colors and names copied out of `random_combo.js`, so both versions pick from the same combos. After changing `random_combo.js` or the template, run:

```
node build_web.js
```

## Files

- `random_combo.js` — the Node.js script
- `run.bat` — Windows wrapper (double-click to run)
- `index.html` — the web version (built, don't edit by hand)
- `web/template.html` — the web version's page
- `build_web.js` — builds `index.html` from the template and `random_combo.js`

## Requirements

Node.js must be installed and available on your PATH.
