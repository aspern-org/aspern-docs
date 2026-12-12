// Regenerates docs/tools.md and docs/pricing.md from what the live server answers.
// Usage: node scripts/gen-docs.mjs   (Node 18+, no dependencies)
import { writeFileSync } from 'node:fs'

const MCP = 'https://aspern.org/mcp'

async function rpc(method, params = {}) {
  const res = await fetch(MCP, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  })
  const text = await res.text()
  // Streamable HTTP may answer as an event stream; take the data line.
  const json = text.trimStart().startsWith('{') ? text : text.split('\n').find((l) => l.startsWith('data:')).slice(5)
  const body = JSON.parse(json)
  if (body.error) throw new Error(`${method}: ${body.error.message}`)
  return body.result
}

const init = await rpc('initialize', {
  protocolVersion: '2025-06-18',
  capabilities: {},
  clientInfo: { name: 'aspern-docs', version: '1' },
})
const { tools } = await rpc('tools/list')
const asOf = new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC'

const schemaRows = (schema) => {
  const props = schema?.properties ?? {}
  const required = new Set(schema?.required ?? [])
  const rows = Object.entries(props).map(
    ([k, v]) => `| \`${k}\` | ${v.type ?? (v.enum ? 'enum' : '')} | ${required.has(k) ? 'yes' : ''} | ${(v.description ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ')} |`,
  )
  return rows.length ? ['| Argument | Type | Required | Meaning |', '|---|---|---|---|', ...rows].join('\n') : '_No arguments._'
}

const md = [
  `# Tools`,
  ``,
  `Generated from \`tools/list\` on ${MCP} at ${asOf}, server ${init.serverInfo.name} ${init.serverInfo.version}, protocol ${init.protocolVersion}. ${tools.length} tools.`,
  `The server is the source of truth; re-run \`node scripts/gen-docs.mjs\` to refresh.`,
  ``,
  ...tools.map((t) => `- [\`${t.name}\`](#${t.name.toLowerCase().replace(/[^a-z0-9_-]/g, '')})${t.annotations?.title ? ` — ${t.annotations.title}` : t.title ? ` — ${t.title}` : ''}`),
  ``,
  ...tools.flatMap((t) => [
    `## ${t.name}`,
    ``,
    t.description ?? '',
    ``,
    schemaRows(t.inputSchema),
    ``,
    t.annotations ? `Annotations: ${Object.entries(t.annotations).filter(([k]) => k !== 'title').map(([k, v]) => `\`${k}: ${v}\``).join(', ')}` : '',
    ``,
  ]),
].join('\n')
writeFileSync(new URL('../docs/tools.md', import.meta.url), md)

const card = await (await fetch('https://aspern.org/.well-known/agent-card.json')).json()
writeFileSync(
  new URL('../docs/agent-card.json', import.meta.url),
  JSON.stringify(card, null, 2) + '\n',
)
const titleOf = (t) => t.annotations?.title ?? t.title ?? ''
const paid = tools.filter((t) => /\(paid\)|free up to/i.test(titleOf(t)))
const priced = (card.skills ?? []).filter((s) => typeof s.priceUsd === 'number')
const pricing = [
  `# Pricing`,
  ``,
  `Generated at ${asOf}. The authoritative price is the one the endpoint itself answers: a paid call`,
  `without payment returns \`402 Payment Required\` with the amount, asset, network and payee, over`,
  `[x402](https://www.x402.org/). Plans and limits: https://aspern.org/data.`,
  ``,
  `## Priced in the agent card`,
  ``,
  `| Skill | Price per call (USD) | REST endpoint |`,
  `|---|---|---|`,
  ...priced.map((s) => `| \`${s.id}\` | ${s.priceUsd === 0 ? 'free' : `$${s.priceUsd}`} | \`${s.endpoint}\` |`),
  ``,
  `## MCP tools marked paid`,
  ``,
  `Each says its terms in its own description (see [tools.md](tools.md)). Some free tools carry a part that needs a plan; their descriptions say which.`,
  ``,
  ...paid.map((t) => `- \`${t.name}\`${titleOf(t) ? ` — ${titleOf(t)}` : ''}`),
  ``,
].join('\n')
writeFileSync(new URL('../docs/pricing.md', import.meta.url), pricing)

// docs/x402-endpoints.md: the endpoints sold per call over x402, from the agent view of the contract (2026-12-10).
const agent = await (await fetch('https://aspern.org/api/v1/openapi.json?view=agents')).json()
/* The networks a paid call can be paid on, from the agent view's x-payment-info (2026-12-12: Base, then Polygon, Arbitrum,
   World Chain and Solana as the facilitator lists them). Read, never typed: the docs say what the server offers. */
