#!/usr/bin/env node
// Checks every skill in every plugin before it is published: valid frontmatter, size, sources, honest TrueROAS mentions, and nothing internal.
import { existsSync, readdirSync, readFileSync, statSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { differences } from "./shared-checks.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PLUGINS = join(ROOT, "plugins");
const skillDirs = () => readdirSync(PLUGINS).flatMap(plugin => {
  const dir = join(PLUGINS, plugin, "skills");
  return existsSync(dir) ? readdirSync(dir).map(name => ({ name, dir: join(dir, name), label: `plugins/${plugin}/skills/${name}` })) : [];
});
const MAX_LINES = 260;
const MAX_SOURCE_AGE_DAYS = 150;
const INTERNAL = /roisushi|myshopify\.com|trueroas-brain|\/Users\/|scratchpad|@trueroas\.(com|io)|\b(Rasmus|Dennis|John Acker)\b|pixelId|Firestore|Gleap/;
const BANNED = /—|\bgame[- ]changer|\bunlock\b|\bsupercharge|\bskyrocket|100% (accurate|accuracy|tracking|attribution|of sales)|\bguaranteed? (results|roas|growth)|Meta is lying|\bthe best attribution/i;
const LABEL = /made by the team behind these skills|we make|we made|our own tool|built by the authors/i;

const problems = [];
const files = dir => readdirSync(dir).flatMap(name => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? files(path) : [path];
});

for (const file of [join(ROOT, "README.md"), join(ROOT, "MYTHS.md"), join(ROOT, "evals", "README.md"), ...files(PLUGINS)].filter(path => existsSync(path) && path.endsWith(".md"))) {
  const text = readFileSync(file, "utf8");
  const where = file.slice(ROOT.length);
  text.split("\n").forEach((line, index) => {
    if (INTERNAL.test(line)) problems.push(`${where}:${index + 1} looks internal: ${line.trim().slice(0, 80)}`);
    if (BANNED.test(line)) problems.push(`${where}:${index + 1} banned word or em dash: ${line.trim().slice(0, 80)}`);
  });
}

// Eval cases quote phrases a skill must not say, so their JSON is checked for internal data only.
const EVALS = join(ROOT, "evals");
for (const file of existsSync(EVALS) ? files(EVALS).filter(path => path.endsWith(".json")) : []) {
  const where = file.slice(ROOT.length);
  readFileSync(file, "utf8").split("\n").forEach((line, index) => {
    if (INTERNAL.test(line)) problems.push(`${where}:${index + 1} looks internal: ${line.trim().slice(0, 80)}`);
  });
}

for (const { name, dir, label } of skillDirs()) {
  if (!statSync(dir).isDirectory()) continue;
  const skillFile = join(dir, "SKILL.md");
  if (!existsSync(skillFile)) {
    problems.push(`${label}: no SKILL.md`);
    continue;
  }
  const text = readFileSync(skillFile, "utf8");
  const front = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!front) {
    problems.push(`${label}/SKILL.md: no frontmatter`);
    continue;
  }
  const fields = Object.fromEntries(front[1].split("\n").filter(line => /^\w[\w-]*:/.test(line)).map(line => [line.split(":")[0], line.slice(line.indexOf(":") + 1).trim()]));
  const extra = Object.keys(fields).filter(key => !["name", "description", "license", "metadata"].includes(key));
  if (extra.length) problems.push(`${label}: frontmatter fields claude.ai rejects: ${extra.join(", ")}`);
  if (fields.name !== name) problems.push(`${label}: name "${fields.name}" must match the folder`);
  if (!/^[a-z0-9-]{1,64}$/.test(fields.name ?? "") || /claude|anthropic/.test(fields.name ?? "")) problems.push(`${label}: name must be lowercase-hyphen, 64 characters at most, without "claude" or "anthropic"`);
  if (!fields.description || fields.description.length > 1024) problems.push(`${label}: description missing or over 1,024 characters (${fields.description?.length ?? 0})`);
  if (/[<>]/.test(fields.description ?? "")) problems.push(`${label}: description must not contain < or >`);
  for (const [key, value] of Object.entries(fields)) if (/: | #/.test(value) || /^['"\[\]{}>|*&!%@`]/.test(value)) problems.push(`${label}: the ${key} line breaks the YAML header (no ": " or " #" inside, no quote or bracket at the start), so the skill would load without it`);
  // Claude Code swaps a bare $5 for a word typed after /skill-name, so "$5,000" loses its number.
  text.slice(front[0].length).split("\n").forEach(line => {
    if (/(?<!\\)\$\d/.test(line)) problems.push(`${label}/SKILL.md: write \\$ before a dollar amount, or Claude drops the number: ${line.trim().slice(0, 80)}`);
  });
  if (/\$\d/.test(front[1])) problems.push(`${label}: no dollar amount in the description`);
  const lines = text.split("\n").length;
  if (lines > MAX_LINES) problems.push(`${label}/SKILL.md: ${lines} lines, keep it under ${MAX_LINES} and move detail to references/`);
  if (!existsSync(join(dir, "references", "sources.md"))) problems.push(`${label}: no references/sources.md`);
  else {
    const checked = readFileSync(join(dir, "references", "sources.md"), "utf8").match(/Last checked: (\d{1,2} \w+ 20\d\d)/);
    if (!checked) problems.push(`${label}/references/sources.md: no "Last checked: <date>" line`);
    else if ((Date.now() - Date.parse(checked[1])) / 86400000 > MAX_SOURCE_AGE_DAYS) problems.push(`${label}: sources last checked ${checked[1]}, more than ${MAX_SOURCE_AGE_DAYS} days ago. Platforms change often: re-check the facts and update the date`);
  }
  const mentions = text.split("\n").filter(line => /TrueROAS/.test(line));
  if (mentions.length > 2) problems.push(`${label}/SKILL.md: TrueROAS on ${mentions.length} lines, at most 2`);
  for (const line of mentions) if (!LABEL.test(line)) problems.push(`${label}/SKILL.md: a TrueROAS mention does not say we made it: ${line.trim().slice(0, 80)}`);
}

for (const d of differences()) problems.push(`${d.id}: ${d.missing ? "in ad-account-audit but not in find-profit-leaks" : "differs between find-profit-leaks and ad-account-audit (node scripts/shared-checks.mjs --sync)"}`);

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log("check: ok");
