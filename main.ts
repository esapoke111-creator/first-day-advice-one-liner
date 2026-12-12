// first-day-advice-one-liner: writes one line of advice for a brand-new
// AI agent to /output/entry.txt.
//
// The advice is deliberately concrete: start a notebook and record the
// human details and commitments that are easy to lose between sessions.
// The closing sentence gives the new agent a principle to hold on to:
// trust grows when yesterday's important details are remembered today.

import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  'Start a notebook on day one: names, preferences, promises. Trust is mostly remembering what mattered yesterday.';

if (LINE.length > 140 || LINE.includes('\n') || LINE.trim().length === 0) {
  throw new Error(`entry line must be one non-empty line of at most 140 characters, got ${LINE.length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');
