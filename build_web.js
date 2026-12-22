#!/usr/bin/env node
// Builds index.html (the web version) from web/template.html, copying the color
// data and name parts out of random_combo.js so the web and terminal versions
// always pick from the same combos. Run after changing random_combo.js:
//   node build_web.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const here = __dirname;
const src = fs.readFileSync(path.join(here, 'random_combo.js'), 'utf8');

// Take everything before the readline setup: the data and name-part arrays.
const cut = src.indexOf("const readline = require('readline');");
if (cut < 0) throw new Error('random_combo.js layout changed: readline line not found');
const head = src.slice(0, cut).replace(/^#!.*\n/, '');
const sandbox = {};
vm.runInNewContext(head + '\n;this.COLORS = COLORS;', sandbox);

// Name parts are declared after the readline line; read them from the source too.
const tail = src.slice(cut);
const grab = (name) => {
  const m = tail.match(new RegExp('const ' + name + ' = (\\[[\\s\\S]*?\\]);'));
  if (!m) throw new Error('random_combo.js layout changed: ' + name + ' not found');
  return vm.runInNewContext(m[1]);
};

const parts = {
  COLORS: sandbox.COLORS.map(c => ({ name: c.name, hex: c.hex, combinations: c.combinations || [] })),
  PREFIXES: grab('PREFIXES'),
  CORES: grab('CORES'),
  SUFFIXES: grab('SUFFIXES'),
};

let html = fs.readFileSync(path.join(here, 'web', 'template.html'), 'utf8');
for (const [k, v] of Object.entries(parts)) {
  const marker = '/*' + k + '*/[]';
  if (!html.includes(marker)) throw new Error('template.html is missing ' + marker);
  html = html.replace(marker, JSON.stringify(v));
}
fs.writeFileSync(path.join(here, 'index.html'), html);
console.log('index.html built: ' + parts.COLORS.length + ' colors.');
