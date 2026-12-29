# NSFC Labs — Pharmaceutical Exclusivity & Medicare IRA MCP Suite

[![nsfclabs/pharma-mcp MCP server](https://glama.ai/mcp/servers/nsfclabs/pharma-mcp/badges/score.svg)](https://glama.ai/mcp/servers/nsfclabs/pharma-mcp)
[![Global G3 Matrix MCP connector](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix)

Model Context Protocol (MCP) server and hosted Streamable HTTP endpoints joining **13 public US FDA, CMS Medicare Part D & B, Health Canada, and EU EMA databases** into structured JSON drug dossiers.

- **Developer Portal & Quickstart**: https://labs.nsfc.app
- **Privacy Policy**: https://labs.nsfc.app/privacy
- **Glama Server Listing**: https://glama.ai/mcp/servers/nsfclabs/pharma-mcp
- **Apify Store Profile**: https://apify.com/nsfclabs
- **Support**: support@nsfc.app

## Install & Run Locally (Zero-Dependency stdio Bridge, Node 18+)

Use the built-in stdio bridge in Claude Desktop, Cursor, or Windsurf with no npm dependencies to install:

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

| Registry ID | Product | Streamable HTTP Endpoint | Glama Health & Quality |
| :--- | :--- | :--- | :--- |
| `app.nsfc/global-g3-matrix` | Global Pharma Patent Cliff & IRA Matrix (US, EU, Canada) | `https://mcp.apify.com/?actors=nsfclabs/global-g3-matrix` | [![Global G3 Matrix MCP connector](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix) |
| `app.nsfc/us-fda-patent-cliff` | US FDA Patent Cliff & Medicare IRA Intelligence | `https://mcp.apify.com/?actors=nsfclabs/us-fda-patent-cliff` | [![US FDA Patent Cliff MCP connector](https://glama.ai/mcp/connectors/app.nsfc/us-fda-patent-cliff/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/us-fda-patent-cliff) |
| `app.nsfc/health-canada-patent-cliff` | Health Canada Patent Cliff & CSP Intelligence | `https://mcp.apify.com/?actors=nsfclabs/health-canada-patent-cliff` | [![Health Canada Patent Cliff MCP connector](https://glama.ai/mcp/connectors/app.nsfc/health-canada-patent-cliff/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/health-canada-patent-cliff) |
| `app.nsfc/us-canada-loe-arbitrage` | US–Canada Pharma Exclusivity Arbitrage | `https://mcp.apify.com/?actors=nsfclabs/us-canada-loe-arbitrage` | [![US-Canada Arbitrage MCP connector](https://glama.ai/mcp/connectors/app.nsfc/us-canada-loe-arbitrage/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/us-canada-loe-arbitrage) |
| `app.nsfc/us-eu-loe-arbitrage` | US–EU Pharma & Biosimilar Exclusivity Arbitrage | `https://mcp.apify.com/?actors=nsfclabs/us-eu-loe-arbitrage` | [![US-EU Arbitrage MCP connector](https://glama.ai/mcp/connectors/app.nsfc/us-eu-loe-arbitrage/badges/score.svg)](https://glama.ai/mcp/connectors/app.nsfc/us-eu-loe-arbitrage) |

## Browse Tools & Test Online via Glama

This repository is listed on [Glama MCP Servers](https://glama.ai/mcp/servers/nsfclabs/pharma-mcp) and each hosted endpoint is verified on [Glama MCP Connectors](https://glama.ai/mcp/connectors/app.nsfc/global-g3-matrix), where you can:

- browse the server's tools and check its live quality score
- test pharmaceutical exclusivity queries directly in the browser using [MCP Inspector](https://glama.ai/mcp/inspector)

## Direct Streamable HTTP Configuration

```json
{
  "mcpServers": {
    "nsfclabs-pharma-suite": {
      "url": "https://mcp.apify.com/?actors=nsfclabs/global-g3-matrix,nsfclabs/us-fda-patent-cliff,nsfclabs/health-canada-patent-cliff,nsfclabs/us-canada-loe-arbitrage,nsfclabs/us-eu-loe-arbitrage",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```
