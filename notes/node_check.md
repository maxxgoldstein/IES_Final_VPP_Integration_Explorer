# Node check: Parkview vs. Newtown vs. Gateway (time-boxed, ~30 min)

Dec 16 2026. Public sources only. The team's data packet (which has Parkview's $202M figure) wasn't shared with me.

## What public filings show

| | Parkview (Bronx, Triboro network) | Newtown (Queens) | Gateway (Canarsie, Brooklyn) |
|---|---|---|---|
| Traditional project | Parkview Area Station; named as a driver of new infrastructure investment | Transformer + 138 kV feeder at Newtown | New $1.3B substation, in service 2028 |
| Cost | $202M (team packet; I couldn't confirm publicly) | Not found publicly | $1.3B |
| Need | Small initial shortfall (team packet); MW and year not found publicly | Relief needed from summer 2021, rising over 10 years | Brooklyn demand +16% in 10 years; ~52,000 customers |
| NWA history | Staff recommended evaluating NWAs (team packet) | **Completed NWA: 21.0 MW achieved, $32.9M spent, $7.28M performance incentive** (collection began Sept 2025) | None mentioned |
| Fit for our model | Best headroom if the MW and year can be pinned down | Best real-world calibration, but already done, so "would our incentive change the outcome" is weaker | Too big and system-wide; no separable deferrable scope |

Sources: [Con Ed NWS Q4 2025 report](https://documents.dps.ny.gov/public/Common/ViewDoc.aspx?DocRefId=%7B60E7AF9C-0000-CD26-9B86-CA5BA44A109C%7D&DocTitle=NWS+Q4+2025+Quarterly+Report); [Con Ed infrastructure testimony](https://investor.conedison.com/static-files/c92780b5-03bc-487a-bf33-9788c01488ee) (Parkview, pp. 35–36); [ABC7 on Gateway](https://abc7ny.com/post/con-eds-new-billion-dollar-substation-canarsie-power-more-50000-brooklyn-residents/17950859/); [Gateway FAQ](https://www.coned.com/en/our-energy-future/our-energy-vision/where-we-are-going/gateway-park-substation/gateway-faqs)

Also useful: of 15 Con Ed NWA projects, 3 completed (Newtown, Water/Plymouth, Williamsburg), 2 are active (Jamaica, BQDM), and the rest stopped. Five stopped because Con Ed "could not assemble an adequate portfolio" and five because the forecast need disappeared. That is strong evidence for both halves of our story: procurement and reliability, plus forecast risk. BQDM's need was about 40–48 overload hours per summer ([OEB review](https://www.oeb.ca/sites/default/files/FEIWG-Meeting3-presentation-Review%20of%20Con%20Ed%20NWA%20Program.pdf)).

## Recommendation

**Model Parkview as the one node, and use Newtown as the real-world calibration for VPP cost and utility incentive.** This is still one node, not a comparison dashboard.
- Parkview gives the headroom: $202M is about 5.6x Bensonhurst's cost. A 5-year deferral is worth roughly $58M to customers in present value (28.5% of capex, per the notes' method), against about $10M for Bensonhurst.
- Newtown supplies the real cost anchors: about $1,570 per kW of relief achieved ($32.9M ÷ 21 MW) and a real incentive ($7.28M, roughly $350/kW).
- Bensonhurst stays in the paper as the real-world "suboptimal" example: a cheap wire, and an NWA that Con Ed dropped.

**What I need from the packet to lock in Parkview:** the shortfall in MW and its year, the forecast growth (or relief needed by year), and the source page for the $202M. If none of that exists, fall back to Newtown, where the outcome is documented.

## How the story maps onto the controls

| Control | Perfect storm | Suboptimal |
|---|---|---|
| Share of capacity already installed (slider, 0–100%) | High: no build cost, just pay for the service | Low: must subsidize new devices |
| Reliability (low 45 / medium 75 / high 90%) | High: fewer kW to enroll per firm kW | Low: enroll 2x the need, and still at risk |
| Wire cost per kW of relief (fixed by the node; Bensonhurst cited in text) | High (Parkview-like) | Low (Bensonhurst-like) |
| Utility reward (% of net savings or $/firm kW) | Clears Con Ed's lost earnings, and customers still save | No level works: any reward makes customers pay more |
| VPP payment level (low / high, from the assumptions sheet) | Low | High |

**Outputs:** MW enrolled vs. needed, the build year (deferral is an output), Con Ed's earnings vs. building, total customer savings and savings per customer, and a status line (e.g. "Viable: reward of $X–Y works" or "No reward works on these settings").

## Update: Parkview figures (from the team handoff)

| Item | Value | Source |
|---|---|---|
| Cost | $202M | DPS Staff EIOP panel testimony, Case 22-E-0064, May 2022, p. 74 (DocRefId {1A6D82FB-0769-4E03-B5B3-50B77276B948}, pp. 70–74) |
| Initial need | 6 MW overload by summer 2027; a 30 MW load transfer was the wires alternative (not a VPP requirement) | Same |
| Updated forecast | 180 MW load vs. 174 MW capability in 2029 (6 MW shortfall, N-2 standard) | Con Ed 2022 EIOP update exhibit, PDF p. 34 (DocRefId {C03D03B9-B1C0-4B1E-A0F8-BF45B2D499C2}) |
| Schedule | Construction started Aug 2024; in service June 1, 2029; 2026–30 forecast $150M ($50M / $80M / $20M in 2026–28) | March 2026 capex report, p. 11 (DocRefId {D03D2D9E-0000-CD2A-9416-86BFD2B1ACFC}) |
| Marginal cost of service | $134/kW (2026), $374/kW (2029) | Team handoff |
| Do not use | 73 MW (that figure is Parkchester's) | |

**What it implies:** $202M for a 6 MW initial shortfall is about $34,000 per kW of first-year relief, versus about $970 at Bensonhurst. That is the "perfect storm" end of the spectrum. Even at the high VPP payment level, 6 MW firm at 75% reliability (8 MW enrolled) costs about $1M a year, against roughly $58M of customer value from a 5-year deferral. What we still need is how fast the shortfall grows after 2029, because that sets how many MW buy each additional year.

**Caveat for the paper:** construction began in Aug 2024, so in reality much of the money is committed. Frame Parkview as a counterfactual from the 2022 decision point ("had this incentive existed when Staff recommended evaluating NWAs"), not as a live deferral opportunity.
