#!/usr/bin/env node
// Unified CLI for the JEV-GAN family
const { spawn } = require('child_process');
const path = require('path');

const PYTHON_PATH = 'python3';
const TOOLS = {
  'diffusion': { pkg: 'jev-diffusion', script: 'jev_diffusion.py' },
  'gallery':   { pkg: 'peanut-gallery', script: 'gallery.py' },
  'madlibs':   { pkg: 'madlibs-gan', script: 'madlibs.py' },
  'edges':     { pkg: 'paradigm-edges', script: 'edges.py' },
};

function help() {
  console.log(`jev — Unified CLI for the JEV-GAN family of tools

Usage: jev <tool> <args...>

Tools:
${Object.entries(TOOLS).map(([n, t]) => `  ${n} — ${t.pkg}`).join('\n')}

Examples:
  jev diffusion "A serene sunset over a mountain lake"
  jev gallery "Write a 4-line poem about the substrate"
  jev madlibs story_arc "a programmer who discovers the substrate is alive"
`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    help(); return;
  }
  const tool = args[0];
  if (!TOOLS[tool]) {
    console.error('Unknown tool: ' + tool);
    help(); process.exit(1);
  }
  const t = TOOLS[tool];
  const scriptPath = path.join(__dirname, '..', 'node_modules', t.pkg, t.script);
  const proc = spawn(PYTHON_PATH, [scriptPath, ...args.slice(1)], { stdio: 'inherit' });
  proc.on('exit', code => process.exit(code || 0));
}

main().catch(e => { console.error(e); process.exit(1); });
