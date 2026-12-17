# What would a utility need to earn on a VPP to be indifferent to building the substation?

First pass, Dec 16 2026. Model: [indifference_model.py](indifference_model.py) (run `python3 indifference_model.py`).

## Headline

1. **On accounting earnings (how utilities manage and how analysts value them via rate-base growth), the utility needs roughly 45–55% of the customer savings** to earn as much on the VPP path as on the substation. Customers still keep 20–35% of the substation's cost. This lines up closely with the real BQDM deal: Con Ed was first offered 50% of net savings, later cut to 30% for future non-wires projects.
2. **On economic value (only the return above investors' cost of equity), the utility needs just ~6–7% of savings.** The substation's true shareholder value is the ROE–cost-of-equity spread (~$44M on a $1B project), not the ~$400M of earnings it books.
3. **Capitalizing VPP contracts alone (earning ROE on them, BQDM-style) closes only 10–20% of the earnings gap,** because the VPP base is so much smaller than the substation. Matching through an ROE adder alone would need 35–60 percentage points of extra ROE, which is not credible. So capitalization is necessary but not sufficient; shared savings does the heavy lifting.
4. **Delivery risk flips the answer.** If the utility pays on enrolled MW and only 40% delivers (CEC measured 34–46%), the VPP costs 2.5x as much, customers end up ~6% *worse off* than with the substation, and no incentive closes the earnings gap. This supports your proposed refinement: VPPs only win when they are paid for, and reliably deliver, performance at the location of the wire.

**Implied thesis for the paper:** the gap between the two frames (≈50% vs ≈6%) *is* the business-model problem. Regulators set incentives on earnings, so they price the gap at the expensive number. Designs that target the value gap (shared savings sized to the ROE spread, plus pay-for-performance contracts) leave most of the savings with customers.

## Results

| Case | Customer PV cost, substation | VPP-path saving before incentive | Shared savings needed: earnings frame | Shared savings needed: value frame | Customer saving after incentive (earnings frame, with capitalized VPP) |
|---|---|---|---|---|---|
| BQDM-style: $1B substation, $40M/yr × 5 yrs NWA, substation deferred 10 yrs | $1,491M | $577M | 53% (46% if VPP also capitalized) | 7% | 19% |
| Same, substation avoided for good (VPP runs 40 yrs) | $1,491M | $938M | 58% (45%) | 6% | 30% |
| Generic: $150M substation vs 50 MW VPP at $100/kW-yr | $224M | $155M | 53% (43%) | 6% | 36% |
| Generic, paid on enrolled MW, 40% delivers | $224M | $51M | 160% (87%) | 17% | **−6%** (customers lose) |

## Assumptions (all adjustable at the top of the script)

- Authorized ROE 9.7%, equity ratio 50%, debt 5%, composite tax 26%. Investors' cost of equity 8.5% (authorized ROE typically sits 1–2 points above it; that spread is why rate base trades above book value).
- Customer discount rate = after-tax WACC (6.7%). Pre-tax return on rate base 9.05%.
- Substation: 40-year straight-line book life, O&M + property tax 2% of capex a year, 40-year horizon.
- Capitalized VPP: each year's payments booked as a regulatory asset, amortized over 10 years (BQDM's treatment).
- Shared-savings payments treated as pre-tax revenue, so the utility keeps 74% after tax.
- Generic case: $3,000/kW substation is a placeholder; urban cases (BQDM: ~$1B for 69 MW, ~$14,500/kW) are far higher, rural far lower. VPP cost $100/kW-yr delivered sits between the DOE thermostat VPP (~$94/kW-yr) and Puerto Rico's battery payments.
- Not modeled: inflation, load growth after deferral, option value of waiting, rebound peaks, the utility's own VPP platform capex.

## Evidence anchors

- BQDM: 69 MW need; $200M non-traditional budget vs ~$1B traditional; Con Ed earns its authorized return on program costs over a 10-year amortization, plus up to 100 bp (45 bp for hitting 41 MW, 25 bp for DER diversity, 30 bp for beating traditional $/MW); shared savings proposed at 50% of net savings, revised to 30% for later NWAs. [AEE BQDM summary](https://info.aee.net/hubfs/NY%20BQDM%20Final.pdf)
- Brattle 2023, [Real Reliability](https://www.brattle.com/wp-content/uploads/2023/04/Real-Reliability-The-Value-of-Virtual-Power_5.3.2023.pdf): a VPP's net cost for resource adequacy is 40–60% *lower* than a gas peaker or utility-scale battery. **Check the deck wording**: "40% of gas peaker cost / 60% of grid battery cost" may misstate this. The report's chart gives net costs of ~$43M/yr (peaker), $29M/yr (battery), $2M/yr (VPP) for 400 MW, so the paper should quote one basis consistently.
