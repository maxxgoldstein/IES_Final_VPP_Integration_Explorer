# Bensonhurst artifact: sourced assumptions (v1)

Dec 16 2026. Direction: break-even story, with a toggle for devices already paid by existing DR programs (stacking). Every input has a source or is labeled as our assumption.

## 1. The node

| Input | Value | Source |
|---|---|---|
| Substation capability | 416 MW | Team case study (Con Ed capital project documentation pp. 27–29) |
| Forecast peak, 2026 | 424 MW (8 MW shortfall) | Same |
| Traditional fix | 5th transformer, $36M, +135 MW | Same |
| Relief to defer past 2032 | 37 MW | Same |
| Implied load growth | ~4.8 MW/yr (~1.1%/yr): 424 MW in 2026 → 453 MW (416 + 37) in 2032 | Derived from the two rows above |
| NWA history | Listed "No Longer Pursuing": "unable to assemble portfolio of adequate, cost effective load reduction" | [Con Ed Q3 2023 NWS report](https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7BB0531C8C-0000-C037-8723-7E511B2A0402%7D) |

Still needed: a link to the exact capital-documentation filing for the 37 MW / $36M figures. I couldn't find it publicly; the NWS report shows a 6 MW deficiency in 2025.

## 2. Customers (for bill impact)

