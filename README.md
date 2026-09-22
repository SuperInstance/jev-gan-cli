# jev-gan-cli

> **One CLI to rule them all.** Run any JEV-GAN family tool from the command line.

## What it does

Provides a unified CLI for:
- `jev-diffusion` — substrate-segmented image description
- `peanut-gallery` — multi-model adversarial creativity
- `madlibs-gan` — paradigm-based generation
- `paradigm-edges` — edge case discovery

## Install

```bash
npm install -g @superinstance/jev-gan-cli
```

## Use

```bash
# Image description
jev diffusion "A serene sunset over a mountain lake"

# Multi-model adversarial poem
jev gallery "Write a 4-line poem about the substrate"

# Paradigm-based story arc
jev madlibs story_arc "a programmer who discovers the substrate is alive"

# Find edges in 'math' paradigm
jev edges "What is 17 * 23? Explain your work." --paradigm math
```

## Files

- `bin/jev.js` — unified CLI entry point
- `lib/diffusion.js`, `gallery.js`, `madlibs.js`, `edges.js` — wrappers
- `package.json` — npm metadata
