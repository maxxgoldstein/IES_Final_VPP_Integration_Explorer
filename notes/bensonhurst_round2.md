# Bensonhurst case: first numbers, research findings, round 2 questions

Dec 16 2026. Source for the node: the team's Bensonhurst case study (Con Ed capital project documentation pp. 27–29; Q3 2023 Non-Wires Solutions Report p. 14). Model assumptions follow the teammate's MVP notes (9.4% ROE, 48% equity, 4.9% debt, 40-yr life, 7% discount, no taxes).

## 1. First numbers: the honest headline

| | Value |
|---|---|
| Upgrade | 5th transformer, $36M, adds 135 MW |
| Need | 8 MW shortfall in 2026; 37 MW of relief defers the upgrade past 2032 (~6 years) |
| Customer saving from a 6-year deferral (PV) | **~$11.9M** (3 yrs: $6.6M; 10 yrs: $17.6M) |
| Con Ed's book earnings on the transformer (PV, lifetime) | $15.2M (about $1.6M in year 1) |
| Con Ed earnings lost by deferring 6 years (PV) | **~$5.1M**. It still builds later, so it loses only the earnings it pushes back |
| VPP payments for 37 MW firm, 6 years (PV), notes' rates ($30/enrolled kW + $20/firm kW) | $10.1M at 80% reliability; **$14.1M at 50%** |
| Same at Con Ed's DLRP Tier 2 rate ($25/kW-month, ~5 summer months ≈ $125/kW-yr) | ~$22M+ |
| 30% battery subsidy for the new half of devices (one-time) | $25–40M |

**What this means:** at Bensonhurst, the money a 6-year deferral saves (~$12M) roughly equals the VPP payments alone. Nothing is left for the ~$5M utility incentive or a household subsidy. That is consistent with Con Ed's own reason for dropping the NWA: it was "unable to assemble a portfolio of adequate, cost-effective load reduction."

**Why:** the wire is cheap. $36M for 135 MW is about $270/kW of new capacity, or about $970/kW of the 37 MW relief needed. BQDM was about $14,500/kW. The VPP has to beat roughly $65/firm-kW-yr to break even here, before any incentive.

**This can still be a strong paper.** "Here is the break-even: what reliability, VPP price or stacked revenue would make Bensonhurst work, and what incentive that leaves room for" is a sharp, defensible opinion. It also matches the team's own answer to question 65 ("the more interesting question is the break-even").

## 2. Plain-language explanations of the "not sure" items

- **Readiness reward ($/firm-kW/yr):** a yearly bonus to Con Ed's shareholders for each kW of *verified* VPP capacity it has lined up at the node. Example: $25/kW-yr × 37,000 kW = $925K a year to Con Ed. "Sizing" it means picking that $ rate. The team's answer to question 3 implies the rate should at least replace the earnings Con Ed loses by deferring (about $5.1M PV, or roughly $28/firm-kW-yr over 6 years at Bensonhurst).
- **Firm MW per $M deferred:** how many MW of VPP you need for each $1M of wires you postpone. Bensonhurst: 37 MW ÷ $36M ≈ 1.0 MW per $M. The notes' portfolio default (0.10) assumes wires 10x pricier per MW. For one node we don't need this assumption; Bensonhurst gives the real figure.
- **Duration:** how many hours in a row the VPP must hold the load down on a peak day (e.g. 4 h vs. 8 h). Longer means bigger batteries or more of them, so more cost. We still need Bensonhurst's peak-hours profile; see round 2.
- **Addressable share:** the % of Con Ed's whole expansion budget that VPPs could plausibly defer. It only matters for a portfolio model, so with one node we can drop it.
- **No viable incentive:** the case where VPP costs alone use up the deferral savings, so any utility incentive would make customers pay more than if Con Ed simply built the transformer. At Bensonhurst, on today's assumptions, this is the base case (see section 1).
- **Avoided equity investment:** if Con Ed defers $36M, it doesn't have to raise its ~$17M equity share now. Some argue that eases its financing. The team said to leave it out unless backed by real data. I agree: leave it as commentary.
- **Capping the reward:** the team asked why customers would need protecting. Every $ of the incentive is paid by ratepayers out of the deferral savings. A cap (e.g. "the reward can't exceed X% of net savings") guarantees that customers always keep part of the savings, however large the incentive.

## 3. Real-world precedents (closest to our proposal first)

