# Endpoints sold per call over x402

Generated from the agent view of the contract (https://aspern.org/openapi.json) at 2026-12-13 12:31 UTC. 35 endpoints, each priced in USDC per call, with no account, no API key and no subscription.
The server is the source of truth; re-run `node scripts/gen-docs.mjs` to refresh.

## How payment works

1. Call the endpoint at `https://aspern.org/api/v1/…` without payment.
2. It answers `402 Payment Required` with an x402 v2 challenge, in the `payment-required` header and in the body's `accepts[]`: one entry per network it takes payment on (Base, `eip155:8453`; Polygon, `eip155:137`; Arbitrum, `eip155:42161`; World Chain, `eip155:480`), each with the amount in USDC and the payee.
3. Pay, and send the same call again with the `PAYMENT-SIGNATURE` header.

A malformed or unknown subject is refused with 400 or 404 before any payment. The authoritative price is the one each endpoint's own 402 states.

## Endpoints

| Method | Path | Price (USDC) | What it answers |
|---|---|---|---|
| GET | `/api/v1/agents/{address}/business` | $0.01 | Does this agent have a business: six questions about its customers, its revenue, its deliveries, its costs and its identity. |
| GET | `/api/v1/agents/{address}/history` | $0.01 | What one agent’s record looked like on each of the last N days. |
| GET | `/api/v1/agents/{address}/profile` | $0.01 | Agent economic profile: four readings of one economic subject on one page — revenue quality, delivery reliability, economic dependencies and operating health. |
| POST | `/api/v1/check-action` | $0.01 | One check before an agent signs: the counterparty, the calldata, the seller’s listing, the endpoint and the policy, and — the point — what they say about EACH OTHER. |
| GET | `/api/v1/counterparty/{address}/evidence` | $0.01 | What the records say about an agent or service before you trade with it: identity links and their strength, settled history and its gaps, counterparties and their spread, offer… |
| POST | `/api/v1/counterparty/bulk` | $0.01 | Check up to fifty addresses in one call, each with its observations, and what the SET shares underneath. |
| GET | `/api/v1/operators/{slug}/exposure` | $0.01 | One operator’s book across every vault it runs. |
| GET | `/api/v1/stocks/peg` | $0.01 | Whether each token of one share holds the share’s price: gap to the share now and over seven days. Paid per call over x402. |
| GET | `/api/v1/vaults/{slug}/drift` | $0.01 | What changed on one vault, day by day: the assessment, each risk dimension, the withdrawable share, capital, control roles and the tested withdrawal, compared between the stored… |
| GET | `/api/v1/vaults/{slug}/execution` | $0.01 | Taker share, fee rate and how it gets filled. |
| GET | `/api/v1/vaults/{slug}/exit-confidence` | $0.01 | What evidence says about getting a PARTICULAR amount out of this vault, as six readings rather than a score. |
| GET | `/api/v1/vaults/{slug}/redemption` | $0.01 | What a withdrawal does to the strategy behind it, and whether it could be paid at all. |
| GET | `/api/v1/vaults/{slug}/sanctions-screening` | $0.01 | One vault against the OFAC SDN list: its contract roles and its direct holders where the holder list is complete, exact address matches only, with the list version and whether it… |
| GET | `/api/v1/vaults/{slug}/trades` | $0.01 | Hit rate, payoff and holding period, rebuilt from the venue’s own open and close labels. |
| GET | `/api/v1/vaults/{slug}/waterfall` | $0.01 | Gross to net, and whether it was earned by being right or by being paid to wait. |
| GET | `/api/v1/drift-index/{family}/tokens` | $0.02 | The tokens behind one family’s drift index. Free: the five pulling it most, with gap, weight, band and contribution, the counts of tokens left out by reason and the implausible… |
| GET | `/api/v1/flow-index/{sector}/units` | $0.02 | The units behind one sector’s capital flow index (vaults, lending markets, tokens or pools). Free: the five largest movers over the same 7 days, with in, out, net, capital and… |
| GET | `/api/v1/stocks/passport/{isin}/history` | $0.05 | Every series the stock passport keeps for one share: the daily supply waterfall, units outside the issuer rebuilt from transfers, the daily widest gap to the share, tracking, and… |
| GET | `/api/v1/agents/delivery` | $0.10 | Who delivered and who did not, provider by provider, on the ACP job book. |
| POST | `/api/v1/agents/dependencies` | $0.10 | What several agents rest on AT ONCE, with a shared counterparty kept strictly apart from a dependency. |
| GET | `/api/v1/cascade` | $0.10 | The forced selling that follows a first round, and where it lands. |
| GET | `/api/v1/correlation` | $0.10 | Whether vaults are the same trade once the market is removed. |
| GET | `/api/v1/crowding/history` | $0.10 | Whether a crowd is building or dispersing. |
| GET | `/api/v1/exposure/netting` | $0.10 | Where longs and shorts cancel, and where they only appear to. |
| GET | `/api/v1/forced-exits` | $0.10 | What the venue did against a book’s will, and when several went at once. |
| GET | `/api/v1/funding` | $0.10 | What holding a perpetual costs or pays, and who is on each side. |
| GET | `/api/v1/lead-follow` | $0.10 | Pairs whose trades follow one another sooner than chance accounts for. |
| POST | `/api/v1/risk` | $0.10 | Price a holding you already have: look-through exposure and what a move costs you. |
| GET | `/api/v1/stocks/{address}/holders` | $0.10 | Every holder of one tokenized stock from the register rebuilt from its transfers. Paid per call (x402 in USDC on any network its 402 lists, or a plan). |
| GET | `/api/v1/stocks/activity/transfers` | $0.10 | Every agent transfer of a tokenized stock over a window: agent, token, direction, amount, time, transaction. Paid per call (x402 in USDC on any network its 402 lists, or a plan). |
| GET | `/api/v1/stress` | $0.10 | Who is liquidated as one instrument moves, and at what named price. |
| POST | `/api/v1/stocks/passport/bulk` | $0.50 | Up to 25 stock passports in one call, one per ISIN. Paid per call ($0.50 over x402, or a plan). |
| POST | `/api/v1/evaluate/vault-decision` | $2.00 | Judge one proposed allocation into a vault before capital moves: its mandate and its claims, against our stored due-diligence snapshot. |
| POST | `/api/v1/simulate/withdrawal` | $2.00 | Try one withdrawal from a vault, a lending market or a pool before you make it: the venue’s own exit call, run by eth_call as the holder you name or the largest one we index. |
| GET | `/api/v1/vaults/{slug}/due-diligence` | $5.00 | One vault, assembled for somebody deciding whether to fund it: what it holds, what depositors kept, how you get out, what could go wrong, who can act on it, and what we could not… |

## Inputs of each endpoint

### GET `/api/v1/agents/{address}/business` ($0.01)

Does this agent have a business: six questions about its customers, its revenue, its deliveries, its costs and its identity.

| Input | In | Required | Meaning |
|---|---|---|---|
| `address` | path | yes | The agent’s address. |

### GET `/api/v1/agents/{address}/history` ($0.01)

What one agent’s record looked like on each of the last N days.

| Input | In | Required | Meaning |
|---|---|---|---|
| `address` | path | yes | An EVM or Cardano address. |
| `days` | query |  | How far back, 1 to 365. Default 90. |

### GET `/api/v1/agents/{address}/profile` ($0.01)

Agent economic profile: four readings of one economic subject on one page — revenue quality, delivery reliability, economic dependencies and operating health.

| Input | In | Required | Meaning |
|---|---|---|---|
| `address` | path | yes | An EVM address (0x…), a Cardano payment address (addr1…) or a Solana address. Another chain’s address answers 422 chain_not_read, naming what it is. |

### POST `/api/v1/check-action` ($0.01)

One check before an agent signs: the counterparty, the calldata, the seller’s listing, the endpoint and the policy, and — the point — what they say about EACH OTHER.

| Input | In | Required | Meaning |
|---|---|---|---|
| `action` | body |  | Defaults to pay. |
| `recipient` | body |  | The address about to be paid. Also the default subject for a payment. |
| `subject` | body |  | For allocate_capital: the vault slug. Refused rather than guessed, because answering about the wrong subject is the failure this route exists to prevent. |
| `chain` | body |  | The chain it is about to be sent on, e.g. base. |
| `from` | body |  | The address the transaction would be sent FROM. Only used to SIMULATE it: an `eth_call` without it runs as the zero address, and a transfer from the zero address reverts for a reason that is about our request rather than about your transaction. |
| `valueWei` | body |  | Native value in wei, where the transaction carries any. Simulation only. |
| `asset` | body |  | The TOKEN you are paying in. Compared against the one the seller’s listing prices the endpoint in: a payment in a token the seller does not credit leaves your side and arrives nowhere, and every other check here passes on it. |
| `amountUsd` | body |  | What is about to be sent, in dollars. Left out, the amount checks say they did not run rather than passing. |
| `resource` | body |  | The http(s) URL of the endpoint being bought. Unlocks the catalogue comparison and our unpaid handshake with it. |
| `calldata` | body |  | The hex bytes you are about to sign. This is what makes the strongest check possible: that the bytes pay the address you asked about. Left out, the transaction is reported as UNREAD rather than fine. |
| `policy` | body |  | A policy slug or version from /v1/policies. Defaults to conservative. |

### GET `/api/v1/counterparty/{address}/evidence` ($0.01)

What the records say about an agent or service before you trade with it: identity links and their strength, settled history and its gaps, counterparties and their spread, offer against payment against delivery, what we cannot see, and whether there is enough history to conclude.

| Input | In | Required | Meaning |
|---|---|---|---|
| `address` | path | yes | The agent’s or service’s address. |

### POST `/api/v1/counterparty/bulk` ($0.01)

Check up to fifty addresses in one call, each with its observations, and what the SET shares underneath.

| Input | In | Required | Meaning |
|---|---|---|---|
| `addresses` | body | yes | 0x addresses. |

### GET `/api/v1/operators/{slug}/exposure` ($0.01)

One operator’s book across every vault it runs.

| Input | In | Required | Meaning |
|---|---|---|---|
| `slug` | path | yes |  |

### GET `/api/v1/stocks/peg` ($0.01)

Whether each token of one share holds the share’s price: gap to the share now and over seven days. Paid per call over x402.

| Input | In | Required | Meaning |
|---|---|---|---|
| `q` | query | yes | One tokenized stock, matched EXACTLY and case-insensitively against an ISIN (US0378331005), a share ticker (AAPL) or a token symbol (AAPLx), or a token contract or mint (that deployment only). Not a search: a prefix or a fragment such as `a` matches nothing and answers 404 not_found, before any… |
| `chain` | query |  | Optional network; one we list no tokenized stock on is 400 unsupported_network with supportedChains. A share or token not on this network answers 404 not_indexed naming where it is, before any payment. |

### GET `/api/v1/vaults/{slug}/drift` ($0.01)

What changed on one vault, day by day: the assessment, each risk dimension, the withdrawable share, capital, control roles and the tested withdrawal, compared between the stored daily reports.

| Input | In | Required | Meaning |
|---|---|---|---|
| `slug` | path | yes | The vault slug, or its contract address — either resolves. Case is ignored, and an address held by two vaults is refused rather than guessed. |
| `days` | query |  | Window, 2 to 90 days. Default 30. |

### GET `/api/v1/vaults/{slug}/execution` ($0.01)

Taker share, fee rate and how it gets filled.

| Input | In | Required | Meaning |
|---|---|---|---|
| `slug` | path | yes | The vault slug, or its contract address — either resolves. Case is ignored, and an address held by two vaults is refused rather than guessed. |

### GET `/api/v1/vaults/{slug}/exit-confidence` ($0.01)

What evidence says about getting a PARTICULAR amount out of this vault, as six readings rather than a score.

| Input | In | Required | Meaning |
|---|---|---|---|
| `slug` | path | yes | The vault slug, or its contract address — either resolves. Case is ignored, and an address held by two vaults is refused rather than guessed. |
| `amountUsd` | query |  | What you are thinking of taking out, in dollars. Left out, the sizing component reports `not-asked` rather than passing. |

### GET `/api/v1/vaults/{slug}/redemption` ($0.01)

What a withdrawal does to the strategy behind it, and whether it could be paid at all.

| Input | In | Required | Meaning |
|---|---|---|---|
| `slug` | path | yes | The vault slug, or its contract address — either resolves. Case is ignored, and an address held by two vaults is refused rather than guessed. |
| `exitAmountUsd` | query |  | OPTIONAL, and the answer is useful without it. With a position named, `exitCapacity` weighs that size against what the vault declares withdrawable at the last reading. `largestEverUsd` is NULL here rather than zero because this route does not read flow history; /v1/vaults/{slug}/exits answers that… |

### GET `/api/v1/vaults/{slug}/sanctions-screening` ($0.01)

One vault against the OFAC SDN list: its contract roles and its direct holders where the holder list is complete, exact address matches only, with the list version and whether it is current.

| Input | In | Required | Meaning |
|---|---|---|---|
| `slug` | path | yes | The vault slug, or its contract address — either resolves. Case is ignored, and an address held by two vaults is refused rather than guessed. |

### GET `/api/v1/vaults/{slug}/trades` ($0.01)

Hit rate, payoff and holding period, rebuilt from the venue’s own open and close labels.

| Input | In | Required | Meaning |
|---|---|---|---|
| `slug` | path | yes | The vault slug, or its contract address — either resolves. Case is ignored, and an address held by two vaults is refused rather than guessed. |

### GET `/api/v1/vaults/{slug}/waterfall` ($0.01)

Gross to net, and whether it was earned by being right or by being paid to wait.

| Input | In | Required | Meaning |
|---|---|---|---|
| `slug` | path | yes | The vault slug, or its contract address — either resolves. Case is ignored, and an address held by two vaults is refused rather than guessed. |

### GET `/api/v1/drift-index/{family}/tokens` ($0.02)

The tokens behind one family’s drift index. Free: the five pulling it most, with gap, weight, band and contribution, the counts of tokens left out by reason and the implausible gaps by name. With full=true (paid per call over x402, or on a plan): every judged token and every token left out with its reason (thin market, dust, implausible, outside the universe, not read).

| Input | In | Required | Meaning |
|---|---|---|---|
| `family` | path | yes | stocks, l1, stablecoins, commodities or hyperliquid. |
| `full` | query |  | true for every token and every exclusion (paid); omitted, the five pulling the index most. |

### GET `/api/v1/flow-index/{sector}/units` ($0.02)

The units behind one sector’s capital flow index (vaults, lending markets, tokens or pools). Free: the five largest movers over the same 7 days, with in, out, net, capital and share of the gross flow, and how many units moved in, out or not at all. With full=true (paid per call over x402, or on a plan): every unit.

| Input | In | Required | Meaning |
|---|---|---|---|
| `sector` | path | yes | vaults, lending, staking, amm or savings. |
| `full` | query |  | true for every unit (paid); omitted, the five largest movers. |

### GET `/api/v1/stocks/passport/{isin}/history` ($0.05)

Every series the stock passport keeps for one share: the daily supply waterfall, units outside the issuer rebuilt from transfers, the daily widest gap to the share, tracking, and every corporate action read. Paid per call ($0.05 over x402, or a plan).

| Input | In | Required | Meaning |
|---|---|---|---|
| `isin` | path | yes | An ISIN (US88160R1014), a token symbol (TSLAx) or a share ticker (TSLA). A miss answers 404 not_found before any payment. |

### GET `/api/v1/agents/delivery` ($0.10)

Who delivered and who did not, provider by provider, on the ACP job book.

_No inputs._

### POST `/api/v1/agents/dependencies` ($0.10)

What several agents rest on AT ONCE, with a shared counterparty kept strictly apart from a dependency.

| Input | In | Required | Meaning |
|---|---|---|---|
| `addresses` | body | yes | Agent addresses. |

### GET `/api/v1/cascade` ($0.10)

The forced selling that follows a first round, and where it lands.

| Input | In | Required | Meaning |
|---|---|---|---|
| `instrument` | query | yes |  |
| `shock` | query | yes | Fractional move, -0.95 to 0.95. |
| `horizonDays` | query |  | Default 30. Sets the volatility window behind the impact model. |

### GET `/api/v1/correlation` ($0.10)

Whether vaults are the same trade once the market is removed.

| Input | In | Required | Meaning |
|---|---|---|---|
| `vaults` | query |  | Comma-separated slugs, two to twelve. Omit for the cohort. |
| `agentManaged` | query |  | Restrict the cohort to machine-managed vaults. |
| `limit` | query |  | Default 20, capped at 50. |

### GET `/api/v1/crowding/history` ($0.10)

Whether a crowd is building or dispersing.

| Input | In | Required | Meaning |
|---|---|---|---|
| `instrument` | query |  |  |
| `days` | query |  |  |

### GET `/api/v1/exposure/netting` ($0.10)

Where longs and shorts cancel, and where they only appear to.

_No inputs._

### GET `/api/v1/forced-exits` ($0.10)

What the venue did against a book’s will, and when several went at once.

_No inputs._

### GET `/api/v1/funding` ($0.10)

What holding a perpetual costs or pays, and who is on each side.

| Input | In | Required | Meaning |
|---|---|---|---|
| `limit` | query |  | Default 25, capped at 100. |

### GET `/api/v1/lead-follow` ($0.10)

Pairs whose trades follow one another sooner than chance accounts for.

| Input | In | Required | Meaning |
|---|---|---|---|
| `days` | query |  | Default 7. |

### POST `/api/v1/risk` ($0.10)

Price a holding you already have: look-through exposure and what a move costs you.

| Input | In | Required | Meaning |
|---|---|---|---|
| `holdings` | body | yes | At least one and at most fifty. An empty array is refused with a 400 rather than priced as nothing. |
| `instruments` | body |  | Restrict the shock to these instruments, e.g. ["BTC"]. Omitted, every instrument the holdings touch is shocked. |
| `shocks` | body |  | Fractional moves to price, e.g. [-0.1, -0.2]. A decimal fraction, not a percentage. |

### GET `/api/v1/stocks/{address}/holders` ($0.10)

Every holder of one tokenized stock from the register rebuilt from its transfers. Paid per call (x402 in USDC on any network its 402 lists, or a plan).

| Input | In | Required | Meaning |
|---|---|---|---|
| `address` | path | yes | The token contract or Solana mint. |
| `chain` | query |  | The network, where one address is a token on several. |

### GET `/api/v1/stocks/activity/transfers` ($0.10)

Every agent transfer of a tokenized stock over a window: agent, token, direction, amount, time, transaction. Paid per call (x402 in USDC on any network its 402 lists, or a plan).

| Input | In | Required | Meaning |
|---|---|---|---|
| `q` | query |  | A ticker, company name, ISIN, or a token contract or mint (that deployment only). A token on a network it is not on answers 404 not_indexed before any payment. |
| `hours` | query |  | The window in hours, 1 to 744 (default 24). |
| `chain` | query |  | One network: base, arbitrum, bnb, robinhood, ethereum, monad and solana. solana counts SPL transfer instructions of agent stock accounts, with balance changes between two surveys as the fallback, apart from EVM transfers. Any other is 400 unsupported_network; a network where we list tokens but do… |
| `limit` | query |  | Rows, 1 to 5000 (default 1000). A limit outside that range (0, negative, fractional, above the maximum) is refused with 400 invalid_parameter naming the limit and the maximum, before any payment; never clamped. limitApplied echoes the limit used. |

### GET `/api/v1/stress` ($0.10)

Who is liquidated as one instrument moves, and at what named price.

| Input | In | Required | Meaning |
|---|---|---|---|
| `instrument` | query | yes |  |
| `scale` | query |  | 'sigma' places rungs by distance rather than round numbers. |
| `sigmas` | query |  | Comma-separated rungs, in standard deviations, replacing the defaults. |
| `horizonDays` | query |  | Default 30. |

### POST `/api/v1/stocks/passport/bulk` ($0.50)

Up to 25 stock passports in one call, one per ISIN. Paid per call ($0.50 over x402, or a plan).

| Input | In | Required | Meaning |
|---|---|---|---|
| `isins` | body | yes | ISINs such as US88160R1014. |

### POST `/api/v1/evaluate/vault-decision` ($2.00)

Judge one proposed allocation into a vault before capital moves: its mandate and its claims, against our stored due-diligence snapshot.

| Input | In | Required | Meaning |
|---|---|---|---|
| `vault` | body | yes | The vault slug, or an address we can resolve to one. |
| `action` | body |  |  |
| `amountUsd` | body | yes | The amount the decision moves, in US dollars. |
| `mandate` | body |  | Every limit is optional; a limit left out is not checked. |
| `claims` | body |  | What the decision rests on, each checked against the snapshot. |
| `rationale` | body |  | Free text, carried and not read. |
| `dryRun` | body |  | Free: whether it can be judged and what would be checked, without a verdict. |
| `pass` | body |  | A decision pass from the X-ASPERN-Decision-Pass header of this vault’s due-diligence report: 24 hours of judgements on that vault without paying again. May also be sent as that header. |

### POST `/api/v1/simulate/withdrawal` ($2.00)

Try one withdrawal from a vault, a lending market or a pool before you make it: the venue’s own exit call, run by eth_call as the holder you name or the largest one we index.

| Input | In | Required | Meaning |
|---|---|---|---|
| `vault` | body |  | The vault slug, or an address we can resolve to one. Required unless kind is lending or amm. |
| `kind` | body |  | Added 2026-12-04. vault (default), lending (a supply position) or amm (a liquidity position). |
| `id` | body |  | Added 2026-12-04. With kind lending or amm: the id from GET /v1/lending/markets or GET /v1/amm/pools. |
| `amountUsd` | body | yes | How much to withdraw, in US dollars. Up to 1,000 is free. |
| `holder` | body |  | The address to withdraw as. Left out, the vault’s largest depositor. |
| `pass` | body |  | A decision pass from this vault’s due-diligence report; may also be sent as the X-ASPERN-Decision-Pass header. |

### GET `/api/v1/vaults/{slug}/due-diligence` ($5.00)

One vault, assembled for somebody deciding whether to fund it: what it holds, what depositors kept, how you get out, what could go wrong, who can act on it, and what we could not read.

| Input | In | Required | Meaning |
|---|---|---|---|
| `slug` | path | yes | The vault slug, or its contract address — either resolves. Case is ignored, and an address held by two vaults is refused rather than guessed. |

The whole API contract, over 300 operations and most of them free: https://aspern.org/api/v1/openapi.json
