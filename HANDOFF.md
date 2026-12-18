# MrMikojo's Color Combo Picker — Color Combos Handoff — Mecha World Max

Generated from `assets/textures/mechs/wada/colors.json` (Matt DesLauriers palette, MIT License).

## Credits

Palette sources:
- **The Japanese Dictionary of Color Combinations (Sawada)**
- **Atari 8-Bit Family GTIA Palette** (lospec.com/palette-list/atari-8-bit-family-gtia)

## Summary
- **Total combos:** 129 (every color that has at least one valid combination partner)
- **Each combo:** 1 base color + 1–7 combination colors (2–8 total colors)
- **Use case:** These are designed as loot items in the game
- **Format:** `color_combos_handoff.json` (machine-readable) + this file (human-readable)

## How to use
Each entry in the JSON has:
- `loot_name` — generated cool-sounding name for the loot item
- `base` — the primary color (name, hex, rgb)
- `total_colors` — how many colors in the combo (2–8)
- `combines_with` — array of combination colors (name, hex, rgb)

## Example entry

```json
{
  "loot_name": "Vector Hull MK-I",
  "base": { "name": "Black", "hex": "#111314", "rgb": [17, 19, 20] },
  "total_colors": 8,
  "combines_with": [
    { "name": "Cream Yellow", "hex": "#fdbf68", "rgb": [253, 191, 104] },
    { "name": "Olive Buff", "hex": "#c1c494", "rgb": [193, 196, 148] },
    ...
  ]
}
```

## Complete combo list (sorted by size, largest first)

| # | Loot Item | Base Color | Combines With | Total |
|---|-----------|------------|---------------|-------|
1 | Vector Hull MK-I | Black (#111314) | Cream Yellow, Olive Buff, Apricot Orange, Khaki, Light Glaucous Blue, Cerulian Blue, Deep Violet / Plumbeous | 8
2 | Vanguard Node Trim | Pale Lemon Yellow (#ffefae) | Fawn, Brown, Orange Yellow, Olive, Sea Green, Deep Slate Olive, Pale King's Blue | 8
3 | Crimson Striping Class-A | Raw Sienna (#bb7125) | Fawn, Raw Sienna, Vandyke Red, Citron Yellow, Vandyke Brown, Dull Violet Black, Deep Indigo | 8
4 | Vector Chassis MK-II | Sulpher Yellow (#f5ecc2) | Olive Buff, Buffy Citrine, Light Brownish Olive, Oil Green, Deep Slate Green, Laelia Pink, Cotinga Purple | 8
5 | Astral Loadout MK-IV | Eosine Pink (#f37f94) | Pansy Purple, Yellow Ocher, Yellow Green, Blackish Olive, Grayish Lavender - B, White | 7
6 | Prime Rig Package | Benzol Green (#00978d) | Jasper Red, Yellow, Night Green, Antwarp Blue, Mineral Gray | 6
7 | Wraith Kit Class-B | Blue (#006eb8) | Ochraceous Salmon, Maple, Glaucous Green, Purple Drab, Neutral Gray | 6
8 | Nova Node MK-III | Cerulian Blue (#0093a5) | Corinthian Pink, Orange, Sea Green, Dusky Green, Violet Carmine | 6
9 | Sentinel Frame Class-B | Hermosa Pink (#f9c1ce) | Light Brown Drab, Black | 3
... (120 more entries in color_combos_handoff.json)

## Notes for the Jr Dev
- 129 colors out of 159 have at least one valid combination partner
- 30 colors have no valid combinations (their `combinations` field references colors outside this file)
- Raw Sienna lists itself as a combination partner — that's in the source data
- Loot names are randomly generated; feel free to regenerate or hand-pick names
- All hex/RGB values come directly from `colors.json`

## Files
- `color_combos_handoff.json` — full dataset (129 combos)
- `random_combo.js` — terminal tool to pull a random combo
- `run.bat` — Windows wrapper (double-click to run)
