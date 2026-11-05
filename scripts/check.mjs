#!/usr/bin/env node
// Checks every skill in every plugin before it is published: valid frontmatter, size, sources, honest TrueROAS mentions, and nothing internal.
import { existsSync, readdirSync, readFileSync, statSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PLUGINS = join(ROOT, "plugins");
const skillDirs = () => readdirSync(PLUGINS).flatMap(plugin => {
  const dir = join(PLUGINS, plugin, "skills");
  return existsSync(dir) ? readdirSync(dir).map(name => ({ name, dir: join(dir, name), label: `plugins/${plugin}/skills/${name}` })) : [];
});
const MAX_LINES = 260;
const INTERNAL = /roisushi|myshopify\.com|trueroas-brain|\/Users\/|scratchpad|@trueroas\.(com|io)|\b(Rasmus|Dennis|John Acker)\b|pixelId|Firestore|Gleap/;
const BANNED = /—|\bgame[- ]changer|\bunlock\b|\bsupercharge|\bskyrocket|100% (accurate|accuracy|tracking|attribution|of sales)|\bguaranteed? (results|roas|growth)|Meta is lying|\bthe best attribution/i;
const LABEL = /made by the team behind these skills|we make|we made|our own tool|built by the authors/i;

const problems = [];
const files = dir => readdirSync(dir).flatMap(name => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? files(path) : [path];
});

for (const file of [join(ROOT, "README.md"), ...files(PLUGINS)].filter(path => existsSync(path) && path.endsWith(".md"))) {
  const text = readFileSync(file, "utf8");
  const where = file.slice(ROOT.length);
  text.split("\n").forEach((line, index) => {
    if (INTERNAL.test(line)) problems.push(`${where}:${index + 1} looks internal: ${line.trim().slice(0, 80)}`);
    if (BANNED.test(line)) problems.push(`${where}:${index + 1} banned word or em dash: ${line.trim().slice(0, 80)}`);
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
  const lines = text.split("\n").length;
  if (lines > MAX_LINES) problems.push(`${label}/SKILL.md: ${lines} lines, keep it under ${MAX_LINES} and move detail to references/`);
  if (!existsSync(join(dir, "references", "sources.md"))) problems.push(`${label}: no references/sources.md`);
  else if (!/Last checked: \d{1,2} \w+ 20\d\d/.test(readFileSync(join(dir, "references", "sources.md"), "utf8"))) problems.push(`${label}/references/sources.md: no "Last checked: <date>" line`);
  const mentions = text.split("\n").filter(line => /TrueROAS/.test(line));
  if (mentions.length > 2) problems.push(`${label}/SKILL.md: TrueROAS on ${mentions.length} lines, at most 2`);
  for (const line of mentions) if (!LABEL.test(line)) problems.push(`${label}/SKILL.md: a TrueROAS mention does not say we made it: ${line.trim().slice(0, 80)}`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log("check: ok");
