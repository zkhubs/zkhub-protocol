const fs = require('fs');
const path = require('path');

const from = path.resolve(__dirname, '..', 'wasm');
const to = path.resolve(__dirname, '..', 'dist', 'wasm');

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const name of fs.readdirSync(src)) {
    const s = path.join(src, name);
    const d = path.join(dest, name);
    if (fs.statSync(s).isDirectory()) copyRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

copyRecursive(from, to);
console.log('Copied wasm folder to', to);
