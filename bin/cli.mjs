#!/usr/bin/env node
/**
 * Zero-dependency MCP stdio <-> Streamable HTTP bridge for NSFC Labs Pharma MCP endpoints.
 * Requires Node.js 18+ and APIFY_TOKEN in the environment (or --token).
 */
import readline from "node:readline";

const SERVERS = {
  "global-g3-matrix": "nsfclabs/global-g3-matrix",
  "us-fda-patent-cliff": "nsfclabs/us-fda-patent-cliff",
  "health-canada-patent-cliff": "nsfclabs/health-canada-patent-cliff",
  "us-canada-loe-arbitrage": "nsfclabs/us-canada-loe-arbitrage",
  "us-eu-loe-arbitrage": "nsfclabs/us-eu-loe-arbitrage",
  all: [
    "nsfclabs/global-g3-matrix",
    "nsfclabs/us-fda-patent-cliff",
    "nsfclabs/health-canada-patent-cliff",
    "nsfclabs/us-canada-loe-arbitrage",
    "nsfclabs/us-eu-loe-arbitrage",
  ].join(","),
};

function parseArgs(argv) {
  const opts = {
    server: process.env.NSFC_PHARMA_SERVER || "global-g3-matrix",
    token: process.env.APIFY_TOKEN || "",
    help: false,
    list: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") opts.help = true;
    else if (a === "--list") opts.list = true;
    else if (a === "--server" && argv[i + 1]) opts.server = argv[++i];
    else if (a.startsWith("--server=")) opts.server = a.slice("--server=".length);
    else if (a === "--token" && argv[i + 1]) opts.token = argv[++i];
    else if (a.startsWith("--token=")) opts.token = a.slice("--token=".length);
  }
  return opts;
}

function printHelp() {
  const msg = [
    "NSFC Labs Pharma MCP (stdio bridge for Streamable HTTP endpoints)",
    "",
    "Usage:",
    "  APIFY_TOKEN=<token> npx -y github:nsfclabs/pharma-mcp [--server <name>]",
    "",
    "Available --server targets:",
    "  global-g3-matrix            13-DB US FDA + Health Canada + EU EMA + CMS IRA (default)",
    "  us-fda-patent-cliff         6-DB US FDA Orange/Purple Book + Paragraph IV + CMS IRA",
    "  health-canada-patent-cliff  4-DB Health Canada Patent Register + CSP + DPD",
    "  us-canada-loe-arbitrage     10-DB US vs Canada loss-of-exclusivity arbitrage",
    "  us-eu-loe-arbitrage         9-DB US vs EU EMA & biosimilar arbitrage",
    "  all                         Expose all 5 endpoints through one MCP server",
    "",
    "Docs & direct Streamable HTTP URLs: https://labs.nsfc.app",
    "Glama Directory: https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix",
  ].join("\n");
  process.stdout.write(msg + "\n");
}

const opts = parseArgs(process.argv.slice(2));
if (opts.help) {
  printHelp();
  process.exit(0);
}
if (opts.list) {
  for (const [k, actors] of Object.entries(SERVERS)) {
    process.stdout.write(`${k}\thttps://mcp.apify.com/?tools=${actors}\n`);
  }
  process.exit(0);
}

const actors = SERVERS[opts.server];
if (!actors) {
  process.stderr.write(
    `Unknown --server "${opts.server}". Valid targets: ${Object.keys(SERVERS).join(", ")}\n`
  );
  process.exit(1);
}

const endpoint = `https://mcp.apify.com/?tools=${actors}`;
let sessionId = null;

function writeMessage(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

function sendError(id, code, message) {
  if (id === undefined || id === null) return;
  writeMessage({
    jsonrpc: "2.0",
    id,
    error: { code, message },
  });
}

async function parseSseAndEmit(text) {
  let dataLines = [];
  const flush = () => {
    if (!dataLines.length) return;
    const payload = dataLines.join("\n").trim();
    dataLines = [];
    if (!payload || payload === "[DONE]") return;
    try {
      const parsed = JSON.parse(payload);
      writeMessage(parsed);
    } catch {
      // Ignore non-JSON SSE comments/pings
    }
  };
  for (const rawLine of text.split(/\r?\n/)) {
    if (rawLine === "") flush();
    else if (rawLine.startsWith("data:")) dataLines.push(rawLine.slice(5).trimStart());
  }
  flush();
}

async function forwardMessage(msg) {
  if (!opts.token) {
    sendError(
      msg.id,
      -32001,
      "Missing APIFY_TOKEN environment variable. Create one at https://console.apify.com/settings/integrations?createApiToken=true&for=MCP"
    );
    return;
  }

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    Authorization: `Bearer ${opts.token}`,
  };
  if (sessionId) headers["Mcp-Session-Id"] = sessionId;

  let res;
  try {
    res = await fetch(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(msg),
    });
  } catch (err) {
    sendError(msg.id, -32002, `Network error reaching ${endpoint}: ${err.message}`);
    return;
  }

  const newSid = res.headers.get("mcp-session-id");
  if (newSid) sessionId = newSid;

  if (res.status === 202 || res.status === 204) return;

  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  const bodyText = await res.text();

  if (!res.ok) {
    sendError(msg.id, -32003, `Upstream HTTP ${res.status}: ${bodyText.slice(0, 300)}`);
    return;
  }

  if (contentType.includes("text/event-stream")) {
    await parseSseAndEmit(bodyText);
  } else if (bodyText.trim()) {
    try {
      const parsed = JSON.parse(bodyText);
      if (Array.isArray(parsed)) {
        for (const item of parsed) writeMessage(item);
      } else {
        writeMessage(parsed);
      }
    } catch (err) {
      sendError(msg.id, -32700, `Invalid JSON from upstream: ${err.message}`);
    }
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
let chain = Promise.resolve();

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return;
  }
  chain = chain.then(() => forwardMessage(parsed));
});

// Allow Node to drain stdout after EOF, including large multi-Actor tool lists.
await new Promise((resolve) => rl.once("close", resolve));
await chain;
