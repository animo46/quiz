// Checks that every flag in quizzes/flags/data.js has a file in images/flags/.
// Run from the repo root:  node tools/check-flags.mjs
import { readdir } from 'node:fs/promises';
import { CATEGORIES } from '../quizzes/flags/data.js';

const dir = new URL('../images/flags/', import.meta.url);
const files = new Set((await readdir(dir)).filter(f => f.endsWith('.svg')).map(f => f.slice(0, -4)));

const codes = CATEGORIES.flatMap(c => c.items.map(i => i.code));
const duplicates = codes.filter((c, i) => codes.indexOf(c) !== i);
const wanted = new Set(codes);
const missing = [...wanted].filter(c => !files.has(c));
const unused = [...files].filter(f => !wanted.has(f));

console.log(`${wanted.size} flags in data, ${files.size} files in images/flags/`);
if (duplicates.length) console.log(`\nDuplicate codes in data:\n  ${duplicates.join(', ')}`);
if (missing.length) console.log(`\nMissing files (in data, not in folder):\n  ${missing.join(', ')}`);
if (unused.length) console.log(`\nUnused files (in folder, not in data):\n  ${unused.join(', ')}`);
if (!duplicates.length && !missing.length) console.log('\nAll flags have files.');
process.exitCode = missing.length || duplicates.length ? 1 : 0;
