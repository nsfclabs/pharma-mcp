# NSFC Labs — Pharmaceutical Exclusivity & Medicare IRA MCP Suite

Hosted Model Context Protocol (MCP) endpoints fusing **13 official US FDA, CMS Medicare Part D & B, Health Canada, and EU EMA databases** into real-time structured JSON drug dossiers.

- **Developer Portal & Quickstart**: https://nsfclabs.github.io
- **Privacy Policy**: https://nsfclabs.github.io/privacy
- **Apify Store Profile**: https://apify.com/nsfclabs
- **Support**: support@nsfc.app

## Official MCP Registry Endpoints (`io.github.nsfclabs/*`)

| Registry ID | Product | Streamable HTTP Endpoint |
| :--- | :--- | :--- |
| `io.github.nsfclabs/global-g3-matrix` | Global Pharma Patent Cliff & IRA Matrix (US, EU, Canada) | `https://mcp.apify.com/?actors=nsfclabs/global-g3-matrix` |
| `io.github.nsfclabs/us-fda-patent-cliff` | US FDA Patent Cliff & Medicare IRA Intelligence | `https://mcp.apify.com/?actors=nsfclabs/us-fda-patent-cliff` |
| `io.github.nsfclabs/health-canada-patent-cliff` | Health Canada Patent Cliff & CSP Intelligence | `https://mcp.apify.com/?actors=nsfclabs/health-canada-patent-cliff` |
| `io.github.nsfclabs/us-canada-loe-arbitrage` | US–Canada Pharma Exclusivity Arbitrage | `https://mcp.apify.com/?actors=nsfclabs/us-canada-loe-arbitrage` |
| `io.github.nsfclabs/us-eu-loe-arbitrage` | US–EU Pharma & Biosimilar Exclusivity Arbitrage | `https://mcp.apify.com/?actors=nsfclabs/us-eu-loe-arbitrage` |

## Client Configuration (Claude Desktop / Cursor / Windsurf)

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
