# Changelog

Dates are UTC. The server's own `serverInfo.version` is authoritative.

## 2026-12-10
- `docs/tools.md` regenerated from the live server: 255 tools (40 on 4 November). New areas
  since then include vault ratings and their method (`vault_rating`, `rating_methodology`,
  `rating_changes`, `vault_rating_history`), lending markets and the credit map, yields
  (`find_yields`, `yields_by_asset`, savings and staking rates, AMM pools), tokenized stocks and
  commodities, stablecoins, cross-chain flows and bridges, network activity, perps and trading
  records, depositor analytics, portfolio risk and alerts, and due-diligence reports for agents.
- New: `curator_ratings` and `GET /api/v1/curators/ratings`, each curator with its vaults by
  rating, ordered by the capital in its best-rated vaults (free).
- `docs/pricing.md` regenerated: the paid tools are listed there, each with its terms in its own
  description.
- README: a table of where to start in each area; accounts (sign in with Google or by email
  link); what a rating is and is not.
- New: [`docs/x402-endpoints.md`](docs/x402-endpoints.md), every endpoint sold per call over x402 with its price
  in USDC and its inputs, generated from https://aspern.org/openapi.json, the agent view of the contract (OpenAPI 3.1,
  each paid operation priced as `x-payment-info`, guidance for agents in `info.x-guidance`).

## 2026-11-25
- `tools/verify-report.mjs`: the offline report verifier, with the published test vectors, two
  sample report sets (one untouched, one tampered) and a mirror of the key bundle. See
  "How to verify a report" in the README.

## 2026-11-04
- Public documentation repository created.
- An MCP client pointed at the bare domain (`https://aspern.org`) is answered as one: a JSON-RPC
  POST to `/` reaches the same server as `/mcp`.

## 1.2.0
- Registry entry `org.aspern/aspern` with streamable HTTP remote at `https://aspern.org/mcp`.
