// Validates front matter of registry pages (content/**, any page with an entryType field).
// Run: node scripts/validate-registry.cjs [changed-file ...]
// Malformed values always fail. Missing fields fail only for the files given
// as arguments (the pages a PR touches); for all other pages they are
// reported as warnings, so legacy entries don't block unrelated PRs.
const fs = require('fs');
const path = require('path');
const YAML = require('yaml');

const VOCAB = YAML.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'registry.yaml'), 'utf8'));

const ROOT = path.join(__dirname, '..', 'content');
const TYPES = ['application', 'library'];
const REQUIRED = ['title', 'area', 'status'];
const LINKS = ['source', 'website', 'documentation'];

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith('.md')) yield p;
  }
}

// Any registered project can be referenced in `libraries`, by its page name (the file name
// without .md), in addition to the values in data/registry.yaml.
const REGISTERED = new Set();
for (const file of walk(ROOT)) {
  const m = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (m && /^entryType:/m.test(m[1])) REGISTERED.add(path.basename(file, '.md'));
}
const LIBRARIES = [...VOCAB.libraries, ...[...REGISTERED].sort()];

const isBlank = (v) => v == null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && v.length === 0);
const strict = new Set(process.argv.slice(2).map((f) => path.resolve(f)));
const errors = [];
const warnings = [];
let count = 0;

for (const file of walk(ROOT)) {
  const m = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) continue;
  let fm;
  try { fm = YAML.parse(m[1]) || {}; } catch (e) {
    if (/^entryType:/m.test(m[1])) errors.push([file, `invalid YAML: ${e.message.split('\n')[0]}`]);
    continue;
  }
  if (fm.entryType === undefined) continue;
  count++;
  const err = (msg) => errors.push([file, msg]);
  const gap = (msg) => (strict.has(path.resolve(file)) ? errors : warnings).push([file, msg]);

  for (const k of REQUIRED) if (isBlank(fm[k])) gap(`missing required field "${k}"`);
  if (!TYPES.includes(fm.entryType)) err(`entryType must be one of: ${TYPES.join(', ')} (got "${fm.entryType}")`);
  if (!isBlank(fm.status) && !VOCAB.statuses.includes(fm.status)) err(`status "${fm.status}" is not in data/registry.yaml (allowed: ${VOCAB.statuses.join(', ')})`);
  if (!isBlank(fm.lastVerified) && !/^\d{4}-\d{2}-\d{2}$/.test(String(fm.lastVerified instanceof Date ? fm.lastVerified.toISOString().slice(0, 10) : fm.lastVerified))) err('lastVerified must be a date like 2026-11-08');
  if (!isBlank(fm.institution) && !Array.isArray(fm.institution)) err('institution must be a list, e.g. ["Sandia", "NREL"]');
  for (const [k, allowed] of [['area', VOCAB.areas], ['libraries', LIBRARIES]]) {
    if (isBlank(fm[k])) continue;
    if (!Array.isArray(fm[k])) { err(`${k} must be a list of values from data/registry.yaml`); continue; }
    for (const v of fm[k]) if (!allowed.includes(v)) err(`${k} "${v}" is not in data/registry.yaml${k === 'libraries' ? ' and is not a registered project (use the name of its page in content/community/applications/)' : ''} (allowed: ${k === 'libraries' ? VOCAB.libraries.join(', ') + ', or any registered project' : allowed.join(', ')})`);
  }
  if (!isBlank(fm.availability) && !VOCAB.availabilities.includes(fm.availability)) err(`availability "${fm.availability}" is not in data/registry.yaml (allowed: ${VOCAB.availabilities.join(', ')})`);
  if (fm.noLinks !== undefined && typeof fm.noLinks !== 'boolean') err('noLinks must be true or false');
  // restricted projects, and entries that set `noLinks: true`, may have no public links
  if (fm.availability !== 'Restricted' && fm.noLinks !== true && !LINKS.some((k) => !isBlank(fm[k]))) gap(`has none of ${LINKS.join(', ')} set; add at least one URL (shown as icon links on the page), , set availability: "Restricted" if the project is private or proprietary, or set noLinks: true to opt out explicitly`);
  for (const k of LINKS) if (!isBlank(fm[k]) && !/^https?:\/\//.test(fm[k])) err(`${k} must be an http(s) URL`);
}

// The registration form hard-codes the area and status options; keep them in sync.
const form = YAML.parse(fs.readFileSync(path.join(__dirname, '..', '.github', 'ISSUE_TEMPLATE', 'register-application.yml'), 'utf8'));
for (const [id, key] of [['area', 'areas'], ['status', 'statuses'], ['availability', 'availabilities']]) {
  const opts = form.body.find((b) => b.id === id).attributes.options.map((o) => o.label || o);
  if (JSON.stringify(opts) !== JSON.stringify(VOCAB[key])) {
    errors.push(['.github/ISSUE_TEMPLATE/register-application.yml', `"${id}" options differ from "${key}" in data/registry.yaml`]);
  }
}

const rel = (f) => path.relative(path.join(__dirname, '..'), f);
// Repeat the path in the message: the raw log shows only the message text, not the file annotation.
for (const [f, msg] of warnings) console.log(`::warning file=${rel(f)}::${rel(f)}: ${msg}`);
for (const [f, msg] of errors) console.log(`::error file=${rel(f)}::${rel(f)}: ${msg}`);
console.log(`Checked ${count} registry pages: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
