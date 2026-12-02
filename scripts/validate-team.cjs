// Validates team member pages (content/about/team/*.md, front matter).
// Run: node scripts/validate-team.cjs [changed-file ...]
// Malformed values always fail. Missing required fields fail only for the
// files given as arguments (the files a PR touches); for the others they are
// reported as one warning per file, so people can fill their entry in over time.
const fs = require('fs');
const path = require('path');
const YAML = require('yaml');

const DATA = path.join(__dirname, '..', 'data');
const DIR = path.join(__dirname, '..', 'content', 'about', 'team');
const GROUPS = YAML.parse(fs.readFileSync(path.join(DATA, 'team_groups.yaml'), 'utf8')).groups.map((g) => g.id);
const REQUIRED = ['title', 'github', 'slack'];

const isBlank = (v) => v == null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && v.length === 0);

// ORCID iD: 0000-0000-0000-000X with an ISO 7064 mod 11-2 check digit
function validOrcid(id) {
  if (!/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(id)) return false;
  const d = id.replace(/-/g, '');
  let total = 0;
  for (const c of d.slice(0, 15)) total = (total + Number(c)) * 2;
  const r = (12 - (total % 11)) % 11;
  return d[15] === (r === 10 ? 'X' : String(r));
}

const strict = new Set(process.argv.slice(2).map((f) => path.resolve(f)));
const errors = [];
const warnings = [];
const seenGithub = new Map();
let count = 0;

for (const name of fs.readdirSync(DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_')).sort()) {
  const file = path.join(DIR, name);
  count++;
  let p;
  try {
    const m = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!m) throw new Error('missing front matter');
    p = YAML.parse(m[1]) || {};
  } catch (e) {
    errors.push([file, `invalid front matter: ${e.message.split('\n')[0]}`]);
    continue;
  }
  const err = (m) => errors.push([file, m]);

  // Text values must be quoted (see content/about/team-contributing.md)
  const raw = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/)[1];
  const unquoted = [];
  for (const line of raw.split(/\r?\n/)) {
    const lm = line.match(/^(title|institution|github|slack|location|orcid|website|email|image):\s*(\S.*)$/);
    if (lm && !/^["']/.test(lm[2])) unquoted.push(lm[1]);
  }
  if (unquoted.length) {
    if (strict.has(path.resolve(file))) unquoted.forEach((k) => err(`"${k}" must be quoted, e.g. ${k}: "value"`));
    else warnings.push([file, `unquoted: ${unquoted.join(', ')}`]);
  }

  const missing = REQUIRED.filter((k) => isBlank(p[k]));
  if (missing.length) {
    if (strict.has(path.resolve(file))) missing.forEach((k) => err(`missing required field "${k}"`));
    else warnings.push([file, `missing: ${missing.join(', ')}`]);
  }

  if (!isBlank(p.github)) {
    if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(p.github)) err(`github "${p.github}" is not a valid handle (no @ or URL)`);
    const key = String(p.github).toLowerCase();
    if (seenGithub.has(key)) err(`github "${p.github}" is also used by ${seenGithub.get(key)}`);
    else seenGithub.set(key, name);
  }
  if (!isBlank(p.slack) && !/^[UW][A-Z0-9]{6,}$/.test(p.slack)) err(`slack "${p.slack}" should be a Slack member ID such as U6K791Y04`);
  if (!isBlank(p.orcid) && !validOrcid(p.orcid)) err(`orcid "${p.orcid}" is not a valid ORCID iD (expected 0000-0000-0000-0000)`);
  if (!isBlank(p.location) && (typeof p.location !== 'string' || p.location.length > 60)) err('location must be short text such as "City, Country"');
  if (!isBlank(p.website) && !/^https?:\/\//.test(p.website)) err('website must be an http(s) URL');
  if (!isBlank(p.email) && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) err(`email "${p.email}" is not valid`);
  if (!isBlank(p.image) && typeof p.image !== 'string') err('image must be a URL or a path under assets/');
  for (const k of ['teams', 'leads']) {
    if (isBlank(p[k])) continue;
    if (!Array.isArray(p[k])) { err(`${k} must be a list`); continue; }
    for (const g of p[k]) if (!GROUPS.includes(g)) err(`${k} "${g}" is not in data/team_groups.yaml (allowed: ${GROUPS.join(', ')})`);
  }
  if (Array.isArray(p.leads) && Array.isArray(p.teams)) for (const g of p.leads) if (!p.teams.includes(g)) err(`leads "${g}" must also be listed in teams`);
}

// Working group and developer team pages list their members by team page slug.
const WG_DIRS = ['working-groups', 'developer-teams'].map((d) => path.join(__dirname, '..', 'content', 'development', d));
const slugs = new Set(fs.readdirSync(DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => f.replace(/\.md$/, '')));
for (const file of WG_DIRS.filter((d) => fs.existsSync(d)).flatMap((d) => fs.readdirSync(d).filter((f) => f.endsWith('.md') && !f.startsWith('_')).sort().map((f) => path.join(d, f)))) {
  const m = fs.readFileSync(file, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  let fm;
  try { fm = m ? YAML.parse(m[1]) || {} : {}; } catch (e) { errors.push([file, `invalid front matter: ${e.message.split('\n')[0]}`]); continue; }
  const seen = new Set();
  for (const k of ['leads', 'participants']) {
    if (isBlank(fm[k])) continue;
    if (!Array.isArray(fm[k])) { errors.push([file, `${k} must be a list`]); continue; }
    for (const slug of fm[k]) {
      if (!slugs.has(slug)) errors.push([file, `${k} "${slug}" has no page in content/about/team/`]);
      else if (seen.has(slug)) errors.push([file, `"${slug}" is listed more than once (leads and participants must not overlap)`]);
      seen.add(slug);
    }
  }
}

const rel = (f) => path.relative(path.join(__dirname, '..'), f);
// The file is repeated in the message because some log views only show the message
for (const [f, m] of warnings) console.log(`::warning file=${rel(f)}::${rel(f)}: ${m}`);
for (const [f, m] of errors) console.log(`::error file=${rel(f)}::${rel(f)}: ${m}`);
console.log(`Checked ${count} team files: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
