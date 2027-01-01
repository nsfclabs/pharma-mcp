# Monitor one drug with Apify

[Open the G3 Actor](https://apify.com/nsfclabs/global-g3-matrix) or use the [free browser screener](https://labs.nsfc.app/drugs) to check a brand before scheduling. The API and n8n examples request **one** result. Each actual run can incur charges. The sample sets an Apify run cap of USD 0.04. Check the current price for your plan before running.

## Make a single API request

Set APIFY_TOKEN in your shell through your secret manager. The following command starts one real run. No retry is configured.

```sh
curl --fail-with-body --silent --show-error \
  -H "Authorization: Bearer ${APIFY_TOKEN:?Set APIFY_TOKEN}" \
  -H 'Content-Type: application/json' \
  --data '{"query":"Ozempic","maxResults":1}' \
  'https://api.apify.com/v2/actors/nsfclabs~global-g3-matrix/run-sync-get-dataset-items?maxTotalChargeUsd=0.04'
```

Confirm US application 209637 and the dosage form. If the request times out, inspect the existing run in Apify Console before retrying. [Synchronous API documentation](https://docs.apify.com/api/v2/actor-run-sync-get-dataset-items-post)

## Schedule a weekly comparison

1. Import [weekly.json](weekly.json) into n8n. It starts inactive. Select or create a Header Auth credential in **One G3 lookup**. Use header name `Authorization` with value `Bearer YOUR_APIFY_TOKEN`. Keep the token in credentials only.
2. Confirm the query, spending limit and schedule. The default is Mondays at 09:00 America/New_York. Review your n8n execution costs separately.
3. Activate only when ready. The first successful scheduled run sets a baseline. n8n [workflow static data](https://docs.n8n.io/code/cookbook/builtin/get-workflow-static-data/) does not persist during manual tests.
4. Inspect the final node in execution history. A new identifier produces `new`. Changed fields show old and new values. An empty result or invalid identifier fails the comparison. Nulls preserve the last known value. A skipped field may be stale. No email, webhook or downstream notification is sent.

Compare one product per workflow. A one-row result can change when upstream ranking changes. Confirm identifiers before interpreting a change. Dates are models, competitor matches require verification and the IRA screen cannot establish CMS eligibility.

## Check the comparison logic offline

Run `node examples/check-weekly.mjs` from the repository root with Node 18 or later. This checks the exported workflow and executes its comparison code against synthetic input. It does not contact Apify or n8n.
