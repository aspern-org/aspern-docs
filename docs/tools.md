# Tools

Generated from `tools/list` on https://aspern.org/mcp at 2026-12-13 12:31 UTC, server aspern 1.3.0, protocol 2025-06-18. 269 tools.
The server is the source of truth; re-run `node scripts/gen-docs.mjs` to refresh.

- [`identify`](#identify) — Identify the party behind an identifier
- [`check_service_endpoint`](#check_service_endpoint) — Check a service endpoint before connecting
- [`preflight_payment`](#preflight_payment) — Weigh one payment before sending it
- [`vault_assessment`](#vault_assessment) — A vault’s hashed assessment document
- [`vault_exits`](#vault_exits) — What actually left a vault
- [`vault_risk_dimensions`](#vault_risk_dimensions) — Six risks across every vault we score
- [`my_portfolio_positions`](#my_portfolio_positions) — My portfolio: every position and what can change for me
- [`case_studies`](#case_studies) — Case studies: what we found, including in our own figures
- [`case_study`](#case_study) — One case study, in full
- [`collateral_methodology`](#collateral_methodology) — How collateral and borrowers are graded
- [`vault_rating`](#vault_rating) — A vault’s ASPERN rating
- [`vault_rating_history`](#vault_rating_history) — A vault’s ASPERN rating over time
- [`rating_changes`](#rating_changes) — ASPERN rating changes across vaults
- [`rating_methodology`](#rating_methodology) — How the ASPERN rating is made
- [`add_portfolio_position`](#add_portfolio_position) — Add a position to my portfolio
- [`portfolio_screen`](#portfolio_screen) — What the vaults you hold share
- [`capital_coverage`](#capital_coverage) — How much capital we can actually read
- [`exit_lifecycle_coverage`](#exit_lifecycle_coverage) — How much of the way out we can see
- [`endpoint_coverage`](#endpoint_coverage) — How well we know whether declared endpoints answer
- [`coverage_matrix`](#coverage_matrix) — What we read where, chain by rail by stage
- [`network_activity`](#network_activity) — Network activity and the x402 part, over the same days
- [`network_chain_activity`](#network_chain_activity) — One network: chain-wide activity and the agent-linked part
- [`network_onchain`](#network_onchain) — One network: on-chain fundamentals (REV, DEX volume, stablecoins, supply, staked)
- [`l1_variants`](#l1_variants) — Native coins as tokens on other networks, and their drift
- [`live_evidence`](#live_evidence) — The live-evidence strip: one figure an item, every area
- [`flow_index`](#flow_index) — Capital flow index of one sector
- [`defi_index`](#defi_index) — DeFi index (Fear & Greed style)
- [`defi_index_history`](#defi_index_history) — DeFi index history and zone crossings
- [`flow_index_overview`](#flow_index_overview) — Capital flow indexes: every sector side by side
- [`flow_index_history`](#flow_index_history) — Capital flow index history and zone crossings
- [`flow_index_units`](#flow_index_units) — Capital flow index units (five free, every one paid)
- [`drift_index`](#drift_index) — Drift index of one family
- [`drift_index_overview`](#drift_index_overview) — Drift indexes: every family side by side
- [`drift_index_history`](#drift_index_history) — Drift index history and zone crossings
- [`drift_index_breakdown`](#drift_index_breakdown) — Drift index by issuer, network, coin, metal or mechanism
- [`drift_index_tokens`](#drift_index_tokens) — Drift index tokens (five free, every one paid)
- [`network_depositors`](#network_depositors) — One network: depositors per yield area and their overlap
- [`network_crosschain`](#network_crosschain) — One network: cross-chain inflow, outflow and net by month, quarter, year and all time
- [`avalanche_l1s`](#avalanche_l1s) — Avalanche L1s: what runs beside the C-Chain and what we read there
- [`canton_network`](#canton_network) — Canton Network: what is public, what is private, what runs there
- [`network_yields`](#network_yields) — Every yield on one network, by area
- [`product_holders`](#product_holders) — Who holds one yield product, and how that changed
- [`asset_list`](#asset_list) — The asset register
- [`asset_profile`](#asset_profile) — One asset: backing, redemption, operators
- [`agent_work_rails`](#agent_work_rails) — Every rail we read, counted in its own unit
- [`agent_rail_networks`](#agent_rail_networks) — Each rail on each network, over 30 days
- [`agent_rail_daily`](#agent_rail_daily) — Each rail on each network, day by day
- [`payment_evidence`](#payment_evidence) — Settled, linked and delivered, across the rails
- [`evidence_for`](#evidence_for) — Every edge we hold about one subject
- [`evaluate_action`](#evaluate_action) — Weigh one action against a named policy
- [`evaluate_vault_decision`](#evaluate_vault_decision) — Judge a vault decision before capital moves (paid)
- [`simulate_withdrawal`](#simulate_withdrawal) — Try a withdrawal before making it (free up to $1,000)
- [`test_purchase`](#test_purchase) — Test purchase, without paying
- [`knock_on_endpoint`](#knock_on_endpoint) — Knock on an endpoint, with your own payment
- [`endpoint_disagreements`](#endpoint_disagreements) — Endpoints that contradict their own listing
- [`solana_payment_context`](#solana_payment_context) — What a Solana x402 payment needs
- [`vault_equity`](#vault_equity) — What a Drift vault is worth, with its check
- [`x402_largest_payments`](#x402_largest_payments) — x402 payments by network, and the largest
- [`x402_sweep`](#x402_sweep) — How the x402 catalogue answers
- [`x402_catalogues`](#x402_catalogues) — Which x402 catalogues we read
- [`list_x402_endpoints`](#list_x402_endpoints) — What this address sells
- [`list_policies`](#list_policies) — The policies a decision can be made under
- [`api_quality`](#api_quality) — How our own API tester last found this API
- [`plugin_info`](#plugin_info) — Which ASPERN version is answering
- [`alert_rules`](#alert_rules) — The alert rules, said exactly
- [`counterparty_check`](#counterparty_check) — What the chain records about one address
- [`vault_sanctions_screening`](#vault_sanctions_screening) — Sanctions list screening of a vault (paid)
- [`vault_due_diligence`](#vault_due_diligence) — Due-diligence report for agents (paid)
- [`vault_drift`](#vault_drift) — What changed on a vault (paid)
- [`counterparty_evidence`](#counterparty_evidence) — Evidence on a counterparty before trading (paid)
- [`vault_check`](#vault_check) — What the record shows about one vault
- [`find_vaults`](#find_vaults) — Find a vault by what it has done
- [`operator_check`](#operator_check) — Who runs the money, and how much is theirs
- [`list_vaults`](#list_vaults) — Find the vault you mean
- [`find_agents`](#find_agents) — Find agents by what the record shows
- [`counterparty_history`](#counterparty_history) — One agent’s record day by day (paid)
- [`vault_collateral_drift`](#vault_collateral_drift) — A vault’s collateral at its real price
- [`vault_user_results`](#vault_user_results) — Vault depositors: balances, flows and estimated results
- [`vault_depositor_coverage`](#vault_depositor_coverage) — A vault’s depositor result coverage
- [`capital_migration`](#capital_migration) — Capital moving between all vehicles
- [`sector_activity`](#sector_activity) — Activity by sector
- [`sector_flows`](#sector_flows) — Money in and out by sector
- [`search`](#search) — Search everything
- [`vault_capital_migration`](#vault_capital_migration) — Capital moving between vaults
- [`curator_flows`](#curator_flows) — Curator flows: net flows, won and lost
- [`address_identity`](#address_identity) — Who an address is
- [`vault_exit_window`](#vault_exit_window) — Exit window: out before or after the largest holders
- [`vault_suspicious_transfers`](#vault_suspicious_transfers) — Suspicious activity: possible wash transfers in vaults
- [`vault_depositors`](#vault_depositors) — Vault depositors: who holds the capital, with what is known
- [`vault_liquidity_flight`](#vault_liquidity_flight) — Liquidity flight: free liquidity if the largest depositors leave
- [`depositor_behaviour`](#depositor_behaviour) — Depositor behaviour: arrivals vs returns, groups with coverage
- [`depositor_segments`](#depositor_segments) — Depositors across product types: vaults, lending, staking, migrations
- [`depositor_areas`](#depositor_areas) — Depositors per yield area: vaults, lending, staking, savings, AMM, fixed-rate, and the overlap
- [`vault_capital_quality`](#vault_capital_quality) — Capital quality: who sits next to you
- [`hyperliquid_wrapped_peg`](#hyperliquid_wrapped_peg) — Wrapped tokens against their asset
- [`credit_markets`](#credit_markets) — Credit markets (Morpho Midnight)
- [`credit_market_quote`](#credit_market_quote) — Credit market quote (Morpho Midnight)
- [`trader_record`](#trader_record) — One trader’s record
- [`trading_venues`](#trading_venues) — Perpetual venues, side by side
- [`stress_test`](#stress_test) — Stress one instrument through the books
- [`crowding_clusters`](#crowding_clusters) — Crowded trades
- [`trading_exposure`](#trading_exposure) — Exposure by instrument
- [`liquidation_ladder`](#liquidation_ladder) — Liquidation ladder
- [`trading_pnl_breakdown`](#trading_pnl_breakdown) — PnL breakdown: trading, funding, fees, residual
- [`market_depth`](#market_depth) — Market depth and cost to trade
- [`address_profile`](#address_profile) — Address profile: labels and track record
- [`cross_chain_trace`](#cross_chain_trace) — Cross-chain trace (CCTP, Across, LayerZero, Wormhole)
- [`bridge_coverage`](#bridge_coverage) — Bridge coverage: what cross-chain tracing covers
- [`cross_chain_stats`](#cross_chain_stats) — Cross-chain statistics (CCTP V2, 24 networks)
- [`lending_markets`](#lending_markets) — Lending markets: advertised vs delivered, exit, agent-linked suppliers
- [`lending_market`](#lending_market) — One lending market in full
- [`lending_market_positions`](#lending_market_positions) — Who borrows in a lending market
- [`lending_market_risk`](#lending_market_risk) — Price shocks and collateral at risk in a lending market
- [`lending_market_rating`](#lending_market_rating) — The ASPERN rating of a lending market
- [`lending_market_collateral`](#lending_market_collateral) — The collateral of a lending market
- [`lending_market_analytics`](#lending_market_analytics) — Every analytics section of a lending market
- [`lending_rate_sensitivity`](#lending_rate_sensitivity) — Where lending rates jump
- [`lending_liquidation_ladder`](#lending_liquidation_ladder) — Borrowers near liquidation, across markets
- [`lending_platforms`](#lending_platforms) — Lending platforms
- [`lending_platform`](#lending_platform) — One lending platform in full
- [`vault_lending_attribution`](#vault_lending_attribution) — A vault against the yield of its allocations
- [`staking_yields`](#staking_yields) — Staking yields: delivered vs advertised, falls, agents
- [`staking_yield`](#staking_yield) — One staking token in full
- [`savings_rates`](#savings_rates) — Savings rates: yield-bearing dollars, delivered vs advertised
- [`curator_ratings`](#curator_ratings) — Curators by the rating of their vaults
- [`chain_risk`](#chain_risk) — A network’s blockchain score
- [`protocol_risk`](#protocol_risk) — A protocol’s score
- [`pendle_markets`](#pendle_markets) — Pendle: fixed rates (PT) by maturity
- [`native_staking`](#native_staking) — Native staking: expected vs realised per chain
- [`savings_rate`](#savings_rate) — One savings token in full
- [`amm_pools`](#amm_pools) — AMM pools vaults use: fees, range, depth, exit
- [`yield_matrix`](#yield_matrix) — Yields matrix: what each product measures
- [`yield_exits`](#yield_exits) — Exits: path, market quote, queue, and the days closed or slowed
- [`yield_protocols`](#yield_protocols) — Yield protocol facts (no score)
- [`yield_protocol`](#yield_protocol) — One protocol’s facts (no score)
- [`address_positions`](#address_positions) — An address across product types
- [`amm_pool`](#amm_pool) — One AMM pool in full
- [`amm_pool_rating`](#amm_pool_rating) — The ASPERN rating of an AMM pool
- [`perp_venues`](#perp_venues) — Perpetuals venues: activity and an experimental rating
- [`perp_venue`](#perp_venue) — One perpetuals venue and its experimental rating
- [`tokenized_market`](#tokenized_market) — The tokenized-asset market
- [`network_heads`](#network_heads) — Our own head record of a network
- [`tokenized_market_history`](#tokenized_market_history) — The tokenized-asset market, day by day
- [`find_commodities`](#find_commodities) — Tokenized commodities
- [`commodity_platforms`](#commodity_platforms) — Tokenized commodities by platform
- [`commodity_check`](#commodity_check) — One tokenized commodity in full
- [`commodity_peg_history`](#commodity_peg_history) — Hourly peg of a tokenized commodity
- [`yield_history`](#yield_history) — One yield product’s history, day by day
- [`find_yields`](#find_yields) — Find: every yield product in one list
- [`yields_by_asset`](#yields_by_asset) — Yields by asset: every product taking one asset
- [`credit_map`](#credit_map) — Credit map: assets, markets and vaults
- [`cross_checks`](#cross_checks) — Cross-checks of published figures against independent sources
- [`yield_crosscheck`](#yield_crosscheck) — How our yield figures compare with independent sources
- [`yield_reconciliation`](#yield_reconciliation) — Reconciliation cards and the competitor mismatch queue
- [`usd_outcome`](#usd_outcome) — A yield paid in tokens, in dollars: the break-even price
- [`bridge_stats`](#bridge_stats) — Bridge statistics (Across, LayerZero, Stargate, Wormhole among Ethereum, Base, Arbitrum, OP)
- [`bridge_assets`](#bridge_assets) — Cross-chain volume by asset (stablecoins, tokenized stocks, ETH)
- [`bridge_volume_coverage`](#bridge_volume_coverage) — Cross-chain coverage gauge (share of DefiLlama bridge volume tracked)
- [`cross_chain_flows`](#cross_chain_flows) — Cross-chain flows over time (net per network, routes, quarters, biggest shifts)
- [`agent_wallet_bindings`](#agent_wallet_bindings) — Agent wallet bindings (ERC-8004)
- [`address_vault_results`](#address_vault_results) — One address in vaults
- [`depositor_positions`](#depositor_positions) — One depositor’s positions and their accounting
- [`position_evidence`](#position_evidence) — One position’s evidence
- [`address_monthly_results`](#address_monthly_results) — One address, month by month in vaults
- [`vault_monthly_results`](#vault_monthly_results) — One vault’s depositors, month by month
- [`yield_leaderboard`](#yield_leaderboard) — Yield leaderboard
- [`yield_index`](#yield_index) — Realised-yield index
- [`comparable_yield`](#comparable_yield) — Comparable delivered yield
- [`agent_trader_leaderboard`](#agent_trader_leaderboard) — Agent traders, ranked
- [`agent_activity_overview`](#agent_activity_overview) — Agent activity across capital
- [`agent_vault_leaderboard`](#agent_vault_leaderboard) — Agents in vaults, ranked by result
- [`vault_holder_coverage`](#vault_holder_coverage) — A vault’s holder book against its supply
- [`vault_agent_holders`](#vault_agent_holders) — AI agents holding a vault
- [`vault_since_entry`](#vault_since_entry) — What changed in a vault since a position was entered
- [`stablecoin_peg`](#stablecoin_peg) — Does a stablecoin hold its dollar
- [`stock_peg`](#stock_peg) — Does a tokenized stock hold its share price (paid)
- [`stock_passport`](#stock_passport) — Stock passport: one company, every token
- [`stock_evidence`](#stock_evidence) — Tokenized stock: issuer claim, auditor confirmation, our check, supply at one moment
- [`stock_passport_history`](#stock_passport_history) — Stock passport history (paid)
- [`stock_rating`](#stock_rating) — ASPERN stock rating: every token of one share
- [`stock_token_rating`](#stock_token_rating) — ASPERN stock rating: one token
- [`stock_price_chart`](#stock_price_chart) — Tokenized stock: every token hour by hour beside the share
- [`stock_passport_bulk`](#stock_passport_bulk) — Stock passports in bulk (paid)
- [`vaults_earned`](#vaults_earned) — What depositors kept, against what was advertised
- [`agent_changes`](#agent_changes) — What moved in the agent record
- [`counterparty_bulk`](#counterparty_bulk) — Check up to fifty addresses in one call (paid)
- [`agent_dependencies`](#agent_dependencies) — What several agents rest on at once (paid)
- [`agent_business`](#agent_business) — Does this agent have a business (paid)
- [`agent_economic_profile`](#agent_economic_profile) — Agent economic profile (paid)
- [`exit_screen`](#exit_screen) — Where has a size like mine actually cleared (paid)
- [`vault_exit_confidence`](#vault_exit_confidence) — Could you get your money back out (paid)
- [`check_action`](#check_action) — One check before you sign (paid)
- [`inspect_payment`](#inspect_payment) — Read the transaction you are about to sign
- [`record_receipt`](#record_receipt) — Record what you did, so it can be checked later
- [`receipt_status`](#receipt_status) — What became of a receipt you recorded
- [`monitor_subject`](#monitor_subject) — Be told when the answer about an address changes
- [`vault_risk_evidence`](#vault_risk_evidence) — Maturities, dependencies, liquidity and oracle evidence for one vault
- [`evidence_keys`](#evidence_keys) — The keys our reports are signed with
- [`verify_report`](#verify_report) — Check a report’s hashes and signatures
- [`dd_readings_schema`](#dd_readings_schema) — The schema of a due-diligence document
- [`api_version`](#api_version) — Which API version answered
- [`api_test_fixtures`](#api_test_fixtures) — Demo subjects for testing the API
- [`report_issue`](#report_issue) — Was this report issued, and what came before it
- [`vault_exposure_graph`](#vault_exposure_graph) — Where one vault is exposed
- [`agent_dd_report`](#agent_dd_report) — Due diligence on an ACP provider
- [`agent_hire_check`](#agent_hire_check) — Four questions before the first payment to an agent
- [`compare_vaults`](#compare_vaults) — Two to five vaults side by side, from each one’s report
- [`compare_agents`](#compare_agents) — Two to five agents side by side, from each one’s record
- [`find_stocks`](#find_stocks) — Tokenized stocks across issuers and networks
- [`stock_agent_activity`](#stock_agent_activity) — Agents moving a tokenized stock, over a window
- [`vault_rwa`](#vault_rwa) — A vault’s tokenized stocks and stablecoins
- [`stablecoin_payments`](#stablecoin_payments) — Stablecoin transfers on x402 rails, by evidence tier
- [`stock_agent_transfers`](#stock_agent_transfers) — Agent transfers of tokenized stocks (paid)
- [`stock_holders`](#stock_holders) — Every holder of a tokenized stock (paid)
- [`stock_issuer_check`](#stock_issuer_check) — One tokenized-stock issuer: what, where, who controls it, OFAC
- [`stock_documents`](#stock_documents) — Primary documents of a tokenized-stock issuer
- [`stock_buy_check`](#stock_buy_check) — Check a tokenized stock before you buy
- [`compare_stock_tokens`](#compare_stock_tokens) — Compare one company’s tokenized stocks
- [`stock_check`](#stock_check) — One tokenized stock, every network it is on
- [`agent_registry_claims`](#agent_registry_claims) — Do agent cards hold up across registries
- [`agent_provider_delivery`](#agent_provider_delivery) — Which ACP providers deliver (paid)
- [`x402_payers`](#x402_payers) — Who pays on x402, by behaviour
- [`stablecoin_market_share`](#stablecoin_market_share) — Stablecoin market share over time
- [`agent_registry_platforms`](#agent_registry_platforms) — Who mints the agent registrations
- [`agent_registry_rails`](#agent_registry_rails) — Do registered agents ever move money
- [`agent_work_lifecycle`](#agent_work_lifecycle) — What each agent rail can evidence
- [`agent_coverage`](#agent_coverage) — How much we can see of agent activity
- [`counterparty_overview`](#counterparty_overview) — Agent earners and who pays them
- [`strategy_declarations`](#strategy_declarations) — Signed strategy declarations
- [`source_differences`](#source_differences) — Where our figures differ from public sources
- [`evidence_regressions`](#evidence_regressions) — Evidence we held and lost
- [`control_key_dependencies`](#control_key_dependencies) — Which keys control how much vault capital
- [`curator_incidents`](#curator_incidents) — Markets curators wrote off
- [`perp_assets`](#perp_assets) — Perp instruments the vaults hold
- [`asset_denominations`](#asset_denominations) — What vault capital is denominated in
- [`capital_deployment`](#capital_deployment) — How much capital we can watch being used
- [`capital_history`](#capital_history) — Vault capital day by day
- [`depositor_census`](#depositor_census) — How many depositors, on which networks
- [`rwa_exposure`](#rwa_exposure) — Real-world exposure by class
- [`perp_market_health`](#perp_market_health) — Which perp markets are still alive
- [`list_platforms`](#list_platforms) — Every platform and its id
- [`benchmark_series`](#benchmark_series) — A benchmark price series
- [`band_backtest`](#band_backtest) — How our risk bands have held up
- [`change_feed`](#change_feed) — What changed, newest first
- [`lending_liquidity`](#lending_liquidity) — Lending vaults: what can be withdrawn
- [`cascade_simulation`](#cascade_simulation) — What a price shock sets off (paid)
- [`collateral_crowd`](#collateral_crowd) — Who lends against one collateral (paid)
- [`vault_correlation`](#vault_correlation) — Are these vaults the same trade (paid)
- [`crowding_history`](#crowding_history) — Is a crowd building or dispersing (paid)
- [`exposure_netting`](#exposure_netting) — Where gross overstates an operator book (paid)
- [`forced_exits`](#forced_exits) — Liquidations that actually happened (paid)
- [`funding_rates`](#funding_rates) — Funding rates and who pays (paid)
- [`lead_follow`](#lead_follow) — Which vaults trade after which (paid)
- [`stuck_liquidity`](#stuck_liquidity) — Lending books stuck fully lent (paid in full)
- [`operator_exposure`](#operator_exposure) — One operator book, netted (paid)
- [`trading_pnl_bulk`](#trading_pnl_bulk) — PnL for many vaults or traders (paid)
- [`vault_redemption`](#vault_redemption) — What a large withdrawal would do (paid)
- [`vault_trades`](#vault_trades) — How a vault wins and loses its trades (paid)
- [`portfolio_risk`](#portfolio_risk) — Shock your own holdings (paid)
- [`operator_book`](#operator_book) — One operator and every vault it runs
- [`joint_exit`](#joint_exit) — Can these vaults all exit at once
- [`portfolio_exposure`](#portfolio_exposure) — What your positions share underneath
- [`vault_allocations`](#vault_allocations) — Where a vault put its capital, day by day
- [`vault_depositor_returns`](#vault_depositor_returns) — What depositors of one vault really earned
- [`vault_holder_concentration`](#vault_holder_concentration) — How concentrated a vault holder base is
- [`stock_address_profile`](#stock_address_profile) — Who an address is in tokenized stocks
- [`stock_issuers`](#stock_issuers) — Every tokenized-stock issuer, summed
- [`stock_address_labels`](#stock_address_labels) — Addresses kept out of agent figures
- [`stock_links`](#stock_links) — Tokenized stocks held by agents and vaults

## identify

Call this FIRST whenever you hold something other than a wallet address. Give it a transaction hash, an http(s) URL, a hostname or an ERC-8004 registration number and it says which party that is, with the evidence for the link, so the other tools here can then be called with the address. It never picks between candidates: where a hostname or id matches several parties, `address` comes back null and every candidate is listed, because choosing one would be an identification the evidence does not support. A link through a hostname or a declared endpoint is the subject’s own claim, never proof that they control it. An identifier it cannot resolve is not evidence of anything wrong — read `says`, which distinguishes "no such thing" from "we do not read that chain". Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `q` | string | yes | What you have: an address (returned as given), a transaction hash (the payee is read from the transfer inside it), a URL or hostname (matched against the x402 catalogue and declared agent endpoints), or an ERC-8004 registration number, optionally as `chain:id`. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## check_service_endpoint

Call this before connecting to a service. Give it the http(s) URL of an MCP or A2A endpoint and it says who declares it, whether our daily probe reached it, what it answered with, and how many of the last readings answered. It keeps three things apart and never merges them: what an identity DECLARES the endpoint offers, what a probe OBSERVED, and the readings behind that. Read `drift` where present — tools declared but not answering is the signal that an endpoint has changed under the people relying on it. It also answers the three things a buyer wants BEFORE calling a paid endpoint, as separate fields and never folded into one number: `price` is the seller’s own published amount, asset, network and payee; `handshake` says whether it answered without credentials, which is the nearest observable thing to “can I try it”; and `measured` is how many of how many days answered and how slow it was, which is what we read rather than a guarantee anybody made. `manifest` and `changes` carry the series: a registration says what an agent offers now, and the readings say what it offered LAST WEEK. Store `manifest.hash` and compare it next time to detect an endpoint that changed under you. Two things this is NOT: an unreachable endpoint is an availability fact and never evidence of bad faith (weigh `latest` against `history`, since one bad day and a dead service look identical in a single reading), and an endpoint we have never probed is outside our reading rather than absent from the world. For a CATALOGUED x402 resource that no agent registered, read `unpaidProbe`: our own unpaid 402 handshake, which is free for both sides and says whether the endpoint is still there and what it charges now against a catalogue entry that may be months old. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `url` | string | yes | The absolute http(s) URL of the service endpoint you are about to connect to. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## preflight_payment

Call this immediately before sending a payment, every time — not once per counterparty. It weighs THIS payment (the amount, the chain, the endpoint) against what the address has actually done: the price the seller themselves published for that endpoint, the address that endpoint names as its payee, the largest payment this address has ever received, and whether it has ever been paid on the chain you are about to use. Answers one of three verdicts. `nothing-against-it` means every check ran and none objected — it is NOT a statement that the payment is safe, because nothing here can see what the payment is for or what you agreed. `look-first` means at least one thing we could READ does not match, and the findings say which; a check that could not run never produces it, it produces `cannot-say`. `cannot-say` means we did not read enough to have an opinion, and must never be read as the first. Free. Give as much of amountUsd, chain and resource as you have: each one left out is a check that did not run, and the answer says so rather than passing. THE ENDPOINT’S OWN WORD OUTRANKS THE CATALOGUE: where we have probed it, branch on `againstEndpoint.price.againstQuote`, and **`below-quote` is not a pass**. Each named finding (`live-price-differs-from-listing`, `quoted-payee-is-not-the-one-being-paid`, `below-listed-price`, `network-not-comparable` and the rest) is explained under `findings`.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `to` | string | yes | The address you are about to pay. |
| `amountUsd` | number |  | What you are about to send, in US dollars. |
| `chain` | string |  | The chain you are about to send it on, e.g. base, polygon, solana. |
| `resource` | string |  | The http(s) URL of the endpoint you are buying, where there is one. This is the sharpest check available: its catalogue entry carries the seller’s own price and their own payee address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_assessment

THE HASH-COMMITTED ASSESSMENT OF A VAULT, in the shape ERC-8004’s Reputation Registry points at, and the only thing here a third party can publish on chain under their own name. Until 2026-10-21 this document was reachable from the API and the web and from NO tool, so an agent could read every figure behind it and not the document itself. Each dimension is its own score and they are never blended: a vault can have an excellent record and a poor provenance grade, and one number would destroy the distinction this platform exists to draw. `data.document` is what the hash covers, byte for byte, and `data.feedbackHash` is that hash. READ `data.document.refusals` BEFORE ANY MISSING DIMENSION: from aspern-0.4 an absent dimension is UNREAD unless a refusal names it, and a refusal means we hold a reading we will not stand behind — a liquidity share over 100% of the vault, for instance, which is a disagreement between two of our own readings rather than a fact about the vault. `data.alsoPublished` sits deliberately OUTSIDE the hash: the risk band, the lending figures and the books reconciliation are ASPERN’s own reading, and a consumer attesting the hash is attesting the document alone. `data.erc8004` carries the call arguments for whoever wants to publish it; ASPERN does not make those calls and never holds a mainnet key. Ask for an older `methodology` to rebuild a document at the version a hash was issued under; the list is on /v1/meta. Free. Every document is kept by its hash: `snapshot.url` (GET /v1/assessments/{hash}) returns it exactly, with the rule (canonical JSON with sorted keys, UTF-8, keccak-256 over `document` only) and `snapshot.verify`, a standalone script with test vectors that recomputes the hash with no code of ours.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault’s slug, or its contract address — either resolves. |
| `methodology` | string |  | Build the document at an older methodology version, so a hash issued under it stays checkable. Omit for the current one. THIS IS THE DOCUMENT’S OWN VERSION and not `meta.methodologyVersion`, which stamps every answer this API serves and moves for different reasons; the two were one number until 2026-10-21 and will drift apart. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_exits

SEND `exitAmountUsd` WITH THE POSITION YOU ARE WEIGHING and this answers whether that size has ever cleared here: the schema has carried it since 2026-10-08, and an auditor still had to find it by guessing because this sentence did not say so. Without it the answer still describes the capacity; with it, `exitCapacity` says `covered-now`, `above-declared` or `unknown` for your amount, and whether a single withdrawal that large has ever been recorded. Before putting capital somewhere, ask what has actually LEFT it. Every liquidity figure elsewhere is a level at an instant — how much could be withdrawn right now. This is the other half: withdrawals that SETTLED, over 7, 30 and 90 days, with the largest single exit we have ever recorded and the day it happened. Measured on the largest vault we read on 29 September 2026: $52.8M declared withdrawable against $265.8M actually withdrawn over thirty days, so a holder reading only the declared figure would badly underestimate what the vault has been able to pay. A LEVEL and a FLOW are never divided by one another and this returns no ratio between them. We see withdrawals that settled and NOT an attempt that reverted, a queue somebody waited in, or a gate that refused them. An empty register therefore has FOUR readings, not two: “nobody withdrew”, “nobody could”, “a reader asked and found nothing at all”, and “no reader has ever asked”. `haveFlowHistory` separates the first two from the last two and `lastReadAt` separates those — null there means nobody has ever looked, so the register is not a weak reading of the vault but the absence of one. `haveFlowHistory` separates the third from the first two, and where it is false every figure is NULL rather than zero. Every answer dates itself: `capitalAsOf` and `declaredAsOf` say when each level was read, `flowsNewestAt` how far our movement history reaches, and `windowsEndAt` the instant the windows count back from. For a capital decision the age of the record is part of the record. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault’s slug, or its contract address — either resolves. Until 2026-10-08 this route was the one of eight that took the slug only, so an agent holding an address got a 404 here and a 200 everywhere else. |
| `exitAmountUsd` | number |  | OPTIONAL, AND THE ANSWER IS USEFUL WITHOUT IT: send nothing and `exitCapacity` still describes the capacity — what the vault declares withdrawable right now, the largest single withdrawal ever recorded here, the basis and when it was read — with `amountUsd`, `now`, `everThisLarge` and `shareOfDeclared` null, because those are the three answers that need a position and NOBODY ASKED is not the same as nothing here. Send a position, in US dollars, e.g. 500000, and you get the verdict for THAT amount. Turns "can we READ the withdrawable figure" into "could I get THIS much back out". The verdict is deliberately named for what was observed rather than for a promise: `covered-now` means the amount is inside what the vault declares withdrawable AT THE MOMENT WE READ IT, and the answer carries when that was and what it cannot see — queues, notice periods, failed attempts, other holders leaving at the same time. |
| `amountUsd` | number |  | The same thing as `exitAmountUsd`, under the name the rest of this catalogue uses for a position. Send whichever you have; if both arrive, `exitAmountUsd` is the one read. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_risk_dimensions

SIX RISKS, NOT ONE WORD, across every vault we score. A risk band is a weighted whole and a reader takes it as a summary of everything, which it is not: ours weighs drawdown, crowding, exit, concentration and consistency, and it contains NO reading of who may move the money. Two vaults read `low` while a multisig needing a single signature controlled them. So this groups what is already measured into market, liquidity, concentration and operating risk, ADDS the controller as its own dimension, and ADDS evidence — how much of the vault we could read at all. There is deliberately NO overall figure: a composite would be the number everybody quotes and nobody can check. THE FINDING IS FREE: `population` says how many scored vaults carry a band that reads BETTER than one of their own dimensions, and how many of those read worse on a dimension the band never contained — which is the number to read before trusting any one word on this platform. THE LIST IS PAID (`dimensions.read`): which vaults, with each one’s six levels, what it holds, and a sentence naming the disagreement. `locked` says when it is withheld, so an empty `items` is never mistaken for no matches — `denominators.matchedTheFilter` counts them either way. For ONE vault the whole table is FREE at `vault_check`, which also computes what else it could not see. Filter with `dimension` and `level` to run the screen that matters, e.g. the vaults whose controller reads `high`. SINCE 2026-12-01 each row carries `decision`: the worst material dimension, the dimensions the band excludes, coverage, a state (consistent, partial, conditional, caution, withheld, not-scored; e.g. "Low band · Controller high → conditional") and the main limitation; `population.byDecisionState` counts them; `models` says how the risk score, these dimensions and the A–D rating differ. An unread dimension is never counted as low.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `dimension` | string |  | Keep only vaults with a READING on this dimension, and with `level` keep only those at that level. Without `level` it keeps every vault whose dimension read at all, which excludes the unread — an unread dimension is our coverage and never a level. |
| `level` | string |  | The level to keep. With `dimension` it applies to that one; alone it keeps any vault reading this on ANY dimension, which is the fastest way to find everything that reads `severe` somewhere. |
| `disagreeing` | string |  | Send `true` to keep only the vaults whose overall band reads BETTER than at least one of their own dimensions. This is the screen the dimensions exist for: it is where reading the single word would have misled you. |
| `limit` | integer |  | Rows to return, 1 to 200, default 50. The population figures are over EVERYTHING scored and never over the page. |
| `offset` | integer |  | Rows to skip, for walking a long list. `denominators.matchedTheFilter` is the total to walk. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## my_portfolio_positions

YOUR OWN VAULT PORTFOLIO, EVERY POSITION AND WHAT CAN CHANGE FOR YOU. Needs the API key of the account that entered the positions on /account/passport or watches the addresses: it answers that account only and never anyone else’s addresses. Per position: `overview` (vault, network, source by hand | address | overlap, the value counted in the total with its time, gain with its definition or unknown, the top change since entry, the highest finding, the exit against your own size, the alert state) and `watch`, the rows of what can change under you — exit (venue-reported liquidity ÷ your position, a stored simulation or "not tested", larger holders ahead), control (role changes since entry, pending caps or market removals, control not established), where the money goes (new collateral, collateral price against its reference, PT maturities within 30 days, borrowers’ health ≤ 1.10, bad debt), concentration (largest holder and top five against entry), outflows (labelled NOT your return), yield (delivered against quoted in ONE convention, as "97.0% of the quoted rate; −0.18 pp"; a zero or negative quote is not comparable; share-price drawdown), sanctions (an exact match in the screened scope, never a clearance) and data freshness. Each row: entry, now, status ok | watch | alert | unknown | delayed, source, asOf, and the alert kind its "Alert me" arms (`alertKinds.notYetEvaluated` lists kinds declared and not yet evaluated). Unknown is never ok; an input older than its allowed age is `delayed`. Venue-reported liquidity is shared by every holder and is not a withdrawal tested for you. `dedup` shows how each position is counted once (hand entries − overlap = hand contribution, plus address positions). Free with an account.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## case_studies

ASPERN’s published case studies: errors we found in our own figures (a vault published at $609.5M that held $245k, withdrawals credited to the router instead of the owner, staked tokens priced at par, a veto misread on Morpho V2 vaults, an overstated coverage gap), findings about the market ($2.10B of book value in an impaired market with unrealised bad debt, advertised liquidity against what was really withdrawn), a venue API change that broke our readers, and a prediction we tested and did not ship. Without `slug`: the list, each with title, date, kind, networks, a one-line finding and the key figure with the day it was true. With `slug`: one study as Markdown with its sections and sources. Every figure is true on the date it names, not necessarily today; the study links the live page. FREE. Use case_study with a slug for one study in full.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## case_study

One published ASPERN case study in full, by its slug from case_studies: the Markdown, its sections (Summary first, Sources last), the sources, the key figure with the day it was true, and its public page. Every figure is true on the date it names, not necessarily today. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The study, as case_studies names it (e.g. impaired-sdeusd-market). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## collateral_methodology

How ASPERN grades what secures a vault’s lending, and how far that grading reaches today. What is graded (each collateral token on price, exit (a liquidity/volume proxy, not an executable quote), oracle and contract; each lending market’s borrowers on bad debt and debt near liquidation; a vault through the share of its lending in each grade), the inputs and their sources, the grade bands with their thresholds, the rule by which more than 10% of a vault’s collateral lending in a weak grade raises its risk band, the scenario model (falls, sale impact, factors that fall together; scenarios, not probabilities) and what it cannot see. `coverage` counts the collateral tokens and markets graded, by grade, and the open vaults that lend against collateral, with read times; nothing is named. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_rating

The ASPERN rating of one vault: an overall letter (A+ best … D worst) from eight component letters with published weights (control and governance 20, exit liquidity 15, collateral quality 15, on-chain borrower position health 10 (not an assessment of borrower creditworthiness), oracle 10, concentration 10, transparency and data evidence 10, track record 10), each with the inputs and the threshold that set it and the vault-page section that grounds it. Caps are rules, listed where they applied (sanctions, an impaired market, unbounded control, the published band, a direct hit to value, a part at D, the band withheld, control or exit not rated, an unassessed part). A component without a usable reading is not rated, never given a default letter; coverage says how many directly applicable components were read and whether a wrapper’s indirect lending risk (through the vault behind its adapter) was assessed or not fully assessed: indirect is never “does not apply”. Each component carries its applicability (direct or indirect), its scope (control: partial where other control paths were not fully assessed), reason codes, its sources with their read times, its input’s age against a limit (a part past it: say its age; overall.ageShadow is the letter without it, shadow, never applied), and on the oracle and position health its evidenceStatus (price agreement alone is conditional, never the rating); every active cap is listed with the one that binds, and the credit overlay’s state with its last known verdict and age. `says` is a short lead (the letter, the cap that binds it, one reason); why, scenarios (each hypothetical) and notAssessed say the rest, apart. Read from the vault’s latest daily stored due-diligence document, whose time, digest and snapshot id come with it, and report.selection says why that document and names the last paid issue where it differs; the overall is never better than that document’s published band allows. A model output over on-chain data: not a credit rating, not a probability of loss. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault slug or contract address, as list_vaults returns it. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_rating_history

The ASPERN rating of one vault over time, and why it moved. One row per day (letter A+ … D or not rated, the weighted letter before caps, the cap that set the letter, each component’s letter, coverage, method version, report digest), frozen once written. Every upgrade or downgrade between consecutive days with from, to and its cause: a component of the vault moved, a cap came or went, evidence was added or expired, coverage changed, or the methodology changed (labelled, and `methodologyOnly` where nothing of the vault explains it), with one sentence. `summary.says` is the line the due-diligence PDF prints ("Rating 30 days ago: B; now B−. Last changed on … because …"). Days before the rating existed (26 Nov 2026) are rated from that day’s stored report and marked reconstructed; a methodology replay is listed apart, never in the series. `alert` says how to arm the rating_change alert (any change, downgrades only, or below a letter; methodology changes off by default). Not a credit rating, not a probability of loss. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault slug or contract address, as list_vaults returns it. |
| `days` | number |  | How far back, in days: 1 to 366, default 90. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## rating_changes

Which vaults’ ASPERN rating moved up or down over the last 7 (or 30) days, and why. Each open vault of at least $10M (minTvlUsd to change it): its newest published day of the rating history against its day a window earlier; only the two ends are compared. Upgrades and downgrades listed apart (limit per direction, default 4), moves under one rating method first, then moves across a change of method, each by capital; a vault booked in a market the venue marks impaired is listed after the others in its direction (impairedBook, rankNote), its booked capital not being a size to rank by. Per vault: the two letters (A+ … D) with their days, rating methods and whether each was as issued or reconstructed from that day’s stored report; the cause the history classifies (a component of the vault moved, a cap came or went, evidence was added, lost or expired, coverage changed, or the method differs); the component with the labelled input that moved (e.g. withdrawable share 62% → 18%) only where both stored reports rate as the history does; one short line (reasonShort) and the sentence the vault page prints (reason). A move across a change of method is said first and, where nothing of the vault explains it, said to be the method only. Every comparison is counted, including vaults that kept, gained or lost their letter. Not a credit rating, not a probability of loss. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | How far back the letter is compared, default 7d. |
| `limit` | number |  | Vaults listed per direction, 1 to 25, default 4. |
| `direction` | string |  | Upgrades, downgrades or both (default). |
| `minTvlUsd` | number |  | The capital floor in dollars, default 10000000. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## rating_methodology

How the ASPERN rating is made, and how the rated vaults are spread across its letters. The scale (A+ … D, the letter family tied to the report’s levels: low A, moderate B, high C, severe D), the eight components with their weights, inputs, thresholds and what leaves each not rated, the share ladder for collateral, borrowers and oracles, the overall rule, the caps, the band ceiling, what it cannot see, version and changelog. `distribution` counts vaults by overall letter, by component letter and by cap over the documents of the last two days; `validation` is the sensitivity study of the rule (caps, weights, unknowns, illustrative v2 weights), not a loss backtest; nothing is named. `lendingMarkets` (since 2026-12-11) carries the lending-market rating’s method, the one lending_market_rating applies, and since 2026-12-13 its v1.1 shadow’s method with `transitions`: how many letters it would move, counts only. `ammPools` (since 2026-12-12) carries the AMM pool rating’s method, the one amm_pool_rating applies. `perps` (since 2026-12-12) carries the perpetuals venue rating’s method (experimental, draft weights) with its version, status, page, changelog and configuration hash, the one perp_venue applies. `links` (12 Dec 2026): how the ratings link, in shadow. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## add_portfolio_position

Add a vault position by hand to YOUR OWN portfolio, as the "Add a vault position" form on /account/passport does: the vault (slug or contract address), the dollars put in and the date (today when omitted). Needs the API key of the account. The first 3 positions by hand are free to every account; more need a plan, and over the free ones without one the answer is a 402 with the plans that carry it and `detail.allowance` (used, freeLimit, says); nothing is written. One position per vault: a second deposit into the same vault is a move on that position, not a new one. Read the result with my_portfolio_positions.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vault` | string | yes | The vault slug or its contract address. |
| `amountUsd` | number | yes | The dollars put in, above zero. |
| `enteredAt` | string |  | The date put in, ISO (e.g. 2026-11-25). Omit for today. |

Annotations: `destructiveHint: false`, `idempotentHint: false`, `openWorldHint: false`, `readOnlyHint: false`

## portfolio_screen

READ THE VAULTS YOU HOLD TOGETHER. This one is about a SET rather than a single subject; an allocator does not hold one subject. This answers the three questions that only exist across holdings and that no vault page can show you: a CONTROLLER behind more than one of them, a MARKET behind more than one of them, and an EXIT that is not the sum of the exits. It is a screen, not advice: there is no allocation percentage and no expected return in this answer and there never will be. THE EXIT IS FOUR FIGURES AND THEY ARE NEVER ADDED UP — `declared` (the venue publishes a withdrawable figure), `behind-a-queue` (we have READ that a request comes first, so nothing leaves today at any price whatever cash is sitting there), `floor-only` (the only reading is uninvested cash, a lower bound) and `unread` — because a portfolio that is 40% readable is not a portfolio that is 40% liquid. A queue OUTRANKS a declared figure: a vault can publish a number and still take a request first, and the number is then what a request settles from. The exit split, the coverage and the bands are FREE, and so is every per-vault reading behind them at `vault_check`; a plan buys what the holdings SHARE. It cannot verify that you hold any of this.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `holdings` | string | yes | The vaults you hold, as `slug:usd,slug:usd`. The amount after each slug is OPTIONAL and the answer is useful without it: leave it off and every figure counts holdings rather than dollars, and `positionsNotStated` says how many. Where you price SOME of them, a shared exposure whose sharers are not all priced reports `positionUsd: null` rather than a partial sum, because a partial sum reads as a complete one. At most 50 holdings. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## capital_coverage

BEFORE YOU TRUST ANY COVERAGE FIGURE FROM US, ask this. It says how much of the market each vault reading actually covers, counted TWO WAYS: by number of open vaults and by the capital in them. They differ by a lot, and the difference is the finding — more than half our vault COUNT is one venue’s small automated vaults, so a count-weighted coverage figure is mostly a statement about that venue and tells you almost nothing about whether the capital you care about is covered. NEITHER is called "the coverage". Free, because it is a statement about OUR OWN limits and a coverage claim nobody can audit is marketing rather than evidence. It says what we CAN read and never whether a vault is any good; WHICH vaults are missing a reading is the paid screen, not this. Readings: would take a deposit, risk score, withdrawable now, crowding, how exit works, time to exit, worst fall, who can move the money, what a holder earned — the same 9 columns the vault screen shows, read from the same expressions.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## exit_lifecycle_coverage

HOW MUCH OF THE WAY OUT WE CAN SEE, phase by phase, across every open vault. Getting out has four phases — a request filed, something set aside to claim, money that actually left, and an attempt that failed — and we read THREE. The fourth is on this answer anyway, with its reason: no vault state records a redemption somebody attempted and could not complete, so reading it needs every transaction sent to each contract and its receipt, and a zero there would be the most misleading figure available because it would say nobody was turned away. FOUR STATES PER PHASE and never collapsed into "missing", because two of them look identical and are not: `exempt` is a phase that CANNOT exist (a synchronous redeem settles in the transaction that asks, so nothing is ever filed and nothing is ever set aside) and `subjectRefuses` is a phase that EXISTS while the contract will not expose it (an ERC-7540 vault carrying neither standard getter — the holder is in that phase and cannot be told what became of their request). Only `unread` is work of ours. THERE IS NO SINGLE LIFECYCLE PERCENTAGE: the phases have different denominators, so averaging them would give a number no phase is answerable for. Free, because it is a statement about our own reach.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## endpoint_coverage

BEFORE YOU TREAT ANY ENDPOINT AS RELIABLE, ask how well we know. There is no uptime number here and there will not be one, because the states mean different things and summing them produces a figure about nothing: a 402 is an x402 seller doing exactly what it advertises, a 401 or 403 is credentials WE do not hold, a 3xx is a move we chose not to follow, and a timeout describes OUR attempt rather than the host. Only the states marked `fault: true` are the endpoint failing. TWO POPULATIONS, each on its own denominator and NEVER added together: the HOSTS registered identities declare, probed daily under a deadline that sometimes expires before every host is reached — so a host we did not ask keeps whatever an earlier day found, and `notAsked` says how many — and the x402 RESOURCES sellers list, where a state is published only after three knocks because one failure is not a finding. The second number is the uncomfortable one and it is published anyway: most listed resources have never been knocked on at all, which is our reach and not a judgement of the sellers. Free, because a coverage claim nobody can audit is marketing rather than evidence.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## coverage_matrix

BEFORE YOU READ AN ABSENCE AS A ZERO, ask what we read where. One cell per chain, rail and version, each with FOUR STAGES that are never one word: `protocolSupports`, `deploymentVerified`, `aspernReads`, `historyBackfilled`, each yes, partial, no or unknown (unknown is never no: an endpoint that refused is not a chain without the registry), plus `notObservable`, what no reader of ours can see there. Each cell names its `source`, `readMethod`, `deployment`, `population` with what it counts, `historyStart`/`historyEnd`, `indexedThrough` and `lastHeartbeat`. `datesEvents: false` means rows are dated by our scan, so no 30-day figure exists (Solana’s ERC-8004 port and MPL registry). `finder.participants: unavailable` means the rail is read but its participants are not searchable in find_agents (Tempo Machine Payments). A chain and rail NOT LISTED was not asked, which is not a zero. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | One chain, e.g. solana, base, tempo, cardano. |
| `rail` | string |  | One rail key: erc8004-identity, erc8004-reputation, erc8004-solana, mpl-solana, x402, solana-channels, mpp, acp, mech, masumi, masumi-registry, trc8004. |
| `family` | string |  | Only cells of this family. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## network_activity

WHAT EACH NETWORK CARRIED, AND THE x402 PART BESIDE IT. Per network and in totals, over a day, week, month, quarter and year: chain transactions, active addresses (a daily average beyond a week) and DEX volume from public sources (growthepie, Blockscout for Gnosis and Arc, DefiLlama; Solana transactions from its RPC’s per-minute performance samples, its active addresses only a floor), set beside the stablecoin transfers we index on x402 rails. LEAD WITH THE TIERS (since 2026-11-27): `says` and each window’s transactions_with_x402_by_tier give confirmed_protocol, inferred_facilitator, candidate_catalogue and unknown, summing to the total; most are catalogue candidates, compatible with x402 and not proof, and none is evidence of an agent. Read transactions_with_x402_candidate, x402_candidate_payer_addresses and x402_candidate_volume_usd; agentTx, agentTxShare, agentActive, agentVolumeUsd, agentVolumeVsDex and agentCoverage are DEPRECATED aliases with the same values (`deprecated` maps them). With chain=, the daily series too. THREE CAVEATS TO QUOTE: (1) `agentVolumeVsDex` is agentVolumeSameDays / dexVolumeSameDays, both summed over the SAME days, agentObservedStart to agentObservedEnd, the days our x402 index was reading; `dexVolumeUsd` is the whole window and is not its denominator. `agentVolumeVsDexBasis` says same_days, partial_window or none, and `agentCoverage` how much of the window was observed. Over one network the totals equal the network. (2) Payment volume and DEX trading are two different activities: a comparison, never a share. (3) x402 is not all agent activity: ACP, Olas and payments we cannot tie to x402 are not in it. Agent payers are set beside active addresses, never as a share (a payer signs, a facilitator sends). A network a source does not cover is null, never zero. `coverage` names the population (network_activity_days). Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | One network, e.g. ethereum or base; adds the daily series. Omit for every network. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## network_chain_activity

ONE NETWORK, CHAIN-WIDE, AND THE AGENT-LINKED PART OF IT. For a network (base, ethereum, robinhood, arbitrum, …) over range 7d, 30d (default), 90d, 1y or all: `chainWide` transactions (from public sources as far back as each publishes; `basis` estimated_from_sampled_blocks where none does), daily active addresses (an average a day), and token transfer volume in dollars split stablecoins / other assets (`volume.basis` measured where our census read the whole day, estimated where it read evenly spread windows; every hop of a route counted; unpriced tokens counted in unpricedTransfers, never valued at zero); `agentLinked`: the share of transfers and of dollars with an address our agent book links to an agent, by evidence class (proven agent-linked, probably automated, registration only), and what it does (stablecoin transfers, other tokens, into or out of a vault) against every other address, which is NOT CLASSIFIED: never call it human; `rails` beside it (x402 settlements, ACP jobs, ERC-8004 registrations and feedback we index); `tokens`: the ten largest by transfer volume and the rest; `series` daily; `gaps` what is not read. Every figure names its scope (chain_wide, rails, agentic). Quote volume.basis and the gaps. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string | yes | The network, lower case, e.g. base, ethereum, robinhood. |
| `range` | string |  | The period; 30d by default. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## network_onchain

ONE NETWORK’S ON-CHAIN FUNDAMENTALS. For a network (ethereum, base, solana, bnb, arbitrum, …), seven measures in `metrics`, each {state read | not_read, why, source {name, url, readAt}, latest {day, value, window}, change, since, cannotSee, units [lines with daily (last 365 days) and weekly (all history held) [day, value] series]}: `rev` Network REV, fees users paid (base fee, priority tips, blob fees; MEV paid outside gas is NOT seen, so it is a floor); `dexVolume` spot DEX volume (DefiLlama); `transactions` a day; `stablecoinSupply` USDT and USDC in issue (DefiLlama); `stablecoinTransfers` USDT and USDC moved (our transfer census, 90 days, measured or estimated per day: quote basis); `supplyGrowth` native supply growth net of burn, 30-day change annualised; `staked` native supply staked in USD, token and share of supply (our readings from 2026-11-30). L2s have no native supply or staking of their own (gas is ETH): not_read with why. Optional metric= one measure. Quote cannotSee and gaps with the figures; never present a not_read measure as zero. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string | yes | The network, lower case, e.g. ethereum, base, solana. |
| `metric` | string |  | One measure only; every measure by default. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## l1_variants

NATIVE COINS AS TOKENS ON OTHER NETWORKS, AND HOW FAR EACH DRIFTS FROM ITS COIN. ETH, BTC, SOL, BNB, AVAX and POL live as tokens elsewhere: WETH on Arbitrum, Base, OP Mainnet, Blast, Linea, Scroll, ZKsync, Mantle, Polygon, Avalanche and others; Binance-Peg coins on BNB Chain; Wormhole tokens; WBTC, cbBTC, tBTC, FBTC, BTCB, BTC.b, UBTC; wSOL, WBNB, WAVAX, WPOL. Give chain= for one network’s tokens, or base= (eth, btc, sol, bnb, avax, pol) for one coin across networks; nothing given answers every coin across networks (the RWA chapter Tokenized crypto assets). Each variant: kind (contract_wrap | canonical_bridge | lock_mint_bridge | custodial_wrap | native_issuance | bridge_unclassified), issuer (who holds the backing), priceUsd with priceSource (the deepest DexScreener stablecoin pool on its own network, else DefiLlama coins) and liquidityUsd, basePriceUsd (the coin, DefiLlama coins by CoinGecko id), driftBps (price / coin price − 1, basis points), driftState (ok under 50, warning under 200, danger at 200 or more, thin_market under a $50,000 pool: shown, not judged; not_read with why), supply, readAt, stale (last good reading kept). A DefiLlama price equal to the coin is a mapping: no drift. summaries: one per coin: variants, networks, supply (units and usd summed only over what was read, read, notRead, usdOf, directUnits and directUsd without bridged tokens, readFrom, readTo, spanMinutes, mayDoubleCount), widest judged drift, states, notRead with each why. Quote why and gaps; never present a not_read drift as zero. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | One network, lower case, e.g. blast, arbitrum, base, bnb, solana. Takes precedence over base. |
| `base` | string |  | One coin across networks; every coin when neither is given. |
| `id` | string |  | The same as base (the route’s own name for the coin, /v1/assets/{id}/variants); base wins when both are given. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## live_evidence

THE LIVE-EVIDENCE STRIP: ONE FIGURE AN ITEM, EVERY AREA WE READ. The figures under the site’s header, as the web last assembled them (every thirty minutes): capital (the one vault total, counted once, impaired markets out), yields (lending supplied, native and liquid staking, savings, AMM pools), flows (net by sector in 7 days with the sector that drew and lost the most, capital migration between kinds of vehicle), the agent economy (x402 payments, dollars and services in 24 hours with the change against the 24 hours before; ERC-8004, ACP, Olas, Masumi), real-world assets (USD stablecoins in circulation and the widest gap to $1, tokenized stocks in issue and the widest gap to the share, the widest commodity and L1-token gaps), networks (bridge volume and how much of DefiLlama’s we count, the largest net flow of one network), evidence (ratings raised and lowered in 7 days, record quality, the change feed) and risk (impaired markets, unread control, crowd unwind). Each item: value and text, label (plain words), href (the page with the same figure), sources and readAt (the oldest of their newest runs; the newest where the sources are readers of one book, as acp-v3 and acp of Virtuals ACP), change with its period where an earlier reading exists, polarity, tone. Quote the label and the period with the figure; never present a not_read item as zero. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `area` | string |  | One area only; every area when not given. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## flow_index

IS MONEY FLOWING INTO OR OUT OF ONE DEFI SECTOR, ONE NUMBER 0 TO 100 (a Fear & Greed style index): vaults, lending markets, liquid staking, constant-product AMM pools or savings tokens. 50 is neutral; below 50 money is leaving (Outflow 20–40, Strong outflow under 20), above 50 it is coming in (Inflow 60–80, Strong inflow from 80). It reads FLOWS, never TVL, so a price move is not counted as money moving: vault deposits and withdrawals, lending supply and token outstanding less what they earned, LP-token supply. The figures are the same as sector_flows for the same 7 days. Gives the three parts Level, Breadth, Momentum and their points, which add up to the value; the 7-day flows; the whale guard naming any single mover above 25% of the gross flow; the largest exit and entry; the top movers; yesterday, last week, last month; the daily line; what is not measured; embedUrl and imageUrl. value is null with why where not enough was read: say so, never a number. Every sector side by side: flow_index_overview; day by day: flow_index_history; every unit: flow_index_units. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `sector` | string | yes | vaults, lending (lending markets), staking (liquid staking tokens), amm (constant-product AMM pools) or savings (savings tokens). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## defi_index

HOW FEARFUL OR GREEDY IS DEFI NOW, ONE NUMBER 0 TO 100 (a Fear & Greed style index of the whole of DeFi). 50 is DeFi at its own normal of the last 90 days; Extreme fear under 20, Fear 20–40, Neutral 40–60, Greed 60–80, Extreme greed from 80. `says` names what pulls it most (e.g. "Fear: depositor withdrawals 2.4× their normal, outflow from vaults"). Seven components, each 0 to 100 with 50 at its own normal, its inputs against their 90-day normal and one sentence on what drives it: capital flow 20% (the capital flow indexes of vaults, lending and staking), depositor behaviour 20% (withdrawers per arrival, whale exits, withdrawal concentration), peg stability 15% (the drift indexes of stablecoins, L1 coin tokens and real-world assets, inverted), liquidity & exit 15% (capital not lent out, stuck liquidity, lending utilisation, tight exit windows), credit stress 15% (debt at health 1.10 or less, liquidations, impaired markets), rating quality 10% (upgrades against downgrades), yield appetite 5% (stablecoin vault rates over the savings rate). A component not read is left out and the weights renormalised (never counted as 0); under half the weight read the value is null with why and lastGood is the newest reading with a value. No perpetuals sentiment. Not a forecast and not advice. Free. For the daily line call defi_index_history.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## defi_index_history

THE DEFI INDEX DAY BY DAY over the last 30, 90 or 365 days, with each component’s score that day and every crossing of a zone line (Extreme fear, Fear, Neutral, Greed, Extreme greed). points: one per UTC day with value, zone, rebuilt and components; days before the job’s first run are computed from the inputs’ own stored daily rows and marked rebuilt; a day with no value is null with why (before the inputs’ history allows it, or not enough read that day), never a zero. crossings: day, from and to zone, direction (up toward greed, down toward fear), acrossGap. Free. For the reading now call defi_index.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `days` | number |  | How many days back; 30 when omitted. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## flow_index_overview

EVERY CAPITAL FLOW INDEX SIDE BY SIDE: for vaults, lending markets, liquid staking, constant-product AMM pools and savings tokens, the value 0 to 100 (50 neutral, below it money leaving, above it money coming in), its zone, the 7-day in, out and net (flows, never TVL), the change since yesterday, the last good reading with its time where the sector cannot be judged now, embedUrl and imageUrl. value is null with why where not enough was read: say so, never a number. One sector in full: flow_index. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## flow_index_history

ONE SECTOR’S CAPITAL FLOW INDEX DAY BY DAY over the last 30, 90 or 365 days, with every crossing of a zone line (Strong outflow, Outflow, Neutral, Inflow, Strong inflow). points: one per UTC day with value, zone and rebuilt; a day with no value kept is null with why (before the index began, or not enough read that day), never a zero. crossings: day, from and to zone, direction (in toward Strong inflow, out toward Strong outflow) and acrossGap where days without a value lie between. Lending, staking, savings and AMM days before the job began are rebuilt from their stored daily rows and marked rebuilt. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `sector` | string | yes | vaults, lending (lending markets), staking (liquid staking tokens), amm (constant-product AMM pools) or savings (savings tokens). |
| `days` | number |  | How many days back; 90 when omitted. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## flow_index_units

THE UNITS BEHIND ONE SECTOR’S CAPITAL FLOW INDEX: vaults, lending markets, staking or savings tokens, or constant-product pools. Free: the five largest movers over the same 7 days as the index, each with money in, out and net in dollars, its capital now (its weight in the breadth), its share of the sector’s gross flow and its direction; how many units moved in, out or not at all; the whale guard where one mover was above 25% of the gross flow. With full=true, PAID two cents a call over x402 (or a plan): every unit. WHY readOnlyHint IS false: calling it with full=true and an x402 payment authorisation transfers USDC from the caller to us and records a receipt; without one it changes nothing and answers with the price.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `sector` | string | yes | vaults, lending (lending markets), staking (liquid staking tokens), amm (constant-product AMM pools) or savings (savings tokens). |
| `full` | boolean |  | true for every unit (paid); omitted, the five largest movers (free). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## drift_index

HOW FAR ONE FAMILY OF TOKENS HAS COME AWAY FROM WHAT EACH STANDS FOR, ONE NUMBER 0 TO 100 (like a Fear & Greed index): tokenized stocks against their share, L1 coins on other networks (WETH on the L2s, WBTC, cbBTC …) against the coin, USD stablecoins against one dollar, tokenized commodities against the metal at spot, Hyperliquid wrapped tokens against the perpetual’s mark. Gives the value and zone (holding, watch, drifting, broken at the family’s cut-offs); the three components and their points (level: weighted median drift against the danger line; breadth: weight share outside the holds band; direction: lean below or above), which add up to the value; the session and tolerance (a closed reference market is judged against its last close on wider bands); tokens left out by reason; the tokens pulling the index most; the breakdown; the thresholds; yesterday, last week, last month; the daily history; and the last good reading with its time. value is null with why where too few tokens could be judged: say so, never a number. Every family at once: drift_index_overview. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `family` | string | yes | stocks (tokenized stocks), l1 (L1 coins on other networks), stablecoins, commodities or hyperliquid (Hyperliquid wrapped tokens). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## drift_index_overview

EVERY DRIFT INDEX SIDE BY SIDE: for tokenized stocks, L1 coins on other networks, USD stablecoins, tokenized commodities and Hyperliquid wrapped tokens, the value 0 to 100 (how far the family as a whole has come away from what each token stands for), its zone (holding, watch, drifting, broken at that family’s cut-offs), when it was read, how many tokens were judged of how many listed, closedSession (true where every judged reading was taken with its reference market shut and judged on wider bands), the change since yesterday and the last good reading with its time where the family cannot be judged now. value is null with why where too few tokens could be judged: say so, never a number. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## drift_index_history

ONE FAMILY’S DRIFT INDEX DAY BY DAY over the last 30, 90 or 365 days, with every crossing of a zone line. points: one per UTC day with value, zone, session and rebuilt; a day with no value kept is null with why (before the index began, or not enough read that day), never a zero. crossings: day, from and to zone, direction (up toward broken, down toward holding) and acrossGap where days without a value lie between. Rebuilt days were computed from stored readings at today’s weights. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `family` | string | yes | stocks (tokenized stocks), l1 (L1 coins on other networks), stablecoins, commodities or hyperliquid (Hyperliquid wrapped tokens). |
| `days` | number |  | How many days back; 30 when omitted. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## drift_index_breakdown

ONE FAMILY’S DRIFT INDEX BY GROUP: tokenized stocks by issuer and by network, L1 coins by coin and by network, stablecoins by mechanism, commodities by metal and by issuer, Hyperliquid wrapped tokens by quote currency. Each group is the same index over its own tokens: value, zone, judged and listed tokens, judged weight and direction (−1 all below the reference, +1 all above), named in words. A group with too few judged tokens has value null with why. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `family` | string | yes | stocks (tokenized stocks), l1 (L1 coins on other networks), stablecoins, commodities or hyperliquid (Hyperliquid wrapped tokens). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## drift_index_tokens

THE TOKENS BEHIND ONE FAMILY’S DRIFT INDEX. Free: the five pulling it most, each with its gap to what it stands for, its weight after the cap, its band (holds, drifts, danger: past the danger line) and what it adds to the breadth and direction points; the counts of tokens left out by reason (thin_market, dust, implausible, out_of_universe, no_reading, multiplier_not_read and others) and every implausible gap by name. With full=true, PAID two cents a call over x402 (or a plan): every judged token and every token left out with its reason. WHY readOnlyHint IS false: calling it with full=true and an x402 payment authorisation transfers USDC from the caller to us and records a receipt; without one it changes nothing and answers with the price.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `family` | string | yes | stocks (tokenized stocks), l1 (L1 coins on other networks), stablecoins, commodities or hyperliquid (Hyperliquid wrapped tokens). |
| `full` | boolean |  | true for every token and every exclusion (paid); omitted, the five pulling the index most (free). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## network_depositors

DEPOSITORS ON ONE NETWORK, PER YIELD AREA. For a network (ethereum, base, arbitrum, …): per area (vault, lending, staking, savings, amm, fixed_rate) `holders` (addresses with $1,000 or more in ONE position here), `all` (every address with a position here, holders and belowMin counted apart), `heldUsd`, `new30d` (vaults only; the other areas read who holds now, newWhy says so), `floor` (true: our holder index has not read this network’s products back to their first block, QUOTE "at least") with historyRead; and `overlap`: address units on this network in two areas or more, pairs and combos. The same per-network figures as depositor_areas. Never add the areas together: an address in two areas is in both. A row not read is state not_read with why, never 0. Addresses, not people. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string | yes | The network, lower case, e.g. ethereum, base, arbitrum. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## network_crosschain

CROSS-CHAIN IN AND OUT OF ONE NETWORK. For a network (base, ethereum, arbitrum, polygon, …) and range month (30 days), quarter (90), year (365) or all (omit for all four): `inUsd` (transfers into it), `outUsd` (out of it), `netUsd` = in − out exactly, transfers, top `sources` and `destinations` (networks), `byLane` (Circle CCTP V2, Across, LayerZero OFT, Stargate V2, Wormhole, Chainlink CCIP, the canonical OP and Arbitrum bridges, Relay, deBridge, Hyperliquid) and `byKind` (stablecoins, other, not classified history); `monthly`, `quarters` and `years`. ONLY ROUTES READ BOTH WAYS are in, out and net; transfers on a route whose other direction we do not read are `oneWay`, never in the net. `allTime.from` is the first day read: all time is since then. `coverage`: lanes counted / one way / not read, and DefiLlama’s bridge volume for the network (observedShare: what we count leaving it per day against DefiLlama’s; presenceShare: their volume of the bridges we read, not volume we read), the bridges not counted (cbBTC, Circle Gateway …) with why. Not all capital movement: exchanges and OTC are outside. Never who moved it. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string | yes | The network, lower case, e.g. base, ethereum. |
| `range` | string |  | One range; omit for all four. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## avalanche_l1s

AVALANCHE L1s, THE CHAINS BESIDE THE C-CHAIN. An Avalanche L1 (formerly a subnet) is its own EVM chain with its own validators and gas token; vault and agent-rail figures for Avalanche elsewhere are the C-Chain only. Per listed L1 (`l1s`): key, label, chainId, status (live | retired), what runs there, `tvlUsd` (DefiLlama’s, where it lists the L1), `tx30d` with `txDays` (Ava Labs’ Metrics API; null where it does not index the L1, never zero), `rpcAnswered` and `headBlock` (our own call), `erc8004Deployed` and `cctpV2Deployed` (eth_getCode at their CREATE2 addresses: true, false checked absent, null unanswered), and `reads`, each kind of data with read true or false and a sentence. `coverage` gives the C-Chain’s share of DeFi capital and of 30-day transactions over Avalanche plus the L1s read, naming the L1s left out of each. Vaults, x402 payments and stablecoin supply are not read on any L1: quote that with any figure. Before the first read, state not_yet_read. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## canton_network

CANTON NETWORK, WHAT IS PUBLIC AND WHAT IS NOT. Canton is private by design: only the parties to a contract see it, and others do not learn it happened. What we read, six-hourly, from the Global Synchronizer Foundation’s public mirror: the Super Validators and their reward weights (`superValidators`, `votingThreshold`), the open mining round (`round`), the Canton Coin price the Super Validators vote into it (`ccPriceUsd`, a governance input, not a market trade), the issuance split (`issuance`: validators, apps, the rest), the traffic price in USD per MB and the governance votes in flight (`votes`, by kind, with the votes cast); and the DeFi capital DefiLlama counts on Canton (`defi`, its count, not ours). `visibility` lists each kind of data as read, gated (public by design, but the Super Validators’ Scan API answers only allowlisted IPs: Canton Coin holdings, validators, featured apps, transfers) or private (tokenized Treasuries, funds, repo, balances), each with a source. `products` are lending markets, a tokenized fund, a stablecoin and settlement services on Canton, each with its status and primary source; `assessed` is always false: none is scored, which is not low risk. QUOTE `cannotSee` with any figure. Before the first read, state not_yet_read, never a zero. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## network_yields

EVERY YIELD WE READ ON ONE NETWORK, BY AREA. For a network (ethereum, base, solana, bnb, polkadot, …): `yields.sections`, one per area: lending markets, AMM pools (the pool index and the vault LP positions, named apart), staking (the liquid staking tokens that live there and the chain’s own native staking if it is a proof-of-stake chain we read, shown apart, never added), savings tokens, and Morpho Midnight fixed-rate lending. Each has `state` (listed, none_here: read and nothing we read is deployed there, or not_read: the reading is missing, never a zero), `count`, `capitalUsd` with `capitalSays` (staking and savings: the outstanding supply of the tokens issued on this network, read per token; bridged copies listed, not added), `median` (the median delivered rate over 30 days in its convention, APY or APR, with how many products have that history), `holders` (addresses with $1,000 or more in the area on this network; `floor` true while the holder index is still reading history back: say "at least"), the largest products and `href`, the full list filtered to the network. The per-product figures are lending_markets, staking_yields, savings_rates, native_staking and amm_pools. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string | yes | The network, lower case, e.g. ethereum, base, solana, polkadot. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## product_holders

WHO HOLDS ONE LENDING RESERVE, LIQUID STAKING OR SAVINGS TOKEN, AND HOW THAT CHANGED. For a product id from lending_markets, staking_yields or savings_rates: `now`, the Holders cell of its row (all = every address with a balance, holders = those with $1,000 or more; floor true while our holder index is still reading its history back: say "at least" and quote historyRead; state not_read with `says`, never 0; "Not readable" where no public source lists the suppliers, as on HyperCore; JustLend on Tron counted by Tronscan), and `history`, one row a UTC day: holders, holdersMin, entered and exited (complete days only, otherwise null), the ten largest holders’ share of the supply, the median balance, and change over 7 and 30 days where both ends are complete. Addresses, not people. Counts, shares and the series are free; history.top (the ten largest addresses) needs the depositor tier. Since 2026-12-02: `whales`, the large holders ($1M, or 1% of the supply where lower, never under $100k): the headline (count, their share, the direction of the 7-day whale flow) free, the moves (deposit, withdraw, transfer in or out with the transaction; entered, exited, grew, shrank between two daily snapshots) with addresses and labels (exchange, vault, protocol, agent-linked) and the daily in/out bars paid; and `coverage`, per token from which block its holders are read and the unread gap (quote "at least" until complete).

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `area` | string | yes | lending, staking or savings. |
| `id` | string | yes | The product id, e.g. aave-v3-ethereum-usdc, spark-ethereum-usds, lido-steth. |
| `days` | number |  | Days of history, 1 to 1100 (default 365). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## asset_list

THE ASSET REGISTER: every stablecoin, wrapped and bridged coin, liquid staking, restaking and savings token we read, one contract on one network each (id <network>-<symbol>, e.g. ethereum-steth, base-usdc, solana-jitosol). Per asset: kind (stablecoin, lst, lrt, savings, wrapped, bridged, rwa, governance, native, other), parentId (what one unit is a claim on: wstETH on stETH, stETH on ETH, Binance-Peg USDC on Circle USDC) with relation, issuer, backingType, redemptionKind, verifiedSymbol (what the contract itself answered) and `latest`, the newest day of facts read: supply, pegRatio (stablecoin price against $1), discount (a $1M sale against the token’s own rate), redemptionState (open, slowed or closed from our probe), queueWaitSeconds, backingRatio, operatorCount, topOperatorShare. A null figure was not read, never zero. Facts, not a grade: no letter or score is derived. Use asset_profile for one asset’s backing, queue, operators and history.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `kind` | string |  | Only assets of this kind. |
| `chain` | string |  | Only assets on this network, e.g. ethereum, base, solana. |
| `q` | string |  | A symbol, an id or part of a name, e.g. stETH. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## asset_profile

ONE ASSET OF THE REGISTER, ITS FACTS FOR A LATER GRADE. For an id from asset_list (ethereum-steth, ethereum-susde, solana-jitosol, ethereum-usdt) or <network>:<contract>: what it is (kind, issuer, backingType), what it is a claim on (parent, parents up to the root; whatever happens to the parent happens to it), its wrappers and bridged copies (children); backing: the figure with its source and the date the issuer published it (Lido beacon balance against stETH supply, Sky surplus buffer, Ethena collateral against USDe, Tether assets against liabilities, Circle circulation), state not_read where none; redemption: the path in the issuer’s words, today’s state (open, slowed or closed from our probe, null when not read), the queue (amount, requests, waitSeconds, the liquidity for instant exits) and days {daysRead, slowed, closed, closedDays} counted from 2026-12-02; market: stablecoin price or the $1M sale discount; operators for staking tokens (operatorCount, validatorCount, topOperatorShare); incidents on record; series one row a day and rateSeries (the exchange rate against the parent, YieldTokenDay). Facts are free; days beyond 30 need export.bulk (depth.withheld). A null figure was not read, never zero; facts only, never a grade: quote them with their dates.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The asset id, e.g. ethereum-steth, or <network>:<contract>. |
| `days` | number |  | Days of history, 1 to 1100 (default 365; beyond 30 needs export.bulk). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_work_rails

EVERY RAIL WE READ, COUNTED FROM ITS OWN TABLE, IN ITS OWN UNIT: ACP jobs, Olas mech tasks, x402 payments, Tempo MPP channels, Masumi escrows, and the ERC-8004 and Solana registries (registrations and ratings, kept apart as identity rails). The units are named and never added: a job is not a payment and a channel is not either. Each rail carries chains, events, parties, its span and `scope` (counts, excludes, contracts, first and last block per chain). ON x402, QUOTE THE DATES APART: `from` is the earliest COUNTED row (quarantine excluded), `indexedFrom` the earliest row held with quarantined ones included (how far the index reaches, never the rail’s first payment), and `firstQualifyingEventAt` with `firstQualifyingEvent` {chain, txHash, logIndex, block, evidence} the earliest row carrying x402 evidence, or null with `firstQualifyingReason`; never before `protocolLaunchedAt` (2025-05-06). `events` excludes the `quarantined` rows. The tokens are `scope.includedTokens` (chain, address, symbol, path) and `scope.declaredScope`, generated from that list: not only USDC. An x402 row here is an authorised transfer read from the chain; which are shown to be x402 is the tier answer of payment_evidence. The same rails per network over 30 days: agent_rail_networks. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_rail_networks

WHICH NETWORKS EACH AGENT PAYMENT AND WORK RAIL RUNS ON, WITH ITS LAST 30 DAYS: x402, Olas Mech, Virtuals ACP, Masumi, Tempo MPP and the ERC-8004 registries, one cell per rail and network with events in the rail’s own unit (x402 stablecoin transfers, paid requests, jobs, escrows, channels, registrations), dollars and distinct parties. An x402 event is a stablecoin transfer counted on x402 rails, catalogue candidates included: QUOTE `evidenceTiers` (confirmed_protocol, inferred_facilitator, candidate_catalogue, unknown) before the total, and never call it agent activity. THREE STATES: `read` (traffic in the window), `quiet` (read, a measured zero) and `not_read` (we know the rail runs there, from a deployment we checked or sellers listing it in the x402 catalogue, and do not read it: figures null with `why`, never 0). Units are never added across rails; dollars appear only on rails that settle in a priced token, null with the reason elsewhere. A network in no cell for a rail was not asked. `rail` and `chain` filter the cells; `rails`, `chains` and `coverage` describe the whole matrix. The stage ladder per rail (registered to repeated) is on /lifecycle; the lifetime counts per rail are agent_work_rails. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `rail` | string |  | One rail: x402, mech, acp, masumi, mpp or erc8004. |
| `chain` | string |  | One network, e.g. base, gnosis, solana, xrpl. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_rail_daily

EACH AGENT PAYMENT AND WORK RAIL ON EACH NETWORK, DAY BY DAY OVER 90 DAYS: x402, Olas Mech, Virtuals ACP, Masumi, Tempo MPP and the ERC-8004 registries, one series per rail and network with events a day in the rail’s own unit, the network’s share of the rail, its last event, and `silences`: networks that stopped against their own habit (an event nearly every day and none for a day, or on half their days and none for three), and `falls`: series that kept moving but fell under a tenth of their habit for three days or more. QUOTE A SILENCE AS A STOPPED SERIES AND A FALL AS A FALLEN SERIES, NOT A STOPPED MARKET: either may be the market, one large payer, the contract or our reader. x402 is counted as the network pages count it (distinct transactions a day, ending the day before); on OP Mainnet, X Layer and BNB Chain only rows shown to be x402 are stored since 19 Nov 2026 and `counted` is the reader’s own count. Units are never added across rails. The 30-day matrix is agent_rail_networks. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `rail` | string |  | One rail: x402, mech, acp, masumi, mpp or erc8004. |
| `chain` | string |  | One network, e.g. base, gnosis, optimism. |
| `days` | number |  | Days back from the newest, 1 to 90 (default 90). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## payment_evidence

BEFORE YOU QUOTE ANY FIGURE FOR AGENT COMMERCE, ask which of three it is. Every payment shown to be one, x402 and ACP, is split into three figures that NEST and are never added up (x402 counts only the `protocol`, `route` and `facilitator` tiers below; the authorised transfers with nothing to show they were x402 are in `notShownToBeX402`, never in the figures): `settled` (paid on-chain), of that `serviceLinked` (paid to a payee that lists a paid service, or an ACP job), of that `deliveryEvidenced` (a recorded outcome: an ACP job completed). x402 records the payment and never the delivery, so its payments are counted in `deliveryUnevidenceable`: $0 delivered there is what the rail allows, not a failure of the seller. Beside it, `tiers` splits x402 payments by what can be shown about the payment itself: to a listed route, through a facilitator, or only an authorised transfer. Free, because it is an aggregate; the same split for one address is on agent_business.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## evidence_for

Everything we hold about one subject, as edges, each carrying where it came from. Use it when you need to explain a decision rather than just make one, or to see what is MISSING before you act. Every edge has `source`, `observedAt` (when the world was in that state), `asOf` (when we read it — a fresh read of a stale fact is not a fresh fact), a `confidence` that names what it is confident IN, its own `coverage`, and the `method` that established it. Edges come in three kinds and are NEVER summed: `declared` is the subject speaking about itself, `observed` is our reading, `derived` is arithmetic over the others. Adding them together rebuilds the reputation score this replaces. It infers NO identity: a shared host or funder is reported as exactly that, because being the same party is a conclusion no join supports. `lookedForAndMissing` lists what we searched for and did not find, so a thin subject never reads as a complete picture. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `subject` | string | yes | An address, or the http(s) URL of an endpoint. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## evaluate_action

Call this when you are about to DO something and need one answer you can act on: pay an address, connect to an MCP server, call a tool, or put capital into a vault. The answer depends on the AMOUNT, the ACTION, the POLICY you name and how much we actually read — so the same address can be `allow` for $5 and `abstain` for $5,000. Four decisions. `allow` means nothing we could check objects, up to `maxAmountUsd`, and is NOT a statement that the action is safe: nothing here sees what it is for or what you agreed. `review` means something we READ does not match, and `reasons` names which rule. `abstain` means we did not read enough to have an opinion — our gap, never approval. `unsupported` means the policy has no rule for this action, and inventing one would be worse than declining. A policy judges the risk LEVEL as well as whether it could be read: conservative will not allocate into a band worse than moderate, nor where control is `thin`, and returns `review` for that rather than `abstain`. A failed rule carries `detail` (`observed`, `accepted`, `failedCondition`); read it, and `rules`, before suspecting an error. Every rule id in `reasons` is published in full at the policies tool, including to the party being evaluated. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `action` | string | yes | What you are about to do. |
| `subject` | string | yes | What you are about to do it to: an address to pay, an endpoint URL to connect to, or a vault slug. |
| `amountUsd` | number |  | What you are about to commit, in US dollars. Leave it out and the amount rules report that they did not run, rather than passing. |
| `chain` | string |  | The chain the action settles on, e.g. base, polygon, solana. |
| `resource` | string |  | The http(s) endpoint being bought or connected to, where that differs from `subject`. This is what reaches the seller’s own catalogue entry, carrying their price and their payee. |
| `policy` | string |  | A policy version or slug. Defaults to conservative-v1. An unknown name is REFUSED rather than silently replaced with the default. |
| `requiredChecks` | array |  | Rule ids YOU will not act without, e.g. ["quoted-payee-matches-proposal","live-price-matches-proposal"]. The policy is OUR view of what matters; this is yours. Any one of them that does not reach a verdict — because we could not read it, or because it never applied to what you sent — turns the answer into ABSTAIN instead of ALLOW. It can only ever make the answer more conservative: a required check that passes changes nothing, and a real objection stays a REVIEW rather than being buried as an abstain. An id we do not hold is NAMED in `required.unknownIds` rather than ignored, because a caller whose requirement was never looked at must not read `allow` as it having been met. `list_policies` has every id. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## evaluate_vault_decision

Call this before an agent moves capital into or out of a vault, with the decision it is about to make: the vault, the amount, the MANDATE it must stay inside and the CLAIMS the decision rests on. It is judged against our stored due-diligence snapshot of that vault, deterministically and without a model, and comes back with a `verdict`: `supported`, `conditional`, `human_review_required`, `insufficient_evidence` (the snapshot is older than your mandate accepts, or a claim states as known what the snapshot records as unread), `not_approved` (a mandate limit is broken or a claim is contradicted) or `out_of_coverage` (we hold no snapshot, nothing charged). Every finding cites the snapshot field it rests on as `dd:<digest>#<json pointer>`, so it can be checked and cannot be invented, and `requiredNextSteps` says what would change the verdict. A claim the snapshot contradicts is told the DIRECTION of its error, never the true figure: the figures are in the due-diligence report. PAID: $2 a judgement over x402, or inside a plan that reads due diligence. FREE with `dryRun: true` (can it be judged, how old is our snapshot, what would be checked; no verdict) and FREE in full on the two public sample vaults, ethereum-sentora-rlusd-main-6dc58a and ethereum-1337-usdc-94643e. A `supported` verdict means the decision is consistent with our evidence and its own mandate. It is not advice and not a guarantee about the vault. Keep the `digest`: anybody can confirm at /v1/reports/{digest} that we issued that judgement unchanged.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vault` | string | yes | The vault slug, or an address we can resolve to one. `list_vaults` or `find_vaults` find a slug. |
| `action` | string |  | What the decision does. Default allocate. |
| `amountUsd` | number | yes | The amount the decision moves, in US dollars. |
| `mandate` | object |  | The limits the decision must stay inside. Each is optional and a limit left out is not checked: `maxPositionUsd`, `maxShareOfVault` (0..1 of the vault’s capital), `maxShareOfWithdrawable` (0..1 of what the vault declares withdrawable now), `allowedChains` (list), `maxDimensionLevel` (the worst of low, moderate, elevated, high, severe that any of the six risk dimensions may read), `humanApprovalAboveUsd`, `maxEvidenceAgeHours` (default 48). |
| `claims` | array |  | What the decision assumes, at most 20, each `{ field, value }` where `field` is a JSON pointer into the due-diligence document, e.g. /capital/withdrawableUsd, /capital/totalUsd, /subject/chain or /dimensions/0/level. |
| `rationale` | string |  | Free text, carried with the decision and not read. |
| `dryRun` | boolean |  | True for the free preview: whether we can judge it and what would be checked, without a verdict. |
| `pass` | string |  | A decision pass from this vault’s due-diligence report (its X-ASPERN-Decision-Pass header): 24 hours of judgements on that vault without paying again. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## simulate_withdrawal

TRY ONE WITHDRAWAL FROM A VAULT, A LENDING MARKET OR A POOL BEFORE YOU MAKE IT. A vault: its own withdraw(amount, holder, holder) by eth_call at the head block, as the holder you name or, if you name none, as its largest depositor: the contract executes and nothing is signed, sent or spent. A lending market (`kind: lending`, `id` from lending_markets): the venue’s own withdraw or redeem (Aave V3 and its forks, Compound V3, Morpho Blue and Lista, Compound V2, Venus and Benqi) as the largest supplier we index or the address you name. A pool (`kind: amm`, `id` from amm_pools): removing the largest indexed position, or the named owner’s, through its own position manager (Uniswap V3, PancakeSwap V3, Aerodrome Slipstream, Uniswap V4). Every list and detail answer carries `withdrawalSimulation: { offered, why }`: where offered is false nothing runs and nothing is charged. A failed size is searched DOWN for the largest that passes (`largestPassedUsd`), never above the size asked; `revertClass` uses the exit simulation’s classes. Says whether it would have gone through, the revert reason where it would not (e.g. NotEnoughLiquidity, TransferReverted past a V2 vault’s idle balance), the block, and what the holder’s position was worth; a size over what the holder owns is tried at their position and said so. It does NOT show a later block, or what happens once somebody else takes the same free money. Morpho vaults for now; anything else answers `simulated: false` and is not charged. FREE up to $1,000; over it PAID, $2 a simulation over x402, or free with a decision pass from this vault’s due-diligence report. A returned call is not an executed withdrawal, and from a contract holder it does not show its users can exit. A Morpho V2 vault answers maxWithdraw with 0 by design: never read that as “cannot withdraw”.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vault` | string |  | The vault slug, or an address we can resolve to one. `list_vaults` or `find_vaults` find a slug. Leave it out for a lending market or a pool. |
| `kind` | string |  | What to withdraw from: vault (the default), lending (a supply position in a lending market) or amm (a liquidity position in a pool). |
| `id` | string |  | With kind lending or amm: the id from lending_markets or amm_pools, e.g. aave-v3-ethereum-usdc. |
| `amountUsd` | number | yes | How much to withdraw, in US dollars. Up to 1000 is free. |
| `holder` | string |  | The address to withdraw as. Leave it out to try as the vault’s largest depositor. |
| `pass` | string |  | A decision pass from this vault’s due-diligence report (its X-ASPERN-Decision-Pass header): simulations over $1,000 on that vault without paying again. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## test_purchase

WALK THE WHOLE PURCHASE OF AN x402 ENDPOINT WITHOUT PAYING, in the order a buyer actually asks the questions, stopping at the first one that objects. All five are asked in one pass and in that order, so the walk stops where a buyer would stop. Five steps: is the endpoint there, what does it charge RIGHT NOW, does the seller’s own catalogue entry agree with what it just said, does the record say anything against paying that payee under a published policy, and — the step that only exists because this is a rehearsal — is the price still the one the decision was made on, re-read a moment later. A quote that moved between the decision and the signature would authorise something nobody decided on. THE VERDICT HAS THREE STATES AND cannot-tell IS NOT would-proceed: an unanswered question is never rounded up to a passed one. `quotedRaw` is what the endpoint said, in the asset’s smallest unit, and `quotedUsd` is NULL unless the catalogue carries both halves of the same token’s pair to scale it — nothing in a payment-requirements document names the decimals, and a figure scaled by a guessed exponent is a hundred-fold error waiting to be quoted. We knock only on endpoints already in the x402 catalogue we read, at most one live handshake a minute per resource, because we knock only on what the catalogue already lists: a URL named in a request is not by itself a reason to send traffic to somebody else’s host. Nothing is signed and nothing is spent. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `resource` | string | yes | The http(s) endpoint to rehearse buying. It must be one the x402 catalogue already holds; `list_x402_endpoints` finds it. |
| `policy` | string |  | A policy version or slug to decide under. Defaults to conservative-v1. |
| `fill` | object |  | Values for the slots the SELLER’s own catalogue URL declares, e.g. `{"doi": "10.1000/xyz"}` for a resource listed as `…?doi={doi}`. A SMALL PART of the catalogue is templates rather than plain addresses — `askedWithUnfilled` on the answer names the slots for the endpoint in front of you — and without this we knock with `{doi}` where a value belongs and answer a question nobody asked. ONLY declared slots are accepted: a name the template does not contain is REFUSED rather than ignored, because a parameter silently dropped would let you read the answer as being about the call you meant to make. Values are percent-encoded and the filled URL is verified to reach the same origin and path shape as the catalogue entry, so a value can never choose the host — not even a slot the seller put in their own hostname. A filled rehearsal is ALWAYS a live knock, so inside the one-a-minute cooldown it answers 429 rather than serving back the reading of the unfilled question; and it is NOT written to the endpoint history, because two different questions in one run series would look like a price that moved. |

Annotations: `destructiveHint: false`, `idempotentHint: false`, `openWorldHint: true`, `readOnlyHint: false`

## knock_on_endpoint

KNOCK ON AN x402 ENDPOINT AND GET WHAT IT SERVED. `test_purchase` beside this walks a buy WITHOUT paying and stops at the quote; its own caveat has always said that only paying and reading the answer establishes what arrives, “which is the half that needs your own wallet”. This is that half, and it is the same capability the web and the plugin have. WITHOUT `payment` it reads the terms: `accepts` carries EVERY set of terms the seller published and `signable` the ones an EIP-3009 wallet can meet, and WHICH ONE TO PAY ON IS YOURS TO CHOOSE. WITH `payment` we forward the authorisation YOU signed and hand back what the seller served. WE NEVER HOLD YOUR KEY. A SERVED ANSWER MEANS THE SELLER ACCEPTED IT, NOT THAT MONEY SETTLED. A 402 on a knock that CARRIED a payment is reported as `rejected`, not as a fresh quote, and IT DOES NOT ESTABLISH THAT NOTHING WAS SPENT. `settlementState` and `authorizationState` are the fields to read: a presented authorisation stays usable until it expires or its nonce is spent, so signing again with a fresh nonce can be a SECOND payment. We knock only on endpoints already in the x402 catalogue we read, at most one UNPAID handshake a minute per endpoint shared by everybody, and never on our own host: what we sell has one set of terms and one door. The seller’s answer is yours and is not stored. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `resource` | string | yes | The http(s) endpoint to knock on. It must be one the x402 catalogue already holds; `list_x402_endpoints` finds it. A URL with no scheme is accepted and resolved against the catalogue, so `example.com/api/x` works. A payee ADDRESS (EVM 0x… or Solana) is accepted too: nothing is knocked, and `endpoints` lists what that payee sells (catalogued with it as payTo, or declared by its registered identity), each with `knockable`; knock again with one of their `resource` values. |
| `payment` | string |  | A finished x402 `exact` payment, base64, as YOUR wallet produced it. Sent to the seller under both `X-PAYMENT` and `PAYMENT-SIGNATURE`, because v1 and v2 sellers read different names. A v2 seller matches on the `accepted` field, which must echo the entry of `accepts` you chose VERBATIM — omit it and the answer is “No matching payment requirements”, which reads like a refusal and is an envelope fault. Omit `payment` entirely to read the terms first. WE NEVER HOLD YOUR KEY and this path cannot: it takes a finished authorisation and carries it, because a seller’s host sends no CORS headers and that failure is indistinguishable from the endpoint being down. |
| `asset` | string |  | The token contract the payment authorisation is against (the offer’s `asset`). With it, the token’s own `authorizationState(from, nonce)` is read BEFORE the authorisation is handed over, and an already-used one is refused as a replay (409 `authorization_already_used`). The same read is made after the seller answers whether or not this is sent, from the offer when the seller published one. |
| `fill` | object |  | Values for slots the SELLER’s own catalogue URL declares, e.g. `{"doi": "10.1000/xyz"}`. Only declared slots are accepted; a name the template does not contain is REFUSED rather than ignored. Values are percent-encoded and the filled URL is verified to reach the same origin and path shape as the catalogue entry, so a value can never choose the host. |
| `query` | object |  | Query parameters to add to the catalogue address, e.g. `{"txid": "4a5e…"}` for an endpoint whose 402 document declares `?txid=`. `inputs` on the unpaid answer names what the SELLER declares; a seller may need one it does not declare, so undeclared names are accepted too. The origin and path stay the catalogue’s and are verified unchanged, a parameter already in the catalogue address is never replaced, values are bounded and refused rather than trimmed, at most ten. Send the SAME values with the paid knock: paying for a call without its input usually buys an error. |
| `send` | object |  | A JSON body, for the many x402 endpoints that take POST rather than GET. |
| `describe` | boolean |  | True to include `blocks`, the answer read as a person reads it: tiles, tables, pairs and charts where the shape allows one. Always read as a STRANGER’s payload — no unit is added, no tone inferred, and nothing drawn that would claim their numbers are parts of one whole. |

Annotations: `destructiveHint: false`, `idempotentHint: false`, `openWorldHint: true`, `readOnlyHint: false`

## endpoint_disagreements

WHICH ENDPOINTS CONTRADICT THEIR OWN LISTING: they ask to be paid at an address the catalogue entry they published does not name. The contradiction appears only when the live handshake and the published listing are held together: either half on its own looks ordinary, since a reachable endpoint and a stated payee are each unremarkable alone. A disagreement is between two statements by the SAME party, so it is theirs to explain and never ours to resolve, and it is NOT evidence of fraud: a seller may have moved their payee and not relisted. Measured only over endpoints we have knocked on, which is our reach and not the catalogue; `comparable` is the denominator, because an endpoint that names no payee cannot disagree and is counted neither way. THE COUNTS ARE FREE AND THE LIST IS NOT: `items` comes back NULL without a plan rather than empty, since an empty list would say we found none. Any SINGLE endpoint is free — `test_purchase` and `list_x402_endpoints` both carry its own reading — because that one is reproducible in two requests and because withholding something that can cost a buyer money is not a thing we do.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `limit` | number |  | Rows once a plan is held. Default 50, capped at 200. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## solana_payment_context

WHAT A WALLET NEEDS TO PAY AN x402 ENDPOINT ON SOLANA. The `exact` scheme on Solana has the buyer build a version-0 transaction (SetComputeUnitLimit, SetComputeUnitPrice, TransferChecked from their associated token account to the seller’s, then a Memo with `extra.memo` or a random 16-byte nonce), with the seller’s `extra.feePayer` as fee payer, sign it as the token authority and hand it over partially signed in `knock_on_endpoint` as `payment` (base64 JSON with `accepted` and `payload.transaction`). This returns what that needs: a recent blockhash, the token’s decimals and program, and whether the payer’s and the payee’s token accounts exist with their balances. Read-only: nothing is built, signed or sent, and we never hold a key. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `mint` | string | yes | The base58 token mint the endpoint asks for (the leg’s `asset`). |
| `network` | string |  | solana (default), solana-devnet, or their CAIP-2 ids. |
| `payer` | string |  | The buyer’s wallet, to read its token balance. |
| `payTo` | string |  | The seller’s address, to read whether its token account exists. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_equity

WHAT A DRIFT VAULT IS WORTH NOW, OR "NOT READ" WITH THE REASON. Equity from the spot positions in the vault’s own Drift user account, published ONLY where the drift-vaults program’s own share price agrees within 2%: every withdrawal request records the value the program gave its shares, and value over shares times the vault’s total shares is the program’s equity. `state` is `read` with `equityUsd`, `method` and `check` (programEquityUsd, differs, requestAt), or `not-read` with `equityUsd` null and `reason`: open perpetual positions, a borrow, an unpriced token, no withdrawal request on record, or a disagreement. Never zero for not read. `netDepositsUsd` beside it is what depositors put in, a different figure that is never added. Other venues answer `applies: false`. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault slug, e.g. drift-gauntlet-hjlp-usdc-cohd9j. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## x402_largest_payments

x402 PAYMENTS BY NETWORK, AND THE LARGEST. Over the last 24 hours (default) or 7 days: per network the payments, the dollars, the median and the largest payment, distinct payers and payees, and the newest payment we hold there (our reader’s lag as much as the network’s quiet); and the 50 largest payments in dollars across every network, with payer, payee, time and transaction. Only payments shown to be x402 (a decoded x402 payload, or a payee listed in the x402 catalogue), so a floor. Dollars are summed over dollar stablecoins only: payments in other currencies (Celo carries Argentine pesos and Brazilian reais) are counted, never priced and never ranked. Two measured flags per network, never verdicts: `circular` where most payments run round a loop among a few addresses (value may be recycled, not demand) and `micro-flood` where a network carries a large share of the payments and almost none of the dollars; who controls the addresses is not read. With `chain`, that network’s row and its own 50 largest. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | 24h (default) or 7d. |
| `chain` | string |  | One network, e.g. base, polygon, monad, solana, celo. |
| `limit` | number |  | Largest payments returned, 1 to 50 (default 50). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## x402_sweep

HOW THE x402 CATALOGUE ANSWERS, AS A WHOLE. We knock a few catalogued endpoints a minute all day with the unpaid first half of the x402 handshake (the same knock `test_purchase` rehearses, never a payment): endpoints somebody has paid first, then priced ones, one knock per host per minute, robots.txt honoured. This returns the summary: how many endpoints answered as a server, did not, or quoted a different price from their own listing at their last knock; how much of the catalogue was knocked in the last 24 hours and ever, and how many days one pass takes at the pace; what the last run did; and one row a day for thirty days. Alive means a server answered (402, 405, 401/403 or 200), not that it delivers. Before the first run `ran` is false and the figures are null, never zero. Each endpoint’s own last knock is `lastSweep` on its row in `list_x402_endpoints`. FREE.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## x402_catalogues

WHICH x402 CATALOGUES WE READ, AND HOW MUCH THEY SHARE. Our x402 catalogue is the union of every public x402 discovery catalogue we can read without a key or an account: Coinbase’s discovery service, Circle’s agent marketplace, the PayAI, Dexter and GoPlausible facilitators, Binance’s B402 bazaar, nohumans.directory, PayAPI Market, the listings sellers registered with 402 Index, and the open x402 bazaar. Every resource records which of them list it. This returns the last read as a whole: per catalogue how many resources it listed, how many only it lists, how many Coinbase’s also lists, whether it answered and was read to its end, and why not; every pair of catalogues that answered with how many resources both list (a measured 0 included); how many distinct resources in all and how many two or more catalogues list. A catalogue that did not answer is null with its reason, never 0; before the first run `ran` is false. A resource in several catalogues is one listing, and a listing is the seller’s claim, not evidence that the endpoint answers (`x402_sweep` knocks on them). Copies of Coinbase’s feed inside other catalogues are not counted as listings. Each endpoint’s own catalogues are `listedBy` on its row in `list_x402_endpoints`. FREE.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## list_x402_endpoints

WHICH ENDPOINTS A PAYEE SELLS, or which ones match some text. The sharpest check a payment can get is the endpoint being bought, and until this a caller had to know its URL by heart. Nearly every catalogued resource names a payee, and the catalogue holds tens of thousands of them. Every field is the SELLER’s own catalogue entry and never our reading of it, and a listing is not evidence that the endpoint answers — `test_purchase` knocks on it. `priceUsd` is their published price and `priceRaw` is the figure in the asset’s own base units; the two are different claims. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `payee` | string |  | An address, to list what it sells. |
| `q` | string |  | Part of a URL, matched case-insensitively. |
| `limit` | number |  | Default 20, capped at 100. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## list_policies

The policies evaluate_action can be run under, in full: every rule, its id and the sentence it checks. Published deliberately, including to the agents being evaluated — a rule nobody can read is a rule nobody can correct. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## api_quality

How our own API tester last found this API: when it ran, how many of the published operations it asked, how many of its checks passed, how many regressions (checks that passed before and fail now), and the trend over recent runs. The tester asks every operation every six hours with a real subject and wrongly on purpose (missing and out-of-range parameters, unknown subjects, wrong methods, no key, a revoked key) and holds every check to a ratchet. Free. It names no failing check; a check it could not ask is never counted as passing.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `runs` | number |  | How many recent runs the trend carries, 1 to 60 (default 30). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## plugin_info

Which version of ASPERN is answering, each part under its own name: the public ChatGPT plugin version with when it was first served and its package id, how many tools were approved with it and how many more are served awaiting approval, the MCP server version, a hash of the tool list each surface serves now (it changes when, and only when, a tool, description or schema changes), the deployed backend build (which moves with every deploy and is never a plugin version), and the version of each method (risk score, assessment document, rating, collateral, exit simulator, depositors, alert rules). Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## alert_rules

Every alert rule a vault position or watch can be, said exactly: its wording with the proposed threshold (e.g. "Reported liquidity falls below my position", "Share price falls 5% from its peak over our record", "An exact match appears among addresses we screen"), the metric and its denominator, the source, how old an input may be before the rule stops counting it, how long a price or rate crossing must hold, the cooling period, whether it is an economic alert or a data-quality notice, and what it does when data is missing. Free. Rules fire on a crossing, once per crossing with an event id, never on an input past its age limit; delivery is at least once, not exactly once. Setting a rule needs an account (PUT /v1/watches) and, except for the free data-quality notices (stale, freshness), a plan. Includes "My position value falls X% from its peak", adjusted for your own deposits and withdrawals by a time-weighted index, and rating_change, "The ASPERN rating is downgraded" (threshold -1; -2 any change; 0 to 8 below a letter; plus 100 in magnitude to include methodology-only changes, which are off by default), its `modes` saying how each is set; the reason for each change is in vault_rating_history.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `kind` | string |  | One rule kind, e.g. liquidity, simulation, keys. Leave out for all. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## counterparty_check

Before paying or hiring an agent: what the chain records about that address. `byNetwork` splits it network by network: x402 payments received (and their dollars, stablecoins at face value), ACP jobs and paid dollars, Olas tasks and registrations, per chain and never added across rails, because one address can settle on several networks at once. Independent payers (counterparties that paid it and were never paid back), the ones it does pay back, how concentrated its custom is, WHETHER THOSE INDEPENDENT PAYERS ARE INDEPENDENT OF EACH OTHER under `independence`, WHAT IT ITSELF RESTS ON under `restsOn` (how many parties it pays and how much of its spending goes to the largest of them), how its ACP jobs ended, whether its advertised service answers, and when it was last paid. Free. Three limits to repeat whenever quoting it: independent means no payment BACK on the rails we read, NOT proof the payers are different parties, since one owner can fund many addresses that never pay each other; an all-time record says nothing about whether the agent still works — 44% of agents ever paid had not been paid in 90 days, measured on 29 September 2026; and `restsOn` counts every party this address has PAID rather than purchases from identified sellers, so a recipient there has not been shown to supply anything, and `restsOn.suppliers` of zero means it has paid nobody on a rail we read, never that it depends on nobody. Takes an EVM address, a Cardano payment address (addr1…) or a Solana address.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The address you are about to pay or hire. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_sanctions_screening

One vault against the OFAC SDN list: its contract roles and its direct holders where the holder list is complete, exact address matches only, with the list version and whether it is current. Paid ($0.01). States: EXACT_LISTED_ADDRESS_MATCH (a match of an identifier, for review, not a finding about who controls it), NO_EXACT_MATCH (bounded: the list is not exhaustive, so this never means no sanctioned party), UNKNOWN (an incomplete holder list or a stale list). Never describe a result as clean, compliant or safe. Quote `says` and `limits`. `levels` says the two apart: `direct` (the holders and roles matched) and `beneficialOwners` (never screened); on a Hyperliquid child strategy the one direct holder is the parent vault, so screening it is not screening its depositors.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | Vault slug or contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## vault_due_diligence

The due-diligence report on one vault, cut to what an agent acts on (also simulationEvidence, liquidityLineage, notLentCoverage, unassessedCollateral, depositorsOverview, crossCheck): overallAssessment (published, conditional or withheld; publishedBand is null when withheld and partialBand is never the verdict), findings above the band, each risk dimension, capital (allocationState: an undated idle figure makes no deployed amount) and withdrawal bounds, crowding (a model score 0..1, never a share of capital, beside the observed allocation share), holderPipelines, metricStatus (each input current, indicative, stale, unavailable or not-read, with its times and expiry), completeness, warnings and agentRules. Follow agentRules when you answer: they say what must be quoted and what must not be said. `venueRelationship` (Hyperliquid only): vaultType protocol-child-strategy or protocol-parent, the parent, the parent’s direct share, underlyingHolderConcentration (unknown: a child’s direct concentration is not its depositors’), the route in and lock-up, and the commission the venue publishes. `returnMethod`: where the return comes from (share price, or the venue’s account value and profit), period, flow and fee treatment; status range or not_established is quoted as such, never as one figure. A metricStatus with valuePresent false is not read, whatever its times. PAID ($5 over x402, or inside a plan with due diligence). The digest names the whole issued document; verify it at /v1/reports/{digest}. materialLimits.simulationRecord carries each simulated try as raw assets, token decimals, price source, block hash and exact calldata, so it can be replayed; a highest passing size is never the exact maximum. A zero-amount call is never a limit (withdrawalBounds). On Morpho V2, forceDeallocate returns penalty SHARES burned and pays nobody: only the withdraw after it pays (exitSimulation.forceDeallocate). control.ownerControl says when owner control is not established; a curator’s Safe is never the owner’s. Say `lead` first.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | Vault slug or contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## vault_drift

What changed on one vault, day by day, between the stored daily due-diligence reports: the overall assessment (including when it became withheld or published again), each risk dimension, the withdrawable share, capital, control roles and the timelock, and the tested withdrawal. Paid ($0.01). A change can be the vault, what we could read, or our model; days with no stored report are listed under `gaps` and not compared. Quote `limits` with it.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | Vault slug or contract address. |
| `days` | number |  | Window, 2 to 90 days. Default 30. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## counterparty_evidence

Before trading with an agent or service: what the records actually say about it, in one answer. Identity links with their strength (declared by the agent, observed by us, or corroborated by a second party), settled payment history with first and last payment, active months and long silences, counterparties with top-1 and top-3 share, Herfindahl and repeat ratio, each catalogued service with its price, how often it was paid at that price and whether delivery can be observed at all, what we cannot see, and whether there is enough history to conclude. Paid ($0.01). Settled payments, distinct counterparties and delivery evidence are SEPARATE figures and never a score: much measured agent-payment volume is self-dealing, wash or tests, and a payment does not show a service was delivered. Read `sufficiency` and `warnings` before any figure, and quote `guard` with them.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The agent or service address you are about to trade with. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## vault_check

Before putting capital into a vault: what the record shows about it. The headline is what a holder ACTUALLY EARNED set against the advertised rate, with the risk band, the components that apply, who runs it, and `keys`: who can move the money. Read `keys.actsAlone` before any return figure, because a strategy can be excellent and one private key away from being emptied; across what we read on 6 October 2026, a single key controlled $1.26bn and 47 of 249 multisigs required one signature; `keys` gives today’s reading. Free. Read `earned.comparability` AND `earned.representativeness` before quoting the ratio: the first says whether a realised rate can be compared with the advertised one at all, the second whether the result is worth planning around rather than one day that moved, and `cannotSee` lists everything we could not establish for this vault rather than leaving it as an absence you have to notice. `changedHands` carries whether those keys have been MOVING, which is the due-diligence question `keys` cannot answer — read its `watchedSince`, because a count of zero means nothing moved since we started watching and not that the vault has never changed hands. Rates are decimal fractions: 0.0432 is 4.32% a year. SAY `summaryLead` FIRST where present: a withheld assessment leads, a rating letter is not a conclusion while it is withheld, and a score or band is never quoted alone (dueDiligence.summary).

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault’s slug, or an address we can resolve to one. Call list_vaults first if you have only a name. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## find_vaults

Find a vault by what it has DONE rather than what it is called. Free. The filter worth knowing is `earned`: `short` returns the vaults where a holder earned LESS than the venue advertises — how many there are is in the answer, never here — and `beating` the ones where they earned more. It matches on the same verdict vault_check leads with, `delivery.verdict`, over a comparable period (each row carries it as `earnedVerdict` with its days and basis); never on the ratio to today’s quote, which is context. It matches only vaults with such a verdict, which is a SMALL part of the open vaults and the exact share is in `vaults_earned`, not in this sentence; a venue that quotes nothing or a share price that never moves is excluded rather than counted as in-line, so a short list here means few comparable and not few that performed. Call vault_check on a slug for the full answer.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `earned` | string |  | in-line, beating or short: the verdict over a comparable period, the same one vault_check gives as delivery.verdict; each row carries it as earnedVerdict. |
| `maxRisk` | number |  | Ceiling on the published risk score in the stored due-diligence report, AND on the final band: a vault within the score whose final band (after the credit-chain overlay) or highest known finding reads worse than the band of the ceiling is EXCLUDED and listed in the warning `max_risk_reads_final_band`. Withheld, unavailable and report-less vaults are EXCLUDED, which is not the same as scoring well, and the counts are on the answer rather than here. A vault whose report result is not usable for a current decision (dueDiligence.assessment.usableForCurrentDecision false) is EXCLUDED too and listed in `not_usable_never_passes_a_ceiling`: its score is a historical computation, not a clearance. Each row shows `screenEvidence.riskLayers` (base model, credit overlay, final band, highest known finding) and `screenEvidence.publishedRisk`. |
| `maxModelScore` | number |  | Ceiling on the base model score ONLY. Does not read the credit overlay, the final band or any finding: a row can carry a severe final band. Use maxRisk or maxFinalBand to screen for low risk. |
| `maxFinalBand` | string |  | Ceiling on the final band, after the credit-chain overlay. A vault with no published band is excluded. |
| `minOwnShare` | number |  | Floor on the share of the vault its leader holds, 0 to 1. Readable on Hyperliquid and Drift only, so a floor on it excludes every other venue, where it is ABSENT and not zero. How many that is today is in the answer. Evidence of alignment, never proof: the holder can be a treasury or a custodian. |
| `chain` | string |  | e.g. base, solana, hyperliquid. |
| `platform` | string |  | A platform id or its display name, e.g. morpho or Hyperliquid. |
| `agentManaged` | boolean |  | Only vaults whose venue DECLARES autonomous agents run them: a platform built for it, one in DefiLlama’s AI Agents category, or a hand-checked operator declaration. A claim, not verified. Execution timing alone does not qualify. |
| `automatedExecution` | boolean |  | Software at work in execution, declared or inferred from reallocation timing. Not evidence that an AI decides. |
| `minTvl` | number |  | Floor on stated size, in US dollars. |
| `asset` | string |  | The underlying token symbol as read, e.g. USDC. Vaults whose asset was never read are excluded and counted in warnings, never treated as matching. |
| `operator` | string |  | The operator or curator slug, as operator_check takes it. |
| `flag` | string |  | book_value_not_shown_recoverable or no_withdrawable_liquidity: only vaults carrying that critical flag. |
| `maxAgeHours` | number |  | Only vaults whose size was read within this many hours. |
| `allDimensionsRead` | string |  | Send `true` for the strict filter: no known severe finding AND every dimension read. noSevere=true alone is "no known severe" (severeCheck.label no_known_severe) and keeps vaults with dimensions we did not read. |
| `includeUnknown` | string |  | With noSevere=true, send `true` to also get vaults whose severe check could not be completed, each marked `severeCheck.state: unknown`. |
| `noSevere` | string |  | Send `true` to get only vaults whose severe check PASSES: their due-diligence headline was read and nothing in it is severe (each row carries `severeCheck`: pass \| fail \| unknown; a vault with no headline is unknown and left out unless includeUnknown=true). `maxRisk` alone does not: it is the weighted model result. Applied to up to the 3,000 largest matches; `meta.pagination.rowFilterScope.complete` says whether every candidate was examined, and where it is false `total` counts matches among the examined only. |
| `maxReportAgeHours` | number |  | Only vaults whose due-diligence report is at most this old. A vault with no report does not pass. |
| `decisionStatus` | string |  | The due-diligence decision status. |
| `minDepositCapacityUsd` | number |  | Only vaults whose contract would accept at least this many dollars at the last reading, for an address with no special standing. Not a promise the transaction goes through. |
| `depositsOpen` | boolean |  | true: only vaults taking deposits now, as read; false: only those closed to deposits. Unread deposit states are excluded and counted. |
| `maxTop1Share` | number |  | Ceiling on the largest address’s share of the holders we read, 0 to 1 (capital quality, vaults of $1M or more). A vault not read is left out and counted in the warning `lens_filters`, never as failing. An address is not an owner. |
| `minRetention30` | number |  | Floor on the share of arriving capital whose address was still in after 30 days, 0 to 1 (capital quality). Not read: left out and counted apart. |
| `noImpairedBook` | boolean |  | true: leave out vaults marked as book value in markets Morpho flags RED (50% or more of the allocation). A vault whose allocation was not read is unknown, not clean. |
| `noCollateralBreak` | boolean |  | true: leave out vaults whose material tokenized-stock or stablecoin collateral breaks from its reference on a live reading. With the exchange closed the reading is unknown, not holding. |
| `minHoldersToEmpty` | number |  | Floor on how many of the largest holders we read must leave first before today’s instant exit is empty (exit window; a scenario, not a forecast). A queue exit has no instant exit and is unknown. |
| `minDelivery` | number |  | Floor on realised over advertised (e.g. 0.8), read only where the comparison is comparable; every other vault is unknown. |
| `largestHolderIdentified` | boolean |  | true: only vaults whose largest holder read is named by a source (known infrastructure such as a confidential wrapper, an operator address book, our vault index, an explorer tag). An address nobody names fails; a vault with no holder book is unknown and counted apart. |
| `maxUnidentifiedHolderShare` | number |  | Ceiling, 0 to 1, on the largest share of the vault any address no source names holds, among its largest holders read. No holder book: unknown, counted apart. |
| `screenedNoHit` | boolean |  | true: only vaults whose sanctions screening (OFAC SDN, exact address match over roles, the vault contract, controlling addresses and direct holders) is complete, has no match and is at most 7 days old. An exact match fails; a partial, stale or never-run screening is unknown, never a failure. Each row says the screening’s age in screenEvidence.lenses.sanctionsAgeHours. |
| `instantExit` | boolean |  | true: only vaults a holder leaves synchronously, as read from the contract or documented by the venue (screenEvidence.lenses.exitMechanicSource). Request-and-claim or a queue fails; a mechanic never read is unknown. |
| `includeUnreadLenses` | boolean |  | With any of the newer-reading filters above: also return vaults never measured on one, each marked unknown in `screenEvidence.lenses.verdicts`. |
| `minRating` | string |  | A floor on the ASPERN rating: minRating=B keeps B, B+ and every A. A vault not rated, or with no stored due-diligence document, never passes. Each row carries the letter as `aspernRating`, the one vault_rating gives. Since 2026-12-12 the warning `min_rating_left_out` counts what the floor left out: no document, not rated, below the floor. |
| `sort` | string |  | tvl (default: capital, the larger first) or rating: A+ first, equal letters by capital; vaults without a letter follow by capital. meta.pagination.orderedBy states it. |
| `q` | string |  | Part of a name or an address. |
| `limit` | integer |  | Default 25, capped at 100, or 1000 with export.bulk; meta.limit says what was applied and what held it. Above 1000 is refused with 400, never cut. |
| `offset` | number |  | Where to start, for the next page: send the `nextOffset` of the previous answer. Default 0. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## operator_check

The question that follows vault_check: who runs the money, and how much of it is their own. Free. Read `ownShare` with its limits, which travel inside it: the leader’s holding is readable on Hyperliquid and Drift ONLY, so elsewhere it is ABSENT and not zero, the median describes the strategies we can read rather than the manager, and a large own-share is evidence of alignment and never proof, because the address running a vault can be a treasury or a custodian holding for other people. `cannotSee` names whatever of that applies here. Take the slug from vault_check’s `operator`.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The operator’s slug, as vault_check returns it in `operator.slug`. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## list_vaults

The vaults we read, so a caller holding a name rather than a slug can find the one it means. Free. Absence from this list means we do not read that vault, never that it does not exist. `displayName` is capped at 80 characters here, cut with … when longer; the full name is in vault_check and at /v1/vaults/{slug}.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `q` | string |  | Part of a vault or platform name, matched as typed. |
| `minRating` | string |  | A floor on the ASPERN rating: minRating=B keeps B, B+ and every A. A vault not rated, or with no stored due-diligence document, never passes. Each row carries the letter as `aspernRating`, the one vault_rating gives. |
| `sort` | string |  | tvl (default: capital, the larger first) or rating: A+ first, equal letters by capital; vaults without a letter follow by capital. meta.pagination.orderedBy states it. |
| `limit` | integer |  | Default 25, capped at 100, or 1000 with export.bulk; meta.limit says what was applied and what held it. Above 1000 is refused with 400, never cut. |
| `offset` | number |  | Where to start, for the next page: send the `nextOffset` of the previous answer. Default 0. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## find_agents

Find PAID ON-CHAIN SERVICES (an x402 seller, an ACP or Olas worker, a Masumi agent) by what the chain records rather than what they claim. MOST ARE NOT SHOWN TO BE AI AGENTS: every row is a paid on-chain service, and `subject.serviceKind` says only what the evidence shows (marketplace_worker, protocol_service, unknown_paid_endpoint; an AI decision is never recorded on these rails). Filters: filter every address ever paid on x402, Virtuals ACP, the Olas mech marketplace or Masumi by independent payers, dealings, ACP completion, whether its declared service answers, whether it pays its own payers back, how spread its own SPENDING is (`spreadSuppliers`), and how recently it was paid. Free. An address absent from the result was never paid on a rail we read, which is not the same as never having worked. EVERY ROW CARRIES `subject`, WHICH IS WHAT WE CAN POSITIVELY SAY IT IS, with the evidence under it. `agent` (`subject.label`: protocol participant address) means it is named in agent-protocol records (ACP, Olas mech, Masumi) or both pays and is paid; neither shows an independent AI agent, and `subject.roles` says role by role (registered identity, protocol participant, provider, buyer, documented operator, verified endpoint, observed automated execution, agent-to-agent link) what is evidenced. `marketplace` means many paid it and it paid many, both above a stated floor. `unknown` is the largest bucket and is a real answer, not a failure: it means the evidence does not separate an agent from something that merely sells. READ THIS BEFORE FILTERING: a catalogue listing does NOT make a subject an API service, and `api-service` is in the vocabulary but currently UNREACHABLE; `items` says why and gives the measured mix. Nothing is inferred from a zero and no self-description is read, so a listing calling itself an autonomous agent moves nothing.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `sanctions` | string |  | exclude: leave out agents whose address is on the OFAC SDN list (exact match). Every row carries `sanctioned` either way. |
| `rail` | string |  | x402, acp, mech or masumi; olas is accepted for mech and virtuals for acp. mpp (Tempo Machine Payments) is READ but its participants are not indexed: it answers 422 rail_not_indexed with status `read / participant indexing unavailable` and the coverage cell, never an empty list. Any other value is refused with an error, never ignored. |
| `minIndependent` | number |  | Fewest counterparties it never paid back on the rails read. On ACP these are job clients whether or not their job was settled, so this is NOT a count of payers: use minSettledPayers for that. |
| `minSettledPayers` | number |  | Fewest settled payer addresses: x402 payers, or clients of ACP jobs carrying a payment to it. Addresses, not separate owners. |
| `minDealings` | number |  | Fewest dealings on the rails we read, all time. |
| `minCompletion` | number |  | ACP jobs completed over those that ENDED, 0 to 1. It is a conditional rate: one agent reads 0.9776 on it while 38.8% of its 9,894 jobs carry no phase we could decode, so the rate describes a third of its work. Pair it with `minOutcomeCoverage` or you are ranking an agent with nearly complete evidence beside one without. |
| `minOutcomeCoverage` | number |  | The share of ALL this agent’s ACP jobs that reached an outcome at all, 0 to 1. What `minCompletion` COVERS. Filtering on it excludes every agent with no ACP jobs, which is correct and said rather than implied. |
| `activeDays` | number |  | Active within this many days: a payment, a job, an escrow or a delivery on a rail we read. Not necessarily a confirmed payment; add confirmedPaid for that. |
| `confirmedPaid` | boolean |  | Only agents with at least one CONFIRMED-CLASS settlement inside confirmedPaidDays (default 90): an x402 payment carrying the protocol’s own settlement trace (Permit2 proxy event or payload), or an ACP payment the contract released to it. Each row then carries that event’s id in `confirmedPaidEvidence`. A transfer to a catalogued payee, a facilitator relay, a Solana memo, a Masumi escrow or an Olas delivery alone does not qualify, and none of them is read as delivered work. |
| `confirmedPaidDays` | number |  | The window confirmedPaid looks back over, 1 to 365 days (default 90). Stated back in the answer. |
| `x402Tier` | string |  | Only addresses whose STRONGEST x402 evidence tier is this one: confirmed_protocol (at least one transfer with the protocol’s own settlement trace), inferred_facilitator, candidate_catalogue (only transfers to a catalogued seller, compatible with x402 and not proof) or unknown (no tier recorded). Applied in the query, so total and the pages stay true. Since 2026-11-28. |
| `serviceKind` | string |  | What kind of paid service, by the same rule as each row’s subject.serviceKind: marketplace_worker = work on an agent protocol (ACP, Olas, Masumi) or both paid and paying; protocol_service = a two-sided hub (10+ payers and 10+ parties paid); unknown_paid_endpoint = nothing on the rails separates it further. None of these says an AI makes its decisions. |
| `serving` | boolean |  | Only agents whose declared service answered our last probe. An agent that declares none is excluded, not failed. |
| `noTwoWay` | boolean |  | Exclude agents that also pay their own payers, which can be one owner moving money between their own addresses. |
| `registered` | boolean |  | Only agents holding a registration in a registry we read. A registration is a claim, never a verification. |
| `spreadSuppliers` | boolean |  | Only agents that PAY somebody and where no single party takes more than half of what the agent itself SPENDS. The other direction from the concentration of its custom: an agent with forty payers and one supplier looks diversified on every other figure here and is one supplier away from stopping. An agent with too few suppliers to have a share passes, because too few to measure is not evidence of concentration; an agent with NO suppliers does not, because nothing to measure is a different thing — that was 2,723 of the 3,121 rows this used to return. Use `supplierSpread=diversified` for the measured ones alone. It is the one filter here about what the agent rests on rather than who rests on it. |
| `supplierSpread` | string |  | The precise form of `spreadSuppliers`. That filter admits an agent with too few suppliers to have a share, deliberately — too few to measure is not evidence of concentration — but in a list it is indistinguishable from one that was measured and found spread, which is misleading to somebody deciding. Ask for `diversified` to get only the measured ones. `none` means it pays nobody on a rail we read; `insufficient-data` means it pays somebody and fewer than the floor. The share is null for both and the supplier COUNT is what tells them apart. |
| `sort` | string |  | One named dimension: independent, dealings, usd, completion, recent, paidBack, largestShare, counterparties, serving, suppliers, largestSupplierShare or spent. The last three order by what an agent rests on rather than by who rests on it. There is no "best" — nothing here has earned the right to rank. |
| `limit` | integer |  | Default 25, 1 to 200. Above 200 is refused with 400, never cut (it was cut to 200 here until 2026-11-25). |
| `offset` | number |  | Where to start, for the next page: send the `nextOffset` of the previous answer. Default 0. |
| `dir` | string |  | Sort direction. Default desc. |
| `network` | string |  | Only agents seen on this network, e.g. base, ethereum, polygon, solana. |
| `q` | string |  | A name fragment from its registrations. A claim, matched as typed. |
| `service` | string |  | What it was paid for, in the subject’s own words: a service name the protocol recorded or a description it published. Matched as typed. |
| `minUsd` | number |  | Fewest US dollars of priced dealings on the rails read, all time. On ACP this is the value of jobs marked paid, NOT verified receipts (each row says so in usdMetric). |
| `minCameBack` | number |  | 0 to 1, the least share of its payers who paid it more than once. Excludes every seller with too few payers to have a rate. |
| `callable` | boolean |  | Only agents that declare a callable endpoint and answered our probe. |
| `notConcentrated` | boolean |  | No single counterparty above half of ten or more dealings. |
| `contractedSuppliers` | boolean |  | At least one supplier the protocol names as a provider, not merely a payee. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## counterparty_history

How one agent’s record has moved: dealings, independent payers, concentration and delivery, day by day. PAID, one cent a call over x402 — the median price of this rail. Without payment the tool answers with the price and how to pay it, and the free check remains available. The history begins the day we started keeping it; it is a record we keep, not one the chain gives away. WHY readOnlyHint IS false: this tool reads and writes nothing in our store, but calling it WITH an x402 payment authorisation transfers USDC from the caller to us and records a receipt, so the call is not free of consequence and an agent must not make it speculatively. Called without an authorisation it changes nothing and answers with the price.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The agent whose record you want day by day. An EVM, Cardano or Solana address. |
| `days` | number |  | 1 to 365, default 90. The history begins the day we started keeping it, so a longer window does not reach further back than that. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## vault_collateral_drift

What a lending vault lends against, at what that collateral actually sells for: each tokenized stock (DEX price against its share on the exchange, live while the exchange is open) and each USD stablecoin (price against $1). Per collateral: exposure in dollars, the gap, the borrowers’ loan-to-value at the token’s price and whether a liquidation at the oracle’s price still pays. A gap is measured, not a loss. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault slug (from list_vaults) or its address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_user_results

Depositors in vaults: how many positions carry a verified or an estimated result and why the rest do not (coverage, per status), the vaults where the median depositor did best and worst, where profit came fastest (median return per day over positions closed in profit), and the addresses that made and lost the most, with who they are where a source names them. Result = position now + withdrawn − deposited since the first flow we read; verified = share ledger read, estimated = flows only, never mixed. Quote nCalculated of nObserved with any figure. Boards rank only vaults whose results cover 10+ positions and 5%+ of those observed; an address is not a person. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `limit` | number |  | Rows per list, default 20, at most 300. |
| `basis` | string |  | Pin the result basis of the boards and address lists to verified or estimated. Left out: each vault on verified once 10+ verified positions clear the coverage gate, else on its estimate, every row naming its basis. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_depositor_coverage

One vault’s depositor coverage: how many address positions we observed in it, how many carry a verified or an estimated result, the rest counted per status (opening balance unknown, share transfer unresolved, position not read, …), the verified and estimated figures apart, and where its history starts. Use it before quoting any median or result for the vault. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | Vault slug or contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## capital_migration

CAPITAL MOVING BETWEEN ALL VEHICLES: vaults, lending markets, staking tokens, savings tokens and AMM pools. Routes from product to product by dollars moved, the from-kind to-kind matrix, the net per kind, what left to elsewhere and came from elsewhere, the contracts left out, and coverage (what is read, since when, from what size). type=lending is lending market to lending market; from and to pick one cell (from=vault, to=lending). A migration is the same address leaving one product and entering a different one within 72 hours on one network, or on two where a bridge transfer of that address links them (said as via bridge); the smaller amount counts; a router is skipped and named; contracts moving pooled money (a vault reallocating into a lending market) are left out, never counted as users. Matched by address and time, not traced money. Outside vaults only large moves are read ($100,000 or more), going forward from 2 Dec 2026: those routes are a floor, and an empty answer says why in whyNot, never zero activity. FREE for totals, routes and coverage; each route’s moves with addresses are paid (flows.read). For vault to vault alone with its analysis use vault_capital_migration.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `type` | string |  | Both sides of a flow are of this kind: all (default), vault, lending, staking_savings or amm. |
| `from` | string |  | The kind the capital left. |
| `to` | string |  | The kind the capital entered. |
| `chain` | string |  | Only routes with an end on this network, e.g. ethereum, base. |
| `asset` | string |  | Only routes with an end in this asset, e.g. USDC. |
| `protocol` | string |  | Only routes with an end at this protocol, e.g. aave-v3, Morpho Blue. |
| `window` | string |  | The period: 7d, 30d (default) or 90d. |
| `minUsd` | number |  | Only routes of at least this many dollars. |
| `limit` | number |  | Routes returned, default 50, at most 300. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## sector_activity

HOW MANY ADDRESSES CHANGED A POSITION, BY SECTOR: vaults, lending markets, staking tokens, savings tokens and AMM pools, over 24 hours, 7, 30, 90 days or a year. Per sector the distinct active addresses (vaults from the deposit ledgers; lending, staking, savings and AMM pools from each product’s own events, top-ups and partial withdrawals included), those depositing and those withdrawing, the transactions, dollars in, out and net, whether the address figure is exact or estimated (addressPrecision, addressError), what share of the sector’s value the count sees and what it cannot (addressCoverage), what is covered since when, and a row a day for the trend. Perpetuals in `perps` (trading, not deposits): each venue’s own trader count with its window and basis (added only within one window and basis, the venues named), the notional traded over the window and open interest now with its change, a sum labelled as one; never in `volume`. A figure not read is null with its reason (a window not read back yet, a network not reached), never zero. Use it to say how many addresses did something with a vault, a lending market or a pool position in the last day, or whether activity is rising. An address is not a person.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | The period: 24h (default), 7d, 30d, 90d or 1y. |
| `sector` | string |  | One sector, perps (the perpetuals card alone), or all (default). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## sector_flows

MONEY IN AND OUT BY SECTOR: vaults, lending markets, staking tokens, savings tokens and AMM pools. Per sector what entered, what left and the net over 1, 7, 30 or 90 days, by day, with its basis (vault ledgers every transaction; lending, staking and savings from daily supply less what it earned), the aggregate across the sectors read, which sector did best and worst, and sector-to-sector moves. A sector not read per day (AMM pools) says not_read, never zero. Perpetuals in `perps`, apart and never money moved: each venue’s open interest change over the window, ranked among the venues only, and why the LP vaults’ deposits and withdrawals are not read. Use it to say whether money is leaving DeFi or moving between sectors.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | The period: 1d, 7d (default), 30d or 90d. |
| `sector` | string |  | The sector to look at first; every sector is in the answer. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## search

SEARCH EVERYTHING ASPERN reads, by a name, a ticker, an address, an ISIN or a section. One answer grouped by kind: pages and sections, vaults, vault curators, agents, lending markets, AMM pools, tokenized stocks (company by ISIN or ticker, and each issuer’s token such as TSLAx or NVDAon), tokenized commodities, stablecoins, staking and savings tokens, tokens, platforms (perpetuals venues among them, by name or a former one) and networks; perp LP vaults (HLP, JLP, LLP, SLP) with the yields. An EVM or Solana address, an ISIN or a 32-byte hash resolves to everything it is, with the counterparty check beside it; `known` says whether we hold anything at it. A typo within two edits is found and didYouMean says the spelling. Each hit carries the id the other tools take (a vault slug, an agent address, a lending market or pool id) and the page url. Use it first when you hold a name or an address and do not know which tool answers it.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `q` | string | yes | What to find: a name, ticker or symbol, slug, EVM or Solana address, ISIN, transaction hash or a section ("yield"). 2 to 100 characters. |
| `kind` | string |  | One kind only, with up to `limit` of it (the "see all" of one group). |
| `limit` | number |  | Results per group, default 5, at most 50. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_capital_migration

Capital moving from vault to vault: the routes ranked by capital moved, how many addresses moved it, agents apart, how strongly each move is linked (transaction, amount-matched, likely), what the moves looked like when they happened (yield promised against paid, what changed in the vault left, the result since against staying), and the vaults gaining and losing, over a week, month, quarter or year. Pass from and to for one route’s analysis: the two vaults at the move, what preceded it, the result since and the overlap (paid; the month’s largest route open). A migration is a withdrawal followed within 72 hours by a deposit into another vault by the same address. FREE for the routes, grades and findings.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | The period: week, month (default), quarter or year. |
| `who` | string |  | Whose capital to rank the routes by: all (default), people (addresses not identified as agent-linked) or agents. |
| `from` | string |  | With to: the source vault id of one route (from a route in routes). |
| `to` | string |  | With from: the destination vault id of one route. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## curator_flows

Curator overview from on-chain flows: without curator, the league of curators (Steakhouse, Gauntlet, Sentora …) by net flow into their vaults over 7, 30 or 90 days, with migration capital won and lost, main migration counterpart, migration-linked share of deposits, depositor trend and the from→to matrix. With curator (a key or operator slug): its win/loss table against every competitor and its large moves with what coincided with each (advertised-APY gap, risk and control steps, loss events), said as coincidence, never cause. An address is not an owner. FREE for the league; per-move detail is paid.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `curator` | string |  | A curator key or operator slug (from curators in the league, or operator_check). Omit for the league. |
| `window` | string |  | The period: week, month (default) or quarter. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## address_identity

Who is this address? From operator address registries (Aave, Morpho, Spark, Grove, Sky, Euler, Compound, Fluid, Pendle, Yearn, Lido, Ethena), our own vault index (a vault holding another vault), the contract’s own on-chain self-description, and explorer tags: label, class (protocol_liquidity, vault, protocol, exchange, custodian, market_maker, treasury, agent), source, date checked and confidence. An address no source names comes back unidentified with its shape (wallet, multisig, contract), never as a person. With vault: the identified holders among its largest. Without either: how much of the largest holders’ capital is named, by class. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string |  | An EVM or base58 address. |
| `chain` | string |  | With address: the network. |
| `vault` | string |  | A vault slug or id: its named holders. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_exit_window

Can I still get out if the big holders leave first? For one vault: what can be withdrawn now, what would be left if its largest holder and its five largest holders left first, how many of them it takes to empty the instant exit, who they are where an operator names them (Spark, Grove liquidity layers), and the run across markets: other tracked vaults lending into the same markets and the pro-rata exit if all of them withdrew at once. With position (USD) and address: the share of your position that could leave now, after the largest holder, after the five largest. Without vault: the vaults it takes the fewest holders to empty, tightest first. Queues and locks are said apart. A scenario under stated assumptions, not a forecast. A vault we hold whose holders or instant liquidity are not read answers with availability not_read, reason, missingConditions and nextStep (not an error); only a vault we do not hold is not found. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vault` | string |  | A vault slug or id. Omit for the tightest vaults. |
| `position` | number |  | With vault: your position in USD. |
| `address` | string |  | With position: your address, so you are not counted among the holders ahead of you. |
| `limit` | number |  | Without vault: how many vaults (default 20, at most 200). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_suspicious_transfers

Suspicious activity (possible wash transfers): vaults whose share transfers match a wash or self-transfer pattern (one address on one side of 90%+ of 500+ transfers in batches or round trips, or a closed set of ten addresses or fewer), with the addresses, transfers a day, their share of the vault’s share transfers, since when and the rule. QUOTE `says` WITH IT: suspicious, a pattern consistent with wash or self-transfers; not proof of intent. These transfers are left out of depositor counts, the depositor panels, activity and turnover.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vault` | string |  | A vault slug or id. Omit for every flagged vault. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_depositors

Who holds the capital in the vaults we cover, by four lenses: how long the position has been held (new under 30 days, settling 30 to under 90, 90 or more, held since before our records (a confirmed floor under 90 days from the vault share ledger, never an exact age), age not known), complete exits followed by entry elsewhere, how many covered vaults the holder uses, and how much it placed in covered vaults (not its total wealth); agent-linked addresses apart from addresses not identified as agent-linked (unknown included, never assumed human). With vault: one vault, with its holder book time and coverage ("not recorded" where absent) and whether it can be ranked. QUOTE statements.ageCoverage WITH ANY AGE SHARE: the age is often known for a small part of the value, and the unknown part is never zero or long-term. Every share is of tracked value (usd) or of tracked positions (addresses), never of people; agent-linked is evidence of a link (a registry match), not proof software decided the deposit; the count share is over positions of $1,000 or more, the value share over all tracked value. "No matching complete exit" holds only within statements.noMatchingExit.coveredFrom..coveredTo. FREE; the largest holders’ profiles past five need a plan.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vault` | string |  | A vault slug or id. Omit for all vaults together. |
| `limit` | number |  | Without vault: vaults returned, default 50, at most 200. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_liquidity_flight

What happens to the free liquidity if the largest or the least stable depositors leave first? For one vault: four departure scenarios, each with free liquidity before and after, the share of the outflow it covers and the shortfall: the largest address, the five largest (how many it takes to exceed the liquidity), the fastest-moving positions (new under 30 days or 5+ observed vault-to-vault moves, from the holder census) and an amount you enter. Both snapshot times are given (liquidityAsOf, holdersAsOf, censusAsOf) and scenarioValidity says same_snapshot, inputs_apart, inputs_far_apart, time_unknown or not_applicable (a queue). QUOTE notAProbability and assumptions WITH ANY FIGURE: a scenario, never a forecast or a probability of a run. Holders outside the book are unknown balances, not zero. Without vault: the largest instant-exit vaults. The largest and the five largest are free; the fastest-moving positions and the entered amount need a plan, and `withheld` names what a free answer leaves out.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vault` | string |  | A vault slug or id. Omit for the largest instant-exit vaults. |
| `amount` | number |  | With vault: an amount in USD that leaves first. |
| `limit` | number |  | Without vault: how many vaults (default 12, at most 50). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## depositor_behaviour

Arrivals vs returns and behaviour of depositors, market-wide: how much vault growth came from net deposits rather than what the money earned (with the comparison of two measurement routes as reconciliation leads, never proven errors), what current depositor positions earned on venues that publish a per-depositor profit (direction from the sign of the combined figure, counted in address × vault positions, current holders only), and allocator groups (long hold added when down; held 30+ days no cut seen; cut when down or under 30 days; holding period not reported) with how many and how much of them are covered. Under half covered, no allocator is listed by group. FREE; the allocator rows need a plan.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## depositor_segments

Depositors across product types: of the addresses we check (the largest vault depositors per EVM network and the agent book), how many hold vaults only, more than one product type (a vault and a lending supply, staking or savings token), lending only, or staking or savings only, by count and dollars, per network and evidence class (proven agent-linked, probably automated, registration only, not identified as agent-linked: unknown, never human). Also the product × network × evidence class matrix, per lending protocol how many of its suppliers among those checked also hold vaults, and migrations over seven days: vault withdrawals matched against lending, staking or savings balance increases (and the reverse). QUOTE checked.says WITH ANY FIGURE: it is a share of the addresses checked, never of DeFi or of a protocol’s users; lending-only and staking-only addresses come only from the agent book. A migration is a matched candidate by time, not traced money, unless link is same_transaction. A unit is an address on one network. FREE; migration candidates past five need a plan.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | One network, e.g. ethereum. Omit for all. |
| `class` | string |  | One evidence class: its segments and matrix rows only (unknown = not identified as agent-linked, never human). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## depositor_areas

Depositors per yield area and across them: for vaults, lending platforms, liquid staking, savings tokens, AMM pools and fixed-rate lending (Morpho Midnight), the same columns per area and per network (depositors ever, new and deposited in 30 days, holders now, dollars held now, share of deposits read with an address), and the overlap: addresses counted once across networks and areas, and per address on one network how many hold in two areas or more, which pairs and which combinations. A holder holds $1,000 or more in ONE position of the area (one vault, reserve, token or market); smaller ones are counted apart in belowMin. A value an area does not carry is null with its reason in notRead, never 0: lending, staking, savings, AMM and fixed-rate are counted as holders now only; AMM providers are open position NFTs in the pools we read (Uniswap V3 and V4, PancakeSwap V3, Aerodrome Slipstream). QUOTE floor AND coverage.says WITH A COUNT: lending, staking, savings and AMM holders come from our books and are "at least" until every product is read back to its first block. The vault row is the census of /v1/depositors. Addresses, not people. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `area` | string |  | One area with its networks. Omit for all six. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_capital_quality

Who sits next to you in a vault? For one vault of $1M or more: cohort retention (of the capital that arrived in a month, the share whose address was still in after 30, 90 and 180 days), the mercenary share (capital that came on an advertised-APY spike and left within 30 days), concentration (the largest address, the ten largest, the Herfindahl index), the dollar-weighted median holding period, the share held by addresses that left other vaults 2 to 30 days before a loss or a one-day fall of half there, and churn (30-day gross in and out against capital). Each figure has its time, window and source, and is null with a reason where not read, never zero; quote the coverage beside the number. An address is not an owner. Without slug: one row per vault, sortable. Summary FREE; cohorts by month with flows.read.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string |  | A vault slug (from list_vaults) or its address. Omit for the list. |
| `sort` | string |  | Without slug: the order (default tvl; retention lowest first). |
| `limit` | number |  | Without slug: how many vaults (default 20, at most 200). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## hyperliquid_wrapped_peg

Is each wrapped token on Hyperliquid (UBTC, UETH, USOL, XMR1, LINK0 …) still worth what it wraps? Each against its asset’s perpetual: gap, day’s volume, state on_peg | off_peg | depegged | stale_print. XMR1 fell 99.8% on 20 Nov 2026 while the XMR perpetual held. FREE.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## credit_markets

Fixed-rate, fixed-term credit markets (Morpho Midnight, not Cardano Midnight): per market the chain, loan token, maturity and days left, collateral with LLTV and oracle, credit outstanding, posted lend and borrow offers, the best lender and borrower APR and the quotes at 1k, 10k and 100k. Rates are APR (1/P − 1 over the years left), never APY, before fees, not guaranteed. Posted offers are not fillable liquidity: totals count one cap per shared budget. Also whether any Morpho vault lends into Midnight. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | ethereum \| base \| robinhood \| tempo \| arc \| arbitrum. |
| `loan` | string |  | A loan token symbol, e.g. USDC. |
| `sort` | string |  | posted (default) \| credit \| maturity \| lend_apr \| borrow_apr. |
| `limit` | number |  | Markets returned, default 20. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## credit_market_quote

One fixed-rate credit market (Morpho Midnight): what a lender and a borrower would get now at 1k, 10k and 100k and for the whole posted side, each quote with its state (live, expired when its offer passed its validity or left the book, stale, insufficient_liquidity, no_offers, not_asked), APR and period return, available amount, offers and shared budgets; both sides’ price levels; collateral, LLTV, oracle, gates and fees. Read-only: nothing is taken or signed. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string | yes | ethereum \| base \| robinhood \| tempo \| arc \| arbitrum. |
| `marketId` | string | yes | The 32-byte 0x market id, as credit_markets lists it. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## trader_record

One trader (the address that leads Hyperliquid vaults): its vaults, every entry and exit of 30 days per instrument with realised PnL and fees, the newest fills, open positions with unrealised PnL and liquidation price, and depositors’ flows. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The trader to look up: the 0x address that leads the vaults, as agent_trader_leaderboard lists it. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## trading_venues

Perpetual venues read directly (GMX, dYdX, Ostium, Veranta/Avantis): each venue’s exposure, collateral and accounts, every open GMX position counted, what attributable agents owe on lending markets, and how well prediction-market prices matched outcomes. The exposure figures are NOT one measurement (open interest on GMX, dYdX and Avantis; a summed floor on Ostium), so there is deliberately no total. FREE for the shape of each book; named positions are paid.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stress_test

Which accounts would cross maintenance as ONE instrument moves, and at what price: a ladder of shocks (round numbers, or sigma rungs from our own marks with scale=sigma) through every Hyperliquid vault book we read, with per rung the SIMULATED accounts crossing maintenance (`liquidatedVaults`, not observed liquidations), the modelled account equity at breach (`equityAtRiskUsd`, not a realised loss) and exposed notional, the venue liquidation prices on the way down and up, and accounts already past their threshold counted apart. `population` says how many accounts were evaluated and how many hold it without margin state and were not simulated; `scenario` names the venue, the mark, its time and the formula. Only the named instrument moves and every other price is held fixed: a scenario, not a forecast and not a bound. PAID (stress.read).

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `instrument` | string | yes | The perpetual, e.g. BTC, ETH, HYPE. |
| `scale` | string |  | sigma: rungs at standard deviations over the horizon instead of round numbers. |
| `horizonDays` | number |  | With scale=sigma: the horizon in days (default 30, at most 365). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## crowding_clusters

Who is in the same trade: clusters of vaults sharing an instrument or book, per cluster the vaults, gross and net notional, directional skew, the venue’s open interest and our coverage of it (coverageRatio, never shipped without its denominator), with the snapshot’s freshness and the populations of positions read. asOf reads the book as it stood. Observed gross exposure only: books on a centralised exchange are invisible. FREE; cluster members (members=true) are paid.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `instrument` | string |  | Restrict to one instrument, e.g. BTC. |
| `asOf` | string |  | An ISO date or time: the newest snapshot at or before it. |
| `members` | boolean |  | Include which vaults are in each cluster. Needs a plan. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## trading_exposure

Exposure by instrument across every Hyperliquid vault book we read: long, short and net notional, how many books, the largest book, and the venue’s own open interest beside it as a share (never summed with it), with how many perpetual vaults were read and how much capital was not. FREE for the top 20 instruments; every instrument is paid.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `limit` | number |  | Instruments returned: up to 20 free, more with a plan. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## liquidation_ladder

Liquidation ladder per instrument from the venue’s own liquidation prices: the notional within 5%, 10% and 20% of the mark (longs below, shorts above), the books named, positions already past their price at the snapshot and positions with no venue price counted apart. Not a model and not a forecast. FREE for the ten largest instruments; any other instrument is paid.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `instrument` | string |  | One instrument, e.g. BTC. Omit for the ten largest. |
| `limit` | number |  | Without instrument: ladders returned, ten free. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## trading_pnl_breakdown

Where a trading vault’s or trader’s result came from: trading (closed trades and the change in open positions), funding, fees and the residual nothing explains, per vault and summed, only over days whose every term was read (the rest counted with their reason). FREE for one vault or trader over 30 days; longer history and the day-by-day series are paid.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `kind` | string | yes | vault (a slug or id) or trader (the 0x leader address). |
| `key` | string | yes | The vault slug or id, or the trader address. |
| `days` | number |  | 30 free; up to 365 with a plan. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## market_depth

What it costs to trade an instrument now, per venue (Hyperliquid, GMX on Arbitrum and Avalanche): resting depth within 1% and 2% of the mid and the cost to fill $10k, $100k, $1M and $10M in basis points (derived each hour from the venue’s book; the book is never stored), open interest, hourly funding and volume; GMX’s pools’ remaining room. Says "not yet read" before the hourly job has run. FREE at $10k and $100k; $1M, $10M and any size are paid.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `instrument` | string | yes | The perpetual, e.g. BTC. |
| `sizeUsd` | number |  | A trade size in dollars; 10000 and 100000 free, any other with a plan (interpolated, and said so). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## address_profile

Who a large vault depositor is and what it has done, as facts. With address: its labels, each with source and confidence (whale by position size; fund, treasury, custodian, exchange, bridge, wrapper, vault or agent only where a registry, our vault index, the contract itself or a public tag names it; otherwise unidentified, never a person), its summary (position, vaults held and left, moves between vaults, first seen) and, paid, the track record: every vault entered and left with dates and dollars, holding periods and results, moves, the wallet outside vaults and capital in impaired markets. Without address: the largest depositors, filtered by label. A track record, not a prediction or a smart-money score. FREE for labels and summary.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string |  | A 0x address among the 5,000 largest depositors. Omit for the list. |
| `label` | string |  | Without address: only profiles carrying this label. |
| `sort` | string |  | Without address: the order (default position). |
| `limit` | number |  | Without address: default 20, at most 500. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## cross_chain_trace

Trace one cross-chain transfer from its SOURCE transaction on Ethereum, Base, Arbitrum or OP Mainnet (every bridge below), or, CCTP only, 20 more EVM networks (HyperEVM, Polygon, Avalanche …); the bridge is detected from the transaction’s own logs (`bridge`: cctp, across, layerzero, wormhole, or multiple) and `network` may be left out (the four are asked). CIRCLE CCTP V2 (USDC; from the stored index when it holds the transaction completed, else read now): for every CCTP message (keyed by its CCTP nonce, or its source log before Circle assigns one) the burn, messageSender, mintRecipient, destination domain (CCTP domains, not chain ids), Circle’s attestation from Iris v2, the destination MessageReceived and mint checked against the nonce, fee executed, timings, status (source_observed, attested, destination_pending, completed, unknown), and `subsequent`: deposits by the mint recipient into vaults we track within `hours` after the mint, each labelled a possible subsequent deposit, not proven same coins. ACROSS V3, LAYERZERO OFT / STARGATE V2, WORMHOLE TOKEN BRIDGE + NTT (any token, on demand, nothing stored): every transfer keyed by the link its protocol defines (Across originChainId + depositId, LayerZero guid, Wormhole emitter chain/emitter/sequence, NTT digest), token by chain + contract, amount and USD at the source block (DefiLlama; unpriced stays null), sender, recipient, destination chain, the destination event (FilledRelay, OFTReceived, TransferRedeemed) found on chain — the Across, LayerZero Scan and Wormholescan APIs are hints only, each verified on chain — delivered amount, relayer, checks, fee, timings and a status: completed, destination_pending (not found in the window read: pending, never lost), expired or refunded (Across), source_observed (destination outside the four, or unread). Volume counts the source once. Never claims the addresses share an owner, that an AI agent acted, or that anything was autonomous. bridge_coverage says what is and is not covered. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `network` | string |  | Optional: the SOURCE network (optimism = OP Mainnet; beyond base, ethereum, arbitrum and optimism CCTP only). Left out, those four are asked for the transaction. |
| `tx` | string | yes | The source transaction hash (0x + 64 hex): the burn, deposit or send. |
| `hours` | number |  | CCTP only: window after the mint for possible subsequent deposits: default 72, at most 168. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## bridge_coverage

What ASPERN’s cross-chain tracing covers, exactly, and what it does not. Circle CCTP V2, USDC, among 24 EVM networks in every direction (552 routes; stored index and on demand; the first four since 2026-11-23/24, twenty more since 2026-11-24), and since 2026-11-24 Across V3, LayerZero OFT / Stargate V2 and Wormhole (Token Bridge, NTT), any token, from and to the same four networks, one source transaction at a time on demand (`bridges`: per bridge the link, source and destination events, contracts, the price source, the 24 h volumes measured on 2026-11-24, limits). Chainlink CCIP and the Base / OP Mainnet canonical bridges are counted in the stored index since 2026-11-27 (bridge_stats; the share of all bridge volume: bridge_volume_coverage), not traced one transaction at a time. Not covered: CCTP V1, the Arbitrum canonical bridge and every other bridge, destinations outside the four (decoded and named, not read), history or market share for the three on-demand bridges, hooks after delivery, ownership, AI involvement or autonomy. With network and/or protocol (cctp, across, layerzero, stargate, wormhole, ntt …), says whether that pair is covered; outside it, absence of a trace says nothing about activity there. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `network` | string |  | Optional: a network to ask about (base, ethereum, hyperevm, polygon, or any other name). |
| `protocol` | string |  | Optional: a protocol to ask about (cctp, across, layerzero, stargate, wormhole, ntt, ccip …). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## cross_chain_stats

Circle CCTP V2 USDC among 24 EVM networks (Ethereum, Base, Arbitrum, OP Mainnet since 2026-11-23/24; Avalanche, Polygon, HyperEVM, Unichain, Linea, Sonic, World Chain, Monad, Sei, Ink, Arc and nine more since 2026-11-24), counted from ASPERN’s stored index, each route `covered` from when it was first read. COUNT and VOLUME are two figures: `transfers` (Tx) and volume in USD (`amountUsd`: USDC moved times the day’s USDC price from our stablecoin peg readings, par where none, `usd` says which), with the raw USDC (`amount` native, `amountFormatted`) beside it; the burn counted once per transfer. `directions`: every route with a transfer in the window, largest USD first, with perDay, completed, median and p90 seconds burn to mint overall and by finality (confirmed = fast, finalized = standard) and `medianSays`. `matrix`: networks by volume, source x destination cells for every route (null on the diagonal, `covered` false before the route is read). `scale`: ONE USD scale for every direction. `outside`: burns to domains the index does not read (Solana, Stellar, Starknet, Sui, Aptos, EDGE), counted per source, not stored. `parties`: known_agent (ERC-8004 registrant, holder or agentWallet, ACP client or provider, x402 payer), contract_other (a named contract) or unclassified, which is NOT human. `index.state`: read, not_yet_read or unavailable (never zero traffic). Never claims the addresses share an owner, that an AI agent acted, or that anything was autonomous. One transfer: cross_chain_trace. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `days` | number |  | Window in days, default 30, at most 365. |
| `series` | string |  | Daily series: top (default, the 50 largest directions) or all (every direction; larger answer). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_markets

Lending markets, analysed rather than listed (the Yield section, 2026-11-28): Aave V3 USDC, USDT and WETH reserves on Ethereum, Base, Arbitrum, OP Mainnet, Polygon and Avalanche, read from the Pool contract every six hours. Per reserve: advertised (the supply rate quoted now, APR and APY), delivered (what a supplier’s balance grew by over the window, from the pool’s normalised income at both ends: a simple annual rate and its APY equivalent, exact for a supplier who held throughout, before incentives), the gap in pp/yr to the window’s mean quote and to today’s quote, exit (free liquidity now, utilisation per day, days at 95% or more when large exits had to wait, caps, frozen or paused), on-chain incentives (off-chain Merkl not read) and agent-linked suppliers by evidence class (proven_linked, probably_automated, registration_only; vault contracts apart as other_documented) with how many known agent addresses were checked: the rest is unknown, never human. Coverage against all lending (DefiLlama’s lending category, source and time said) and how many vault depositors also supply directly. Also vault vs direct: Morpho vaults against the Morpho Blue markets they lent into over the same dates, the gap split into fee, idle and not explained, adding up; not_comparable with why where window or data do not align. Every answer carries populationId, window, denominator, units and freshness; a window the history does not reach is not_covered, never filled in. One reserve in full: lending_market. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | Only the reserves on this network: ethereum, base, arbitrum, optimism, polygon or avalanche. Leave it out for all six. |
| `asset` | string |  | Only the reserves of this asset: USDC, USDT or WETH (USD₮0 counts as USDT). Leave it out for all three. |
| `window` | string |  | The window delivered is measured over, default 30d. |
| `protocol` | string |  | Only the markets of this protocol: aave-v3, spark, compound-v3 or morpho-blue. Leave it out for all. |
| `limit` | integer |  | Reserves per page, largest supplied first: 1 to 1000 (default 100). |
| `offset` | integer |  | Where the page starts (default 0); page.nextOffset names the next one. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_market

One lending reserve in full, by its id from lending_markets (protocol-network-asset, e.g. aave-v3-base-usdc): advertised against delivered over 7, 30, 90 and 365 days (each window not_covered with why where our history does not reach), the daily history (normalised income, supply and borrow APR, supplied, borrowed, free), utilisation and the days near full, caps, frozen or paused, on-chain incentives, the agent-linked suppliers per evidence class with the ten largest and the denominator (known agent addresses checked on the network; the rest unknown, never human), and the vaults lending through it. FREE. SINCE 2026-12-02: oracleSource, where the price comes from (provider, feeds, heartbeat, age, exchange-rate and hardcoded flags); its terms (LTV, liquidation threshold and bonus, caps, frozen/paused) with the rate model read from the protocol, and its liquidations and bad debt in US dollars by month. SINCE 2026-12-13: reserveDeficit, the pool’s own recorded deficit (getReserveDeficit at the reading’s block) reconciled with supplied − borrowed − cash within 0.1% of the supply; where no getter answers, that residual is an accounting difference to be verified, never bad debt. exitFigures: withdrawable now over the supply beside the rate model’s 1 − utilisation, each with its denominator.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The reserve id, e.g. aave-v3-ethereum-usdc. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_market_positions

The borrowers of one lending market at a stated time (Morpho Blue markets; since 2026-12-02 also the Aave V3 code base: Aave, Spark, Tydro, HyperLend, Horizon; Compound V3; Venus, Compound V2 and Benqi; Euler and the rest answer not_read with why): how many, the borrow-weighted and median loan-to-value (LLTV over the health factor, the oracle price liquidation uses) against the LLTV, the ten largest borrowers with LTV, health factor and their agent-linked evidence class where the address is in our agent book (the denominator, addresses checked, is given), the Herfindahl index of borrowing (0 to 10,000), a size histogram and the positions and debt per 5% LTV band. A snapshot that read fewer borrowers than the venue counts is partial and says so. `ladder`: HOW CLOSE BORROWERS ARE TO LIQUIDATION, the debt in six buckets of distance to liquidation (under 2%, 2–5, 5–10, 10–20, 20–40, 40% and over; d = 1 − 1/HF, the fall of all collateral against all debt that brings the health factor to 1), with the top-10 borrower share, the count and, for pool lenders, the same ladder for the debt anywhere in the pool backed by this asset as collateral (each borrower’s debt attributed to its collaterals in proportion to their dollar value). `borrowers`: the pool lenders’ fifty largest borrowers with address, health factor and distance, withheld without a plan. Data, not a rating. The ladder is FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The reserve id from lending_markets, e.g. morpho-blue-base-usdc-9103c3b4. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_market_risk

Price shock and value at risk for one lending market: the collateral’s one-day fall against the loan asset at 90, 95, 99 and 99.9% confidence, two ways side by side (empirical: the quantile of our own daily price history, flagged where 99.9% is at or beyond the worst day seen; normal: 1 − exp(−z·σ) at the 90-day daily sigma), and for each the positions, collateral after the fall and debt that would cross the LLTV, from the borrower snapshot; the fall to the first position’s LLTV and to the borrow-weighted one; the oracle (type, address, base and quote feeds with their descriptions); liquidations and bad-debt events since our log scan began; `ladder`, the debt by distance to liquidation in six buckets (the same as lending_market_positions; pool lenders answer their shock table not_read and their ladder read). SINCE 2026-12-02: oracleSource, where the price comes from (provider, feeds, heartbeat, age, exchange-rate and hardcoded flags); the market’s terms and rate model and its liquidations in US dollars by month (90- and 365-day totals; the per-event list with export.bulk); exitDepth, can the collateral be sold (dollars of the collateral that sell into the loan asset before 0.5, 1 and 2% slippage, from aggregator quotes by bisection or, labelled amm_pool_math, our own pools; the 30-day average; and debtToDepth, the debt against the same collateral on the network across every protocol we read over that depth, where above 1 a sale of every position at once would cost more than that slippage), and pairVolatility (the pair’s 30-day and one-year realised volatility, worst day, deepest drawdown and history length, from up to five years of daily closes). Our model, not a rating: one day, every position at once, no cascade, no sale impact, no recovery. FREE; the daily series of exitDepth and pairVolatility and the per-event liquidation list with export.bulk.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The reserve id from lending_markets, e.g. morpho-blue-base-usdc-9103c3b4. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_market_rating

The ASPERN rating of one lending market for a supplier: one letter A+ … D (no probability of default), from seven components with published weights (draft, for the owner’s approval): collateral quality 25, oracle 15, liquidation and bad debt 15, exit liquidity 15, concentration 10, parameters and control 10, track record 10. Collateral quality rests on the asset-pair risk per collateral: its grade 1–6 from our registers (stock, commodity, rated vault, L1-coin token, asset register, Pendle PT) and measured steps (peg or drift, volatility, DEX depth, age, incidents), held at 3 where one supplier holds more than 20%, plus the oracle infrastructure adjustment 0..+3 (a wrapper priced at its underlying, a thin market, a stale feed, a single source, a hardcoded price); weighted by debt. Every component prints its sub-points with evidence keys and read times, the step that set its letter, what would move it, open points and inputs read against asked; caps are rules (impaired D, paused C−, bad debt over 1% of supply C, a component at D B−, collateral not assessed B−, exit not rated B+); `peers` lists every market of the same main collateral with its letter. A part not read is not rated, never a low letter. Not a credit rating. `linked` (shadow, 12 Dec 2026): the letter with a rated vault-share or stock collateral at its letter of the day before, beside the letter. `shadow` (13 Dec 2026): the v1.1 letter beside it, never instead of it, which never reads partial evidence as complete (cash over supply, liquidation and the largest borrower on all debt at the bound worse for suppliers, the recorded deficit, unpriced events never $0, a supplier range not rated, the oracle check’s time against the rating time), with its status (current, conditional, not rated), every input’s read time and the main differences. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The reserve id from lending_markets, e.g. morpho-blue-base-usdc-9103c3b4 or aave-v3-base-usdc. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_market_collateral

The collateral of one lending market: its price now and 30-day change, 30- and 90-day annualised volatility with the daily price series and rolling volatility (DefiLlama daily prices; in the loan asset where the loan is not a dollar, since that is what LTV moves with), off-chain liquidity (CoinGecko: a day’s volume, market cap, ±2% order-book depth summed over the tickers it lists, or not_read), and cross-market concentration: the share of this collateral, across the Morpho Blue markets we read, that sits in this market and how many markets and networks it is spread over (the denominator is our reading, never all of lending). FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The reserve id from lending_markets, e.g. morpho-blue-base-usdc-9103c3b4. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_market_analytics

Every analytics section of one lending market in one answer (Morpho Blue markets first; Aave, Spark and Euler reserves answer their borrower sections not_read with why): the headline (supplied, borrowed, collateral, supply and borrow APY, utilisation), LLTV and liquidation incentive, the oracle, the borrower snapshot, the price-shock table, the collateral (price, volatility, off-chain liquidity, concentration across markets), liquidations, the vaults that supply it, and the daily lines (supply and borrow APR, utilisation, supplied and borrowed), paged oldest first by limit and offset (dailyPage.nextOffset names the next page; a page past the last day is empty, never an error). `freshness` gives the snapshot’s age (fresh, stale past 48 hours, not_yet_read). An id not in the last reading is a 404; an id on a network the lending readers do not read says so (reason network_not_read, with the networks read). Data and our arithmetic, not a rating: no letter, band, probability of default or loss given default. The sections one at a time: lending_market_positions, lending_market_risk, lending_market_collateral. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The reserve id from lending_markets, e.g. morpho-blue-base-usdc-9103c3b4. |
| `limit` | integer |  | Daily lines per page, oldest first; left out, every day. |
| `offset` | integer |  | Where the page of daily lines starts (default 0). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_rate_sensitivity

Where lending rates jump: every lending market on its own rate curve. Utilisation against the kink (Aave V3 and forks: the reserve’s strategy read on chain, optimal usage, base, slope 1 and 2; Morpho Blue: the adaptive curve, target 90%, steepness 4, its rate at target backed out of the borrow rate read now), the zone (above_kink more than 1 pp past it, near_kink at it or within 5 pp below, below_kink), the withdrawals in dollars that would take utilisation to the kink (headroomUsd), and the supply and borrow rate after 5, 10 and 20% of the supply leaves (possible only up to the free liquidity). Totals by zone with the supply in each, and every market not modelled counted by why (model_not_read, model_mismatch, no_floating_rate, not_lent). Filters: protocol, chain, zone, minSuppliedUsd; limit and offset page the full answer. Instantaneous on the protocol’s own model; a model that does not reproduce today’s borrow rate is not used. Data and our arithmetic, not a rating. One market: id (a reserve id from lending_markets), free with its shocks; an id not in the last reading is a 404. Free: the totals and the five largest markets at or above their kink; every market with its shocks: PRO.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string |  | One market, the reserve id from lending_markets (e.g. aave-v3-ethereum-usdc): free, with its shocks. |
| `protocol` | string |  | Only this lending protocol, e.g. aave-v3, morpho-blue, spark. |
| `chain` | string |  | Only this network, as lending_markets names it. |
| `zone` | string |  | Only markets in this zone. |
| `minSuppliedUsd` | number |  | Only markets with at least this much supplied, in US dollars. |
| `limit` | integer |  | Rows per page with the full answer (default 100). |
| `offset` | integer |  | Where the page starts (default 0). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_liquidation_ladder

How close borrowers are to liquidation ACROSS lending markets (2026-12-04): every market that holds a borrower ladder (Morpho Blue; the Aave V3 code base: Aave, Spark, Tydro, HyperLend, Horizon; Compound V3; Venus, Compound V2 and Benqi), largest debt first, each with its debt in six buckets of distance to liquidation (under 2%, 2–5, 5–10, 10–20, 20–40, 40% and over; d = 1 − 1/HF, the fall of all collateral against all debt that brings the health factor to 1), what is already liquidatable, the debt-weighted distance and the top-10 borrower share; the buckets summed over the markets asked and, per protocol, the share of debt within a 5% fall. Filter by protocol and network. One market in full: lending_market_positions. Each market at its own snapshot time; a pool borrower with debt in two markets is counted in each. Data, not a rating. FREE (no address in it).

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `protocol` | string |  | Only this lending protocol, e.g. aave-v3, morpho-blue, spark, compound-v3, venus. |
| `chain` | string |  | Only this network, as lending_markets names it. |
| `limit` | integer |  | Markets per page (default 100). |
| `offset` | integer |  | Where the page starts (default 0). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_platforms

Lending platforms, listed the way vaults are (2026-11-28): Aave V3 (supplied in the USDC, USDT and WETH reserves ASPERN reads on Ethereum, Base, Arbitrum, OP Mainnet, Polygon and Avalanche) and Morpho Blue (what the vaults ASPERN lists allocate into its markets, not all of Morpho Blue). Per platform: networks, capital and what it is, markets, utilisation, reserves with days at 95% utilisation or more, agent-linked supply (Aave V3 only), and how many listed vaults use it; with the coverage strip against DefiLlama’s lending category (source and time said). One platform in full: lending_platform. FREE.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_platform

One lending platform as a vault page reads a vault (2026-11-28): capital per network (supplied, borrowed, free), yield (advertised against delivered per Aave reserve; for Morpho Blue the vault-vs-direct comparisons, market rates not read), depositors (the agent book and its denominator, vault depositors who also lend directly; supplier concentration not read), risks (utilisation and constrained-exit days, caps, frozen or paused, the pool’s owner, ACL admin and oracle as read on chain; for Morpho Blue the markets with a RED credit warning), agent economy by evidence class (the rest unknown, never human), and the vaults that lend through it. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The platform: aave-v3 or morpho-blue, as lending_platforms lists them. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_lending_attribution

What a vault should have earned from its allocations (2026-11-29): each lending market it lends into at ASPERN’s own realised supply yield over the vault’s window, read from the chain (a Morpho Blue supply share at both ends, an Aave reserve’s normalised income), not the protocol’s advertised rate, weighted by the vault’s allocation; against the vault’s own realised share-price return. Returns expected, what the protocols’ quotes would have said, the gap in pp/yr (the vault’s fee sits inside it), coverage (the share of the allocation with a realised market yield; the rest is not read, never zero) and the allocation that drags, named with its realised and advertised rates. Morpho V1 vaults of $10M+ on Ethereum and Base and vaults holding an Aave V3 aToken; any other vault answers not_read with why. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault slug or contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## staking_yields

Liquid staking and restaking, analysed rather than listed (the Yields group, 2026-11-29): Lido stETH/wstETH, Binance wBETH, ether.fi eETH/weETH, Rocket Pool rETH, Kelp rsETH, Mantle mETH, Coinbase cbETH, Renzo ezETH, Frax sfrxETH, Swell swETH/rswETH, StakeWise osETH, Liquid Collective LsETH and Stader ETHx on Ethereum, Lista slisBNB on BNB Chain, Benqi sAVAX on Avalanche, Jito JitoSOL, Jupiter JupSOL, Marinade mSOL, Binance BNSOL, Forward fwdSOL, Drift dSOL, DeFi Development dfdvSOL, Phantom PSOL, The Vault vSOL, JPool JSOL and Bybit bbSOL on Solana (since 30 Nov 2026 at least 80% of DefiLlama's two categories; coverage.headline says 'N tokens, $X of $Y (Z%)' with coverage.breakdown per protocol), read from the token contracts every six hours. Per token: delivered (the token's own exchange rate at the first block of the UTC day at both ends of 7, 30 or 90 days: simple annual and APY; before gas, points and restaking rewards in other tokens), the issuer's published rate with its basis and DefiLlama's figure beside it with the difference in pp (agrees within 1 pp, explained by method, or an unexplained fault), the days the rate fell inside the window (a loss to every holder), supply and its dollar value, agent-linked holders by evidence class with how many known agent addresses were asked (the rest unknown, never human), and the vaults that hold it, are denominated in it or lend against it. Across tokens: dispersion within a kind, native ETH staking implied from Lido's delivered rate before its fee, concentration of capital, coverage against DefiLlama's Liquid Staking and Liquid Restaking categories (source and time said). Our current Solana reader does not backfill historical account state, so its windows fill from our own readings; independently sourced history may be available and is labelled separately. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | The window delivered is measured over, default 30d. |
| `kind` | string |  | Only tokens of this kind. Leave it out for all. |
| `chain` | string |  | Only tokens whose supply is read on this network. Leave it out for all. |
| `protocol` | string |  | Only this protocol’s tokens, by its key as the answer lists it in filterOptions.protocols (e.g. lido, jito-liquid-staking). Leave it out for all. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## staking_yield

One staking token in full, by its id from staking_yields (e.g. lido-steth, rocketpool-reth, jito-jitosol): delivered over 7, 30 and 90 days (each not_covered with why where our history does not reach), the daily exchange-rate history, the days the rate fell, the issuer's rate and DefiLlama's with the difference, agent-linked holders per evidence class with the ten largest and the denominator, and the vaults that hold the token, are denominated in it or lend against it. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The token id from staking_yields, e.g. lido-steth. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## savings_rates

Yield-bearing dollars, analysed rather than listed (the Yields group, 2026-11-29): Sky sUSDS and sDAI, Ethena sUSDe, Ondo USDY and OUSG, Maple Syrup USDC and USDT, USD.AI sUSDai (Arbitrum), Falcon sUSDf, Frax sfrxUSD, Resolv wstUSR, Curve scrvUSD and Inverse sDOLA, and since 30 Nov 2026 the tokenized funds and the next issuers (Circle USYC, BlackRock BUIDL on nine networks, Superstate USTB, Spark spUSDC/spUSDT, Sky stUSDS, Centrifuge JAAA/JTRSY, Spiko USTBL/EUTBL/SAFO/eurSAFO, Re reUSD, Hastra PRIME, Apyx apyUSD, Securitize STAC, Midas mF-ONE/mTBILL/mHYPER/mAPOLLO, Avant savUSD, Gnosis sDAI) until at least 80% of the denominator, grouped by where the yield comes from (savings rate, basis trade, private credit, Treasury bills, money-market fund). coverage.headline says 'N tokens, $X of $Y (Z%)', coverage.breakdown per issuer, excluded what was left out and why. Per token: delivered (ERC-4626 convertToAssets, or the issuer's posted price for USDY and OUSG, at both ends of 7, 30 or 90 days), the rate set on chain (Sky ssr and dsr) or published by the issuer, DefiLlama's figure and the difference in pp with its state, the days the rate fell, supply, agent-linked holders by evidence class with the denominator, and the vaults that hold it or lend against it. Across tokens: dispersion within a kind, each token's premium over what the Sky Savings Rate delivered, concentration, coverage of DefiLlama's yield-bearing dollar pools (the definition said in full on the answer). Dollar value assumes one underlying unit is a dollar. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | The window delivered is measured over, default 30d. |
| `kind` | string |  | Only tokens of this kind. Leave it out for all. |
| `chain` | string |  | Only tokens whose supply is read on this network. Leave it out for all. |
| `protocol` | string |  | Only this issuer’s tokens, by its key as the answer lists it in filterOptions.protocols (e.g. sky-lending, circle-usyc, spiko). Leave it out for all. |
| `subtype` | string |  | Only tokens whose yield comes from this source (2026-11-30): lending-generated, Treasury fund, private credit, basis trade, reserve- or subsidy-dependent, mixed. Leave it out for all. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## curator_ratings

Vault curators by the ASPERN rating of their vaults (2026-12-10): each curator, as the operators list counts it, with its open vaults, open capital, how many of its vaults carry each letter A+ to D and the capital behind each, the vaults not rated, its capital by band (A, B, C, D) and the share in A-rated vaults. Ordered by quality by default: the most capital in A-rated vaults first, ties broken by B, then C and D. Free. A vault with no letter is not rated, never a low letter; capital is each curator’s own and is never added across curators.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `sort` | string |  | quality (default), capital or vaults. |
| `limit` | integer |  | How many curators; 100 by default. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## chain_risk

The ASPERN blockchain score of a network (2026-12-12, draft table): 1 (strongest) to 6 (weakest), the score a vault on that network carries as its blockchain factor. Four inputs, each with its source, evidence class and read time: security (an L2 that settles to Ethereum by its ETHBEAT, formerly L2BEAT, stage, with its five risks printed beside and not scored twice; an L1 by its active validator set read from the network itself, or a set its operator admits), maturity (block 1 read on chain), adoption (DefiLlama TVL) and the record of stops of block production or finality of 30 minutes or more in the last three years (measured on chain where block times show them, documented where they cannot; shorter stalls and reports a chain reading contradicts are printed, never scored). Start 3; stage 2 −2, stage 1 −1, stage 0 +1, not a rollup +2; 500 validators or more −1, under 50 +1; 5 years or more −1, under a year +1; $10B or more −1, under $250M +1; a stop in three years +1. `ceiling`: the most a vault rating may be on that network once the factor caps bind (shadow today, so no letter moves). A network whose security or age cannot be sourced is not graded, with why: never a default and never a low score; an input not read makes the score a floor (or weaker). Leave chain out for every network. Not a rating of the network’s token. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | One network by our id (base, ethereum, solana, arbitrum, optimism, polygon, bnb, avalanche, hyperevm, plasma …); leave it out for all. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## protocol_risk

The ASPERN protocol score of a lending or vault protocol (2026-12-12, draft table): 1 (strongest) to 6 (weakest). Five inputs, each with its source and read time: the age of this version (its core contract’s creation, or the first vault of it we track, or its listing, the last two as lower bounds), the protocol’s own published audit record (reports counted from its audit folder or security page, with firms and dates; a listing’s audit status is not a count and is not used), who can change the code (immutable, a vote or multisig behind a delay of a day or more, a shorter path, one key; read on chain where the governance job reads it), its risk tools (isolated markets, caps, a guardian or sentinel, timelocks, a pause) and losses of user funds from its own code in the last three years (made whole +1, not made whole +2; an earlier version’s or a sibling product’s loss printed, never scored). Start 3; under three years the best score is 2. A vault’s protocol factor is the weaker of its own protocol (Morpho Vaults V2, Morpho Vaults V1, Euler V2, Kamino Earn, Lista Lending) and the protocol of the markets it lends into (Morpho Blue, Kamino Lend). `ceiling` as in chain_risk (shadow today). Not graded with why where the age or the change path cannot be sourced: never a default, never a low score; audits or risk tools not catalogued make the score a floor. Leave id out for every protocol. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string |  | One protocol: a catalogue key (morpho-vaults-v2, morpho-vaults-v1, morpho-blue, euler-v2, kamino-lend, kamino-earn, lista-lending) or a protocol facts id (aave-v3, spark, compound-v3, fluid …); leave it out for all. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## pendle_markets

Pendle's live markets (2026-12-08), read hourly from Pendle's own public API on every chain it runs that we read (Ethereum, Arbitrum, Base, BNB Chain, Monad, HyperEVM, Plasma, X Layer, Robinhood Chain and others). Per market: the fixed APY a PT (principal token) locks if held to maturity, the underlying's variable APY now and the premium between them, the AMM pool's liquidity, the market's value locked, the maturity, the PT, YT, SY and market addresses, and whether we confirmed the maturity and the tokens from the PT contract. `maturities` groups markets by date, soonest first. PT is a fixed-rate product (find_yields lists it under type fixed, protocol Pendle); its way out is selling on Pendle's AMM before maturity (the price can move) or redeeming at maturity: a stated mechanism, not tested by us. YT is NOT listed as yield (a leveraged bet on a variable rate, worth nothing after maturity). LP is listed with Pendle's own figures and is not in the AMM pool index. Every figure is Pendle's, named as such; a missing figure is null, never 0; the fixed rate is fixed in the underlying, not in dollars. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | A network key (ethereum, arbitrum, base, bnb, monad, hyperevm, …); every network where absent. |
| `q` | string |  | Text in the underlying’s name, the PT symbol or an address (sUSDe, PT-USDe). |
| `minUsd` | number |  | Only markets of at least this size in US dollars. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## native_staking

Native staking, the chain's own and no token (2026-11-30): Ethereum, Solana, Hyperliquid, BNB Chain, Cardano, Tron, Avalanche, Sui, Polkadot, Cosmos Hub, NEAR and Aptos, read from each chain's keyless public endpoints every six hours. Per chain: total staked (read from the chain, valued at a named price), the protocol's expected rate computed from its own parameters (gross, and net of commission where read), what a staked unit realised over 7, 30 or 90 days from the chain's reward data per epoch or era (not_read with why where the chain gives no history; never the expected rate in its place), commission, and each network's exit conditions fact by fact (asset usable while staked: Cardano's ADA stays spendable, most others are locked or unbonding; delegation delay; first and last reward; unbonding; slashing and its rules; validator against delegator; a fact not held is null, 'Data not available yet'). Each gap names the expected value it is against (gross, or net as published). Coverage of stake in the defined N-chain sample (the analysed chains plus those whose total stake a keyless endpoint gives TON, Hedera, Cronos POS, Injective, Algorand, Celestia, Tezos, Sei, dYdX, Kava, Osmosis, read for their stake only), with the realised rate's share of that sample by value beside it and the chains outside it named as unknown outside the denominator. Liquid staking tokens are staking_yields. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | The window the realised rate is measured over, default 30d. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## savings_rate

One yield-bearing dollar token in full, by its id from savings_rates (e.g. sky-susds, ethena-susde, maple-syrupusdc): delivered over 7, 30 and 90 days with the days the rate fell, the daily history with the rate set on chain where there is one, the issuer's and DefiLlama's figures with the difference, agent-linked holders per evidence class and the vaults linked to it. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The token id from savings_rates, e.g. sky-susds. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## amm_pools

AMM pools the vaults use, analysed rather than listed (the Yields group, 2026-11-29): the concentrated-liquidity pools that vaults ASPERN lists hold liquidity in, found on chain (balanceOf on the Uniswap V3 and V4, PancakeSwap V3 and Aerodrome Slipstream position managers for every EVM vault contract of $1,000+), ranked by the vaults' capital in them; read in the first build: Uniswap V3 and V4 on Ethereum. Per pool: TVL, fee tier and the protocol's share, fees and volume over 7 or 30 full UTC days from the pool's swap events and the pool fee APR against the mean TVL (never a position's return), DefiLlama's APR beside ours (agrees only within 1 pp and 25% of each other; small_gap; explained; or an unexplained fault, under review), each vault position (range, in or out of range, its dollar value and share of the pool) with a benchmark: one unit of liquidity in that range over the window against holding the tokens it held at the start, fees and the price-move loss apart (a benchmark, never the vault's P&L; ranges the vault re-set inside the window are named), the days the price sat in the range, depth within 1% and 2% with and without the vaults' own liquidity, the cost of selling $100k and $1M and of the vaults leaving into what is left, and agent-linked LPs by evidence class with how many known agent addresses were asked (the rest unknown, never human). Also the discovery denominator: vaults asked, vaults holding position NFTs, those counted but not enumerated and why. Incentives are not read. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | The window fees are summed over, default 30d. |
| `family` | string |  | Only pools of this DEX family. Leave it out for all. |
| `chain` | string |  | Only pools on this network, e.g. ethereum. Leave it out for all. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yield_matrix

What each Yields product type measures, judged from the data (2026-11-30): vaults, lending, fixed-rate lending (Morpho Midnight), liquid staking, savings rates and AMM pools against five questions: advertised (the venue's own rate read for 80% of capital), delivered (a 30-day figure for 90% of capital), your position (an address's holding and realised result read, shown in the portfolio), risk and exit (every product names its exit path and 90% of capital has a measured exit signal with its time) and who took part (holders read by evidence class for 80% of capital). Each cell: available, partial or not read, the measured share against its threshold, and the largest gaps with why and the date a history backfill completes where depth is the cause. Capital is each area's own and never added; agent-linked is only among the addresses checked, the rest unknown, never human. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yield_exits

The way out of each staking and savings token ASPERN reads (2026-11-30), and since 2026-12-02 DAY BY DAY: each row's `daily` says today's redemption state (open: works on its normal terms; slowed: a longer queue or cooldown, or less free than the probe; closed: refused, paused or nothing free; null = not read, never open by default) with its method (observed, derived, documented), the sale of $100k and $1M against the token's own rate (positive = discount, negative = premium), the instant redeem fee, and how many of the last 30 days were closed or slowed. With `product` (a staking or savings id, or lending:<reserve id>, vault:<vault id or slug>) the whole daily history of that product. Then: its exit path (instant, withdrawal queue, cooldown, unbonding, through the issuer) in the issuer's words, what selling $1M of it into the market returns now against the token's own exchange rate (KyberSwap on EVM, Jupiter on Solana, with the time: the discount a holder who cannot wait takes; a quote, not a fill), Lido's unfinalised stETH and its estimated wait, and Ethena's cooldown read on chain. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `area` | string |  | Only this area; both when left out. |
| `product` | string |  | Since 2026-12-02: one product’s daily exit history: a staking or savings id (lido-steth), lending:<reserve id>, vault:<vault id or slug>. |
| `days` | number |  | With product: days of history, 1 to 1100 (default 365). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yield_protocols

Facts about the protocols behind the yield products ASPERN lists (2026-11-30): lending platforms, Morpho Midnight, staking and savings token issuers and AMM venues, one record each with the facts a later rating could score, and NO score, letter, band or rank derived from them: first contract deployed (explorer creation), listed on DefiLlama since, our first reading, deposits at today's prices over 30 and 90 days (change and worst fall, from ASPERN's own daily history so price moves are not read as flows), DefiLlama TVL, audits as listed, bug bounty (Immunefi), per contract read whether it is upgradeable and who administers it (a key, a Safe m-of-n, a timelock with its delay, a governor; one hop behind a ProxyAdmin), paused, verified source, known incidents (DefiLlama hacks by protocol id, returned funds) and oracle providers. Every fact has its source, time and evidence class (on chain, our history, explorer, third-party dataset, issuer, documented); a fact not read says why and is never a zero. A summary says how many protocols each fact is read for. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `area` | string |  | Only protocols with products in this area; all when left out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yield_protocol

One protocol's whole facts record from yield_protocols (2026-11-30), with NO score, letter, band or rank: its contracts one by one (deployed, verified, upgradeable and how, admin kind with Safe threshold or timelock delay, paused), incidents, oracle providers, dependencies (what the yield rests on, documented), and per product: rate behaviour over 30 and 90 days from ASPERN's own history (advertised mean against delivered, the spread, standard deviation of the daily figure, days the rate spiked or sat at zero, days at 95%+ utilisation), the exit (withdrawal path, free liquidity now, a $1M market quote, queue, days withdrawals were constrained), the largest holders' share where every holder is indexed, the agent-linked share among the addresses checked (the rest unknown, never human) and the oracle feed with its age. Since 2026-12-02 also who can change it, per network: whether the core contract can be replaced and by whom, walked to a single key, a multisig (m of n), a timelock (its delay) or a governance vote; who can pause it and whether it is paused now; Aave's Pool, Emergency and Risk admins; a Solana program's upgrade authority and its Squads multisig; for Morpho, the owner, guardian and timelock of the vaults we list. Every fact has source, time and evidence class; not read says why. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | A protocol as yield_protocols lists it, e.g. aave-v3, lido, sky, ethena. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## address_positions

An EVM address's positions outside vaults, across product types (2026-11-30): staking and savings tokens it holds (valued at the token's own rate, with the realised result from entry from its transfers, first in first out, against ASPERN's daily rate history, in the token's underlying; reconciled against the balance and said where the transfers explain only part of it), Aave, Spark and Compound V3 supply balances with the market's 30-day delivered rate, Morpho Midnight credit among the lenders read, and Uniswap V3 and V4 position NFTs opened on chain (pool, range, in range, value where the pool is read). Networks read and not read are listed. Vault shares are on address_vault_results. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | An EVM address, 0x + 40 hex. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## amm_pool

One AMM pool in full, by its id from amm_pools (family-network-token0-token1-fee, e.g. uniswap-v3-ethereum-weth-weeth-100): identity, four cards with source and quality, windows of 1, 7, 30 and 90 days, quotes at $10k-$1M each way; fees, volume and pool fee APR (not a position's return) over 7 and 30 full days from swap events (each not_covered with why where the days read fall short), the daily history (price, tick, active liquidity, TVL, swaps, volume and fees), DefiLlama's figures and the accuracy check, every vault position with its 7- and 30-day benchmark against holding the tokens (fees and the price-move loss apart; a benchmark, never P&L), depth with and without the vaults, the cost of leaving, and agent-linked LPs per evidence class. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The pool id from amm_pools. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## amm_pool_rating

The ASPERN rating of one AMM pool for a liquidity provider: one letter A+ … D (no probability of default), from seven components with published weights (draft, for the owner’s approval): asset quality 25, pair price risk 20, depth and exit 15, yield against impermanent loss 10, LP concentration 10, contract and protocol 10, track record 10. Asset quality grades every token 1–6 from our registers (stablecoin, native coin, wrap, bridged copy, staking token, tokenized stock, fund or commodity, a vault we rate) with measured steps; the weaker token leads. Pair price risk is the asset-pair risk of the weaker token (held at 3 where one liquidity provider holds more than 20% of the pool; the pool prices from its own reserves, so no oracle adjustment) and the pair’s measured volatility (the two tokens’ daily closes over 90 days, else the pool’s own price over 30) with the impermanent loss it implies. Depth and exit: the dollars that move the price 1% on the thinner side and the cost of leaving $10k, $100k and $1M. Yield against impermanent loss: 30 days of fees against the full-range loss over the same days. LP concentration: the largest provider’s share from our register of position NFTs. Contract and protocol: the venue’s age, audits only where recorded, incidents of its own code, a V4 pool’s hook. Track record: the pool’s age (a lower bound) and its largest TVL fall. Every component prints its sub-points with evidence keys and read times, the step that set its letter, what would move it, open points and inputs read against asked; caps are rules (paused or deprecated C−, too thin to exit C, a token in the weakest class or in none of our registers B−, a component at D B−, asset quality or depth not rated B+); `peers` lists every pool of the same two tokens with its letter. A part not read is not rated, never a low letter. Not a credit rating and not any position’s return. `linked` (shadow, 12 Dec 2026): the letter with a rated vault-share or stock token at its letter of the day before, beside the letter. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The pool id from amm_pools (wide.rows[].id, e.g. uniswap-v3-ethereum-usdc-weth-500-88e6a0, or a vault-held pool’s id from rows[].id). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## perp_venues

Perpetuals venues ranked by activity, with an experimental risk letter beside each. Two rankings never mixed: the order is by open interest (each venue’s own figure: one side of each contract on an order book, every trader position against the pool on a pool venue; a floor ranks by its floor and says "at least"), and the ASPERN perpetuals venue rating (aspern-perp-rating-v1, experimental, draft weights; A+ … D, no probability of default) is printed beside it. Per venue: 24-hour volume, traders (each venue’s own measure, or not read with why), the machine share of the flow (a floor; a bot is not an AI agent), liquidations, the most extreme funding, 7- and 30-day changes on whole UTC days; the daily open interest and volume by venue; the venues’ LP vaults (HLP, GLV and the largest GM pools, MegaVault, the Veranta tranches, Ostium’s vault, LLP, JLP, SLP) with return, fall from a peak, P&L against traders where readable and the vault rating’s letter where one exists. Read: Hyperliquid, GMX, dYdX, Veranta (formerly Avantis), Ostium (phase 1), Lighter, Jupiter Perps, trade.xyz, Strike Finance (phase 2); Drift listed as not read yet, with why. `total`: open interest across the venues read, labelled as a sum of each venue’s own reported figure (at least where one is a floor), with the venues read and the largest; `leaders`: venues by open interest and LP vaults by value, two lists. A figure not read is null with why, never zero. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## perp_venue

One perpetuals venue in full: its row of the activity ranking, its ten largest markets (open interest, volume, funding, mark against index, leverage ceiling, depth within 1% where read), its daily series, its LP vaults, the documented facts with their sources and review dates (oracle design, settlement, where orders and fills are recorded, who can change the code), the events on its record (losses, manipulation, ADL; another product of the same family printed, never scored), and its experimental rating: eight components (price integrity 15, liquidation and backstop 20, book depth 15, concentration 10, leverage and funding 10, control and settlement 15, incident and downtime record 10, transparency 5; draft weights), every sub-point with its value, its effect, its evidence key, observed time and freshness limit, every active cap, what would move it. An input past its limit still counts at its last value with the not-read ceiling on top: a lapse never raises a letter. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `venue` | string | yes | hyperliquid, gmx, dydx, avantis (Veranta), ostium, lighter, drift, jupiter, tradexyz or strike (key, name or former name). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## tokenized_market

THE TOKENIZED-ASSET MARKET IN ONE VIEW (2026-12-12): stablecoins, tokenized funds and treasuries (BUIDL, BENJI, USYC, OUSG, USDY, USTB, WTGXX, TBILL, JTRSY, JAAA, STAC, Spiko, mTBILL), tokenized stocks and tokenized commodities. Per row: market cap (each dollar once: stablecoins by circulating supply per network, funds at NAV over the issuer’s own contracts, stocks outside the issuers’ wallets and bridge custody, commodities with mirrors kept beside), native vs bridged supply, DeFi TVL (supplied to lending reserves, posted as lending collateral, its own side of AMM pools; vault deposits shown and never added), the counts of assets, issuers, issuer domains (countries), networks and DeFi venues, the share on Ethereum and its L2s from a published list, holders where a register exists, drift-index quality, and what is not seen. Five columns of bubbles per row (issuer domain, issuers, assets, DeFi venues, networks), each with its share and a link. A comparison block sets our totals against BlackRock’s paper of 2 Dec 2026 ($297B of stablecoins and $31B of tokenized RWAs as of 31 Oct 2026, Ethereum and L2s 53% and 51%), with what each side holds. Narrow every row to one network with `network`. A figure not read is null with why, never zero. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `network` | string |  | Narrow every row to one network, by key (ethereum, bnb, solana, stellar …); every network when left out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## network_heads

OUR OWN HEAD RECORD OF ONE NETWORK (2026-12-12): every five minutes up to three public endpoints of the network are asked for the newest block; the observations, the median age of the head, how many endpoints agreed, the largest age each hour, and the stops seen: the head not moving past the network’s own threshold (thirty of its blocks, at least two minutes), each bounded by the observations either side (atLeastMinutes, atMostMinutes), never measured to the block. A round no endpoint answered is our reader, counted in `unanswered`, never a stop. The EVM networks of the network catalogue; the record starts on the first run, earlier stops are the catalogue’s documented record (chain_risk). Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string | yes | The network, e.g. ethereum, base, monad. |
| `days` | number |  | Days back, 1 to 90 (default 7). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## tokenized_market_history

THE TOKENIZED-ASSET MARKET DAY BY DAY (2026-12-12): stablecoins, tokenized funds, tokenized stocks and tokenized commodities, each a daily series in dollars, never added together; or, with `row`, one row by network (the largest eight apart, the rest as one). Built from the same cells the market view adds up (tokenized_market), stored every six hours; each day is that day’s last reading. History starts on the first day the job stored and is never reconstructed: a day not held is a gap, never a zero, and a cell without dollars is counted in `unvalued`, never added as zero. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `days` | number |  | UTC days back from today, 1 to 366 (default 90). |
| `row` | string |  | One row by network; every row, each on its own, when left out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## find_commodities

Tokenized commodities (2026-12-01): every gold, silver and uranium token ASPERN reads (XAUt, PAXG, Kinesis KAU and KAG, Matrixdock XAUm and XAGm, VNX, DGLD, GoldZip, Goldfish, Comtech, uranium and others), ranked by value at spot. Per token: supply read on chain per network and summed only over deployments that issue units (bridged forms such as XAUt0 are shown apart and never added; an issue with a network not read is said as partial), ounces, value at the Chainlink XAU/USD or XAG/USD spot (not a market price), whether the market price holds the metal per token at spot (holds within 1%, drifts to 5%, breaks beyond; a pool under $10,000 is said, not judged), the largest holder register read, contract control (upgradeable, pausable, blocklist, OFAC SDN matches of the control addresses and largest holders), and DeFi use by kind (vault deposits, vault collateral, lending reserves, markets) never summed across kinds. Since 2026-12-01 also energy (JMWH), crop (Justoken) and diamond (Ctrl Alt) tokens, AZG, Ondo’s SLVon, GLDon and IAUon and MG999, read on EVM networks, Solana, Sui, TON, Tron, Tezos and the XRP Ledger; per token distributed or represented with its source, domicile, NAV (metal per token at spot) with its 1-month and 1-year return, and holders summed across networks. A figure not read is null with why, never zero. Filter by metal or type. Per platform: commodity_platforms. Free. Not investment advice.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `metal` | string |  | Only one underlying (energy, agricultural and diamond since 2026-12-01; platinum, palladium, copper and basket since 2026-12-02, energy now also oil and gas); all when left out. |
| `type` | string |  | Since 2026-12-01: distributed (moves freely on chain) or represented (a record of an off-chain asset, whitelist or not transferable); all when left out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## commodity_platforms

Tokenized commodities by platform (2026-12-01): per issuer or platform (Tether, Justoken, Paxos, BT Asset Hub, Pleasing, Matrixdock, Ondo, Ctrl Alt, Kinesis, Streamex, Libeara and others) the tokens it issues, their value at spot summed from our own on-chain readings (supply x metal per token x the Chainlink XAU/USD or XAG/USD reference), its share of the total, the change over 30 days (units then from our daily history, spot then from Chainlink’s rounds; null with why until the history reaches back), its networks, the holder registers read added up, and how many tokens are distributed (move freely on chain) or represented (records of an off-chain asset, whitelist or not transferable). Energy, crop and diamond tokens have no spot reference: listed, not valued, never zero. Filter by type. Free. Not investment advice.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `type` | string |  | Only distributed or represented tokens; all when left out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## commodity_check

One tokenized commodity in full, before you buy it, lend against it or accept it as collateral (2026-12-01): by key, symbol (PAXG; XAUt0 resolves to XAUt) or contract address. Every deployment with its supply, market price and gap to the metal at spot, owner, pause, blocklist, upgradeability and OFAC SDN screening of the control addresses and largest holders; the issuer’s terms (entity, jurisdiction, custodian, vault location, redemption minimum, fee, delivery, attestation) with their sources and the day recorded, marked secondary where only a secondary source gave them; the vaults and lending markets that hold it or lend against it; and one point a network a day. A figure not read is null with why, never zero. Free. Not investment advice.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | A key (xaut), a symbol (PAXG) or a contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## commodity_peg_history

The hourly peg of one tokenized commodity per network (2026-12-01): every reading of the deepest stablecoin pool against the metal the token stands for at Chainlink spot, with its band (holds within 1%, drifts to 5%, breaks beyond), the widest gap up and down with when, and the judged hours outside 1%. By key, symbol (PAXG; XAUt0 resolves to XAUt) or contract; 1 to 2160 hours back, 168 by default. A reading on a pool under $10,000 or a stale reference is kept but not judged (deviation null), never zero. History starts with the table on 2026-12-01. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | A key (xaut), a symbol (PAXG) or a contract address. |
| `hours` | integer |  | Hours back; 168 when left out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yield_history

One yield product's history in one standard (2026-11-30): a lending market, a staking or savings token, an AMM pool or a vault, one reading per UTC day per metric over 30d, 90d, 365d or max. Lending: the advertised supply rate, delivered (from the supply index), reward emissions to suppliers and to borrowers, the borrow rate, utilisation, value supplied, borrowed and free in dollars, the maximum LTV, and (SINCE 2026-12-02, key liqBonus) the liquidation bonus. Tokens: delivered from the exchange rate, the issuer's rate, the rate set on chain, supply and the rate itself. AMM pools: fee APR, TVL, volume, fees, price. Vaults: our recorded quote, delivered from the share price, rewards, the venue's published history, the share price. Every rate carries its trailing 7- and 30-day averages (null where fewer than half the window's days are held). A metric with no day read is listed under notRead with its reason and is never 0. The same series the product pages draw; GET with format=csv for the file. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `area` | string | yes | The product type: lending, staking, savings, amm or vault. |
| `id` | string | yes | The product id its list gives (lending_markets, staking_yields, savings_rates, amm_pools), or a vault slug or address. |
| `range` | string |  | How far back, default max. |
| `metrics` | string |  | Comma-separated metric keys to keep (e.g. advertised,delivered,borrow); all the area carries when left out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## find_yields

Find: the eligible yield products in one list (2026-11-30; those taking an asset family ASPERN lists, placed by contract address; `eligibility` gives, per type, eligible here against listed in its own area, e.g. 5 of the AMM pool index's pools): vaults, lending markets, savings and staking tokens, fixed-rate offers and AMM pools, one row each, with what it returned over 7 or 30 days, the current quote, and two named gaps (since 2026-12-01): vsCurrentQuote (return minus the quote now) and vsPastQuote (return minus the mean quote over the same days, with that mean's days and convention), each with pp from the shown figures, exactPp unrounded, and state comparable | not_comparable with notComparableWhy (never a number without both sides); size, the way out with its evidence level (exitEvidence: unverified, mechanism_stated, available_now; simulated and settled not carried yet), risk signals, agent-linked share, and three attributes from the tokens' contract addresses: stablecoin (every token held is a dollar or euro stablecoin), single exposure (one asset; every product but a pool) and IL risk (none, low for two tokens of the same kind, yes for two that move apart or one we cannot place). With a 30-day stability score (1 / (1 + coefficient of variation) of the daily rate; null with the reason where not measured, never 1). Filters: type, network, protocol, asset, size, an APY range on delivered or advertised (a product without the figure is in no range), the attributes, exit and presets (stables, eth, btc, sol, staking, savings, fixed, safe: 'Meets selected evidence filters', filters and not a verdict of safety). Sorted and paged, with facet counts. rank=guided (Find yield): measured return first, then measured but more than amountUsd can leave now, then quote only, with the nearest alternatives when little matches; no score. Each row carries its ASPERN rating; minRating floors it. Sizes are never added up. Free. Not advice.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | The window delivered is measured over, default 30d. |
| `type` | string |  | Only this product type (perp_lp since 2026-12-12: a perpetuals venue’s LP vault). |
| `chain` | string |  | Only this network, e.g. ethereum. |
| `protocol` | string |  | Only this protocol, by its name as the rows give it (e.g. Aave V3). |
| `asset` | string |  | Only products taking this asset family: usdc, usdt, eth, btc, sol, eurc and the others yields_by_asset lists. |
| `minUsd` | number |  | Minimum size in US dollars. |
| `maxUsd` | number |  | Maximum size in US dollars. |
| `apyMin` | number |  | Lowest APY, as a fraction a year (0.04 = 4%). A value above 1 is applied as sent and said in filterNotes. |
| `apyMax` | number |  | Highest APY, as a fraction a year. |
| `apyMinPct` | number |  | Lowest APY in percent a year (3 = 3%); send this or apyMin, not both. |
| `apyMaxPct` | number |  | Highest APY in percent a year; send this or apyMax, not both. |
| `apyOn` | string |  | Which figure the APY range applies to, default delivered (delivered_else_quote under rank=guided: the measured return, the quote only where none is). |
| `stablecoin` | boolean |  | true: only stablecoin positions; false: only the rest. |
| `singleExposure` | boolean |  | true: only one-asset positions; false: only pools. |
| `ilRisk` | boolean |  | true: only positions with impermanent-loss risk; false: none or low. |
| `exit` | string |  | Only products with this way out. |
| `exitEvidence` | string |  | Only rows whose way out rests on at least this evidence; mechanism_stated drops the unverified. |
| `minRating` | string |  | Since 2026-12-12: a floor on the ASPERN rating each row carries (rating.letter), the vault list’s own: minRating=B keeps B, B+ and every A. A row with no letter never passes: not rated, not read just now, or a product type with no rating method yet (savings and staking tokens, fixed-rate offers). ratings.floor counts what it left out, by reason. Lending-market and AMM pool letters are draft weights. |
| `preset` | string |  | A preset filter; safe is 'Meets selected evidence filters' (not a verdict of safety): one asset, an instant way out whose evidence is at least stated, no bad signal among those read, and, where a past quote is held, a return at least that quote less 0.5 pp. |
| `q` | string |  | Text to look for in the name, protocol, token or network. |
| `sort` | string |  | Sort key, default delivered. gap: return minus the mean quote over the window (vsPastQuote); gapNow: return minus the quote now (vsCurrentQuote); rating (since 2026-12-12): the ASPERN letter, A+ first, a row with no letter last either way. |
| `dir` | string |  | Direction; missing figures go last either way. |
| `page` | number |  | Which page of the list, from 1. |
| `pageSize` | number |  | Rows a page, 1 to 250, default 50. |
| `amountUsd` | number |  | The amount to put in, US dollars: each row adds fitsAmount (fits, tight, exceeds, not_read, locked) against what can leave now, read on chain; a way out only stated is not_read, never fits. |
| `rank` | string |  | guided: measured return first (highest first), then measured but more than can leave now or locked, then quote only (labelled); adds the guided block with the nearest alternatives when fewer than three match. sort and dir are then not applied. No score. |
| `leave` | string |  | now: an instant or utilisation-limited way out that takes the amount; onchain: what can leave is read on chain and takes the amount. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yields_by_asset

Where an asset earns, across every product type ASPERN reads (Yields by asset, 2026-11-29): for one asset (usdc, usdt, eth, btc, sol, eurc, usds, dai, usde, pyusd, rlusd), every vault, lending market, savings token, staking token, fixed-rate offer (Morpho Midnight) and AMM pool that takes it, placed by the contract address of the token, never by ticker. Per product: size, the quote standing now and what one unit delivered over 7 or 30 days, both as an APY (the change over the window compounded), the gap from the shown figures, the way out (instant, queue, at maturity, limited by utilisation, not read), the risk signals read and named (a vault's ASPERN rating, utilisation peaks, incidents, collateral, concentration; never a score), the agent-linked share where read, and each reading's time. Sorted by delivered; filters by product type, network, minimum size and exit. With a headline computed from the figures, the chart data, what is left out and counted, and each source's freshness. Leave asset out for the index of every family. A missing figure carries its reason and is never 0; agent-linked is only among the addresses checked, the rest unknown, never human. Free. Not advice.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `asset` | string |  | The asset: usdc, usdt, eth (or weth), btc (or wbtc, cbbtc), sol, eurc, usds, dai, usde, pyusd or rlusd. Leave it out for every family. |
| `window` | string |  | The window delivered is measured over, default 30d. |
| `type` | string |  | Only this product type (perp_lp since 2026-12-12: a perpetuals venue’s LP vault). |
| `chain` | string |  | Only products on this network, e.g. ethereum. |
| `minUsd` | number |  | Only products of at least this size, in US dollars. |
| `exit` | string |  | Only products with this way out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## credit_map

The credit map: what secures the debt, where it is lent, and which vaults supply the markets, as a graph Assets → Markets → Vaults. Collateral classes (wrapped bitcoin, ether, staked and restaked ether, stablecoins, yield-bearing dollars, fixed-yield, gold, treasuries, stocks, private credit, other coins) with member tokens; lending markets (Morpho Blue markets; Aave, Spark, Compound, Kamino… pools per network); the vaults that supply them. Each node carries FACTS, not a rating: utilisation, free liquidity, debt at health factor 1.10 or less (not an expected loss), liquidation events, drift, and its identity (network, contract or market id, LLTV, protocol version) so two of one name differ. Since 2026-12-05 (credit-map audit): every edge has a `type` (collateral, pool-supply, vault-supply, pool-holding) and a sentence from that type alone; a market's impaired flag is beside the edge (`marketImpaired`), never its meaning, and each impaired market names its evidenced states (not currently withdrawable, oracle unusable, bad debt realised, economically impaired, recovery unknown; low liquidity alone is not a loss). One `displayMetric` per view orders, labels and draws every node (`display`); unread collateral is a labelled proxy, never summed. Every quantity carries `observed` (source time, assembly, block, age, fresh/stale/missing); `freshness` gives the assembly time, the oldest material input and stale and missing counts; a vault's share of a market read over two hours apart is indicative. Modes: vault-exposure, collateral-markets, concentration, impaired. from=vault reads vaults → markets → collateral → what it wraps → asset class (`vaultChain`); `endsAt` sums supply by class. Coverage adds up and names its denominators; the DefiLlama comparison is an estimate with its inputs. Since 2026-12-06 a real-world class (stocks, gold, treasuries, private credit) carries `inIssue`: what is in issue of it, the share on the map and its page (null where no total is read). Not read is null with why, never zero. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | Only markets and vaults on this network, e.g. ethereum. |
| `protocol` | string |  | Only markets of this protocol: morpho-blue, aave-v3, spark, compound-v3, euler, kamino… |
| `class` | string |  | Only markets taking this asset class as collateral or supply. |
| `minUsd` | number |  | Only markets and vaults of at least this size, in US dollars. |
| `focus` | string |  | Keep one node and its whole path: a node id, or lending:<reserve id>, vault:<slug>, family:<asset> (usdc, eth, btc…) or class:<asset class>. A focus not drawn says why in focus.state: not_found, filtered_out (with filteredBy) or hidden_by_measure (with showWith). |
| `limit` | number |  | How many markets and vaults are drawn in full, 1 to 200 (default 40); the rest are folded into one node per column. |
| `measure` | string |  | One measure on one scale (markets ordered by it), or all three (default; widths comparable only within a kind). |
| `impaired` | string |  | Markets flagged impaired: apart from the drawing and its order (default), drawn with the others and marked, or alone. |
| `mode` | string |  | A task mode: sets its own measure and impaired setting (one scale each). Added 2026-12-05. |
| `from` | string |  | Read from the collateral (default) or from the vault: vault adds vaultChain, vaults → markets → collateral → what it wraps → asset class (the former dependency map). |
| `curator` | string |  | Only this curator’s vaults and the markets they supply, by name as in facets.curators. |
| `fresh` | string |  | SINCE 2026-12-12: `only` draws just the links whose reading is inside its source’s policy (and the markets and vaults they reach); `staleHidden` says how many links and dollars were left out. Leave it out for every link, each marked with its age. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## cross_checks

How ASPERN’s published figures hold against independent readings of the SAME metric, from the last cross-check run (every six hours). Per check: the subject, the metric and its definition, our value with its time, block and lineage, the outside value with its source, read time and block where there is one, units, absolute and relative difference, the tolerance rule and why, how the two times align (same_block, same_window, near, unaligned) and a verdict: agree (tight band at the same block or window), within_tolerance (the stated band, or equal at two moments), disagree, not_comparable (different definitions or times that cannot be aligned: never agreement) or source_unavailable. Families: vault (totalAssets at our block, the Morpho API, DefiLlama yields, asset price, share price, APY), stock (supply and issuer wallets at our block, price against Finnhub or DefiLlama), stablecoin (CoinGecko, Kraken, DefiLlama live, the Ethereum supply bound), agent (ERC-8004 at our block and 8004scan, x402 windows and ACP v3 recounted from logs), flow (deposits and withdrawals re-read from receipts, with the raw amount, decimals, both prices and the price time) and lending (rates and the income index at our block, Aave’s API, DefiLlama). independence: independent, chain_reread (the chain at our block) or same_upstream (our own source: tests staleness and units only). A same-block re-read is judged on the raw integers (rawComparison; raw, decimals, blockHash and rpc host on each side): equal is agree, a different block hash is not_comparable. notComparableKind names why a check is not comparable (block_hash_differs, block_label_unverified, block_context_differs, price_basis_differs, convention_differs, definition_differs, time_unaligned, no_figure); none counts toward agreement. A sample per run, not every figure. Disagreements come first; each key-metric disagreement carries an open explanation or alerted the operators. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `family` | string |  | Only checks of this family: vault, stock, stablecoin, agent, flow or lending. |
| `subject` | string |  | One subject: a vault slug, chain:address for a stock token, stablecoin:usdc, erc8004:base, or a contract address. |
| `verdict` | string |  | Only checks with this verdict; disagree lists what to look at first. |
| `metric` | string |  | One metric key, e.g. total_assets_units, tvl_usd, price, gross_supply_units, erc8004_registrations, flow_amount_usd, liquidity_index, supply_apr_mean_30d. |
| `limit` | number |  | Checks returned, default 100, at most 500. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yield_crosscheck

How ASPERN’s yield figures compare with independent sources (2026-11-29), from the last cross-check run (every six hours). Lending markets: each reserve’s supply APR re-read on chain at the block of our reading, the income index the delivered figures rest on (same), the APR against DefiLlama’s apyBase (an APR for Aave despite its name), the APY against Aave’s own API, utilisation against Aave’s API, and the 30-day mean against DefiLlama’s. Vaults: the advertised base rate of the largest vaults DefiLlama lists against DefiLlama (Morpho, Euler and Lista independent; DefiLlama-listed venues the same upstream). Per row ours, theirs and the gap in percentage points in one convention, the verdict and the explanation where the two measure differently (Morpho’s six-hour realised rate against DefiLlama’s other window). Material: more than 1 pp, a fifth of a rate under 5%, or 5% of a rate of 20% or more. not_comparable is never agreement. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `family` | string |  | lending or vault; both when left out. |
| `chain` | string |  | One network, e.g. ethereum or base. |
| `material` | boolean |  | true: only the figures apart by more than the line; false: only those within it. |
| `limit` | number |  | Rows returned, default 200, at most 500. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yield_reconciliation

Reconciliation cards and the competitor mismatch queue (2026-11-30, Yield audit §2.3 and §8). Without arguments: every open comparison of ASPERN’s yield figures with a competitor (staking and savings tokens against DefiLlama; lending and vault figures of the cross-check run), each with its status (Matched, Method differs, Unresolved, Confirmed issue) and why, and the list of cards. With area and id (e.g. savings, usdai-susdai): one card in full: our 30-day window and DefiLlama’s figure with exact periods and read times, the token, network and contract, our exchange rate at both ends with block links, DefiLlama’s method from its own fields (apyMean30d is a mean of daily rates, not a share-price change), every exchange-rate jump in the window traced to its transaction and classified (yield, accounting adjustment, reserve subsidy, unknown), our measured figure with the jumps and an ANALYTICAL SENSITIVITY without them (never the correct yield), the verified snapshot with its date, and the daily snapshots of both sources. Quote the status with its reason; Method differs and Unresolved call neither side wrong. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `area` | string |  | With id: the card of one token. |
| `id` | string |  | The token, issuer-token (e.g. usdai-susdai). Needs area. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## usd_outcome

What a yield paid in tokens did in dollars (2026-11-29). For a vault (slug), a lending reserve (e.g. aave-v3-ethereum-weth), a staking token (e.g. lido-steth: its rate in ETH, then in dollars at the ETH price) or any token (chain:address with the token growth): the token yield (our realised figure: share price, supply index), the asset’s dollar price change over the same window (DefiLlama daily; today at our capital reading or the pool’s oracle), the dollar result (1 + token yield) × (1 + price change) − 1 split into the part from the yield and the part from the price, and the BREAK-EVEN PRICE: the asset price at which the dollar value is back at the entry dollars, entry price / (1 + token yield); at the realised rate continuing, the break-even after 30, 90 and 365 more days. More tokens can be fewer dollars: say both. Optional entry price or entry date for a position of your own. A dollar asset answers that the dollar result is the token result; a price we do not hold is not_read, never guessed. Before fees and gas; rewards paid outside the share price are not inside it. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vault` | string |  | A vault slug or address. |
| `market` | string |  | A lending reserve id from lending_markets. |
| `token` | string |  | A staking or savings token id from staking_yields (e.g. lido-steth): against its underlying and against the dollar. |
| `asset` | string |  | chain:address of a token; give tokenYield with it. |
| `tokenYield` | number |  | For asset: growth in tokens over the window, a fraction. |
| `window` | string |  | Vault 30d \| 90d \| 365d; market 7d \| 30d \| 90d \| 365d; asset Nd. Default 30d. |
| `entryPrice` | number |  | Your entry price in dollars, replacing the window’s first-day price. |
| `entryDate` | string |  | YYYY-MM-DD: for a vault, measure from that day. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## bridge_stats

Across, LayerZero OFT / Stargate V2 and Wormhole (Token Bridge, NTT) since 2026-11-24, and Chainlink CCIP and the Base / OP Mainnet canonical bridges since 2026-11-27, transfers among Ethereum, Base, Arbitrum and OP Mainnet, counted from ASPERN’s stored index (BridgeTransfer; only routes among the four). A canonical-bridge withdrawal stays sent through its 7-day challenge period. Since 2026-11-27 `agentsVsRest` (the Circle CCTP definition: sender or recipient a registered agent or x402 payer, value first), the Hyperliquid bridge (Arbitrum ↔ HyperCore) and, option A, transfers from the four to the outside chains switched on in order of volume (`outside`, that side named and not read). Per bridge lane (Across, LayerZero OFT, Stargate V2, Wormhole Token Bridge, Wormhole NTT, Chainlink CCIP, Base / OP canonical bridge, Hyperliquid Bridge): Tx (each transfer counted once at its source), USD (the source amount at the source hour from DefiLlama; unpriced transfers counted in Tx only), filled, median and p90 seconds to the destination event, and per UTC day (`read` false before the index first read a chain: not read, never zero). Per route (all 12 ordered pairs) Tx and USD, split by lane. `scale` is ONE scale across every lane and day so bars compare dollars. `index.state`: read, not_yet_read (the job has not run: nothing says there was no traffic) or unavailable. Circle CCTP is counted apart by cross_chain_stats; one transfer: cross_chain_trace. Never claims the addresses share an owner, that an AI agent acted, or that anything was autonomous. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `days` | number |  | Window in days, default 30, at most 365. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## bridge_assets

What moved cross-chain, by asset (2026-11-27): every bridge ASPERN stores (LayerZero OFT / Stargate, Across, Wormhole, Chainlink CCIP, the Base / OP / Arbitrum canonical bridges, Hyperliquid, deBridge, Relay; since 2026-12-05 Lighter, Polygon PoS and Robinhood Chain deposits on Ethereum) and Circle CCTP, grouped by the token that left its source chain, one asset per coin (USD₮0 and USDT are USDT, USDC.e is USDC). `classes`: stablecoins (USDC, USDT, PYUSD, USDe, DAI/USDS, EURC …, named by the promise, not the peg), tokenized stocks (a token our stock registry lists at that chain and address, with its issuer: xStocks, Ondo, Backed, Robinhood, Dinari …; a ticker-like symbol alone is never a stock), ETH, other. `assets`: largest by VALUE first (USD at the source hour; unpriced counted in Tx only), then Tx, each split by bridge. `state`: read, not_yet_read or unavailable. Never says who moved it, that an AI agent acted, or that anything was autonomous. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `days` | number |  | Window in days, default 30, at most 90. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## bridge_volume_coverage

How much of all cross-chain volume ASPERN counts (2026-11-27; two coverages since 2026-11-28). The denominator is DefiLlama’s bridge volume (every bridge adapter, 24h, 7d or 30d, de-duplicated: USDT0 and Stargate V2 are inside LayerZero V2), read every six hours, with its source and time on the answer. `kinds.observedVolume`: what our own stored indexes count per day against DefiLlama’s per day (a CCIP transfer settled over CCTP counted once; `comparison` per_day_rate while our index has read fewer days than the window) — the 80 % target is judged on it (`targetJudgedOn`, `targetMet`; `meetsTarget` is deprecated, presence against the target). `kinds.protocolPresence` (= `percent`): DefiLlama’s own volume of the bridges we have a reader for, NOT volume we read; `totals.bridgesTracked` of `totals.bridgesListed`. `untracked`: every bridge we do not index at or above 1 % of the volume, by name, share and why (Relay while it waits for its key …); `longTail`: the smaller ones, by name, with their total. `counted`: what our own indexes count per day against DefiLlama’s per day, because a tracked bridge is not every transfer counted (four networks outside CCTP); per bridge `seenShare`. A bridge whose reader is built but has not read yet is built_not_read and is not counted. `state`: read, not_yet_read or unavailable (never a figure without a snapshot). Never says who moved the volume, that an AI agent acted, or that anything was autonomous. Since 2026-12-05: Lighter, Polygon PoS and Robinhood Chain deposits read on Ethereum, and `denominatorAdjustments` may hold a second Across rule (across_cctp_from_hypercore: CCTP burns on HyperEVM carrying HyperCore withdrawals, taken out of Across once). Per day: cross_chain_stats, bridge_stats. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | The DefiLlama window compared, default 30d. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## cross_chain_flows

Where capital moved between chains over time, from ASPERN’s stored cross-chain indexes and the history counted before them (2026-11-25). Per network and month (or week): inflow, outflow and NET (in minus out, USD at the day’s price: Circle CCTP USDC times the day’s USDC price, par where none; bridges at DefiLlama’s price that day) and the cumulative net, on ONE shared scale; a period not read is null, never zero. Also the largest routes, per protocol (Circle CCTP V2 on 24 EVM networks, CCTP V1 on its 7, Across, LayerZero OFT, Stargate V2, Wormhole Token Bridge and NTT among Ethereum, Base, Arbitrum and OP Mainnet), by quarter the links of where capital went, and `shifts`: the biggest net moves into or out of a network in a quarter with the main counterparty (e.g. +$X into Base in Q3 2026, most from Ethereum). `coverage`: the days read per network and protocol, the gaps, burns to domains not read, and that USDC via CCTP and four bridges are NOT all capital movement (exchanges, other bridges, OTC, chains not read are outside). `state`: read, not_yet_read or unavailable. Never claims the addresses share an owner, who moved it, that an AI agent acted, or that anything was autonomous. Per day of the last 30: cross_chain_stats, bridge_stats; one transfer: cross_chain_trace. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `granularity` | string |  | month (default) or week. |
| `from` | string |  | Optional first day YYYY-MM-DD or month YYYY-MM; left out, the first day read. |
| `to` | string |  | Optional last day YYYY-MM-DD or month YYYY-MM; left out, today. |
| `network` | string |  | Optional: one network (base, ethereum, arbitrum, optimism, avalanche, polygon, hyperevm …). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_wallet_bindings

ERC-8004 identity registry: which address HOLDS a registration (the token) and which it names as its agentWallet, now and over time, read from the registry’s own logs (Transfer, and MetadataSet with key "agentWallet": set to the registrant on registration, cleared when the token moves, set again only with proof of control). With `address`: every registration that address is joined to and HOW: owner_and_agent_wallet, owner (holds it, the agentWallet is another address or unset), agent_wallet (named agentWallet, another address holds it) or registrant_only (registered it, the token has since moved). With `chain` + `agentId`: that registration’s registrant, holder and agentWallet now (relation same_as_holder | different_from_holder | unset) and the history of changes with blocks and transactions. `state` is read, not_yet_read (the reader has not reached that block: only the registrant is matched, as before) or unavailable. Two addresses in a registry are not a statement of who controls them. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string |  | A 0x EVM address: the registrations it is joined to and how. |
| `chain` | string |  | With agentId: the network of the registration (base, ethereum, bnb …). |
| `agentId` | string |  | With chain: the registration number (the ERC-721 token id). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## address_vault_results

One address in vaults, agent or not: every deposit and withdrawal per vault, the position now with where it was read, how long it was held, and the result in dollars and percent, with totals. Use it to vet a wallet’s DeFi record before dealing with it. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The wallet to look up: a 0x address of 40 hex characters, any EVM network; agent or not. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## depositor_positions

One depositor’s vault positions with their accounting: per position the status (verified, estimated, opening balance unknown, share transfer unresolved, …) and why, the combined result only where verified or estimated, realised and unrealised by weighted-average cost where the share ledger was read, the result in the vault’s own asset, a period result where shares were held before our history (never a lifetime one), and provenance (history start, block, price source, methodology version). Unknown is null, never zero. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | A 0x address of 40 hex characters, any EVM network. |
| `chain` | string |  | Only positions on this network. |
| `flows` | boolean |  | Include each position’s flows (newest 500). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## position_evidence

The evidence behind one depositor position’s result, as JSON to keep: the opening balance read at a block before the first flow we read, every deposit and withdrawal with its transaction and log, the address’s share events up to the head block (withdrawals through a router labelled routed_withdraw and counted once for the user), the balance at the head block and the integer equation opening + minted − burned (+ transfers) = shares now, with a proof id. "Reconciled for the stated period" means that equation closes; it is not an independent audit. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | A 0x address of 40 hex characters. |
| `slug` | string | yes | The vault slug (or contract address) the position is in; depositor_positions lists them. |
| `limit` | integer |  | Flows and share events per page, 1 to 2000 (default 250); page.nextOffset names the next page. |
| `offset` | integer |  | Where the page starts in each list (default 0). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## address_monthly_results

One address month by month across vaults: for each calendar month and vault, the balance at the start and end, deposits and withdrawals, and the result in dollars and percent (modified Dietz), with why a result is missing. Balances are read from 24 Sep 2026 and flows name their address from 5 Nov 2026; a result only where both balances were read and every flow into the vault that month names its address. Quote the coverage with the figures. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | A 0x address of 40 hex characters, any EVM network; agent or not. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_monthly_results

One vault’s depositors month by month: how many addresses, how many with a stated result, the median monthly return (modified Dietz), the summed result, deposits, withdrawals and net flow. Balances are read from 24 Sep 2026 and flows name their address from 5 Nov 2026; the median is over addresses with a stated result only, and a vault whose realised rate is refused as implausible states none. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | A vault slug or contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yield_leaderboard

Vaults ranked by YIELD over 7d to 365d. basis=realised (default): share-price growth; realised.periodReturn over the days actually covered (realised.window: requestedDays, elapsedDays, nExpected/nObserved, lastPointAt), realised.rate that change annualised SIMPLY (not compounded, not a realised year), realised.apyEquivalent the compounded equivalent; in the vault’s own asset, never assumed equal to dollars. basis=advertised: the simple mean of the daily quotes over the same days with low/high and the latest quote kept apart; quoteSource says whose rate (venue_direct, aggregator_calculated, third_party_observed, unknown) and its rateKind. A variable rate, not a guarantee. basis=gap: historical quoted rate vs share-price growth in ONE convention (an APY quote against the APY equivalent): `rows` under the quote, `upside` over it, ranked from 1 on its own (boardRank on the whole board). comparison.status comparable | not_comparable (why) | source_conflict (our copy and the venue’s history a median 1 pt or more apart; no verdict); deliveryRatio only where meaningful (not against a quote of 0.5% or less, not for a falling share price); 0.5–1.5× is a wide band. eligibility splits sharePriceReturn, venueQuote, rewardsKnown, totalReturn, comparablePair: a sound share price with a refused quote is on the realised board with the reason in advertisedRefused (population.realisedOnlyBy); uncovered windows are counted in coverage.refused, other refusals in population.excluded, never ranked. Filters: asset, chain, minTvl, maxBand (unbanded never passes), rewards (verified-none | exclude-known, the same as excludeIncentives | unknown-only; rewardCounts), q. rankChange is PLACES against the board of rankFromDay. FREE: 10 rows; 50 with statistics need a plan (`capability`). Depositors’ own results: `depositors`. boardStats.says is the analytic line: quote it with its coverage.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `basis` | string |  | realised (default), advertised or gap. |
| `window` | string |  | Default 30d. Advertised history is shorter than 180d: those boards say so in coverage. |
| `asset` | string |  | Asset class of the vault’s underlying. |
| `chain` | string |  | One network, e.g. ethereum or base. |
| `minTvl` | number |  | Minimum capital in dollars; the floor is one million. |
| `maxBand` | string |  | FINAL-band ceiling: keep vaults whose final band (the worst of the base model, the stored report’s published band and the credit-chain floor) is this or safer; a vault with no band or a withheld one never passes. `bandFilter` says what it read and how many rows rest on the base model alone. |
| `noKnownHighSevere` | boolean |  | Keep only vaults with no high or severe finding anywhere we read AND liquidity and controller both read. Not a statement that a vault is safe. |
| `excludeIncentives` | boolean |  | Drop vaults KNOWN to pay 5% or more of their quoted pay as reward tokens; vaults whose reward share is not read are KEPT (the same as rewards=exclude-known). |
| `rewards` | string |  | verified-none: only vaults whose reward share was read and is under 5%; exclude-known: drop the known incentivised, keep the unknown; unknown-only: only the unread. Counts in rewardCounts. |
| `q` | string |  | Search: a vault name, venue or curator, slug, or an address (0x… or Solana base58) whole or in part; case-insensitive, every word must match. Searches the whole board with a plan; free, only the ten free rows. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## yield_index

The historical 30-day annualised yield of TODAY’S eligible vaults: per asset class (stable, eth, btc, other) and week, the median and 90th percentile of the realised 30-day rate across comparable vaults of $1M or more, with n the vaults behind each point. An equal-vault median, NOT a portfolio return; vaults that closed or were refused are not in its past (survivor bias, `caveats`). A point under three vaults keeps its n and has null figures; under ten it is marked smallSample. `quantileMethod` names the interpolation (type 7). `members` lists the latest week’s vaults per class by slug with the capital they cover (tvlCoverage). The index takes `asset` only: leaderboard filters are ignored and named back in `ignoredFilters`; what was applied is in `meta.appliedFilters`, like every answer’s. Early points rest on weekly readings and few vaults. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `asset` | string |  | One asset class; all four when left out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## comparable_yield

For a vault someone holds: does it DELIVER what it advertises, and which COMPARABLE vaults delivered more. `delivery` (free): realised yield (what the share price delivered, the /yield method) against the venue’s advertised rate over 30 and 90 days, the gap in points, the share of the promise delivered, the place on the realised board, the rolling 30-day line; where it cannot be measured, the reason in words, never a zero. `comparable`: vaults of the same asset class (the same token first), risk band the same or lower, an exit no worse (no longer notice, lock-up or queue; withdrawable share not lower by more than 10 points), big enough that the position would be at most 5% of them, scored, and not resting on one jump or on a book in a defunct market, that delivered MORE over BOTH 30 and 90 days (`better`), or about the same at a lower band (`safer`); up to three each, with `criteria` stating the rules and `place` the vault’s rank among them. Comparable vaults are a reading of past delivered yield, NOT a recommendation and not a forecast. FREE: delivery, counts, place, and per row only a difference range rounded to half a point, the network and curator kind at most (each withheld where fewer than three vaults would fit), and an estimate range on the position; names, links and exact figures need a plan (`capability`). positionUsd personalises the size floor and `extraPerYearUsd` (position times the smaller difference, an estimate).

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault held: slug or contract address. |
| `positionUsd` | number |  | The position in dollars (optional): sets the size floor and the estimate a year. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_trader_leaderboard

Software-run trading vaults (Hyperliquid, automation observed in execution timing or declared) and registered AI agents seen trading, ranked: 30- and 90-day return, realised PnL over 30 days less fees, open PnL, volume, fills, deposits and withdrawals, drawdown. sort=return (default), pnl or worst. Automation observed; AI not established. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `sort` | string |  | return: best 30-day return (from $10k capital); pnl: most realised in 30 days; worst: worst 30-day return. |
| `limit` | number |  | Default 50, at most 500. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_activity_overview

IS AGENT ACTIVITY GROWING OR FALLING, AND WHERE IS IT MOST ALIVE: one point a UTC day per sector of capital agents touch (vault deposits and withdrawals, vault shares held, machine-managed vaults, trading, tokenized stocks, cross-chain transfers, lending, AMM pools, staking and savings tokens, x402 payments, ACP jobs). Per sector the agents (distinct addresses in the agent book, by evidence class), the dollars they moved, traded, paid or held with that basis named, the transactions, the current value (mean of the last whole days), the change over 7 and 30 days with its direction, and its share by agents and by capital, each share naming its population. The summary ranks the sectors by agents and by capital and gives the distinct agents active a day across sectors and their trend. A sector not read is not_read with why, never zero; agents are never added across sectors. `perps`: the machine or agent share of each perpetuals venue’s flow where read (a floor; the same fills Trading counts, never added to it), a point a day. Use it to say which sector agents use most, or whether agent activity is rising.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `window` | string |  | Days of each series returned: 30d (the tool’s default, to keep the answer short), 90d or 1y. The current value, the changes and the shares do not depend on it. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_vault_leaderboard

AI agents that deposit into DeFi vaults, ranked by what they made or lost: per agent the vaults, dollars in and out, the position read at the vault now, the result (position + withdrawn − deposited) and the return on what went in. sort=result (default), return (from $100 deposited) or worst. A result is stated only where the position was read and our history starts with a deposit. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `sort` | string |  | result: most made first; return: best return on deposits, from $100 in; worst: most lost first. |
| `limit` | number |  | Default 50, at most 500. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_holder_coverage

One vault’s holder book against its supply: where the book comes from (share transfers folded to a block, or the venue’s position list), the block and its hash, when it was observed, indexed, read and priced, the holders’ raw share sum against totalSupply() with zero address and unassigned fee shares handled, and the state: complete (same block, they agree), partial, stale (different blocks or older than 36 hours) or unavailable, with the reason. Say “100%” only when complete; otherwise approximate / not reconciled. Also the largest holder and five largest with lower and upper bounds, the price state (ok, stale, zero, missing: never a silent zero) and the vaults that hold this one or that it holds, each edge with its proof (an adapter that names the child on chain, or the parent’s own contract) and whether it was deduplicated in the look-through total. Addresses, not owners. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault slug or contract address (from list_vaults). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_agent_holders

Which holders of a vault are AI-agent identities: owners of ERC-8004 registrations and Virtuals ACP wallets. Returns how many, their share of the vault and dollars, and per address what it does elsewhere (agents registered, x402 payments made and received, ACP jobs). A floor: only vaults whose holders we read and identities we read; an address that registered an agent is not proof software made the deposit. FREE.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault slug (from list_vaults). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_since_entry

What changed for a position in a vault since the day it was entered, in six parts: who can move the money (control changes, each with its transaction), exit liquidity (withdrawable at entry and now), collateral and oracles added or removed, the largest depositor, realised yield since entry against the advertised rate, and readings that stopped. Each part dated and null where it was not held. FREE. A reading of the record, not advice.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault slug (from list_vaults). |
| `date` | string | yes | The entry day, YYYY-MM-DD. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stablecoin_peg

Does each USD stablecoin hold its dollar? Per stablecoin: its price, the gap to $1 now (fraction and basis points), holds or off_peg against the ±2% material-depeg line, the one watch ladder (pegBand: holds 20, drifts 100, off_peg 200 bps, material_depeg beyond), lifecycle (a peg abandoned, as USDN → XTN, is said and kept out of headline totals), and the widest move above and below $1 over 90 days with the days read. FREE. DefiLlama’s aggregate price, read every six hours: not a redemption quote. For tokenized shares against their stock, use stock_peg.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `q` | string |  | One stablecoin by symbol (USDC), name or CoinGecko id. Leave out for the largest by market cap. |
| `limit` | number |  | Rows, 1 to 200 (default 50). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_peg

Does each token of one share hold that share’s price? Per token: the share on its exchange times the shares the token stands for, against the issuer’s reference and the deepest DEX pool, with the gap now and over the last seven days (worst gap, hours out of band while the exchange was open). PAID, one cent a call over x402; a question that matches no share is refused before any payment. A gap while `marketOpen` is false can be the token trading while the share cannot, and a DEX gap counts only on pools at least `bands.thinPoolUsd` deep. WHY readOnlyHint IS false: calling it WITH an x402 payment authorisation transfers USDC from the caller to us and records a receipt; called without one it changes nothing and answers with the price.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `q` | string | yes | An ISIN (US0378331005), a share ticker (AAPL) or a token symbol (AAPLx). |
| `chain` | string |  | Optional network, e.g. base, to read the tokens there only. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## stock_passport

The stock passport: one company (ISIN) with every token of it, before you buy, lend against or accept one as collateral. Per issuer: the entity, jurisdiction, what the holder legally holds, how reserves are evidenced, and redemption terms from the issuer’s own documents (who may redeem, KYC, minimum, fee, settlement, what is delivered, who is excluded; source URL and date). Per token: the supply waterfall (gross minted, the issuer’s own wallets, bridge custody, outside holders; a value only where the issuer’s wallets were read at the same block as the supply), the price gap to the share now and over seven days, exit cost for $1k/$10k/$100k (a model), pause/freeze/permanent-delegate and OFAC screening of the control keys, top 10 holders. Plus corporate actions of the last 90 days (Finnhub, confirmed by the issuer’s multiplier), vaults and markets that take it as collateral, every vault holding or lending against it with that token’s drift from its share (`vaults`, since 2026-11-30), and agent activity over 24 hours. EVERY BLOCK CARRIES `state`: read, issuer_says, model or not_read (with `reason`); a value not read is null, never zero, so quote the state with the figure. FREE. The full history is stock_passport_history (paid). Not investment advice.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `isin` | string | yes | An ISIN (US88160R1014); a token symbol (TSLAx) or a share ticker (TSLA) is also accepted. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_evidence

For one tokenized share (an ISIN, a token symbol or a share ticker), per issuer, THREE KINDS OF EVIDENCE KEPT APART: issuerClaims (what the issuer states: its prospectus or supplement, its reserves report, its reported circulating supply and shares held, its legal terms; each with source, date and readState read | read_in_part | linked_not_read), auditorConfirmations (what an independent firm confirmed: firm, scope, cadence, confirmedAsOf; state named_not_read where the issuer names an attestor and we read none of its attestations, and an empty list where none is named, which is not "unaudited"), and ourVerification (what ASPERN read on chain: per deployment the supply at its block, the issuer’s own wallets, the multiplier, the control roles; and synchronisedSupply, the supply on every network read at ONE target time, each EVM network at its last block at or before it). A cross-network total (totalUnitsAtMoment) is given only where the reads lie within toleranceSeconds (state one_moment, or partial_moment with the left-out networks named, e.g. TON and Tron, which cannot be read in the past); state spread gives no total, since it would add supplies from different moments. custody is always not_verified: no on-chain read reaches the custodian. Gross on-chain units: issuer inventory and bridge custody are not subtracted in the total. Never a solvency verdict. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `isin` | string | yes | An ISIN (US67066G1040); a token symbol (NVDAx) or a share ticker (NVDA) is also accepted. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_passport_history

Every series the stock passport keeps for one share: the daily supply waterfall per token (from the first daily snapshot), units outside the issuer rebuilt from transfers, the daily widest gap to the share, tracking against the reference, and every corporate action read with whether the issuer’s multiplier confirms it. Each series says read or not_read with its reason; early on the snapshots say "not yet read", never zero. PAID, five cents a call over x402 (or a plan); a share that matches nothing is refused before any payment. WHY readOnlyHint IS false: calling it WITH an x402 payment authorisation transfers USDC from the caller to us and records a receipt; called without one it changes nothing and answers with the price.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `isin` | string | yes | An ISIN (US88160R1014); a token symbol (TSLAx) or a share ticker (TSLA) is also accepted. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## stock_rating

The ASPERN stock rating of every token of one share (an ISIN, a token symbol or a share ticker): a letter per token, A+ best … D worst, recomputed from the readings on every call, with the peer strip (every token of the share on one scale, best first, not rated last, the median letter). Eight components with published weights: holder’s claim and rights 20, if the issuer fails 10, reserves and proof 15, getting out 15, tracking 10, controls 15, contract and bridge 5, holder base and usage 10. Each component is a set of sub-points, one input each, read against a published ladder into stronger, adequate, weaker or weakest, each with its evidence (an on-chain read, one of our API routes, or a document with page and read date) and its read time; a component not read enough is not rated, never a low letter. Caps are listed rules (sanctions match D; unbounded control such as a Solana permanent delegate, paused, no documented exit, depeg, reserves short C; a component at D B−; a key component not rated B+). The two legal components rest on facts entered by hand from the issuer’s documents, each sub-point using one marked review awaiting_owner_review until the owner records his review; a family with no entry leaves them not rated. Per token also: what would move it (which input, to which letter), open points (not established), data confidence (checks read of checks asked) and flags. No probability of default is published. A model output, not a credit rating and not advice. `linked` (12 Dec 2026): a stock depends on no other letter of ours; who reads each token’s letter. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `isin` | string | yes | An ISIN (US67066G1040); a token symbol (NVDAx) or a share ticker (NVDA) is also accepted. |
| `detail` | string |  | summary (the default): each token’s letters, caps, verdicts, sub-points read and the three largest moves each way, with `detail` naming the token route that has the rest; full: every sub-point of every token with its evidence (about 29 KB a token). stock_token_rating gives one token in full. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_token_rating

The ASPERN stock rating of one tokenized stock token, named by its network and contract address (EVM, TON, Tron) or mint (Solana): the same token row stock_rating gives for its share (overall letter A+ … D or not rated, eight components with sub-points, evidence and read times, caps, what would move it, open points, data confidence), and the share’s peer strip beside it so the letter is read among the other tokens of the same share. A token that states no ISIN has no share to be rated among (404 no_isin); one with no supply in issue is 404 not_in_issue; an address that is a token on another network names it. A model output, not a credit rating and not advice. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string | yes | The network, e.g. solana, ethereum, bnb, base, robinhood. |
| `address` | string | yes | The token contract (EVM, TON, Tron) or the Solana mint. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_price_chart

Every token of one share hour by hour beside the share on its exchange, on one scale: US dollars per share of the underlying (the share price times one plus the token’s gap to it, the deepest DEX pool of at least $10k, else the issuer’s reference, never the share’s own quote), so tokens with different multipliers sit on one axis. Also each token against the median token that hour in basis points, the closed-market spans with weekends marked, and the trade.xyz perpetual on Hyperliquid as a seam: state not_read with the reason until our perpetuals feed reads that venue. From the hourly peg readings we keep; a reading with no multiplier read has no point, never one share per token assumed. 1 to 2160 hours, 168 by default. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `isin` | string | yes | An ISIN (US67066G1040); a token symbol (NVDAx) or a share ticker (NVDA) is also accepted. |
| `hours` | number |  | Hours back, 1 to 2160 (90 days); 168 when left out. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_passport_bulk

Up to 25 stock passports in one call, one per ISIN, each the same document as stock_passport. PAID, fifty cents a call over x402 (or a plan), not per ISIN; a malformed ISIN or a list in which none has a token in issue is refused before any payment, and ISINs not found are named in `notFound`. WHY readOnlyHint IS false: calling it WITH an x402 payment authorisation transfers USDC from the caller to us and records a receipt.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `isins` | array | yes | 1 to 25 ISINs, e.g. ["US88160R1014", "US0378331005"]. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## vaults_earned

What depositors actually KEPT, against what their vault advertised. READ `population` BEFORE QUOTING ANY SHARE FROM THIS. The comparison covers only the vaults where we hold BOTH an advertised rate and a realised one, which is a narrow and lopsided set, usually dominated by one venue: `population.largestVenue` names it and `population.concentration` says how much of the set it is. A share from here is a statement about those vaults, never about DeFi and never about this whole site. Not the vault’s return, which is what a unit held throughout would have earned: this is read from the depositor register, per vault, and set against the venue’s own quote scaled to how long those depositors have held. How many gave their depositors less, and by how much, is in each answer’s `population`, counted when it is served; quote it from there, never from this description. ADVERTISED RATES ARE DECIMAL FRACTIONS and some are in the hundreds of per cent: 0.042 is 4.2% and 4.2 is 420%. Those survive a stated band of -1 to 5 (-100% to 500%); `advertisedBand.refused` says how many readings the band threw out, and `advertisedIsHigh` marks each row above 100% so a remarkable figure cannot be mistaken for a misplaced decimal. TWO THINGS TO REPEAT WHENEVER QUOTING IT. A depositor who withdrew everything is not in the register and the ones who left after losing are exactly the ones a return figure most needs, so this reads BETTER than the truth rather than worse; and `gapPoints` is percentage POINTS, not per cent, because a depositor cannot lose more than they put in. The aggregate and the widest gaps are free; the rest of the list needs the earned.detail capability and `withheld` says how many are missing. BEYOND HYPERLIQUID, `evm` is a separate EVM population with exited depositors included: quote it as "among N comparable vaults on V" from `evm.population.says`, never as DeFi vaults; what is left out and why is in `evm.population.excluded`.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_changes

What moved in the agent record, across every agent, since a date. The counterparty check answers what is true about one address NOW; this answers what changed, for all of them, which is the question anybody holding a list asks next. One row per FIELD that moved, not per address: an agent whose dealings and concentration both moved is two facts, and folding them would make you diff the answer to work out what was meant. Roughly one agent in five moves on an ordinary day; how many are tracked is a denominator on the answer rather than a number frozen here. A day with no row for an address is a day it did not move, never a day nobody looked. The record began on a date and `from` says which: asking for anything earlier answers from there rather than pretending nothing happened. Needs a key and the agents.changes capability.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `since` | string |  | An ISO date, such as 2026-10-01. The last seven days if you leave it out. |
| `address` | string |  | One address, where you want its movement rather than everybody’s. |
| `limit` | number |  | Default 1,000, maximum 5,000. Read `capped` before concluding you have it all. |
| `offset` | number |  | Rows to skip, for the next page when `capped` is true: the previous offset plus the rows it returned. Default 0. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## counterparty_bulk

Check up to fifty addresses in one call, each with its observations, AND what the set shares underneath: the parties that two or more of them pay. That second part is the one answer no per-address row can contain, because the input is your own shortlist — four agents stopping together because they all pay one party is invisible in four separate clean records. PAID two ways and they buy different things: one cent a call over x402, priced per call rather than per address, buys the rows; the `shared` block needs the `dependency.shared` capability, on Analyst and above, and when it is missing the block says so rather than vanishing. A shared recipient is not proof of a shared dependency — several agents paying one address may be paying a relayer, a bridge or the same customer back — and an empty list is a finding about these addresses AND about our reach. WHY readOnlyHint IS false: this tool reads and writes nothing in our store, but calling it WITH an x402 payment authorisation transfers USDC from the caller to us and records a receipt, so the call is not free of consequence and an agent must not make it speculatively. Called without an authorisation it changes nothing and answers with the price.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `addresses` | array | yes | One to fifty addresses, in any mix of forms: an EVM address in any case, a Solana base58 address, a Cardano bech32 one. Fifty-one or more is REFUSED with a 400 `too_many` rather than silently truncated, so a caller never reads a partial answer as a whole one. An address we have never seen paid comes back as a row saying so, not omitted — so the answer has one row per address you sent, in the order you sent them. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## agent_dependencies

If your firm relies on several external agents, what do they rest on AT ONCE? Give it two to twenty-five addresses and it finds the parties more than one of them pays. THE PRODUCT IS THE DISTINCTION, NOT THE JOIN: finding that three agents paid the same address tells you almost nothing — on our rails one address is paid by 71 agents across 4,100 payments and another by three agents once each, and calling both "shared" makes the second sound like the first. Four tests must ALL hold before the word dependency is used: repeated (more than one payment, because a single payment is an event), one-way (it has never paid them back, because money moving both directions is trade between peers and survives either of them leaving), sustained (spanning more than a day, so a burst of twenty in an afternoon is not a standing arrangement), and shared (more than one of the agents you named). All four are published on every party under `tests`, so you can draw the line somewhere else than we did. Anything short is a `shared-counterparty` with its failed test named and is reported as a LEAD. The concentration line counts dependencies only. A party just ONE of them pays is left out entirely — that is `counterparty_check`, free. Most shared infrastructure, a cloud region or a model provider on a card or one operator holding the keys, leaves no payment at all, so what this finds is a FLOOR on the concentration that exists and never a measure of it. PAID.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `addresses` | array | yes | The agents your firm relies on. At least two, because the question is what they rest on together; at most 25, because the join covers every payment each has made. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## agent_business

Does this agent have a BUSINESS, and can any of it be demonstrated? Six questions an investor, a marketplace or an operator actually asks, each answered separately: are the addresses paying it really independent customers; is revenue growing or shrinking; how much is repeat custom; how many of those payments can be shown to have bought anything; what does it cost to run and to whom; and if it has several addresses, can the link be DEMONSTRATED or is it an unconfirmed assumption. THERE IS NO SCORE over the six, deliberately: a number would average "thousands of addresses paid this" against "we hold no delivery record at all", and the second is a statement about US. Four things the data invites and this refuses, explained in `limits`: an ADDRESS is not a customer; a PAYMENT is not a delivery; a SHARED FUNDER is not an identity; and a COST we cannot see is not a cost that is not there. It also carries `economicChain`: the four links an agent has to complete to be a working economic subject (a customer paid it, it ordered or did work, the result was demonstrably delivered, a customer came back), each `evidenced`, `unevidenced` (about the agent), `unread` (about US) or `unevidenceable` (about the rail), never folded together. NO SCORE there either: the worst link governs. For an x402-only agent the delivery link is unevidenceable, which is the rail and not the agent. PAID.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The agent’s address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## agent_economic_profile

One agent, four readings, in the order a buyer actually asks them: what it EARNS and from whom, whether its contracted work FINISHED and who signed it off, who it RESTS ON as a supplier, and whether it is still TRADING and its endpoints answer. Those questions are answered singly elsewhere on this server; this is the one that answers them together, over the same nightly record, so the four cannot disagree with each other or with the endpoints they summarise. THERE IS NO SCORE ON TOP and there will not be one: a single figure would be the thing every reader quotes and the only one none of them can check, and it would average a measured quantity with an unmeasured one until neither is visible. Each block keeps its own counts and its own denominator. A block we have not read comes back NULL rather than as a row of zeros, because "it has no completed jobs" and "we have not read its job side" are different facts and a buyer choosing between agents deserves to know which one they are looking at; `blocksAnswered` says how many of the four this answer could fill. `cannotSee` names what no block here can reach at all — revenue that never touched a rail we read, dependencies that are not payments, and whether completed work was any GOOD, which we cannot see from who signed it off. PAID.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The agent’s address. EVM or Cardano; both resolve to the record key. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## exit_screen

YOU HAVE A SIZE AND YOU WANT TO KNOW WHERE IT HAS ACTUALLY CLEARED. Every other exit reading here is about one vault; this asks the same question across every vault whose withdrawal history we have read, which is the question an allocator with capital actually has. Send `amountUsd` and each vault comes back with one of THREE verdicts, and the middle one is the finding: `paid-in-one` means a single settled withdrawal at least that large has been recorded there; `paid-across-a-day` means that much has left in one day and never in one withdrawal, which is a different fact and not a weaker version of the first; `never-asked-this-size` means nothing that large has been withdrawn, which is NOT a refusal and NOT a failure, because most vaults have never been asked. It exists because an auditor screened a $6M exit from a vault declaring $15.10M withdrawable, got a supporting answer, and found the largest withdrawal ever observed there was $500K. Declared liquidity is a LEVEL at an instant; what has left is a FLOW; only the second is evidence about a size. The two are never divided by one another and no ratio between them is returned. `population` names how many vaults have no history at all, because those are UNREAD rather than untested and must not be counted as either answer. Nothing here is a forecast: a vault that paid this much last March can refuse today. PAID.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `amountUsd` | number | yes | The size you are weighing, in US dollars, e.g. 6000000. Required: "can I get out" has no answer without one. |
| `limit` | number |  | How many vaults to list, 1 to 100. The counts cover the whole population either way. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## vault_exit_confidence

Before you put capital in, ask what evidence there is that you could get a PARTICULAR amount back out. Every other reading about a vault is about return or about risk of loss; this is about the practical question a holder has, and it is always about a size: "can I get out" has no answer, "can I get $2m out of a vault with $400k free and 25,941 settled withdrawals behind it" has several. Six readings, each with its own verdict and the question it answers in a holder’s own words: has anybody actually got money out, is there anything in it now, could YOUR amount leave, is somebody queued ahead of you, how much of the capital is lent out, and can somebody change the terms under you. The answer is the WORST of them and never an average — a queue in front of you is not offset by a long history, it happens before your turn — and an `unknown` outranks a `supports`, because a gap we could not read must never be counted as a pass. `not-asked` marks a component whose input you did not send, and `not-applicable` one this venue does not have at all — only two venues have an exit queue to be behind. Neither is a gap in our record and neither lowers the answer. A withdrawable figure is a FLOOR on venues whose vaults lend into markets holding their own liquidity, and the component says so rather than reading it as a ceiling. NOTHING HERE IS A GUARANTEE of withdrawal and no sentence it emits contains the word: a vault that has paid everybody for a year can stop tomorrow. PAID.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault’s slug, or its contract address — either resolves. |
| `amountUsd` | number |  | What you are thinking of taking out, in dollars. Send it: without it the sizing component reports `not-asked` and you get the general picture rather than an answer about you. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## check_action

CALL THIS BEFORE YOUR AGENT SIGNS ANYTHING THAT MOVES MONEY. One request instead of five: it reads the counterparty record, decodes the calldata you are about to sign, looks up the seller’s own catalogue listing, runs an unpaid 402 handshake with the endpoint, and applies a published policy — and then, which is the point, compares them WITH EACH OTHER. The losses an agent actually suffers live between those readings and no single one of them can see them: the bytes paying an address you never checked, so a spotless counterparty record is about a party this transaction does not pay; an UNLIMITED APPROVAL wearing the shape of a one-cent payment; the seller’s listing naming a payee the calldata does not; a policy allowing a payment for a path that is not served. Every cross-check names BOTH readings that disagree in `between`, and none of them is an accusation — the record can be wrong. Send `calldata` whenever you have it: it unlocks the strongest check there is. A cross-check can only make the verdict worse, never better. SEND `calldata`, `chain` AND `from` and it is also SIMULATED: one `eth_call` at the latest block, the node executes it and throws the result away, nothing is signed or spent. A revert is the strongest finding available, because every other reading argues about whether you should send it and this one is that it will not work. Not a state diff, run against the current block, and a node that refuses is reported as our gap rather than as a failure. `ran` says which parts did not run and why, because a check that did not happen must never look like one that passed. PAID; its five components are each free on their own tools and what is sold here is the comparison.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `action` | string |  | What you are about to do, because the checks differ: `pay` weighs a recipient’s payment record, `allocate_capital` weighs a VAULT (pass its slug as `subject`) on exit, controller and evidence, `connect_mcp` and `call_tool` weigh a server or tool you are about to trust. Defaults to `pay`. Choosing the wrong one does not fail — it answers the wrong question, and `checked` in the reply names which checks actually ran. |
| `recipient` | string |  | The address about to be paid. |
| `subject` | string |  | For allocate_capital: the vault slug. |
| `chain` | string |  | The chain it is about to be sent on, e.g. base. |
| `from` | string |  | The address the transaction would be sent FROM. Only used to SIMULATE it, and worth sending: without it the call runs as the zero address and reverts for a reason about our request rather than your transaction. |
| `valueWei` | string |  | Native value in wei, where the transaction carries any. Simulation only. |
| `asset` | string |  | The TOKEN you are paying in. Compared against the one the seller’s listing prices in: a payment in a token the seller does not credit leaves your side and arrives nowhere, and every other check passes on it. |
| `amountUsd` | number |  | What is about to be sent, in dollars. |
| `resource` | string |  | The http(s) URL of the endpoint being bought, where there is one. |
| `calldata` | string |  | The hex bytes you are about to sign. Left out, the transaction is reported as UNREAD rather than fine. |
| `policy` | string |  | A policy slug or version from list_policies. Defaults to conservative. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## inspect_payment

Call this with the CALLDATA you are about to sign, before you sign it. Every other check here asks whether an address is worth dealing with; this asks whether the transaction is the one you think it is, and the two catch different losses. No amount of reputation makes the recipient in the bytes match the recipient on your screen, and a spotless counterparty record says nothing about an UNLIMITED APPROVAL granted to it, which is not a payment at all but a standing permission that outlives the transaction. It reads three calls — transferWithAuthorization, approve, transfer — and REFUSES to guess at any other: decoding unknown calldata without the ABI means guessing where each argument begins, and a confident wrong answer about where money goes is worse than none. Amounts are atomic units, never dollars, because the token owns its decimals. Free, needs no key, stores nothing.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `data` | string |  | The calldata, 0x-prefixed. Without it nothing about the transaction is read, and the answer says so rather than passing. |
| `to` | string |  | The contract being called, where you know it. On an ERC-20 payment this IS the token: the calldata carries a recipient and an amount and never the asset, so without `to` there is nothing to compare the endpoint’s quoted asset against. |
| `resource` | string |  | The http(s) URL of the endpoint you are paying, where there is one. Send it and the answer also compares the bytes with the amount and the payee that endpoint demanded in its own 402 — the check that catches a transaction which is exactly what you meant and is not what the seller asked for. |
| `maxQuoteAgeSeconds` | number |  | How old a quote you are willing to act on, in seconds. YOURS, not ours: four hours is alarming for a market quote and irrelevant for a tariff unchanged since March, so a threshold published here would be a number we invented wearing the clothes of a measurement. The answer comes back as `againstEndpoint.standing.freshness` — `within-your-limit` or `older-than-your-limit` — with `freshEnough` as the boolean and your limit echoed back. Without it the answer says `no-limit-given` rather than grading the age. |
| `refreshQuote` | boolean |  | Knock on `resource` NOW instead of comparing against a stored reading, and set what comes back against the reading it replaced. `againstEndpoint.refreshed.quoteStillMatches` is true, false, or null where the two cannot be compared, with `verdict` as match/changed/unknown and `differs` naming which of amount, asset, network or payee moved. A CHANGED PAYEE is the substitution this whole check exists to catch. Only for an endpoint already in the x402 catalogue we read — we do not fetch a URL because a request named it — and at most one live handshake a minute per resource, shared by every caller. A match is what the endpoint said a moment ago, not a promise about the next moment. |
| `expect` | object |  | What you believe you are doing. Anything you leave out is not compared, and is reported as not compared rather than as agreeing. |

Annotations: `destructiveHint: false`, `idempotentHint: false`, `openWorldHint: true`, `readOnlyHint: false`

## record_receipt

Call this AFTER you have paid an address or called a tool, to put what you did on the record. Until now this platform answered "should I" and never heard what happened, which is the difference between a lookup and a control layer: a receipt lets the next question about this subject be asked against a record instead of a guess, and lets a verdict we gave be read back against what followed. `reference` is YOUR evidence, a transaction hash or the digest of a signed payload, and we store it WITHOUT verifying it. It comes back `claimed` and within the hour is judged against the payments we read from the chain: verified, contradicted, not found after two days, or unverifiable. Read the outcome at GET /v1/receipts/{id}. A claim never raises an evidence status, so a receipt nobody has checked never looks like one that settled. Needs a key; a receipt is readable only by the key that wrote it. WHY readOnlyHint IS false: this call writes a row in our store on behalf of the caller, so a second identical call is not free of consequence.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `subject` | string | yes | The address you acted on. |
| `action` | string | yes | Which kind of thing you are recording: `payment` for money that left, `tool_call` for a call you made. It decides nothing about verification — both are stored as YOUR claim, with your `reference` as the evidence — but it decides what the receipt can later be reconciled against, and a payment filed as a tool call will never meet the chain reading that would confirm it. |
| `reference` | string | yes | Your evidence that it happened: a transaction hash, or the digest of a signed payload. Stored, not verified. |
| `chain` | string |  | The chain it settled on, where it settled on one. |
| `amountUsd` | number |  | What you committed, in US dollars. |
| `expected` | string |  | What you expected to follow, in your words. Ours to store and yours to claim. |
| `deadline` | string |  | ISO 8601 time you expected it by. A time already past is refused, because it is usually seconds where milliseconds were meant. |
| `policy` | string |  | The policy you evaluated under, so a later disagreement can be read against what we said at the time. |
| `verdict` | string |  | The decision we gave you before you acted, for the same reason. |

Annotations: `destructiveHint: false`, `idempotentHint: false`, `openWorldHint: false`, `readOnlyHint: false`

## receipt_status

What became of a receipt you recorded with `record_receipt`. We do not take a receipt on your word: each one is read against the payments WE read from the chain and judged `verified` (it paid the subject and the amount agrees), `contradicted` (which of the two did not), `not-found` (absent from what we read two days after it was filed, a statement about our reading and never that it did not happen) or `unverifiable` (the reference is not a transaction hash). Until judged it is `claimed`, and a claim raises no evidence status anywhere. Readable only by the key that wrote it. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `id` | string | yes | The id `record_receipt` returned. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## monitor_subject

Ask to be told when the answer about an address CHANGES. The dimensions are the ones the counterparty check already answers, so this is that same reading on a schedule rather than a second opinion; what it adds is the comparison. The first run records a reading and reports nothing — there is nothing yet to compare against, and a first reading dressed up as news is the thing this avoids. Idempotent per subject: calling it again edits the watch rather than creating a second. An unknown dimension or policy is REFUSED rather than dropped, because a watch that quietly ignores half of what you asked for is worse than no watch. Needs a key. WHY readOnlyHint IS false: this call writes a row in our store on behalf of the caller, so a second identical call is not free of consequence.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `subject` | string | yes | The address to watch. |
| `dimensions` | array |  | What to watch. All four if you leave it out. An unknown name is refused, not ignored. |
| `policy` | string |  | The policy its verdict is read against. An unknown name is refused rather than replaced with a default. |

Annotations: `destructiveHint: true`, `idempotentHint: true`, `openWorldHint: false`, `readOnlyHint: false`

## vault_risk_evidence

The risk evidence a decision needs first for one vault, each item with how it was established: PT collateral maturities (date from the contract’s expiry() where read, else the ticker and marked unverified; share of the allocation and of TVL; what a PT does at maturity), look-through dependencies (exposure summed by economic underlying, direct and through PT/SY/ERC-4626 wrappers, each link proven on chain, inferred from the name, or unknown), the five liquidity figures with their denominators and times (never summed), oracle evidence (feed, round, answer, update time, stale check, sequencer on an L2; an unidentified oracle type is unknown, not a pass), incident candidates (a ticker match to a reported incident, never a proven cause) and which curator powers act at once. With the report’s executive summary as fields. Cut from the due-diligence document, the same one the PDF prints. Free. A maturity is borrowers’ collateral reaching its date: never call it a default, a liquidation or a loss.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | Vault slug or contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## evidence_keys

The public keys ASPERN signs its due-diligence reports with, and how to check a signature yourself. Each key with kid, algorithm (Ed25519), the raw public key, its SHA-256 fingerprint, purposes (evidence manifest, PDF attestation), status, validity window and any revocation; the history of every key event (created, purpose added, rotated, retired, revoked); the reports withdrawn or superseded; the exact signed-bytes rule (canonical JSON, keys sorted by UTF-16 code units); the rotation, revocation and superseding policy; the offline verifier and its test vectors. What a valid signature proves and what it does not: integrity of the exact bytes under that key, never that the figures are true, complete or current. Free; no key needed.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## verify_report

Check an issued ASPERN due-diligence report: are the files unchanged, is the signature valid, and was the key valid when it signed. Send `manifest` (the .manifest.json document) and, where you hold it, `attestation` (the .pdf-attestation.json document), with `readingsSha256` and `pdfSha256`: the SHA-256 of the readings file and of the PDF as you hold them, 64 hex each. Never send the files, and never hash a re-serialised copy of the readings. The answer keeps five results apart in `summary`: hash_match, signature_valid, trusted_key, valid_at_signing and data_independently_verified, which is always not_by_this_tool: nothing here re-reads a chain or says the figures are true. `verdict` is valid, invalid, incomplete (a part was not sent) or unverified. READ `scope` BEFORE YOU REPORT ORIGIN: this is the issuing server judging its own key archive, so trusted_key passes only for a fingerprint given in `pins` that you obtained another way; without one say "signature valid, key not independently authenticated". Called with no documents it answers how to ask and how to run the same check offline. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `manifest` | object |  | The .manifest.json document as delivered: manifest, signature, signedBytes. |
| `attestation` | object |  | The .pdf-attestation.json document as delivered. |
| `readingsSha256` | string |  | SHA-256 of the readings file bytes, 64 hex. |
| `pdfSha256` | string |  | SHA-256 of the PDF file bytes, 64 hex. |
| `pins` | array |  | Key fingerprints (64 hex) you obtained another way; the key must match one. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## dd_readings_schema

The JSON Schema (draft 2020-12) of a vault due-diligence document, the readings a DD PDF is drawn from and its digest is taken over: its semver, the exact canonical JSON the SHA-256 digest is computed on (key order, numbers, strings), the change policy (fields only added within a major version; ignore fields you do not know), deprecated fields with their replacements, and the one state vocabulary every reading uses (observed, derived, estimated, simulated, not read, not applicable, stale, refused). Read it before parsing vault_due_diligence by machine. Free; no key needed.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `version` | string |  | A schema version; only the one this server publishes is answered. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## api_version

Which ASPERN API is answering: the contract version (info.version, not the version of any plugin listing), the build, the environment, the contract hash (sha256 over paths and components; it moves only when the contract does), the operation counts from the approved inventory with every deprecated operation and its replacement, and the policy: within /v1 the contract only grows, a deprecated route keeps answering at least 180 days, and a change of meaning ships as a new field. Free; no key needed.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## api_test_fixtures

Real, read-only demo subjects for testing the ASPERN API, each discovered now from the live list it belongs to (an address among the profiled depositors, a curator with flows, a depositor and a vault it holds, a platform id for the vault filter), with the GET that answers 200 for it, a negative GET and the documented 404 code it must answer, and every documented 404 code per operation. A subject that could not be discovered is not_available, and a check that depends on it is not assessed, never passed. A benchmark run is private to the key that starts it, so it is described as the steps to make one. Free; no key needed.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## report_issue

Whether ASPERN issued a due-diligence report, from the id printed on it (the full 64-hex digest, or the 12-character display id), and the revision chain of that vault: every issue in order with its time, the method and build it was made under, the issue it supersedes and the one that superseded it (each as a resolvable address), and why each revision exists (reasonCode: first_issue, correction, methodology_change, build_change, newer_readings, reissued). The proof of issue and nothing of the content: the report is sold per vault and is not kept behind a public address. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `digest` | string | yes | The full 64-hex digest from the report’s closing lines, or the 12-character document id printed on its pages. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_exposure_graph

Where one vault’s capital is exposed, as a graph: vault → market → collateral, loan asset and oracle. Every edge carries its size in dollars, its share of what the vault allocates, the vault’s share of the market, the LLTV where it secures, when it was read and where from. Cut from the vault’s due-diligence document, the same engine the report and vault_check use, so it says nothing the report does not. A node not fully read has `state: unknown` and says what was not read (an oracle’s feeds are never assessed here), and capital in no market read is its own node, never dropped. Free. It does not assess the collateral’s quality, the borrowers or the oracle, and it is not a block-level reconciliation.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | Vault slug or contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_dd_report

Due diligence on an ACP provider before hiring it: does it finish the work, who said the work was done, who pays it, is the record current, who is behind it, is it on a sanctions list. Each answer has a status and what would settle it. No score and never a statement that the agent is safe. `applies` is false for an address with no paid ACP job and judged completion, and that is not a finding about the agent. Where Virtuals ACP is read, and where it is not, is the first `cannotSee` sentence, taken from the one ACP registry agent_work_rails and agent_rail_networks use (v2 on Base, v3 on every network its reader covers).

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The ACP provider you are about to hire. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_hire_check

Before the first payment to an agent over x402: does its endpoint answer, does it charge what it lists, who pays it, does it deliver. Each answer is ok, caution or not_established, with what would settle it. x402 records a payment and nothing about delivery, so delivery stays not established there. `no_warning_found` is not a statement that the agent is safe to hire.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The address you are about to pay. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## compare_vaults

Compare 2 to 5 named vaults side by side on one taxonomy: identity (chain, address, platform, curator, operator), capital (reported assets, the venue’s withdrawable figure, the withdrawable share, and what the capital figure means, e.g. a book value whose recovery is not established), the assessment (status, published band, highest finding, findings above the band, critical flags) and the earned verdict, then the platform’s newer readings: who holds the capital (largest address and ten largest as shares of the holders read, still in after 30 days, median days held, early leavers), the exit window (how many of the largest holders leaving first would empty today’s instant exit, and what is left after the largest and the five largest), what depositors’ dollars made against the share price and the advertised rate, book value in markets Morpho flags RED, tokenized-stock and stablecoin collateral at what it sells for, the curator’s 30-day net flow and migration won minus lost, who the largest holders read are where a source names them (a confidential wrapper, another vault, an exchange, protocol liquidity, or unidentified) with the named share and the share held by vaults, protocols and exchanges, the sanctions screening (no match, an exact match or partial, with the addresses screened and its age in hours) and how a holder gets out (synchronous, request-and-claim or a queue, read from the contract or documented). Free. Every conclusion is copied from each vault’s own due-diligence report, the same document the PDF is printed from; a vault with no report in the last two days says so and gets no band, finding or flag. Each cell is `read` with its own `readAt` and `source`, or `unknown` with `why`: an unknown is never 0 and never a pass. The vaults were read at different moments and `readAtSpreadMinutes` says how far apart. There is no winner and no overall ranking; `sort` orders by the one figure you name and echoes it. Quote each vault’s `dueDiligence` headline, not a comparison of bands across reports.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slugs` | string | yes | 2 to 5 vault slugs or contract addresses, comma-separated. Call list_vaults first if you have only names. |
| `sort` | string |  | Optional. Orders the rows by that one figure, unknowns last. Without it the rows keep the order you gave. |
| `order` | string |  | desc (default) or asc; only with `sort`. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## compare_agents

Compare 2 to 5 agent addresses side by side on one taxonomy, from the record we keep for every paid address: identity (registered name, ERC-8004 registrations, rails, chains), custom (counterparties, counterparties with no observed payment back (`counterpartiesWithoutObservedPaymentBack`; `independent` is its deprecated alias), payers it also paid, the largest payer’s share, the share who came back), money (received and paid out where priced, x402 payments), work (ACP jobs, completed, completion rate, Olas deliveries) and activity (dealings over 30 and 90 days, first and last paid). Free. Each cell is {state: "read", value, readAt, source} or {state: "unknown", why}; an address with no paid record is a row of unknowns, never zeros. There is no winner and no ranking; `sort` orders by the one figure you name. No payment back on the rails we read is not proof the payers are different parties. Each row keeps address, entity, service, operator, software and agent apart (`identityLayers`: only the address is observed) and gives each registry its own evidence level (`registryEvidence`: ERC-8004 self_registered, ACP/Masumi/Olas protocol_recorded, catalogue third_party_listing, endpoint probe probe_response); a registration is not proof of ownership or autonomy.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `addresses` | string | yes | 2 to 5 agent addresses (EVM, Solana or Cardano), comma-separated. |
| `sort` | string |  | Optional. Orders the rows by that one figure, unknowns last. |
| `order` | string |  | desc (default) or asc; only with `sort`. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## find_stocks

Tokenized stocks on chain, one row per company across every issuer and network we read (Coinbase on Base; Robinhood on Robinhood Chain; xStocks on Solana, Ethereum, Arbitrum, BNB Chain, TON, Tron and others; Ondo on Ethereum, BNB Chain, Solana, HyperEVM and Robinhood Chain; bStocks (Binance) on BNB Chain; Dinari on Arbitrum, Ethereum and Base). A question resolves to the underlying first (ISIN, token symbol, plain ticker, a word of the name) and takes every token of that ISIN; look-alikes come back apart in `approximate`, never in the totals. Free. Each company carries its networks, issuers and tokens, and what is in issue at each issuer’s own reference value summed over networks (valueComplete false where a token has no reference value, so the sum is a floor). Supply is read on chain except for Coinbase, where it is the issuer’s. A company or network missing here is one we have not read, not one without tokenized stocks. We monitor; we issue nothing.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `kind` | string |  | Only shares, ETFs or funds, estimated from the instrument name (issuers publish no class we read). |
| `q` | string |  | Optional. An ISIN, a token symbol (SPYon), the plain ticker of the underlying (SPY) or a word of its name (SpaceX). |
| `chain` | string |  | Optional. One network: base, robinhood, solana, ethereum, arbitrum, bnb, optimism, hyperevm, monad, mantle, ink, xlayer, ton, tron. |
| `limit` | integer |  | Optional. Rows of `companies` and `items` to return (default 25 here). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_agent_activity

How many AI agents moved a tokenized stock over a window you choose (default the last 24 hours): distinct agent addresses, transfers in and out, value at the issuer’s reference, by token and network. Ask by ticker (TSLA), company name (Tesla) or ISIN, or leave it empty for every stock. Free. Agents are the addresses we hold as ERC-8004 owners, ACP providers and clients, Olas task agents and x402 payees; issuer wallets are left out. Read as Transfer events on Base, Arbitrum, BNB Chain, Robinhood Chain, Ethereum and Monad (since 2026-11-24); on Solana, SPL Token and Token-2022 transfer instructions (inner included) of agent addresses' stock accounts since 2026-11-27, with balance changes between two surveys as the fallback; a Solana zero is not "no trades". Monad is read from the block its first pass began (index.byChain.indexedFromBlock; added 2026-11-24), and a window reaching earlier says so in index.notReadBeforeStart. A network where we list tokens but do not index activity (Ink, TON, X Layer) is 400 unsupported_network with networkStatus tokens_tracked_activity_not_indexed.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `q` | string |  | A ticker, company name or ISIN; omit for every stock. |
| `hours` | integer |  | The window in hours (default 24, up to 31 days). |
| `chain` | string |  | One network: base, arbitrum, bnb, robinhood, ethereum, monad and solana. solana counts SPL transfer instructions of agent stock accounts, with balance changes between two surveys as the fallback, apart from EVM transfers. Any other is 400 unsupported_network; a network where we list tokens but do not index agent activity (Ink, TON and X Layer among them) says so in networkStatus. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_rwa

What one vault holds in real-world assets: tokenized stocks it holds at its own address, what it has lent against tokenized stocks as collateral (exposure through borrowers, not stocks it owns), and whether its own asset is a stablecoin. Free. Holdings come from the registers we rebuild for the largest stock tokens; anything outside them is not seen, not absent: heldStatus not_indexed means unknown (heldUsd null), never zero. Stock collateral is placed by network, token contract and market, never by symbol alone where the contract is known; a market naming a stock token that is not counted is listed in excludedMarkets with its reason. SINCE 2026-11-27 READ stocks.coverageStatus FIRST: not_read (no market of the vault was read: lentAgainstUsd null, whether it lends against stocks cannot be determined), partial (knownLentAgainstUsd over the markets read, with coverage.marketsRead and coverage.uncoveredCapitalUsd) or complete. A zero is a finding only where complete.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault slug, as list_vaults returns it. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stablecoin_payments

Stablecoin transfers on x402 rails over a window you choose (default the last 24 hours), from how many paying addresses to how many receiving ones, by token and network, in four DISJOINT evidence classes: confirmed (the protocol’s own settlement event or payload), inferred (an identified x402 facilitator), candidate (only a shape x402 requires: a Solana memo beside a transfer into a listed seller, or a transfer to a catalogued payTo; compatible with x402, not proof) and unclassified; total = their sum. The strict figure is `confirmedPayments`; `payments` includes the candidates. LEAD WITH `lead`: confirmed, inferred, candidate and the watermark; `evidenceTiers` is the same split under the tier names every tool uses (confirmed_protocol, inferred_facilitator, candidate_catalogue, unknown). Filter by stablecoin (USDC) or network. Free. No class shows what was bought, that it was delivered, or that an AI paid.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `hours` | integer |  | The window in hours (default 24). |
| `symbol` | string |  | One stablecoin symbol, e.g. USDC. |
| `chain` | string |  | One network, e.g. base. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_agent_transfers

Every transfer of a tokenized stock that touched an agent address over a window: the agent and its roles, the token, in or out, the amount and its value, the time and the transaction, newest first (up to 5,000). PAID per call, $0.10 over x402 (USDC on Base, Polygon, Arbitrum, World Chain or Solana, as its 402 lists) or with a plan; the counts are free in stock_agent_activity.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `q` | string |  | A ticker, company name or ISIN; omit for every stock. |
| `hours` | integer |  | The window in hours (default 24). |
| `chain` | string |  | One network: base, arbitrum, bnb, robinhood, ethereum, monad and solana. solana counts SPL transfer instructions of agent stock accounts, with balance changes between two surveys as the fallback, apart from EVM transfers. Any other is 400 unsupported_network; a network where we list tokens but do not index agent activity (Ink, TON and X Layer among them) says so in networkStatus. |
| `limit` | integer |  | How many transfers to return, newest first (default 1000). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## stock_holders

Every holder of one tokenized stock, from the register rebuilt from its transfers since deployment: balance, value at the issuer’s reference, share outside the issuer’s own wallets, and transfer counts, largest first (up to 2,000). PAID per call, $0.10 over x402 (USDC on Base, Polygon, Arbitrum, World Chain or Solana, as its 402 lists) or with a plan; concentration and the largest holders are free in stock_check.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The token contract (0x…) or Solana mint. |
| `chain` | string |  | The network, where one address is a token on several. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## stock_issuer_check

One issuer of tokenized stocks (coinbase, robinhood, xstocks, ondo, bstocks, dinari): the entity and jurisdiction as its documents name them, what it has tokenized (tokens, companies, value at its reference values), on which networks, the control addresses its contracts answer (owner, minter, burner, pauser, sanctions list, registry; Solana mint, freeze and pause authorities and any permanent delegate), holders where read, reserves where it reports them, what is paused now, the contract family’s documented powers, and an OFAC SDN exact-match screening of the control addresses with the list version. Free. No match does not rule out a sanctioned party; holders are read on Ethereum and Solana only.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `issuer` | string | yes | Which issuer of tokenized stocks to describe, by its key: coinbase, robinhood, xstocks, ondo, bstocks (Binance) or dinari. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_documents

The primary documents behind the largest tokenized-stock programmes: prospectuses and supplements on the regulator’s own site (ADGM, the MFSA’s notified copies of Liechtenstein approvals), the issuer’s own reserves report and third-party attestations. Each document has its evidence class (regulator_approved_prospectus, regulator_approved_supplement, issuer_reported_reserves, third_party_attestation) and its read state: read, read_in_part (the parts we read are listed in `read`) or linked_not_read (nothing of it is ours). `notRead` names what we did not read, so a document held is never a term checked; nothing here says a holder can redeem, since the documents make redemption conditional (eligibility, vesting, the issuer’s discretion). Filter by issuer, the underlying share’s ISIN (its programme documents plus its own), evidence class or read state; paged by limit and offset. An issuer we read with no document held answers empty with the reason in noneFoundFor; an issuer we do not read is a 404. Each URL was fetched on the day in urlChecked. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `issuer` | string |  | Only the documents of this issuer of tokenized stocks; left out, every issuer. |
| `isin` | string |  | The underlying share’s ISIN (e.g. US67066G1040): the programme documents plus that instrument’s own. |
| `evidenceClass` | string |  | Only documents of this kind of source (a prospectus, a supplement, the issuer’s reserves, an attestation). |
| `readState` | string |  | Only documents read this far. |
| `limit` | integer |  | Documents per page (default 50). |
| `offset` | integer |  | Where the page starts (default 0). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_buy_check

Check a tokenized stock BEFORE BUYING it, by its contract (or Solana mint) and network: can it be moved today (pause state, a permanent delegate), is a controlling address on the OFAC SDN list, does the pool price track the issuer’s reference, is there DEX liquidity to sell into, is it concentrated in one holder, and is it backed where the issuer reports reserves. Each question has a state (ok, caution, not_established) and the answer an overall status: caution, no_warning_found or not_established. THE SELL ANSWER IS AN ESTIMATE, NOT A QUOTE (since 2026-11-27): resultKind estimate_only, isQuote false, a constant-product estimate over aggregated liquidity with notVerified (pool reserves and sides, ticks, fees, route, the quote token’s peg); quote it as such. `notRead` names pause, control, holders and reserves where they were not read (unknown, never clean). `valuation` keeps grossValueUsd and circulatingValueUsd apart (circulating null unless the supply outside the issuer is established), and multiplier null with multiplierStatus not_read is never 1. Never "safe", never advice. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The token contract (0x…) or Solana mint. |
| `chain` | string |  | The network, where one address is a token on several (ethereum, arbitrum, base, bnb, robinhood, solana, …). |
| `sizeUsd` | number |  | The position the sell question is asked for, in dollars; $10,000 where none is sent. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## compare_stock_tokens

One company’s tokenized stock SIDE BY SIDE across issuers and networks, by ticker, company name or ISIN: supply, value at the issuer’s reference, pool premium, DEX liquidity, pause state, holders and the largest holder, reserves where reported, and each token’s buy-check status with its cautions. Each row is a different wrapper with its own controls. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `q` | string | yes | A ticker, company name or ISIN, e.g. TSLA, Tesla or US88160R1014. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_check

One tokenized stock by its contract address (EVM) or mint (Solana): the issuer, the network, supply (read on chain except Coinbase’s), the issuer’s reference value with its source and time, what is in issue in dollars, who controls the token where read (pause state, transfer policies, supply cap, roles), where it trades and at what premium to the reference (DexScreener, named), what is not yet read, and `sameCompany`: the same company on every other network and issuer we read, with the total. Free. A reference value is not a tradable price; a token with no pool is not traded where we look, never zero liquidity.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The token contract (0x…) or Solana mint. |
| `chain` | string |  | The network: ethereum, arbitrum, base, bnb, robinhood, solana, …. One address can be a separate token on several networks; without a chain such an address is answered as ambiguous with the choices, never picked for you. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_registry_claims

What ERC-8004 agent cards claim about their registrations on OTHER registries, and whether each claim holds: per pair of registry and claimed chain, how many claims were found there, absent there, or unread by us. Use it before trusting a cross-registry identity link. Three states never merge: `unread` is our coverage gap, not a false claim; a card naming the registry it already sits in is a self-claim, counted apart and never a link; `pairs[].state` also carries self and owner-only, which the `cross` buckets leave out. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_provider_delivery

The ACP job book per provider: jobs, completed, refused, expired, still open, jobs with no phase seen, and the completion rate over jobs that ENDED (null where none ended). Use it to see which providers actually deliver. Open jobs and jobs whose phase we never saw (our gap) sit beside the rate and are never folded into it; a provider needs `minJobsForARecord` jobs before its rate means much. `sourceState` says whether the ACP reader is checked and quiet or checked and active. Up to 500 providers, most jobs first. PAID: a plan that carries `delivery.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## x402_payers

Who pays on x402, classed by what the payer DID rather than what it says it is: paid once, occasionally, or always on (a steady machine-like cadence), registered as an agent, attested; with retention (of those first seen N days ago, how many came back) and payers by number of payments. No class claims "agent": the classes separate behaves-like-a-program from cannot-tell. Payments are counted, never summed across tokens. Rebuilt nightly; `rules` gives the thresholds. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stablecoin_market_share

WHO HOLDS THE USD STABLECOIN MARKET, AND HOW IT MOVED: each large USD stablecoin’s share of total USD stablecoin supply, week by week, from DefiLlama as we store it every six hours. Current shares, their change over 30, 90 and 365 days in percentage points, the two largest together and the concentration (HHI, a FLOOR: assets outside the stored history only add to it). QUOTE SHARES AS SHARES OF REPORTED CIRCULATING SUPPLY, never of transfers, holders or reserves. An asset whose own reading is more than ten days older than the day is null, never carried. Free: the last 52 weeks; every week since the history begins with export.bulk. Also supply by network: the 25 largest networks and Ethereum with its L2s over every network, with the list of L2s it counts.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_registry_platforms

WHO MINTS THE ERC-8004 REGISTRATIONS: every identity registration we hold, grouped by the host that serves its card (the agentURI written on chain). Per network: registrations, the largest platform host and its share, the five largest together, the effective number of hosts (1/HHI; near 1 means one host serves almost everything) and the share whose card names no platform (inline data:, IPFS, Arweave, none). QUOTE THE HOST AS A PROXY FOR THE MINTING PLATFORM, NEVER AS PROOF OF WHO MINTED, and never call a registration an agent doing work: activity is agent_registry_rails and agent_work_rails. `chain` narrows to one network. Free: five hosts overall and per network; every host and the monthly series with export.bulk (`withheld` says what is left out).

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | One network we read the registry on, e.g. base, arc, bnb. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_registry_rails

How many registered agent identities (ERC-8004 owners) ever appear on a rail that moves money (ACP, Olas mech, x402), by rail and by registration-month cohort, with the work done by registered identities beside all work. A FLOOR: the registry side is the token holder and the rail side the payer or payee, so an operator using two keys reads as absent; `floor` is always true. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_work_lifecycle

Six agent-commerce rails (x402, Olas, ACP, Masumi, MPP, ERC-8004) on one seven-rung ladder: registered, requested, funded, delivered, settled, validated, repeated. Each cell is counted (a count), unexpressed (the rail cannot record that step) or unread (we do not read it), with why. Use it to compare what each rail can evidence; rungs are never added together and an empty cell always says which of the three it is. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## agent_coverage

Of the addresses active on the agent rails we read, how many carry each reading: paid, delivered, delivery judged by a third party, on-chain costs, identity, identity through an endpoint, a declared endpoint, declared dependencies; overall and per rail (x402, ACP, mech). Shares of addresses ACTIVE ON RAILS WE READ, never of all agents; x402 records payment and never delivery. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## counterparty_overview

Across everyone paid on the agent rails: how many independent counterparties (ones they never paid back) each earner has, concentration on one payer, ACP job outcomes, how recently they dealt, prices against their own listings, and how many registered identities were ever paid; with the top 30 earners. A dealing is an x402 sale or an ACP job; mech deliveries are kept beside it, not added in, and only the two-way loop is tested for wash. Rebuilt nightly. For one address use counterparty_check. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## strategy_declarations

Signed strategy declarations (pre-registrations), newest first, each with the exact signed text, signature, signer, digest and its Merkle anchoring, so anyone can verify them without us. `isDemonstration: true` records are ours, written to show the format, and must never be counted. `batch.proofChecked` is false for two reasons and `batch.proofState` says which: not-anchored (wait for the batch) or failed (the proof does not check against the recorded root). Filter by address or management; an address with none answers empty, not 404. `total` counts this page. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string |  | Only declarations for this address (an exact match, any case). |
| `management` | string |  | Only declarations of this management kind: agent, human or hybrid. |
| `limit` | integer |  | Declarations to return, 1 to 500 (default 100). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## source_differences

Where our figures disagree with a public source (Olas, explorers and others), side by side with both values, units and dates, the ratio, and our explanation. The ratio is not an error rate: units and windows usually differ, and `explains` says how. A `state` other than explained marks a difference we have not yet accounted for. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## evidence_regressions

Readings we held at the previous check and do not hold now, per fact (TVL, redemption mechanic and others), with the vaults named and the reason where one is stated, plus what was gained. Use it to see whether evidence silently went back to unknown. A regression is not a fault (a vault may have stopped publishing, or we corrected a reading); only the last two checks are compared and closed vaults are left out. `checked: false` means the comparison has not run, which is not a clean result. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## control_key_dependencies

How much vault capital stands behind each owner, curator or guardian key: the largest key and its share, how many keys there are, vaults whose control is renounced (no controller found, its own state) or unresolved, controllers by kind (multisig, EOA, timelock and others) and by guard band. Ranked by dollars, not vault count. The named list of the largest keys (`top`) is served only to a plan carrying positions.read; other callers get `withheld: "top"` instead, so neither is declared here. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## curator_incidents

Every market a curator wrote off while its vault still supplied it (Morpho v1 so far), newest first: the vault, the market, the amount written off and its share of the vault, how fast the curator removed the market, and any remedy with its announcement. A remedy is listed only from its own announcement and payment is never verified (`paid` is always not_verified). Nothing on record answers an empty list. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `limit` | integer |  | Incidents to return, 1 to 500 (default 200), newest first. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## perp_assets

Every perpetual instrument the tracked vaults hold: gross and net notional, which way they lean, the venue open interest, and how much of that open interest the vaults account for. Use it to find crowded instruments. Only on-chain and venue positions are seen, so exchange (CEX) exposure is invisible and concentration is a floor; a coverage ratio past 2 is flagged `coverageSuspect`. The vault count per row is served to a plan carrying crowding.members and is null otherwise. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## asset_denominations

What open vault capital is denominated in, and whether each token is worth what its name claims: dollar claims checked against $1, euro claims against Chainlink EUR/USD. `peg` is holds, off, contract (the contract conversion rule, not a market price), unpriced (ETH and BTC claims; not the same as sound) or implausible (a dollar-named token priced far from $1, treated as a ticker collision and its price refused). Nothing here checks reserves. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## capital_deployment

How much tracked open capital we can actually watch being used, by vault kind (perp, lending, strategy): holding a value and knowing what is done with it are different readings, and a hedge on an exchange is invisible. Since 2026-11-25 `usd` leaves out supply in impaired markets, which is reported apart in `inImpairedMarkets` (null where nothing is impaired). Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## capital_history

Daily measured vault capital split by who decides it (machine-managed or other), against total DeFi TVL, for a date range (default the last 365 days). Days with `reconstructed: true` were rebuilt from stored value history using today’s cohort and classification: survivorship-biased backwards, read them as a floor, not an observation (a `caveat` says so whenever such a day is in range). A range with no rows answers empty; an unparseable date is 400. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `from` | string |  | First day, YYYY-MM-DD or an ISO timestamp (default 365 days ago). |
| `to` | string |  | Last day, YYYY-MM-DD or an ISO timestamp (default today). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## depositor_census

A census of the addresses that put money into tracked vaults, across networks: unique depositors at or above the threshold in `minUsd`, holders now, networks ranked by depositor count and by capital, and the daily history (cumulative depositors and daily deposits for the six largest networks). Counted only where a deposit was read with its address (Morpho, generic ERC-4626 and Boring vaults, Hyperliquid followers); an address is not a person. Per yield area: depositor_areas. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## rwa_exposure

Real-world exposure in vault capital by class, never summed across classes: tokenized instruments, reserve-backed stablecoins by issuer (with reserve basis, attestor and last report), synthetic exposure (venue open interest), collateral and off-chain; plus the crypto, unclassified and no-underlying remainders. A T-bill and USDC are different things, so there is no total; `attributed: false` means not placed with an issuer, not that nobody holds it. The vault-level holdings list is served to a plan carrying positions.read (`withheld` says so otherwise). For one vault: vault_rwa. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## perp_market_health

Whether each perpetual instrument is still a live market (live, thin or dead, from the mark-oracle gap, settlement, day volume and open interest), and how much vault notional is marked in thin or dead ones: positions carried at prices nobody can trade at. Up to 40 rows of exposure at risk are listed; the totals cover all of them. No instrument snapshot yet is 404. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## list_platforms

Every platform we hold a record for, with the stable `id` that list_vaults and find_vaults filter by, its display name and aliases, open and agent-managed vault counts, and how we cover it (coverageModel, coverageNote). The id is stable; the name is a label. Platforms with no open vault are listed with 0. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## benchmark_series

A daily closing-price series to compare a vault’s return against, as [epoch milliseconds, close in USD] points, oldest first, missing days left out. We keep a series for a SHORT list of symbols (BTC and ETH today): a 404 means we hold no series for that symbol, never that it is unknown, and the 404 body lists `available`. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `symbol` | string | yes | A symbol we keep a benchmark for, e.g. BTC or ETH (any case). The 404 lists the ones we hold. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## band_backtest

How often a vault in each published risk band (low, moderate, high, severe) went on to fall 5% or more within 30 days, from our own stored reports, with a Wilson 95% interval. A record of our bands, not a forecast for any vault. Rates stay null and `status` is insufficient until there are 20 losses and 200 observations; before the job has run, `status` is not_run and only status, rows, says and readAt are sent. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## change_feed

A newest-first feed of state changes, each with a stable eventId: a vault becoming un-exitable or exitable again (exit.locked, exit.freed), dying or reopening, new observations, net flows, risk moves, identity and work events (`byKind` lists the kinds in the window). Changes on vaults under $50,000 are not announced; withdrawn (retracted) events are still served and subtracted from the counts; the feed began at `recordingSince`, so nothing before it was missed. Paging is in meta.pagination. An unknown kind answers empty. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `kind` | string |  | Only this kind of change, e.g. exit.locked, exit.freed, vault.died, flow.out, risk.rose (byKind lists those in the window). |
| `days` | integer |  | How many days back, 1 to 365 (default 30). |
| `minUsd` | number |  | Only changes at least this many US dollars. |
| `limit` | integer |  | Changes per page, 1 to 200 (default 50). |
| `offset` | integer |  | Where the page starts (default 0); meta.pagination.nextOffset names the next. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## lending_liquidity

The register of lending vaults (Euler, Morpho, Lista): supplied against withdrawable today, which are locked (nothing withdrawable) and for how many days in a row, what the locked capital is lent against, and which lending vaults sit outside the register. A vault absent here is one whose liquidity we do not read, not one with nothing locked; history starts when we began keeping it. Free callers get at most 5 rows and no daily history per row (a plan carrying liquidity.read lifts both; the answer then adds detailRequires and note). No snapshot yet is 404. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `locked` | boolean |  | true for only the locked vaults, false for only the unlocked ones. |
| `minUsd` | number |  | Only vaults with at least this much supplied, in US dollars. |
| `days` | integer |  | Days of per-row history, 1 to 400 (default 30); history is served with liquidity.read only. |
| `limit` | integer |  | Rows, 1 to 500 (default 50; free callers are held to 5). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## cascade_simulation

Simulates the forced selling that follows a one-instrument price shock across the tracked perp books, round by round: who is liquidated, the equity lost, and where prices end. Impact from quoted depth reads about four times below the volatility model and `impactBasis` says which was used; `converged: false` means the round ceiling was hit with liquidations still arriving, so totals are a floor, as are instruments in `unpriced`. An instrument nobody holds liquidates nothing (an empty answer, not 404). PAID: a plan that carries `cascade.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `instrument` | string | yes | The instrument to shock, e.g. BTC, ETH, SOL (as perp_assets lists it). |
| `shock` | number | yes | The fractional price move, non-zero, between -0.95 and 0.95 (e.g. -0.2 for a 20% fall). |
| `horizonDays` | integer |  | The volatility window behind shockContext, in days (default 30). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## collateral_crowd

Which tracked vaults lend against one collateral asset (wstETH, cbBTC and others), each with its supplied dollars and share of the crowd. The denominator is the vaults we track, never the market: a vault on a venue we do not walk is absent, not zero. A collateral no tracked vault lends against is 404 no_such_crowd. The counts without names are on the vault answers. PAID: only a plan that carries `crowding.members` opens it (no per-call price); without one the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `symbol` | string | yes | The collateral symbol, any case, e.g. wstETH or cbBTC. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## vault_correlation

Whether vaults are the same trade once the market factor (the cohort median day) is taken out: residual correlations with intervals per pair, and how many effectively independent bets they make. Name 2 to 12 vaults, or leave `vaults` out for the most correlated pairs of the cohort. `sameTrade: false` has three meanings: residual null (not computed), residual not distinguishable from zero, or measured and below the threshold; only the last says "not one trade". A named vault with fewer than 20 days of returns (or unknown) is 404. PAID: a plan that carries `correlation.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vaults` | string |  | Two to twelve vault slugs, comma-separated (exact slugs). Left out, the cohort pairs. |
| `agentManaged` | boolean |  | Cohort mode only: true (default) for agent-managed vaults only, false for all. |
| `limit` | integer |  | Cohort mode only: pairs to return, 1 to 50 (default 20). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## crowding_history

A daily series per instrument of crowded gross notional, vault count, coverage of open interest and week-on-week change: whether a crowd is building or dispersing. History begins 2026-08-13; fewer than 7 dates is not a trend. Without `instrument` every instrument is returned (large): name one. An instrument or window with no rows is 404 no_history. PAID: a plan that carries `crowding.timeseries`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `instrument` | string |  | One instrument, e.g. BTC (as perp_assets lists it). Strongly advised: left out, every instrument. |
| `days` | integer |  | Calendar days back, 1 to 400 (default 90). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## exposure_netting

For each operator running offsetting long and short books across its vaults: gross against net, how much gross overstates the netted view, and whether the offset spans margin accounts (`crossesMargin`), in which case it nets on paper but does not reduce liquidation risk. Up to 40 operators, most hidden by netting first; none with offsets is 404 no_offsets. For one operator: operator_exposure. PAID: a plan that carries `positions.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## forced_exits

Observed, not modelled: venue liquidations, deleverages and settlements against tracked vaults, the clusters where several happened together, and market-wide backstop liquidations. `registerMissing: true` means the daily register never ran and the empty lists mean not built; `truncated` means it hit its row cap, so the lists describe a window, not the whole record. PAID: a plan that carries `forced.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## funding_rates

Current perp funding rates (hourly and annualised, simple) and which side pays, with the tracked vaults net and gross position per instrument and their daily carry, most extreme rates first. A snapshot, not a history; `longsPay` is true, false, or null where the rate is zero or absent. PAID: a plan that carries `funding.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `limit` | integer |  | Instruments in extremes, 1 to 100 (default 25). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## lead_follow

Vault pairs whose trades on one instrument follow one another sooner than chance (circular shifts) would explain, with a z-score and a permutation null. This does NOT show copying: a shared vendor, the same operator or the same obvious price level look identical. `exceedsAllShifts` is the strongest claim and is bounded by pPermutationFloor; sdFloored means z understates. Up to 40 pairs. Right after a restart, or while another window is computing, it answers 503 warming or busy with a retry time (no charge). PAID: a plan that carries `leadfollow.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `days` | integer |  | Days of fills, 1 to 30 (default 7, the window kept warm). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## stuck_liquidity

Lending books that have sat fully lent (nothing withdrawable) and for how long, how many curators reacted, and the total stuck in dollars. It times the consequence a depositor meets, not a parameter change; `atLeast: true` means the episode began before our register did. Every caller gets the totals and the two largest rows; the named list beyond them (`withheld` counts it) needs a plan carrying reactivity.read or one x402 payment for this call, and without either the answer adds `upgrade` saying so. PAID for the full list: calling it WITH a payment moves money.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `minUsd` | number |  | Only books whose peak supply was at least this many US dollars. |
| `collateral` | string |  | Only books lent against this collateral symbol (exact, e.g. wstETH). |
| `limit` | integer |  | Rows, 1 to 500 (default 50; two without the plan). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## operator_exposure

One operator’s perp book netted across every vault it runs: gross against net, directionality, margin accounts and venues, per instrument, and the instruments that mislead if reported gross. `offsetCrossesMargin` means the offset sits in another margin account: it nets on paper, not in a liquidation. An operator with no open book answers zeros and empty lists; an unknown slug is 404 (before any payment). PAID: a plan that carries `positions.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The operator or curator slug, as list_vaults rows give it in operator.slug (e.g. morpho-steakhouse-financial). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## trading_pnl_bulk

The profit-and-loss breakdown (trading, realised, unrealised change, funding, fees, residual, net flow) for up to 50 vaults or Hyperliquid vault leaders in one call, over the same window. A key that matches nothing comes back with `found: false`, never dropped. For one subject: trading_pnl_breakdown (free for 30 days). PAID: only a plan that carries `positions.read` opens it (no per-call price); without one the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `keys` | string | yes | Up to 50 vault slugs or trader addresses, comma-separated (more are cut to 50). |
| `kind` | string |  | vault (default) for vault slugs, trader for 0x leader addresses of Hyperliquid vaults. |
| `days` | integer |  | Window in days, 1 to 365 (default 30). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## vault_redemption

What withdrawals by the largest depositors would do to one vault: forced selling, leverage after, a maintenance breach, a liquidity shortfall (for a lending vault the binding limit is liquidity), plus the contractual notice terms and any capacity refusal; with amountUsd, how that size compares with what the vault declares withdrawable. `availability.status` says whether `data` is filled: no depositor register gives data null (insufficient_data), terms alone give a short data. The holder list caps at 100, so counts are floors; a null withdrawableUsd is unread, not unlimited. Unknown vault is 404. PAID: a plan that carries `redemption.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault: its slug as list_vaults or find_vaults gives it, or its contract address. |
| `amountUsd` | number |  | Optional: your position size in US dollars, weighed against what the vault declares withdrawable (above 0; sent to the route as exitAmountUsd). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## vault_trades

Hit rate, payoff, profit factor and median holding period of one trading vault, rebuilt from the venue open and close fill labels, overall and for up to 20 instruments. A high win rate with a payoff below 1 is the signature of selling optionality; win rate and payoff are null below 20 round trips. A vault with no fills answers data null with availability insufficient_data; an unknown vault is 404. PAID: a plan that carries `trades.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault: its slug as list_vaults or find_vaults gives it, or its contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## portfolio_risk

Your holdings (up to 50 vaults, each with YOUR dollars in it) looked through to the instruments underneath and shocked: netted exposure per instrument, the loss of each shock, the costliest scenario, holdings that could not be withdrawn now, flagged ones, crowding with other vaults, and whether your vaults are the same trade. Computes and returns; it writes nothing. A lending vault usually has no positions to shock and shows its risk in illiquidHoldings. Holdings we do not track are listed in unknownHoldings; none tracked is 404. PAID: a plan that carries `risk.read`, or one x402 payment for this call, opens it; without either the route answers 402 with the offer (isError) and nothing else.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `holdings` | array | yes | One to fifty holdings, each {vault: slug or contract address, usd: your exposure in US dollars, not the vault size}. |
| `instruments` | array |  | Instruments to shock; left out, every instrument the holdings touch. |
| `shocks` | array |  | Fractional moves to apply, each between -0.95 and 0.95 (default -0.1, -0.2, -0.3, -0.5). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: false`

## operator_book

One operator or curator with its whole book: identity (name, kind, address, website, management mode), a cohort summary (strategies run, live, closed, best and equal-weighted return) and every vault it runs, largest first. The route sends each vault as its full document (about 21KB each); this tool keeps, per vault, slug, displayName, chain, platform, deposit asset, TVL and its date, closed and lifecycle, deposits open, management class, critical flags and the worst risk component (`fields` says so); the full rows are at the same path over HTTP, and vault_check reads one vault. Unknown slug is 404. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The operator or curator slug, as list_vaults rows give it in operator.slug (e.g. morpho-steakhouse-financial). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## joint_exit

What 2 to 12 vaults could withdraw TOGETHER against what each could alone: a lending market they share gives up its free cash once, not once per vault. With the dependencies they share (market, collateral, oracle, curator) and a 20% collateral shock. Each vault is read at its own time, not one block; queue order, reallocation and caps are not modelled, so the figure is a ceiling on free cash, not a forecast. Unknown slugs are listed in notFound (never 404). With simulate, each vault’s largest depositor is simulated redeeming at one block (slow; `simulation` is null otherwise). Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `vaults` | string | yes | Two to twelve vault slugs, comma-separated, exactly as list_vaults gives them (case matters). |
| `simulate` | boolean |  | true to simulate the largest depositors redeeming at one block (slow, reads the chain). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## portfolio_exposure

Looks through up to 12 positions you name: each is scaled by its share of the vault, then joined on market, collateral, risk factor, oracle, curator and protocol, with why each join was made; the part not decomposed, when each input was read, and a 20% shock per factor. Your share is your amount over the vault capital as last read; custodian and bridge dependencies are invisible, and losses are scenarios, not probabilities. Unknown slugs land in notFound (never 404). Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `positions` | string | yes | One to twelve positions as slug:usd, comma-separated, e.g. ethereum-steakhouse-usdc-BEEF01:100000 (exact slugs). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_allocations

Where one vault’s allocated capital sat, day by day, as the venue reports it: the six largest destinations named, the rest summed as other. Only Morpho V1 and V2 publish this; any other vault answers empty days with `says` explaining why. A day’s total is allocated capital, not total assets (idle cash is left out). Unknown vault is 404. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault: its slug as list_vaults or find_vaults gives it, or its contract address. |
| `days` | integer |  | Days of history, 1 to 366 (default 90). |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_depositor_returns

What one vault’s depositors really earned: their money-weighted rate against the share price time-weighted rate and the advertised rate over the same holdings, exited depositors included. Only EVM dollar-stablecoin vaults with a comparable realised return are measured; any other vault says why (`measured: false`) and every figure is null, never zero. Rates are simple annualised over days to weeks. Cohorts by entry month need a plan carrying earned.detail (`withheld` counts them otherwise). An unknown vault is 400 invalid_slug. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault: its slug as list_vaults or find_vaults gives it, or its contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## vault_holder_concentration

One vault’s largest holder and five largest as shares of its capital, with lower and upper bounds where the holder book does not cover the whole supply, plus holders that are other vaults or adapters and the routers that deposit for others. Exact only where the book is reconciled at one block; addresses, not owners. No holder book gives concentration null and coverageState unavailable (never 0%). An unknown vault is 400 invalid_slug. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `slug` | string | yes | The vault: its slug as list_vaults or find_vaults gives it, or its contract address. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_address_profile

Who an address is and what it did with tokenized stocks on one network: labels with source and confidence, whose money it holds (customer funds, infrastructure, issuer inventory, own capital, unknown), agent-registry roles, 31 days of history, its top counterparties, and evidence of identity, trade and decision kept apart. A trade by an agent-linked address is not proof a model decided it; decision evidence is never claimed. `status` says what the history is: read (a zero is none), unavailable (activity not read on that network) or not_indexed. An address we hold nothing on answers empty (never 404); a network we do not read is 400 unsupported_network. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `address` | string | yes | The address as its network writes it (EVM 0x and 40 hex, Solana base58, Tron T..., TON). |
| `chain` | string | yes | The network it is read on, e.g. base, arbitrum, bnb, robinhood, ethereum, solana. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_issuers

Every issuer of tokenized stocks we read (bStocks, xStocks, Ondo, Robinhood, Coinbase, Dinari), summed: tokens, companies, networks, value in issue with established circulating value kept apart from gross-only, valuation completeness, supply incidents, paused tokens and reserves; with a daily reconciliation against CoinGecko and the issuers’ own figures (null until it has run). Each issuer is described as its own documents name it, which is not our finding. For one issuer: stock_issuer_check. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_address_labels

Every address we label and keep OUT of agent figures for tokenized stocks: exchange wallets (customer funds) and DEX contracts and routers (infrastructure), each with its kind, whose money it holds, source and confidence. A fixed list kept in code; an address not on it is not a finding. Free.

_No arguments._

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`

## stock_links

Tokenized stocks held by agents, held directly by vaults, and vaults lending against them (up to 200 rows each). Holdings come from holder registers of the 25 largest tokens on Base, Arbitrum, BNB Chain, Robinhood Chain and Ethereum, and agent balances on Solana: anything outside them is not seen, not absent. Unfiltered it is large (about 200KB): give `token` (best) or `chain`. A token we do not read is 404 not_found; one we read on another network is 404 not_indexed naming where it is. Free.

| Argument | Type | Required | Meaning |
|---|---|---|---|
| `chain` | string |  | One network: base, arbitrum, bnb, robinhood, ethereum or solana. |
| `token` | string |  | One stock token contract or mint: only its holdings and the lending against it. |

Annotations: `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: true`, `readOnlyHint: true`
