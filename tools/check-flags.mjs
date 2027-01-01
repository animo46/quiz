// Checks that every flag in quizzes/flags/data.js has a file in images/flags/.
// Run from the repo root:  node tools/check-flags.mjs
import { readdir } from 'node:fs/promises';
import { CATEGORIES, HIDDEN } from '../quizzes/flags/data.js';
import { HIDE } from './hide-flag-text.mjs';
import { WORLD } from '../quizzes/map/data.js';
import { acceptedForms } from '../js/shared/text.js';

const dir = new URL('../images/flags/', import.meta.url);
const files = new Set((await readdir(dir)).filter(f => f.endsWith('.svg')).map(f => f.slice(0, -4)));

const codes = CATEGORIES.flatMap(c => c.items.map(i => i.code));
const duplicates = codes.filter((c, i) => codes.indexOf(c) !== i);
const wanted = new Set([...codes, ...[...HIDDEN].map(c => `${c}-hidden`)]);
const missing = [...wanted].filter(c => !files.has(c));
const unused = [...files].filter(f => !wanted.has(f));

console.log(`${wanted.size} flags in data, ${files.size} files in images/flags/`);
if (duplicates.length) console.log(`\nDuplicate codes in data:\n  ${duplicates.join(', ')}`);
if (missing.length) console.log(`\nMissing files (in data, not in folder):\n  ${missing.join(', ')}`);
if (unused.length) console.log(`\nUnused files (in folder, not in data):\n  ${unused.join(', ')}`);
const unlisted = [...HIDDEN].filter(c => !HIDE[c] || !codes.includes(c));
if (unlisted.length) console.log(`\nHidden in data.js but not in tools/hide-flag-text.mjs or the sets:\n  ${unlisted.join(', ')}`);
if (!duplicates.length && !missing.length) console.log('\nAll flags have files.');

// The flag quiz takes every name for a country that World Geography does
const flags = new Map(CATEGORIES.flatMap(c => c.items).map(i => [i.code, i]));
const rejected = WORLD.countries.flatMap(c => {
  const accepted = acceptedForms(flags.get(c.code)?.forms || []);
  return [...acceptedForms(c.forms)].filter(f => !accepted.has(f)).map(f => `${f} (${c.code})`);
});
if (rejected.length) console.log(`\nAccepted in World Geography but not here:\n  ${rejected.join(', ')}`);

process.exitCode = missing.length || duplicates.length || rejected.length || unlisted.length ? 1 : 0;
