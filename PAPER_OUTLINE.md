# Paper outline: 7–10 page white paper (Track 3, Option 3)

**Working title:** *Paying Utilities to Wait: How Shared-Savings Incentives Could Bring Virtual Power Plants into Distribution Planning, Node by Node*

**What the guidelines ask for (Option 3):** a research fellow or policy analyst writing for long-horizon investors and policy planners. Choose a non-AI, non-BESS technology (VPPs are on the list) and cover: (1) technology assessment, meaning TRL, R&D frontiers and barriers; (2) integration and impact, meaning synergy with AI/BESS, reliability, flexibility, equity, system-level impact and policy relevance; (3) market and ecosystem outlook, meaning scale, economic viability, key players and regulation. Deliverable: a 7–10 page white paper, optionally with a roadmap or timeline figure. **Required:** a table of team members' roles and scope.

**How our pivot fits:** the old draft named misaligned utility incentives as a key adoption barrier (Technology Assessment → Barriers → Policy). The new paper makes that barrier the center: we quantify it at two real Con Ed nodes and test a fix.

Page budget below totals about 9 pages plus appendices. Numbers come from `MODEL_SPEC.md` and `data/`.

---

## Executive summary (½ page)
- Problem: utilities earn ~9–11% on capital they build, nothing on VPP capacity they buy, so wires win by default (DOE Liftoff 2025).
- What we test: a shared-savings deferral incentive at Parkview ($202M) and Bensonhurst ($36M).
- Findings: at Parkview, an incentive of about 80% of customer savings funds a 3-year deferral that leaves ratepayers (+$7.0M), Con Ed (+$1.1M) and VPP providers ($13.9M) all better off. NY's current 30% buys one year and leaves Con Ed worse off. Bensonhurst never works, which matches Con Ed's own 2023 NWA outcome.
- Recommendation: target the incentive at high-cost-per-kW nodes; credit already-installed devices; tie payment to verified firm kW.

## 1. Introduction (¾ page)
- Why VPPs and why distribution deferral (the biggest local value stream).
- Research question: *How would changing utility incentive structures change how much VPP capacity gets integrated, node by node?*
- Approach: a decision tool from a Con Ed planner's seat; two case nodes; public data only.
- Roadmap of the paper.

## 2. Technology assessment (1½ pages; condense the existing draft)
- Already drafted in the team doc: EnergyHub maturity levels 0–4; TRL vs. ARL (Figures 1–2); TRL high through Level 2, Level 3 demonstrated; ARL is the binding constraint.
- R&D frontiers: SCADA/EMS/ADMS integration, dynamic operating envelopes, settlement accuracy.
- Barriers: technical, infrastructure, policy. **End on "utility incentives are misaligned"** as the bridge into §3.
- *Cut:* cybersecurity detail and wholesale-market telemetry specifics if space is short.

