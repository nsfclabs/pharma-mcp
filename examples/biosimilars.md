# Check US and EU biosimilar matches for Enbrel

[Preview Humira and Enbrel across three markets](https://labs.nsfc.app/compare?a=humira&b=enbrel) without signing in. These products have different active ingredients. The page compares their data coverage and protection dates.

## Look up one brand

Open the [US–EU Actor on Apify](https://apify.com/nsfclabs/us-eu-loe-arbitrage). Replace its input with the JSON below. Review the price and budget before running. The examples each request one row and each run can incur charges.

```json
{"query":"Enbrel","maxResults":1}
```

The local engine returned this subset on January 1, 2027. Results can change as source data changes.

```json
{"brandName":"Enbrel","usActiveCompetitors":0,"euBiosimilarCount":4}
```

Check the returned brand, active ingredient, route and match tier. The two counts use different sources and criteria. Zero US matches cannot establish US market exclusivity. The US date on a biologic may reflect a regulatory floor alone. Verify product-specific records in the [FDA Purple Book](https://purplebooksearch.fda.gov/) and [EMA medicines catalogue](https://www.ema.europa.eu/en/medicines).

## Screen for another candidate

Replace the entire input to remove the previous brand filter. Review the first candidate before expanding the search.

```json
{"drugCategory":"biologic_bla","onlyEuBiosimilarWhileUsMonopoly":true,"maxResults":1}
```

## Try it with MCP

Connect the [US–EU tool](https://mcp.apify.com/?tools=nsfclabs/us-eu-loe-arbitrage) in an MCP client using Streamable HTTP and Apify OAuth. Then paste this request.

> Ask for approval before starting a single nsfclabs/us-eu-loe-arbitrage run with {"query":"Enbrel","maxResults":1}. Show brandName, euBrandName, matchTier, usActiveCompetitors and euBiosimilarCount. Flag any missing fields or formulation mismatch. Stop after one run.

[More examples and connection instructions](../README.md)
