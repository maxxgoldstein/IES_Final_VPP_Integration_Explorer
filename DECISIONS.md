# Decisions log

Choices the team made in reviews, in roughly chronological order, so they don't get re-argued. Items marked *open* still need a call.

## Scope and framing
- **Pivot.** We dropped the CAISO-wide integration explorer and nine-lens framing in favor of one question: how utility incentive design changes node-by-node VPP integration.
- **One node, deep, plus a contrast case.** Parkview is the "perfect storm" (expensive, lumpy upgrade); Bensonhurst is the "suboptimal" case (cheap upgrade, and Con Ed's real NWA failed). We scale up qualitatively, not with a national dataset.
- **No national or NY overview tab.** Public data has MW needs and dates but not upgrade costs (PG&E 2023 DDOR: 16 sites, no costs, some redacted; National Grid NY 2026 RFI: 8 sites, no wires costs). We also cut "Build your own node", because it needed back-end assumptions for any node. *Possible expansion plan for the paper's future-work section.*
- **Audience for the explorer:** a Con Ed distribution planner choosing between building on schedule and deferring with VPPs. It's a decision tool: it gives a recommendation and next steps.
- **Main output:** the size of the incentive, then what it does to the grid (deferral, MW) and to each stakeholder's finances.

## Model
- **Money first:** investment need → savings from waiting → regulator's incentive → Con Ed keeps / shares → payments and subsidies → enrollment → firm MW → deferral.
- **Honest pot.** Deferral saves the cost of waiting (time value of money), not the capex. Shown explicitly.
- **Projects are binary.** No partial deferral ("you can't build half a substation").
- **Deferral length is a planner input with a funded check.** The model reports whether the target is funded; if not, it reports the longest funded deferral and the money the target would need.
- **Incentive = % of customer savings.** Keep-vs-share is a 10–90% slider in 10-point steps (not 0 or 100).
- **Compare against Con Ed's book earnings** (the earnings it gives up by building later), not a cost-of-equity "value" frame.
- **Enrollment** is a share of network peak on an S-curve, calibrated so today's ~$90/kW-yr gives today's 7.9% DR level. Only capacity above today counts.
- **Reliability tiers** 45/75/90%, rising 1 point a year to 95%, mapped loosely to EnergyHub maturity levels (EnergyHub publishes no delivery %).
- **Installed capacity in MW**, scaled so 100% = enough for a 4-year deferral at 75% reliability. Installed devices need no purchase subsidy.
- **Subsidy applies only to new devices** bought through the program, as a % of a 4-hour battery's cost.
- **Income taxes included** in the revenue requirement (switchable).
- **4-hour events** assumed (Con Ed verification plan; ACEEE). Overload hours are a data need.
- Use public data, source everything, and label each input Public / Derived / Proxy / Assumption / Data need.

## Explorer design
- Header framed around the incentive question; three steps: the node, the incentive, the call.
- Node overview: street-map style schematic with an approximate served area; a three-line story (problem, usual fix, VPP option); who it serves; stress history.
- Controls: "Incentive tradeoffs" (core money levers) visually separate from program design and technical inputs; each has a one-line subtitle.
- Full-width bordered chart with "shortfall" defined; then the recommendation with next steps and three stakeholder cards; then "Where the savings go" and "Who's better off", each full width.
- Stakeholder colors used everywhere: ratepayers purple, Con Ed orange, VPP providers blue. Green and red mean better or worse.
- Sources tab: colored status pills, data needs in red, filter and sort; methodology with full equations.

## Open
- *Open:* the actual paper deadline (the guidelines say Dec 15).
- *Open:* closing the 3 data needs: network boundaries, overload hours per summer, installed devices per network.
- *Open:* the role/scope table required by the guidelines.
