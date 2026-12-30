// The check entries (### DT-NN) that two skills both hold must read word for word the same, so a fix in one reaches the other.
// `node scripts/shared-checks.mjs` reports the ones that differ; `--sync` copies find-profit-leaks' version into ad-account-audit.
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
export const MASTER = ["trust-the-numbers.md", "where-the-money-goes.md", "site-and-health.md"].map(f => join(ROOT, "plugins", "profit-leaks", "skills", "find-profit-leaks", "references", f));
export const COPY = join(ROOT, "plugins", "ads", "skills", "ad-account-audit", "references", "problem-playbook.md");

// Every "### DT-NN ..." block, from its heading to the next heading of level 2 or 3, trimmed.
export const entries = text => {
  const out = new Map();
  const lines = text.split("\n");
  let id = null;
  let block = [];
  const close = () => id && out.set(id, block.join("\n").trim());
  for (const line of lines) {
    const head = line.match(/^### (DT-\d+)\b/);
    if (head || /^#{2,3} /.test(line)) {
      close();
      id = head ? head[1] : null;
      block = [];
    }
    if (id) block.push(line);
  }
  close();
  return out;
};

export const differences = () => {
  const master = new Map(MASTER.flatMap(f => [...entries(readFileSync(f, "utf8"))]));
  const copy = entries(readFileSync(COPY, "utf8"));
  return [...copy.keys()].filter(id => !master.has(id) || master.get(id) !== copy.get(id)).map(id => ({ id, missing: !master.has(id) }));
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--sync")) {
    const master = new Map(MASTER.flatMap(f => [...entries(readFileSync(f, "utf8"))]));
    let text = readFileSync(COPY, "utf8");
    for (const [id, block] of entries(text)) if (master.has(id)) text = text.replace(block, master.get(id));
    writeFileSync(COPY, text);
  }
  const diff = differences();
  for (const d of diff) console.error(`${d.id}: ${d.missing ? "not in find-profit-leaks" : "differs between find-profit-leaks and ad-account-audit"}`);
  console.log(diff.length ? `${diff.length} shared check(s) differ` : "shared checks: ok");
  process.exit(diff.length ? 1 : 0);
}
