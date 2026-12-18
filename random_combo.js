#!/usr/bin/env node
// Mecha World Max — random color combo (terminal)
// Reads assets/textures/mechs/wada/colors.json and prints one random combo.
// Prompts for combo size: 1 = any random size, 2-8 = exactly that many total colors.
// After showing a combo: Enter = pick another, Esc = exit.
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const COLORS_FILE = path.join(__dirname, '..', 'assets', 'textures', 'mechs', 'wada', 'colors.json');

const data = JSON.parse(fs.readFileSync(COLORS_FILE, 'utf8'));
const keys = Object.keys(data).map(Number).sort((a, b) => a - b);
const colors = keys.map(k => data[String(k)]);

const PREFIXES = [
  'Neon', 'Chrome', 'Void', 'Solar', 'Lunar', 'Cyber', 'Titan', 'Omega', 'Apex',
  'Prime', 'Flux', 'Vector', 'Steel', 'Ghost', 'Phantom', 'Shadow', 'Ember',
  'Frost', 'Blaze', 'Crimson', 'Azure', 'Obsidian', 'Quantum', 'Nebula', 'Prism',
  'Rift', 'Nova', 'Zenith', 'Cobalt', 'Vanta', 'Astral', 'Echo', 'Zenith',
  'Overdrive', 'Rogue', 'Sentinel', 'Vanguard', 'Wraith', 'Spark', 'Flare'
];
const CORES = [
  'Core', 'Drive', 'Node', 'Pulse', 'Circuit', 'Frame', 'Chassis', 'Module',
  'Kit', 'Set', 'Scheme', 'Palette', 'Loadout', 'Rig', 'Armor', 'Hull',
  'Plating', 'Coating', 'Finish', 'Trim', 'Accent', 'Striping', 'Livery'
];
const SUFFIXES = [
  'MK-I', 'MK-II', 'MK-III', 'MK-IV', 'Class-A', 'Class-B', 'Class-C',
  'Series', 'Edition', 'Variant', 'Spec', 'Trim', 'Package', 'Bundle'
];

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function generateLootName() {
  return rand(PREFIXES) + ' ' + rand(CORES) + ' ' + rand(SUFFIXES);
}
function formatColor(c) {
  return c.name + ' (#' + c.hex.replace('#', '') + ')';
}

readline.emitKeypressEvents(process.stdin);
if (process.stdin.isTTY) {
  process.stdin.setRawMode(true);
}

let running = true;

function askSize() {
  return new Promise((resolve) => {
    process.stdout.write('\nCombo size (1 = random, 2-8 = exact total colors): ');
    process.stdin.once('data', (chunk) => {
      const n = parseInt(chunk.toString().trim(), 10);
      resolve(n);
    });
  });
}

function waitForKey() {
  return new Promise((resolve) => {
    process.stdin.once('keypress', (str, key) => {
      resolve(key);
    });
  });
}

function showCredits() {
  process.stdout.write('\n');
  process.stdout.write('========================================\n');
  process.stdout.write('  MrMikojo\'s Color Combo Picker\n');
  process.stdout.write('========================================\n');
  process.stdout.write('\n');
  process.stdout.write('Palette sources:\n');
  process.stdout.write('  - The Japanese Dictionary of Color Combinations (Sawada)\n');
  process.stdout.write('  - Atari 8-Bit Family GTIA Palette (lospec.com/palette-list/atari-8-bit-family-gtia)\n');
  process.stdout.write('\n');
}

async function main() {
  showCredits();
  while (running) {
    const n = await askSize();

    if (isNaN(n) || n !== 1 && (n < 2 || n > 8)) {
      process.stdout.write('Please enter 1, or 2 through 8.\n');
      continue;
    }

    const candidates = colors.map(c => {
      const comboIdxs = (c.combinations || []).filter(i => colors[i]);
      const comboColors = comboIdxs.map(i => colors[i]);
      return { base: c, comboColors, total: 1 + comboColors.length };
    });

    let pool;
    if (n === 1) {
      pool = candidates;
    } else {
      pool = candidates.filter(c => c.total === n);
    }

    if (pool.length === 0) {
      process.stdout.write('No combos with ' + n + ' total colors found in this file.\n');
      continue;
    }

    const pick = pool[Math.floor(Math.random() * pool.length)];
    const base = pick.base;
    const comboColors = pick.comboColors;
    const lootName = generateLootName();

    const allColors = [base, ...comboColors];

    process.stdout.write('\n');
    process.stdout.write('Combo Name:  ' + lootName + '\n');
    process.stdout.write('Colors:\n');
    allColors.forEach(c => {
      process.stdout.write('  - ' + formatColor(c) + '\n');
    });
    process.stdout.write('\n');

    // Wait for Enter (another combo) or Esc (exit)
    process.stdout.write('Press ENTER for another combo, or ESC to close: ');
    const key = await waitForKey();
    if (key && key.name === 'escape') {
      running = false;
      process.stdout.write('\n');
    } else {
      // Enter or any other key loops back
      process.stdout.write('\n');
    }
  }

  if (process.stdin.isTTY) {
    process.stdin.setRawMode(false);
  }
  process.stdout.write('Closed.\n');
  process.exit(0);
}

main().catch((err) => {
  if (process.stdin.isTTY) {
    process.stdin.setRawMode(false);
  }
  console.error(err);
  process.exit(1);
});
