// Live lifecycle test on Studionet. Evidence = small public JSON
// documents hosted under this slug, rules/facts stated up front.
// Expected verdicts are asserted and printed as PASS/FAIL lines.
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const BASE = "https://pras454.github.io/insurance-claim-judge/evidence";
const RULES = `${BASE}/policy-wording.json`;
const CASES = [{"label": "Home policy H-221 burst pipe", "kind": "water_damage", "ev": "loss-burst-pipe.json", "exp": "approve_full"}, {"label": "Home policy H-221 stolen laptop", "kind": "theft", "ev": "loss-theft.json", "exp": "approve_partial"}, {"label": "Home policy H-221 roof seepage", "kind": "water_damage", "ev": "loss-seepage.json", "exp": "deny_claim"}, {"label": "Home policy H-221 no report", "kind": "fire_damage", "ev": "", "exp": "inconclusive"}, {"label": "Home policy H-221 withdrawn claim", "kind": "liability", "ev": "", "exp": "cancelled"}];
async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try { return await client.readContract({ address: addr, functionName, args }); }
    catch (e) { console.log("read retry", i, String(e.message || e).slice(0, 120)); await new Promise((r) => setTimeout(r, 8000)); }
  }
  throw new Error("read failed after retries: " + functionName);
}
console.log("contract", addr);
const base = Number(await readRetry("total_claims", []));
console.log("total before", base);
for (const c of CASES) await write(addr, "create_claim", [c.label, RULES, c.kind]);
for (let i = 0; i < CASES.length; i++) {
  if (CASES[i].ev) await write(addr, "add_evidence", [base + i, `${BASE}/${CASES[i].ev}`]);
}
for (let i = 0; i < CASES.length; i++) {
  const c = CASES[i];
  if (c.exp === "cancelled") {
    await write(addr, "cancel_claim", [base + i]);
  } else {
    for (let attempt = 0; attempt < 3; attempt++) {
      try { await write(addr, "resolve_claim", [base + i]); }
      catch (e) { console.log("resolve error case" + i, String(e.message || e).slice(0, 160)); }
      const chk = await readRetry("get_claim", [base + i]);
      if (chk.status === "resolved") break;
      console.log("resolve not recorded case" + i + " attempt " + attempt + ", retrying");
    }
  }
  const got = await readRetry("get_claim", [base + i]);
  console.log("case" + i, got);
  const ok = c.exp === "cancelled" ? got.status === "cancelled" : got.verdict === c.exp;
  console.log((ok ? "PASS" : "FAIL") + " case" + i + " expected " + c.exp + " got " + (got.verdict || got.status));
}

for (let i = 0; i < CASES.length - 1; i++) {
  console.log("percent case" + i, await readRetry("payout_percent", [base + i]));
}

console.log("total after", await readRetry("total_claims", []));
