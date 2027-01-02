// Stops build output, secrets and oversized files from entering git history.
// Usage:
//   node scripts/check-repo-files.mjs --staged            files about to be committed
//   node scripts/check-repo-files.mjs --range <base> <head>  every commit in between
import { execFileSync } from 'node:child_process';

const MAX_KB = 800;
const SIZE_EXEMPT = new Set(['package-lock.json']);
const BLOCKED = [
  [/(^|\/)(\.next|node_modules|\.vercel)\//, 'build output or dependencies'],
  [/^(out|build|dist)\//, 'build output'],
  [/(^|\/)\.env(\.(?!example$|sample$)[^/]*)?$/, 'may contain secrets'],
  [/\.(tsbuildinfo|log)$/, 'generated file'],
];

const git = (args, input) =>
  execFileSync('git', args, { input, encoding: 'utf8', maxBuffer: 1024 ** 3 });

// Both return [{ oid, path }]
function stagedFiles() {
  return git(['diff', '--cached', '--raw', '--no-abbrev', '--no-renames', '--diff-filter=AMT', '-z'])
    .split('\0')
    .reduce((files, part, i, parts) => {
      if (part.startsWith(':')) files.push({ oid: part.split(' ')[3], path: parts[i + 1] });
      return files;
    }, []);
}

// Includes files added and later deleted, because they still stay in history.
function filesInRange(base, head) {
  return git(['rev-list', '--objects', head, `^${base}`])
    .split('\n')
    .filter((line) => line.includes(' '))
    .map((line) => ({ oid: line.slice(0, line.indexOf(' ')), path: line.slice(line.indexOf(' ') + 1) }));
}

const [mode, base, head] = process.argv.slice(2);
let files;
if (mode === '--staged') files = stagedFiles();
else if (mode === '--range' && base && head) files = filesInRange(base, head);
else {
  console.error('Usage: check-repo-files.mjs --staged | --range <base> <head>');
  process.exit(2);
}

const info = files.length
  ? git(['cat-file', '--batch-check=%(objecttype) %(objectsize)'], files.map((f) => f.oid).join('\n') + '\n')
      .trim()
      .split('\n')
  : [];

const problems = new Set();
files.forEach(({ path }, i) => {
  const [type, size] = info[i].split(' ');
  if (type !== 'blob') return;
  const blocked = BLOCKED.find(([pattern]) => pattern.test(path));
  if (blocked) problems.add(`${path} (${blocked[1]})`);
  else if (Number(size) > MAX_KB * 1024 && !SIZE_EXEMPT.has(path))
    problems.add(`${path} (${Math.ceil(Number(size) / 1024)} KB, limit is ${MAX_KB} KB)`);
});

if (problems.size) {
  const list = [...problems];
  console.error(`\nBlocked: ${list.length} file(s) should not be in git:\n`);
  list.slice(0, 20).forEach((p) => console.error(`  - ${p}`));
  if (list.length > 20) console.error(`  ...and ${list.length - 20} more`);
  console.error(
    mode === '--staged'
      ? '\nUnstage a file with: git restore --staged <file>\nUpload blog and event images to Sanity instead of committing them.\n'
      : '\nDeleting the files in a new commit is not enough, because they stay in history.\nMake a new branch from the latest main and copy over only the files you need.\nIf you see many .next files, this branch comes from an old clone: clone the repo again.\n'
  );
  process.exit(1);
}
console.log(`File check passed (${files.length} checked).`);