- **New York BQDM (Con Ed, 2014–):** Con Ed earned its authorized return on program costs (10-yr amortization), up to 100 bp of performance bonus, and was offered 50% of net savings. The PSC cut shared savings to **30% of net benefits** for later NWAs. This is the closest precedent to our proposal; it pays on savings, not on locally secured MW. [AEE summary](https://info.aee.net/hubfs/NY%20BQDM%20Final.pdf)
- **NY NWA track record:** Bensonhurst No. 2 is listed "No Longer Pursuing" (couldn't assemble cost-effective load reduction). Newtown achieved ~10.1 MW. Jamaica sought up to 16 MW by 2027. [Con Ed Q3 2023 NWS report](https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BB0531C8C-0000-C037-8723-7E511B2A0402%7D)
- **California, SDG&E Partnership Pilot:** pays aggregators (not utility shareholders) up to **85% of one year's deferral value**, split 20% deployment / 30% reservation / 50% performance. All three cycles (2022–2024) closed before contracting because the forecast need disappeared or the in-service date moved up. Lesson: forecast uncertainty and short lead times kill deferrals. [SDG&E overview](https://sdge.com/sites/default/files/021524_Partnership%20Pilot%20Overview_Feb%202024_FINAL.pdf)
- **UK (Ofgem RIIO-ED2 → ED3):** totex plus a DSO incentive was meant to make flexibility pay like reinforcement, yet "almost half of peak volume tendered in 2023/24 was unmet." For ED3, Ofgem now calls a flex-first approach to deferring investment "likely undesirable." Lesson: incentives alone haven't produced reliable local flexibility. [Ofgem ED3 consultation](https://www.ofgem.gov.uk/sites/default/files/2024-11/ED3_Framework_Consultation.pdf)
- **Illinois (S.B. 25, 2026):** ComEd and Ameren Rider SDVPP tariffs with a "performance-based annual incentive"; the utility administers, aggregators keep their customers. ComEd pays $10/kW-season. [DSIRE Insight Q2 2026](https://www.dsireinsight.com/blog/2026/7/23/vpp-and-supporting-der-policy-developments-q2-2026)
- **Virginia (HB 2346/SB 1100, 2025):** Dominion pilot up to 450 MW, including incentives for at least 15 MW of residential batteries; pilot ends July 2028. 2026 bills add an Appalachian Power pilot (150 MW) and require the SCC to assess non-wires alternatives including VPPs. [Utility Dive](https://www.utilitydive.com/news/virginia-leads-with-utility-scale-vpp-pilot-amid-national-push/747770/)
- **Colorado:** statute required Xcel to file one VPP program and tariff (aggregator-led), now approved. I couldn't get incentive details from a public source yet.
- **Louisiana (2026):** the PSC approved Entergy's DR programs but **denied the utility performance incentive**. This is a warning that regulators may reject shareholder rewards.
- **Avoiding double payment:** FERC's rule (Order 2222 follow-ups) is that a resource may be paid in more than one program as long as it provides each service only once. States decide the details. NY already bars NYISO DER participants from net metering. Practical design: pay the locational reward only on kW that are incremental at the node and dispatched for the local need, and net out what those kW already earn from DLRP/CSRP or NYISO. [Steptoe](https://www.steptoe.com/en/news-publications/purpa-and-distributed-energy-resources-blog/fercs-double-compensation-is-permitted-as-long-as-a-service-is-provided-only-once-policy-may-not-lead-to-robust-dual-market-participation.html)
- **Puerto Rico problem:** LUMA's battery program pays aggregators $1.25/kWh, and LUMA says it has contributed to rate increases. Our safeguard: fund the program only where net savings stay positive after all payments, with a cap on the utility reward.

## 4. Data and assumptions for the Bensonhurst artifact

| Input | Value / source | Status |
|---|---|---|
| Capacity, forecast peak, shortfall, cost, relief needed | Team's case study (Con Ed capital docs pp. 27–29) | Public |
| Con Ed financials | 2026–2028 rate plan (in the data packet) | Public |
| Existing local DR payments | Con Ed Smart Usage Rewards: DLRP $18 (Tier 1) / $25 (Tier 2) per kW-month; CSRP $18; +$5 adder after 5 events; $1/kWh performance | Public; need Bensonhurst's tier |
| Battery costs and device | REopt / ATB (in the data packet) | Public, not NY-specific |
| Peak-hours profile (duration) | Not yet found for Bensonhurst | **Gap** |
| DER already in the networks (enrolled DR, batteries, EVs) | Not yet found | **Gap**; DSIP or hosting capacity data may help |
| Reliability | 50% default (team); CEC measured 34–46% | Assumption |
| Adoption response to incentive | Simple assumed curve (team) | Assumption |
| Number of customers in Flatbush + Brighton Beach networks | Not yet found | **Gap** (needed for $ per customer) |

I couldn't independently find the 37 MW / $36M figures in public filings; the NWS report shows Bensonhurst No. 2 with a 6 MW deficiency in 2025. Whoever wrote the case study: please link the exact capital-documentation filing.

## 5. Round 2 questions

1. ★ **Given section 1, which direction?** (a) Keep Bensonhurst and make the headline "what it would take" (break-even reliability, VPP price and incentive), (b) keep Bensonhurst but assume the VPP is built from devices already paid by DLRP/CSRP/NYISO, so only the incremental cost counts, or (c) switch to a costlier node such as BQDM, where the savings pot is far bigger. My recommendation: (a) with (b) as a toggle.
2. ★ Should deferral years be an output, as the team said? If so, what drives it: MW secured each year vs. load growth at the node (e.g. 37 MW buys deferral past 2032; less MW buys fewer years)?
3. ★ The team wants the incentive as the main input and VPP adoption to respond. What shape: linear, or a step/S-curve with a threshold below which nobody enrolls?
4. ★ Is the utility incentive meant to replace only the earnings Con Ed loses by deferring (~$5M PV here), or all lifetime earnings on the transformer (~$15M), even though Con Ed still builds it later?
5. ★ Procurement cost as an output: is it the price needed to attract enough MW (from the adoption curve), or a fixed rate times MW?
6. Should the 25-year horizon assume the transformer is built when deferral ends, and then VPPs keep running (or stop)?
7. Which existing Con Ed rate do we anchor VPP payments to: DLRP Tier 2 ($25/kW-month), the notes' $30 + $20, or both as low/high?
8. Reliability low/medium/high: 35% / 50% / 80%?
9. Bill impact: total $ over the period, divided by how many customers? Do we have a customer count for the Flatbush and Brighton Beach networks?
10. Does anyone have a peak-day load shape or event duration for these networks? If not, can we assume 4-hour events, matching Con Ed DR events?
11. Is EnergyHub Level 1 vs. Level 4 a "nice to have" we drop for v1?
12. Should the paper include Louisiana's denied incentive and the UK's retreat from flex-first as counterarguments?
