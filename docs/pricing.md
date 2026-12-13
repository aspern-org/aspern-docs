# Pricing

Generated at 2026-12-13 09:50 UTC. The authoritative price is the one the endpoint itself answers: a paid call
without payment returns `402 Payment Required` with the amount, asset, network and payee, over
[x402](https://www.x402.org/). Plans and limits: https://aspern.org/data.

## Priced in the agent card

| Skill | Price per call (USD) | REST endpoint |
|---|---|---|
| `identify` | free | `https://aspern.org/api/v1/identify` |
| `preflight_payment` | free | `https://aspern.org/api/v1/preflight` |
| `counterparty_check` | free | `https://aspern.org/api/v1/agents/{address}/check` |
| `find_agents` | free | `https://aspern.org/api/v1/counterparty/agents` |
| `counterparty_history` | $0.01 | `https://aspern.org/api/v1/agents/{address}/history` |
| `counterparty_bulk` | $0.01 | `https://aspern.org/api/v1/counterparty/bulk` |
| `evaluate_vault_decision` | $2 | `https://aspern.org/api/v1/evaluate/vault-decision` |

## MCP tools marked paid

Each says its terms in its own description (see [tools.md](tools.md)). Some free tools carry a part that needs a plan; their descriptions say which.

- `evaluate_vault_decision` — Judge a vault decision before capital moves (paid)
- `simulate_withdrawal` — Try a withdrawal before making it (free up to $1,000)
- `vault_sanctions_screening` — Sanctions list screening of a vault (paid)
- `vault_due_diligence` — Due-diligence report for agents (paid)
- `vault_drift` — What changed on a vault (paid)
- `counterparty_evidence` — Evidence on a counterparty before trading (paid)
- `counterparty_history` — One agent’s record day by day (paid)
- `stock_peg` — Does a tokenized stock hold its share price (paid)
- `stock_passport_history` — Stock passport history (paid)
- `stock_passport_bulk` — Stock passports in bulk (paid)
- `counterparty_bulk` — Check up to fifty addresses in one call (paid)
- `agent_dependencies` — What several agents rest on at once (paid)
- `agent_business` — Does this agent have a business (paid)
- `agent_economic_profile` — Agent economic profile (paid)
- `exit_screen` — Where has a size like mine actually cleared (paid)
- `vault_exit_confidence` — Could you get your money back out (paid)
- `check_action` — One check before you sign (paid)
- `stock_agent_transfers` — Agent transfers of tokenized stocks (paid)
- `stock_holders` — Every holder of a tokenized stock (paid)
- `agent_provider_delivery` — Which ACP providers deliver (paid)
- `cascade_simulation` — What a price shock sets off (paid)
- `collateral_crowd` — Who lends against one collateral (paid)
- `vault_correlation` — Are these vaults the same trade (paid)
- `crowding_history` — Is a crowd building or dispersing (paid)
- `exposure_netting` — Where gross overstates an operator book (paid)
- `forced_exits` — Liquidations that actually happened (paid)
- `funding_rates` — Funding rates and who pays (paid)
- `lead_follow` — Which vaults trade after which (paid)
- `operator_exposure` — One operator book, netted (paid)
- `trading_pnl_bulk` — PnL for many vaults or traders (paid)
- `vault_redemption` — What a large withdrawal would do (paid)
- `vault_trades` — How a vault wins and loses its trades (paid)
- `portfolio_risk` — Shock your own holdings (paid)
