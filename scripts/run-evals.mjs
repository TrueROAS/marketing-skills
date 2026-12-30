#!/usr/bin/env node
// Runs the routing evals: sends each question in evals/routing.json to `claude -p` with every skill set loaded and reports which skill loaded against the one expected.
import { spawn } from "child_process";
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { createInterface } from "readline";
import { fileURLToPath } from "url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUR_PLUGINS = ["ads", "copy", "profit-leaks"];
const USAGE = `Usage: node scripts/run-evals.mjs [options]

  --limit N            run at most N cases (after --skill filtering)
  --skill NAME         only cases that expect NAME or name it as the near miss; "none" for no-skill cases
  --model NAME         model passed to claude (default: your Claude Code default)
  --timeout SECONDS    give up on one case after this long (default 180)
  --with-user-config   also load your own skills, plugins and MCP servers (default: only these sets)
  --out FILE           also write the results as JSON
  --help               show this help

Each case is one short Claude Code run that stops as soon as a skill loads. Start with --limit 3.`;

function parseArgs(argv) {
  const options = { limit: Infinity, skill: null, model: null, timeout: 180, isolate: true, out: null };
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    const value = () => {
      if (i + 1 >= argv.length) throw new Error(`${flag} needs a value`);
      return argv[++i];
    };
    if (flag === "--limit") options.limit = Number(value());
    else if (flag === "--skill") options.skill = value();
    else if (flag === "--model") options.model = value();
    else if (flag === "--timeout") options.timeout = Number(value());
    else if (flag === "--with-user-config") options.isolate = false;
    else if (flag === "--out") options.out = value();
    else if (flag === "--help" || flag === "-h") {
      console.log(USAGE);
      process.exit(0);
    } else throw new Error(`Unknown option ${flag}\n\n${USAGE}`);
  }
  if (!(options.limit > 0)) throw new Error("--limit must be a positive number");
  if (!(options.timeout > 0)) throw new Error("--timeout must be a positive number of seconds");
  return options;
}

function claudeArgs(prompt, options) {
  const args = ["-p", prompt, "--output-format", "stream-json", "--verbose", "--no-session-persistence", "--tools", "Skill"];
  for (const plugin of OUR_PLUGINS) args.push("--plugin-dir", join("plugins", plugin));
  if (options.isolate) args.push("--setting-sources", "project,local", "--strict-mcp-config");
  if (options.model) args.push("--model", options.model);
  return args;
}

// Splits "ads:find-ad-waste" into the plugin and the skill name.
function splitSkill(raw) {
  const [plugin, name] = raw.includes(":") ? raw.split(":", 2) : [null, raw];
  return { plugin, name, ours: OUR_PLUGINS.includes(plugin) };
}

function runCase(testCase, options) {
  return new Promise(resolve => {
    const started = Date.now();
    const child = spawn("claude", claudeArgs(testCase.prompt, options), { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] });
    let settled = false;
    let stderr = "";
    const finish = result => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      child.kill("SIGTERM");
      resolve({ ...result, seconds: Math.round((Date.now() - started) / 1000) });
    };
    const timer = setTimeout(() => finish({ status: "timeout" }), options.timeout * 1000);

    createInterface({ input: child.stdout }).on("line", line => {
      let event;
      try {
        event = JSON.parse(line);
      } catch {
        return;
      }
      if (event.type === "assistant") {
        for (const part of event.message?.content ?? []) {
          if (part.type === "tool_use" && part.name === "Skill") {
            const raw = String(part.input?.skill ?? part.input?.command ?? "");
            return finish({ status: "loaded", raw, ...splitSkill(raw) });
          }
        }
      }
      if (event.type === "result") {
        if (event.is_error) finish({ status: "error", detail: String(event.result ?? event.subtype).slice(0, 200) });
        else finish({ status: "none", detail: String(event.result ?? "").replace(/\s+/g, " ").slice(0, 120) });
      }
    });
    child.stderr.on("data", chunk => (stderr += chunk));
    child.on("error", error => finish({ status: "error", detail: error.code === "ENOENT" ? "claude CLI not found on PATH" : error.message }));
    child.on("close", code => setImmediate(() => finish({ status: "error", detail: `claude exited with code ${code} before answering. ${stderr.trim().slice(-200)}` })));
  });
}

function judge(testCase, result) {
  if (result.status === "timeout" || result.status === "error") return "ERROR";
  const loaded = result.status === "loaded" && result.ours ? result.name : null;
  const allowed = [testCase.expect ?? null, ...(testCase.accept ?? [])];
  return allowed.includes(loaded) ? "PASS" : "FAIL";
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const { cases } = JSON.parse(readFileSync(join(ROOT, "evals", "routing.json"), "utf8"));
  const wanted = options.skill === "none" ? null : options.skill;
  const selected = cases
    .filter(c => !options.skill || (c.expect ?? null) === wanted || c.near_miss === options.skill)
    .slice(0, options.limit);
  if (!selected.length) throw new Error(`No routing cases match --skill ${options.skill}`);

  console.log(`Running ${selected.length} routing case(s)${options.isolate ? " with only the ads and copy sets loaded" : " with your own config loaded too"}.\n`);
  const results = [];
  for (const testCase of selected) {
    const result = await runCase(testCase, options);
    const verdict = judge(testCase, result);
    const loaded = result.status === "loaded" ? result.raw : result.status;
    results.push({ id: testCase.id, prompt: testCase.prompt, expect: testCase.expect ?? null, near_miss: testCase.near_miss ?? null, loaded, verdict, seconds: result.seconds, detail: result.detail ?? null });
    console.log(`${verdict.padEnd(5)} ${testCase.id.padEnd(8)} expected ${String(testCase.expect ?? "none").padEnd(30)} loaded ${loaded} (${result.seconds}s)`);
    if (verdict === "ERROR" && result.detail) console.log(`      ${result.detail}`);
  }

  const passed = results.filter(r => r.verdict === "PASS").length;
  const failed = results.filter(r => r.verdict === "FAIL");
  const errors = results.filter(r => r.verdict === "ERROR");
  console.log(`\n${passed}/${results.length} passed, ${failed.length} failed, ${errors.length} error(s).`);
  if (failed.length) {
    console.log("\nMisroutes:");
    for (const r of failed) console.log(`  ${r.id}: expected ${r.expect ?? "none"}, loaded ${r.loaded}${r.near_miss ? ` (near miss: ${r.near_miss})` : ""}\n    "${r.prompt}"`);
  }
  if (options.out) {
    writeFileSync(options.out, JSON.stringify({ ran: new Date().toISOString(), isolated: options.isolate, model: options.model, results }, null, 2) + "\n");
    console.log(`\nResults written to ${options.out}`);
  }
  process.exit(failed.length || errors.length ? 1 : 0);
}

main().catch(error => {
  console.error(error.message);
  process.exit(2);
});
