# NSFC Labs — Pharmaceutical Exclusivity & Medicare IRA MCP Suite

[![Global G3 Matrix MCP connector](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix)

Hosted Streamable HTTP Model Context Protocol (MCP) endpoints (plus an optional zero-dependency Node 18+ stdio bridge) joining **13 public US FDA, CMS Medicare Part D & B, Health Canada, and EU EMA databases** into structured JSON drug dossiers.

- **Free Zero-Login 571-Drug Web Screener**: https://labs.nsfc.app/drugs
- **Developer Portal & 1-Click Installer (Cursor / VS Code)**: https://labs.nsfc.app
- **Apify Store (all 5 live endpoints)**: https://apify.com/nsfclabs
- **Glama Browser Inspector**: https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix
- **Privacy Policy**: https://labs.nsfc.app/privacy
- **Support**: support@nsfc.app

## 1-Click Install (Cursor & VS Code)

Use the 1-click install buttons on https://labs.nsfc.app or https://labs.nsfc.app/drugs, or paste the Streamable HTTP config below directly into Cursor, VS Code, Windsurf, or Claude Desktop (OAuth signs in with Apify's free tier; free accounts preview up to **15 dossiers/records per run**, and paid Apify accounts unlock full bulk exports on pay-per-event pricing from `$0.015` to `$0.04` per record).

```json
{
  "mcpServers": {
    "nsfclabs-global-g3": {
      "url": "https://mcp.apify.com/?actors=nsfclabs/global-g3-matrix"
    }
  }
}
```

## Run Locally via Zero-Dependency stdio Bridge (Node 18+)

```json
{
  "mcpServers": {
    "nsfclabs-pharma": {
      "command": "npx",
      "args": ["-y", "github:nsfclabs/pharma-mcp", "--server", "global-g3-matrix"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

Pass `--server all` to expose all 5 pharmaceutical datasets through one connection, or run `npx -y github:nsfclabs/pharma-mcp --list` to inspect all endpoints.

## Official DNS-Verified MCP Registry Endpoints (`app.nsfc/*`)

| Registry ID | Product | Pricing (PPE) | Streamable HTTP Endpoint | Glama Health |
| :--- | :--- | :--- | :--- | :--- |
| `app.nsfc/global-g3-matrix` | Global Pharma Patent Cliff & IRA Matrix (US, EU, Canada — 13 DBs) | `$0.04` / dossier | `https://mcp.apify.com/?actors=nsfclabs/global-g3-matrix` | [![Global G3 Matrix MCP connector](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix) |
| `app.nsfc/us-fda-patent-cliff` | US FDA Patent Cliff & Medicare IRA Intelligence (6 DBs) | `$0.015` / record | `https://mcp.apify.com/?actors=nsfclabs/us-fda-patent-cliff` | [![US FDA Patent Cliff MCP connector](https://glama.ai/mcp/connectors/app.nsfc/us-fda-patent-cliff/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/us-fda-patent-cliff) |
| `app.nsfc/health-canada-patent-cliff` | Health Canada Patent Cliff & CSP Intelligence (4 DBs) | `$0.015` / record | `https://mcp.apify.com/?actors=nsfclabs/health-canada-patent-cliff` | [![Health Canada Patent Cliff MCP connector](https://glama.ai/mcp/connectors/app.nsfc/health-canada-patent-cliff/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/health-canada-patent-cliff) |
| `app.nsfc/us-canada-loe-arbitrage` | US–Canada Pharma Exclusivity Arbitrage (10 DBs) | `$0.025` / pair | `https://mcp.apify.com/?actors=nsfclabs/us-canada-loe-arbitrage` | [![US-Canada Arbitrage MCP connector](https://glama.ai/mcp/connectors/app.nsfc/us-canada-loe-arbitrage/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/us-canada-loe-arbitrage) |
| `app.nsfc/us-eu-loe-arbitrage` | US–EU Pharma & Biosimilar Exclusivity Arbitrage (9 DBs) | `$0.025` / pair | `https://mcp.apify.com/?actors=nsfclabs/us-eu-loe-arbitrage` | [![US-EU Arbitrage MCP connector](https://glama.ai/mcp/connectors/app.nsfc/us-eu-loe-arbitrage/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/us-eu-loe-arbitrage) |

## Quick Test Prompt

Paste into Claude, Cursor, or VS Code after connecting:

> Run the Global G3 matrix for Ozempic and Keytruda, compare US vs. Canada vs. EU LOE dates, and flag Medicare Part D/B IRA negotiation risk.
