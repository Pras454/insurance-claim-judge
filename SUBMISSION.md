# GenLayer Portal — Builder / Intelligent Contract: InsuranceClaimJudge (pipeline minggu ke-3, slot reset Senin 28 Dec 2026 06:59 WIB)

Paket siap salin. JANGAN submit sebelum slot reset / bila sudah tersubmit; cek My submissions dulu (anti-duplikat). 0-500 PTS, poin bukan tunai, penerimaan tidak terjamin. Form IC mewajibkan evidence explorer + studio/github root unik (URL evidence duplikat ditolak, terbukti).

## LANGKAH PARENT SEBELUM SUBMIT (repo unik — PAT tidak bisa buat repo)
1. Buat repo GitHub BARU via browser: `Pras454/insurance-claim-judge` (publik, kosong, tanpa README awal).
2. Jalankan `cd ~/workspace/genlayer/builder7 && python3 push-to-github.py` (push ke ROOT repo baru).
3. Verifikasi https://github.com/Pras454/insurance-claim-judge HTTP 200 dan berisi contracts/insurance_claim_judge.py.
JANGAN pakai root/subfolder Pras454.github.io sebagai evidence; subfolder itu hanya hosting evidence JSON uji live.

## Title (salin persis)
```
InsuranceClaimJudge — on-chain insurance-claim verdict with payout percent, Intelligent Contract
```

## Category
Builder / Intelligent Contract

## Description (942/1000 karakter, dihitung programatis, salin persis)
```
InsuranceClaimJudge is a GenLayer Intelligent Contract recording insurance-claim verdicts with a deterministic payout percent. Anyone opens a claim: a label, a public https rules page, and one type (water_damage, theft, fire_damage, travel_medical, liability); one public evidence page may be attached while open. Resolving makes validators fetch the page(s), apply the rules to the documented facts with an LLM under consensus, and record approve_full / approve_partial / deny_claim / inconclusive on-chain; the creator can cancel instead. Lifecycle: open -> evidence_added -> resolved | cancelled, resolves at most once. A deterministic payout_percent view maps each verdict to a percent for downstream payment code. Studionet (61999) 0x6B5cd6E850d9c63F8D3668c090f6592CfA37770d, verified live with 5 asserted PASS cases in the repo test output. Repo has contract, JSON evidence, deploy and test scripts with output. AI assistance disclosed.
```

## Evidence (tambahkan SEMUA, tiap URL unik)
1. GitHub Repository (root repo baru):
```
https://github.com/Pras454/insurance-claim-judge
```
2. GenLayer Explorer contract:
```
https://explorer-studio.genlayer.com/address/0x6B5cd6E850d9c63F8D3668c090f6592CfA37770d
```
3. Studio contract:
```
https://studio.genlayer.com/?import-contract=0x6B5cd6E850d9c63F8D3668c090f6592CfA37770d
```

## Contract address (baris sendiri)
0x6B5cd6E850d9c63F8D3668c090f6592CfA37770d

## Detail pendukung
Contract (Studionet 61999): 0x6B5cd6E850d9c63F8D3668c090f6592CfA37770d
Deploy tx: 0x50b9b03102f96fd6467a8c9ee94b71842255c6ec6b1455f876e54e839da3b982
create_claim tx: 0x86a81088b6602a869c31219d4b3132ae4cf1bdc78e88de6e6ac0dc74ce36022b
create_claim tx: 0x29fc036432488d85edfa415b935ca91d6005e3664b36eecf40864f4c25d16690
create_claim tx: 0xba544aa4dad4c636b53414c35eac4d0000bae0ca4b3b95c22f367aaa80654350
create_claim tx: 0x4c37ad8265da81008472f7c7b25a6746081b07838ce09bea755c5f8b462accbd
create_claim tx: 0x4a4312e3ef963da0844a0707691cde85f7c7f708184eaf93825ee671c7990ecc
add_evidence tx: 0x8456a2097e75c2346fc8cd2dbfdfbc8e9a21ebfb9aa0fdaf63b5cbe3b88151a5
add_evidence tx: 0x29dde074774099ca3f623d1fb563c829a7d0c7624ef1ad80e957f7b90ebd62ca
add_evidence tx: 0x7ca18a5c82ad541576a9062f84a646a4929e3137a2dcd12285f84a43e892342d
resolve_claim tx: 0x28741030fafbba7dfb2ba21ac8df3b424d180264df1f49cdfa83d00f5c106769
resolve_claim tx: 0xfe6dc1299bcfc2f4a0ff3b38821d09fa56fe642eb7b5973bf98f01c014c6c084
resolve_claim tx: 0x718a558490965f9746c6f78be91f97c50801ff6022f1668885c71b52e229310f
resolve_claim tx: 0x34cb692ebb91383276b2801fa43f3ad4a09008ecc0e5dd2225d16aa0b302ef16
cancel_claim tx: 0xaa9930f3c1472d1ed5be2c0380165cbcbd2f782a1a1f3c89f8244cc1574395c2
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6
Hasil uji: PASS case0 expected approve_full got approve_full; PASS case1 expected approve_partial got approve_partial; PASS case2 expected deny_claim got deny_claim; PASS case3 expected inconclusive got inconclusive; PASS case4 expected cancelled got cancelled

Kejujuran karya: kontrak baru domain insurance-claim verdicts with a deterministic payout percent, beda dimensi dari DeliveryProof/PriceGuard/AllergenMenu/RentalDeposit/TravelRefund/Warranty/Milestone/GradeAppeal/Permit/Grant/Procurement yang sudah ada. Bukti uji dokumen JSON contoh di repo sendiri (evidence/), dinyatakan di README. AI assistance disclosed di Description.
