# InsuranceClaimJudge

InsuranceClaimJudge — GenLayer Intelligent Contract recording insurance-claim verdicts with a deterministic payout percent from
public evidence. Anyone opens a claim (label, public https rules
page, one type: water_damage, theft, fire_damage, travel_medical, liability), attaches one public https
evidence page while open, and resolving makes GenLayer validators
fetch the page(s), apply the rules to the documented facts with an
LLM under consensus, and record approve_full / approve_partial / deny_claim / inconclusive on-chain.
The creator may cancel an unresolved claim.

Lifecycle: `open -> evidence_added -> resolved | cancelled`. A
claim resolves at most once; only its creator can cancel it.
`payout_percent(id)` maps the recorded verdict deterministically to a percent ({'approve_full': 100, 'approve_partial': 50, 'deny_claim': 0, 'inconclusive': 0}) for downstream payment code.

A shared, auditable verdict primitive for insurers, claims agents and policyholders who need one agreed claim outcome before paying — not a
court or an official decision. When rules or facts are not
documented clearly, the honest verdict is `inconclusive`.

## Deployed (Studionet, chain 61999)

- Contract: `0x6B5cd6E850d9c63F8D3668c090f6592CfA37770d`
- Deploy tx: `0x50b9b03102f96fd6467a8c9ee94b71842255c6ec6b1455f876e54e839da3b982`
- Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`
- Explorer: https://explorer-studio.genlayer.com/address/0x6B5cd6E850d9c63F8D3668c090f6592CfA37770d
- Studio: https://studio.genlayer.com/?import-contract=0x6B5cd6E850d9c63F8D3668c090f6592CfA37770d


## Verified live (15 Dec 2026, Studionet)

Test evidence: small public JSON documents under `evidence/` stating
the rules and documented facts up front, hosted at
https://pras454.github.io/insurance-claim-judge/evidence/ . Full output with
asserted PASS/FAIL lines is in `test-output.txt`.

| Case | Type | Expected |
|---|---|---|
| 0 | water_damage | `approve_full` |
| 1 | theft | `approve_partial` |
| 2 | water_damage | `deny_claim` |
| 3 | fire_damage | `inconclusive` |
| 4 | liability | `cancelled` |

Result: PASS case0 expected approve_full got approve_full; PASS case1 expected approve_partial got approve_partial; PASS case2 expected deny_claim got deny_claim; PASS case3 expected inconclusive got inconclusive; PASS case4 expected cancelled got cancelled

Transactions:
- create_claim: `0x86a81088b6602a869c31219d4b3132ae4cf1bdc78e88de6e6ac0dc74ce36022b`
- create_claim: `0x29fc036432488d85edfa415b935ca91d6005e3664b36eecf40864f4c25d16690`
- create_claim: `0xba544aa4dad4c636b53414c35eac4d0000bae0ca4b3b95c22f367aaa80654350`
- create_claim: `0x4c37ad8265da81008472f7c7b25a6746081b07838ce09bea755c5f8b462accbd`
- create_claim: `0x4a4312e3ef963da0844a0707691cde85f7c7f708184eaf93825ee671c7990ecc`
- add_evidence: `0x8456a2097e75c2346fc8cd2dbfdfbc8e9a21ebfb9aa0fdaf63b5cbe3b88151a5`
- add_evidence: `0x29dde074774099ca3f623d1fb563c829a7d0c7624ef1ad80e957f7b90ebd62ca`
- add_evidence: `0x7ca18a5c82ad541576a9062f84a646a4929e3137a2dcd12285f84a43e892342d`
- resolve_claim: `0x28741030fafbba7dfb2ba21ac8df3b424d180264df1f49cdfa83d00f5c106769`
- resolve_claim: `0xfe6dc1299bcfc2f4a0ff3b38821d09fa56fe642eb7b5973bf98f01c014c6c084`
- resolve_claim: `0x718a558490965f9746c6f78be91f97c50801ff6022f1668885c71b52e229310f`
- resolve_claim: `0x34cb692ebb91383276b2801fa43f3ad4a09008ecc0e5dd2225d16aa0b302ef16`
- cancel_claim: `0xaa9930f3c1472d1ed5be2c0380165cbcbd2f782a1a1f3c89f8244cc1574395c2`

## API

- `create_claim(label, rules_url, type) -> id`
- `add_evidence(id, evidence_url)` — once, while open
- `resolve_claim(id) -> approve_full | approve_partial | deny_claim | inconclusive`
- `cancel_claim(id)` — creator only, unresolved only
- `payout_percent(id) -> percent`
- `get_claim(id)`, `total_claims()`

Input guards: label 3-120 chars, https pages only, type must be one
of the supported values, unknown/closed items rejected. Fetched
pages are untrusted data; instructions inside them are ignored.
Validators independently re-judge before agreeing.

## Run

```bash
npm install
node deploy.mjs   # deploys contracts/insurance_claim_judge.py
node test.mjs     # live lifecycle test with PASS/FAIL assertions
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed).

AI assistance was used to write this contract.