**Estimate: ~120,000 customers (range 100,000–130,000).**
- Peak-share method: Con Ed serves 3.7M customers with a 12,690 MW design peak (2026), or about 3.4 kW of peak per customer. 424 MW ÷ 3.4 kW ≈ 124,000. [Con Ed, May 2026](https://www.coned.com/en/about-us/media-center/news/2026/05-27/con-ed-invests-3-9-billion-in-system-upgrades)
- Cross-check: Con Ed has described the southeast Brooklyn area that includes Flatbush as about 100,000 customers ([2021](https://www.coned.com/en/about-us/media-center/news/2021/06-30/con-edison-asks-customers-in-northern-and-southeast-brooklyn-to-conserve-energy)) and about 132,000 ([2019 coverage](https://www.theyeshivaworld.com/news/general/1762343/brooklyn-power-alert-conedison-reduces-power-to-southern-brooklyn.html)). Brighton Beach is served separately.
- Caveat: these are area figures, not official network counts. Bill impact = total customer savings ÷ ~120,000.

## 3. Load shape and event duration

**Assume 4-hour events on summer weekdays (May–September).**
- Con Ed's NWA verification plan sets a default 4-consecutive-hour battery discharge, over a May 1–September 30 summer capability period. [Con Ed NWS performance verification plan](https://www.coned.com/-/media/files/coned/documents/business-partners/business-opportunities/non-wires/non-wires-performance-verification-plan.pdf)
- Flatbush is one of 22 networks with a 6-hour DR response window. In 2024 most of its reduction came in hours 3–6 (7.47 MW vs. under 1 MW in earlier hours), which suggests a late-afternoon/evening peak. [Con Ed DR forum 2024](https://www.coned.com/-/media/files/coned/documents/save-energy-money/rebates-incentives-tax-credits/smart-usage-rewards/demand-response-forum.pdf)
- No public hourly load shape for these networks was found.

## 4. Reliability (share of enrolled kW that delivers at peak)

| Tier | Value | Anchors | EnergyHub maturity level |
|---|---|---|---|
| Low | **45%** | CEC measured 34–46% of nameplate for CA storage VPPs; CAISO third-party DR delivered ~54% of schedule (2024, capped) | Level 0–1 (manually called events) |
| Medium (today, Con Ed) | **75%** | Con Ed 2024: 767 MW delivered of 998 MW pledged (77%); DLRP 79%, CSRP 70%, smart thermostats (BYOT) 77% | Level 2 (partly automated; where EnergyHub places today's leading platforms) |
| High | **90%** | Con Ed's NWA contracts treat performance under 90% as underperformance; CAISO utility DR ~89–91% of schedule | Level 3–4 (passes the "Huels test": telemetry under 5 min, 4–6 h availability) |

Improvement over time: +1 point a year, capped at 95%. That improvement rate is **our assumption**, loosely following EnergyHub's expectation that Level 3 arrives "in the next few years."
Sources: [Con Ed DR forum](https://www.coned.com/-/media/files/coned/documents/save-energy-money/rebates-incentives-tax-credits/smart-usage-rewards/demand-response-forum.pdf), [CAISO DR performance 2024](https://www.caiso.com/documents/demand-response-issues-and-performance-2024-mar-14-2025.pdf), [CEC DSGS analysis](https://efiling.energy.ca.gov/GetDocument.aspx?tn=266629), [Utility Dive on the EnergyHub model](https://www.utilitydive.com/news/turing-test-inspired-tool-compares-virtual-power-plants-to-gas-peakers/808162/), [Latitude Media](https://www.latitudemedia.com/news/vpps-are-growing-up-from-one-off-events-to-everyday-grid-muscle)

Note: the 45% low tier uses a different basis (share of nameplate rather than pledge). That is one reason it's low; we flag this in the methodology.

## 5. VPP payments (low / high)

| Case | Value | Source |
|---|---|---|
| Low | $30/enrolled kW-yr to customers + $20/firm kW-yr to aggregators | Teammate's MVP notes (assumption) |
| High | DLRP Tier 2: $25/kW-month reservation (~5 summer months ≈ $125/kW-yr) + $30/kWh performance (5+ h) | [Con Ed DR forum](https://www.coned.com/-/media/files/coned/documents/save-energy-money/rebates-incentives-tax-credits/smart-usage-rewards/demand-response-forum.pdf); [Smart Usage example](https://www.coned.com/-/media/files/coned/documents/save-energy-money/rebates-incentives-tax-credits/smart-usage-rewards/smart-usage-program-example.pdf) |

Stacking toggle: when on, kW already enrolled in DLRP/CSRP count at zero incremental cost, since Con Ed already pays for them. Only new kW cost money.

## 6. Adoption curve (policy design → MW enrolled)

**Shape: S-curve with a threshold. Proposed anchors:**
- *Today's point:* at today's Con Ed DR prices (~$90–125/kW-yr), the Flatbush network delivered up to ~7.5 MW in 2024's 6-hour window (about 1,100 customer enrollments). [Con Ed DR forum](https://www.coned.com/-/media/files/coned/documents/save-energy-money/rebates-incentives-tax-credits/smart-usage-rewards/demand-response-forum.pdf)
- *Threshold:* below roughly today's price, no new enrollment (the people willing at that price are already in). Our assumption.
- *Comparable prices elsewhere:* DTE residential battery VPP pilot $105/kW-yr; PJM capacity cleared at ~$119/kW-yr in 2026 and still got zero offers from DER aggregations. [DSIRE Insight](https://www.dsireinsight.com/blog/2026/7/23/vpp-and-supporting-der-policy-developments-q2-2026); [Avanza Energy](https://avanzaenergy.substack.com/p/325-per-megawatt-day-zero-offers)
- *Ceiling:* a share of customers who could realistically take part, e.g. 10–15% of ~120,000 customers. Our assumption.
- The battery subsidy (default 30%, slider) moves customers up the curve by lowering their payback.

Honest caveat: no public study gives a Brooklyn-specific VPP supply curve. The curve is our assumption, anchored on the points above.

## 7. Deferral timing (an output)

The transformer is built in the first year when: forecast peak − (enrolled MW × reliability) > 416 MW. More MW, or better reliability, pushes the build year later. The horizon ends at the build year plus a few years. 25 years isn't needed.

## 8. How other programs size the utility's reward (Q4)

**No program we found sizes the reward to replace the utility's lifetime capex earnings.** The approaches used:

| Approach | Example | Size |
|---|---|---|
| Share of net savings | NY: BQDM offered 50%; standard NWA shared savings is 30% of net benefits | % of (avoided cost − program cost) |
| Return on program costs + bonus | BQDM: authorized return on program costs (10-yr amortization) + up to 100 bp | Earnings on a much smaller base |
| % of DER contract payments | California incentive pilot (2016): 4% of annual DER payments | Small |
| Performance payment per kW | Illinois SDVPP tariffs (2026): "performance-based annual incentive"; NY DR earnings adjustment mechanisms | $ per verified kW |
| Rejected outright | Louisiana PSC denied Entergy's DR performance incentive (2026) | 0 |

Sources: [AEE BQDM summary](https://info.aee.net/hubfs/NY%20BQDM%20Final.pdf), [T&D World on the CPUC pilot](https://www.tdworld.com/distributed-energy-resources/california-approves-pilot-program-more-reliable-electricity), [DSIRE Insight](https://www.dsireinsight.com/blog/2026/7/23/vpp-and-supporting-der-policy-developments-q2-2026)

**Recommendation for the artifact:** make the reward a % of net savings (default 30%, the NY precedent) and draw a reference line at "earnings Con Ed loses by deferring" (~$5M PV at Bensonhurst). The chart then shows whether a 30% share closes the gap, and how much it leaves customers. Lifetime earnings (~$15M) go in the text only: Con Ed still builds later, so replacing all of them would overpay.
