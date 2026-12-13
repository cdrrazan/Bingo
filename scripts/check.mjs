#!/usr/bin/env node
// Syntax check for the inline JavaScript in index.html.
//
// The app ships as one self-contained file, so there is no bundler or linter to
// catch a broken script. This parses (never runs) each inline <script> block with
// Node's built-in `vm` module and exits non-zero on the first syntax error.
// Zero dependencies on purpose: run it with `node scripts/check.mjs`.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'index.html');
const html = readFileSync(file, 'utf8');

// Inline scripts only: <script src="…"> blocks have no body to check.
const scriptPattern = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
const blocks = [...html.matchAll(scriptPattern)];

if (blocks.length === 0) {
  console.error('check: no inline <script> found in index.html');
  process.exit(1);
}

let failed = false;
for (const [index, match] of blocks.entries()) {
  // Line number of the block in index.html, so errors point at the real file.
  const startLine = html.slice(0, match.index).split('\n').length;
  try {
    new vm.Script(match[1], { filename: 'index.html', lineOffset: startLine - 1 });
    console.log(`check: script #${index + 1} (line ${startLine}) parses OK`);
  } catch (error) {
    failed = true;
    console.error(`check: script #${index + 1} (line ${startLine}) failed to parse`);
    console.error(error.stack || error.message);
  }
}

process.exit(failed ? 1 : 0);