const NETWORK_NAMES = { 'eip155:8453': 'Base', 'eip155:137': 'Polygon', 'eip155:42161': 'Arbitrum', 'eip155:480': 'World Chain', 'solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp': 'Solana' }
const networkIds = new Set()
for (const byMethod of Object.values(agent.paths ?? {})) for (const op of Object.values(byMethod ?? {})) for (const p of op?.['x-payment-info']?.protocols ?? []) for (const n of p?.x402?.networks ?? []) networkIds.add(typeof n === 'string' ? n : n?.network ?? n?.id)
const payNetworks = networkIds.size ? [...networkIds].filter(Boolean).map((n) => `${NETWORK_NAMES[n] ?? n}, \`${n}\``).join('; ') : 'Base, `eip155:8453`'
const paidOps = []
for (const [path, byMethod] of Object.entries(agent.paths ?? {})) {
  for (const [method, op] of Object.entries(byMethod)) {
    const xpi = op?.['x-payment-info']
    if (xpi) paidOps.push({ path, method, op, usd: Number(xpi.price.amount) })
  }
}
if (paidOps.length < 30) throw new Error(`the agent view answered ${paidOps.length} paid operations: is it deployed?`)
paidOps.sort((a, b) => a.usd - b.usd || a.path.localeCompare(b.path))
const money = (n) => (n >= 0.1 || Math.round(n * 100) / 100 === n ? `$${n.toFixed(2)}` : `$${n}`)
const one = (s, n) => {
  const t = String(s ?? '').replace(/\s+/g, ' ').trim()
  return t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…'
}
const cell = (s) => String(s).replace(/\|/g, '\\|')
const bodyFields = (op) => {
  const sch = op.requestBody?.content?.['application/json']?.schema ?? {}
  const ref = sch.$ref ? agent.components?.schemas?.[sch.$ref.split('/').pop()] : sch
  const req = new Set(ref?.required ?? [])
  return Object.entries(ref?.properties ?? {}).map(([k, v]) => ({ name: k, in: 'body', required: req.has(k), description: v?.description }))
}
const inputs = (op) => {
  const rows = [...(op.parameters ?? []).filter((x) => x?.name), ...bodyFields(op)]
  return rows.length
    ? ['| Input | In | Required | Meaning |', '|---|---|---|---|', ...rows.map((x) => `| \`${x.name}\` | ${x.in} | ${x.required ? 'yes' : ''} | ${cell(one(x.description, 300))} |`)].join('\n')
    : '_No inputs._'
}
const x402 = [
  '# Endpoints sold per call over x402',
  '',
  `Generated from the agent view of the contract (https://aspern.org/openapi.json) at ${asOf}. ${paidOps.length} endpoints, each priced in USDC per call, with no account, no API key and no subscription.`,
  'The server is the source of truth; re-run `node scripts/gen-docs.mjs` to refresh.',
  '',
  '## How payment works',
  '',
  '1. Call the endpoint at `https://aspern.org/api/v1/…` without payment.',
  `2. It answers \`402 Payment Required\` with an x402 v2 challenge, in the \`payment-required\` header and in the body's \`accepts[]\`: one entry per network it takes payment on (${payNetworks}), each with the amount in USDC and the payee.`,
  '3. Pay, and send the same call again with the `PAYMENT-SIGNATURE` header.',
  '',
  "A malformed or unknown subject is refused with 400 or 404 before any payment. The authoritative price is the one each endpoint's own 402 states.",
  '',
  '## Endpoints',
  '',
  '| Method | Path | Price (USDC) | What it answers |',
  '|---|---|---|---|',
  ...paidOps.map((p) => `| ${p.method.toUpperCase()} | \`${p.path}\` | ${money(p.usd)} | ${cell(one(p.op.summary, 180))} |`),
  '',
  '## Inputs of each endpoint',
  '',
  ...paidOps.flatMap((p) => [`### ${p.method.toUpperCase()} \`${p.path}\` (${money(p.usd)})`, '', one(p.op.summary, 400), '', inputs(p.op), '']),
  'The whole API contract, over 300 operations and most of them free: https://aspern.org/api/v1/openapi.json',
  '',
].join('\n')
writeFileSync(new URL('../docs/x402-endpoints.md', import.meta.url), x402)

console.log(`tools.md: ${tools.length} tools; agent-card.json saved; x402-endpoints.md: ${paidOps.length} paid endpoints (${asOf})`)