## 3. Integration and impact: the incentive model (3½ pages; the core)
### 3.1 The mechanism (½ page)
- Money flow figure: savings from waiting → Con Ed incentive (α) → Con Ed keeps (κ) / VPP pool → payments and subsidies → enrollment → firm MW → deferral. *(Use the explorer's "Where the savings go" funnel.)*
- Key honesty point: deferral saves ~17% of the cost for 3 years (time value), not the capex.
### 3.2 Methodology (¾ page; full equations in the appendix)
- Revenue requirement (w = 8.70%), PV at 7%, enrollment S-curve calibrated to Con Ed's 998 MW / 7.9% DR, reliability tiers, cost of payments + fee + subsidy, bisection for the price, the funded test, Con Ed's lost earnings.
- Data: every input labeled Public / Derived / Proxy / Assumption / Data need (appendix table).
### 3.3 Case 1: Parkview, South Bronx (1 page)
- Node story: 6 MW short in 2029, growing 2.7 MW/yr; $202M area station (~$34,000 per kW of first-year gap); ~52,500 customers; 2022 conservation request for 63,700 customers nearby.
- Default result and figure (chart + recommendation card): defer 3 years; 16.5 MW at ~$166/kW-yr; 3 of 3 better off.
- Sensitivity table (from `MODEL_SPEC.md`): incentive 30/50/70/80%; installed 0/50/100%; reliability low/med/high; keep 30/50/70%; target 5 and 10 years.
- Takeaways: (i) Con Ed needs ~75–80% of savings to break even; (ii) installed devices are decisive; (iii) reliability matters more than price; (iv) an enrollment ceiling caps deferrals at ~4–5 years.
### 3.4 Case 2: Bensonhurst, Southern Brooklyn (½ page)
- $36M upgrade (~$4,500 per kW of first-year gap); the model never funds it at realistic settings. Real-world check: Con Ed's 2023 NWA "unable to assemble portfolio of adequate, cost effective load reduction". The model reproduces this.
### 3.5 Synergies, reliability and equity (½ page)
- Battery storage (BESS) is the firmest VPP resource; AI-driven forecasting and dispatch raise reliability, which the sensitivities show is the strongest lever.
- Equity: costs are recovered system-wide (ratepayers save ~$0.63 per customer per year at Parkview), but device subsidies flow to the households that enroll. Note who can join (renters, low-income households). Stress history shows the burden falls on dense, lower-income areas such as the South Bronx.

## 4. Market and ecosystem outlook (1½ pages)
- **Where this works:** a screening rule. Nodes with a high upgrade cost per kW of shortfall, slow growth and an existing device base. Contrast Parkview (~$34,000/kW) with Bensonhurst (~$4,500/kW). How many such nodes exist is a data gap (see §6).
- **Precedents:** NY's earnings adjustment mechanisms (30% shared savings); BQDM (Con Ed was first offered 50% of net savings); Newtown ($7.28M for 21 MW); SDG&E (85% of one-year deferral value); California's DDOR and partnership pilot (~4%); Illinois; Louisiana (denied); the UK RIIO totex approach as a counterpoint.
- **Ecosystem:** reuse the existing deck. Device makers (Tesla, Sunrun), platforms (EnergyHub, Renew Home, Uplight), aggregators (Voltus, CPower), utilities and PSCs, FERC Order 2222, standards (IEEE 2030.5, OpenADR, EPRI FLEXIT).
- **Market scale:** DOE Liftoff 80–160 GW by 2030 (10–20% of peak); Wood Mackenzie 47.2 GW in North America (2026).

## 5. Policy recommendations and roadmap (1 page, with a figure)
1. Raise shared-savings incentives for deferral to a level where utilities break even (~75–80% of savings at Parkview), scoped to high-$/kW nodes.
2. Pay on verified firm kW, and credit already-installed devices.
3. Publish node-level data: network boundaries, need dates, upgrade costs and overload hours. This is the main barrier to scaling the analysis.
4. Pair with reliability standards (EnergyHub Level 2–3) so planners can count on VPP capacity.
- **Roadmap figure:** 2026–2035 timeline from pilot nodes, to NY-wide screening, to standard tariff (Track 3 suggests a roadmap visual).

## 6. Limitations and future work (½ page)
- Not modeled: hourly dispatch, power flow, rebound, inflation, property taxes, NYISO capacity revenue, partial deferral.
- Data needs (red in the sources table): network boundaries and customers; overload hours per summer; installed devices per network.
- Expansion plan: a NY overview that pairs utilities' NWA solicitations (MW, dates) with upgrade costs from rate-case filings.

## 7. Conclusion (¼ page)

## Appendices (not counted in page limits unless the professor says otherwise; confirm)
- A. Team roles and scope table (**required**).
- B. Full equations (from `MODEL_SPEC.md`).
- C. Sources and assumptions table (from `data/sources_assumptions.csv`).
- D. Link to the interactive explorer, plus the repo or Drive folder.

## Figures checklist
1. TRL/ARL by maturity level (existing Figure 2).
2. Money-flow funnel (explorer).
3. Parkview: firm VPP vs. shortfall chart plus recommendation card (explorer screenshot).
4. Parkview sensitivity table.
5. Bensonhurst "Build on schedule" (explorer screenshot).
6. Roadmap 2026–2035.
