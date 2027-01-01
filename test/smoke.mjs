import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const cli = path.resolve(dir, "../bin/cli.mjs");

// 1. --help prints usage and Glama link
const helpOut = execFileSync("node", [cli, "--help"], { encoding: "utf8" });
assert.match(helpOut, /global-g3-matrix/);
assert.match(helpOut, /glama\.ai\/mcp\/connectors\/app\.nsfc\/global-g3-matrix/);

// 2. --list lists all 5 endpoints + all
const listOut = execFileSync("node", [cli, "--list"], { encoding: "utf8" });
assert.match(listOut, /global-g3-matrix\thttps:\/\/mcp\.apify\.com\/\?tools=nsfclabs\/global-g3-matrix/);
assert.match(listOut, /us-eu-loe-arbitrage\thttps:\/\/mcp\.apify\.com\/\?tools=nsfclabs\/us-eu-loe-arbitrage/);

// 3. Missing APIFY_TOKEN returns clean JSON-RPC error instead of crashing
const req = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }) + "\n";
const res = spawnSync("node", [cli], {
  input: req,
  encoding: "utf8",
  env: { ...process.env, APIFY_TOKEN: "" },
});
assert.equal(res.status, 0);
const reply = JSON.parse(res.stdout.trim());
assert.equal(reply.id, 1);
assert.equal(reply.error.code, -32001);
assert.match(reply.error.message, /APIFY_TOKEN/);

// 4. Unknown --server exits non-zero cleanly
const bad = spawnSync("node", [cli, "--server", "nope"], { encoding: "utf8" });
assert.notEqual(bad.status, 0);
assert.match(bad.stderr, /Unknown --server/);

// A large tools/list response must be flushed even when stdin immediately closes.
const mock = "globalThis.fetch = async () => new Response(JSON.stringify({jsonrpc:'2.0', id:5, result:{tools:[{name:'fixture',description:'x'.repeat(400000)}]}}))";
const large = spawnSync(process.execPath, ["--import", "data:text/javascript," + encodeURIComponent(mock), cli, "--server", "all"], {
  input: JSON.stringify({jsonrpc:"2.0",id:5,method:"tools/list"}) + "\n",
  encoding: "utf8",
  env: { ...process.env, APIFY_TOKEN: "offline-fixture" },
});
assert.equal(large.status, 0, large.stderr);
assert.ok(large.stdout.length >= 400000, "response truncated on EOF");
assert.equal(JSON.parse(large.stdout).result.tools[0].description.length, 400000);
console.log("PASS: CLI usage, endpoints, JSON-RPC errors and full tools/list output.");
