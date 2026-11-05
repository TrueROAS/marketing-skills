#!/usr/bin/env node
// Packs each skill of every plugin into dist/<name>.zip with the skill folder at the top, the format claude.ai accepts for upload.
import { execFileSync } from "child_process";
import { mkdirSync, readdirSync, rmSync, statSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PLUGINS = join(ROOT, "plugins");
const DIST = join(ROOT, "dist");

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST);
for (const plugin of readdirSync(PLUGINS)) {
  const skills = join(PLUGINS, plugin, "skills");
  for (const name of readdirSync(skills).filter(entry => statSync(join(skills, entry)).isDirectory())) {
    execFileSync("zip", ["-rq", join(DIST, `${name}.zip`), name, "-x", "*.DS_Store"], { cwd: skills });
    console.log(`dist/${name}.zip`);
  }
}
