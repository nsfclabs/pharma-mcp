# Drug patent expiry, biosimilars and Medicare prices with Apify MCP

[![Global G3 Matrix MCP connector](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix)
[![npm version](https://img.shields.io/npm/v/@nsfclabs/pharma-mcp.svg)](https://www.npmjs.com/package/@nsfclabs/pharma-mcp)

Compare modeled protection dates and competitor matches across the US, Canada and EU. Five hosted MCP tools combine FDA, CMS, Health Canada and EMA records. A Node 18+ stdio bridge is available for clients that need it.

| Research question | Start here |
| --- | --- |
| How do two drugs compare across three markets? | [Compare Ozempic and Mounjaro without signing in](https://labs.nsfc.app/compare?a=ozempic&b=mounjaro) · [Run Global G3 on Apify](https://apify.com/nsfclabs/global-g3-matrix) |
| Which EU biosimilars match a US biologic? | [Enbrel example and screening inputs](examples/biosimilars.md) · [Open the US–EU Actor](https://apify.com/nsfclabs/us-eu-loe-arbitrage) |
| How can I monitor a drug each week? | [Import the n8n workflow](examples/) |

- **Free Zero-Login 571-Drug Web Screener**: https://labs.nsfc.app/drugs
- **Developer Portal & 1-Click Installer (Cursor / VS Code)**: https://labs.nsfc.app
- **Apify Store (all 5 live endpoints)**: https://apify.com/nsfclabs
- **Glama Browser Inspector**: https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix
- **Privacy Policy**: https://labs.nsfc.app/privacy
- **Support**: support@nsfc.app

## Try one drug on Apify

[Open Global G3](https://apify.com/nsfclabs/global-g3-matrix) and enter the following JSON. Check your plan and run budget first.

```json
{"query":"Tradjenta","maxResults":1}
```

Check the US application number 201280. The CMS 30-day price changes from [$78 for IPAY 2027](https://www.cms.gov/files/document/fact-sheet-negotiated-prices-ipay-2027.pdf) to [$81 for IPAY 2028](https://www.cms.gov/files/document/fact-sheet-negotiated-prices-ipay-2028.pdf). Use the comparison basis in each iraPriceHistory event. Published prices and historical spending alone cannot establish revenue loss.

[Weekly n8n monitor and bounded API example](examples/) · [Free comparison guide](https://labs.nsfc.app/drugs/tradjenta)

## 1-Click Install (Cursor & VS Code)

Use the 1-click install buttons on https://labs.nsfc.app or https://labs.nsfc.app/drugs, or paste the Streamable HTTP config below directly into Cursor, VS Code, Windsurf, or Claude Desktop (OAuth signs in with Apify's free tier; free accounts preview up to **15 dossiers/records per run**, and paid Apify accounts unlock full bulk exports on pay-per-event pricing from `$0.015` to `$0.04` per record).

```json
{
  "mcpServers": {
    "nsfclabs-global-g3": {
      "url": "https://mcp.apify.com/?tools=nsfclabs/global-g3-matrix"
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
      "args": ["-y", "@nsfclabs/pharma-mcp", "--server", "global-g3-matrix"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

Pass `--server all` to expose all 5 pharmaceutical datasets through one connection, or run `npx -y @nsfclabs/pharma-mcp --list` to inspect all endpoints.

## Official DNS-Verified MCP Registry Endpoints (`app.nsfc/*`)

| Registry ID | Product | Pricing (PPE) | Streamable HTTP Endpoint | Glama Health |
| :--- | :--- | :--- | :--- | :--- |
| `app.nsfc/global-g3-matrix` | Global Pharma Patent Cliff & IRA Matrix (US, EU, Canada — 13 DBs) | `$0.04` / dossier | `https://mcp.apify.com/?tools=nsfclabs/global-g3-matrix` | [![Global G3 Matrix MCP connector](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix)
[![npm version](https://img.shields.io/npm/v/@nsfclabs/pharma-mcp.svg)](https://www.npmjs.com/package/@nsfclabs/pharma-mcp) |
| `app.nsfc/us-fda-patent-cliff` | US FDA Patent Cliff & Medicare IRA Intelligence (6 DBs) | `$0.015` / record | `https://mcp.apify.com/?tools=nsfclabs/us-fda-patent-cliff` | [![US FDA Patent Cliff MCP connector](https://glama.ai/mcp/connectors/app.nsfc/us-fda-patent-cliff/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/us-fda-patent-cliff) |
| `app.nsfc/health-canada-patent-cliff` | Health Canada Patent Cliff & CSP Intelligence (4 DBs) | `$0.015` / record | `https://mcp.apify.com/?tools=nsfclabs/health-canada-patent-cliff` | [![Health Canada Patent Cliff MCP connector](https://glama.ai/mcp/connectors/app.nsfc/health-canada-patent-cliff/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/health-canada-patent-cliff) |
| `app.nsfc/us-canada-loe-arbitrage` | US–Canada Pharma Exclusivity Arbitrage (10 DBs) | `$0.025` / pair | `https://mcp.apify.com/?tools=nsfclabs/us-canada-loe-arbitrage` | [![US-Canada Arbitrage MCP connector](https://glama.ai/mcp/connectors/app.nsfc/us-canada-loe-arbitrage/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/us-canada-loe-arbitrage) |
| `app.nsfc/us-eu-loe-arbitrage` | US–EU Pharma & Biosimilar Exclusivity Arbitrage (9 DBs) | `$0.025` / pair | `https://mcp.apify.com/?tools=nsfclabs/us-eu-loe-arbitrage` | [![US-EU Arbitrage MCP connector](https://glama.ai/mcp/connectors/app.nsfc/us-eu-loe-arbitrage/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/us-eu-loe-arbitrage) |

## Quick Test Prompt

Paste into Claude, Cursor, or VS Code after connecting:

> Run nsfclabs/global-g3-matrix once with query "Ozempic" and maxResults 1. Show matched IDs, modeled dates and published Medicare prices. Flag missing data. Ask before making another call.
