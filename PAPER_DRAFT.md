# Paying Utilities to Wait: How Shared-Savings Incentives Could Bring Virtual Power Plants into Distribution Planning, Node by Node

*White paper · SUMA 5715 Intelligent Energy Systems · Final project, Track 3 (Option 3)*
*Khalid Alharthi · Maxx Goldstein · Mridu Jhangiani · Jacob Marre · Ashish Sharma*

> **How to use this draft.** This is a full first draft (≈4,600 words, about 9 pages with figures) built from `PAPER_OUTLINE.md`, `MODEL_SPEC.md` and the CSVs in `data/`. Open items are marked **⟦GAP · Owner⟧**. Owners are suggested from the presentation split (Jacob: Technology Assessment; Ashish: Integration & Impact, taking over Maxx's half; Khalid and Mridu: Market & Ecosystem). Reassign as you like. Every number traces to `data/sources_assumptions.csv`, `data/node_inputs.csv`, `data/scenario_results.csv` or `MODEL_SPEC.md`. If you change a number, change it at the source too. Citations are short-form; the full list is in the References and the sources CSV.
>
> **⟦GAP · All⟧** Confirm the real deadline (the guidelines say Dec 15) and the page-count rule for appendices.

---

## Executive summary

Virtual power plants (VPPs), meaning fleets of home batteries, smart thermostats, EV chargers and other flexible devices dispatched together, are technically ready to relieve local grid constraints. Yet utilities rarely use them to defer distribution upgrades. One reason is structural. An investor-owned utility earns a regulated return on the substations and transformers it builds, and nothing on the VPP capacity it buys. Poles and wires win by default.

This paper tests one fix: a **shared-savings deferral incentive**. When a utility defers a planned upgrade, its customers save money, because they pay for the upgrade later. The regulator lets the utility keep a share of those savings. The utility keeps part of that share as profit and spends the rest paying customers for VPP capacity. We built a decision tool from the seat of a Con Edison distribution planner and applied it to two real Con Ed networks.

- **Parkview (South Bronx), a $202M area station needed in 2029.** An incentive of about **80% of customer savings**, half kept by Con Ed, funds a **3-year deferral** that leaves all three stakeholders better off. Ratepayers gain $7.0M, Con Ed shareholders gain $1.1M, and VPP providers are paid $13.9M for 16.5 MW of new capacity. New York's current 30% shared-savings level funds only one year and leaves Con Ed $2.7M worse off.
- **Bensonhurst No. 2 (Southern Brooklyn), a $36M transformer.** The deferral is never worth funding at realistic settings. This matches Con Ed's own 2023 finding that it could not assemble a cost-effective non-wires portfolio there.

The deciding factor is the **upgrade cost per kW of shortfall** (about $34,000 at Parkview against about $4,500 at Bensonhurst). Device reliability and the installed base matter next. We recommend scoping larger shared-savings incentives to high-cost-per-kW nodes, paying on verified firm capacity, crediting devices customers already own, and requiring utilities to publish node-level planning data.

---

## 1. Introduction

Distribution deferral, meaning postponing a local upgrade by reducing peak demand on the constrained network, is among the highest-value services a VPP can provide, because the avoided cost is local and large. New York has pursued it for a decade. Con Edison's Brooklyn-Queens Demand Management (BQDM) program deferred a roughly $1.2B substation with about 52 MW of customer-side and utility-side resources, and the state's non-wires alternatives (NWA) framework now requires utilities to screen projects for VPP-type solutions. ⟦GAP · Ashish: confirm the BQDM headline numbers ($1.2B deferred, ~52 MW) with a citation and add the source to the CSV.⟧

Yet most screened projects are still built. The DOE's VPP Liftoff report names the reason plainly: investor-owned utilities earn roughly 9–11% on capital investment, which "favors building infrastructure over procuring low-capital VPP capacity" (U.S. DOE, 2025). Con Ed's current rate plan allows a 9.4% return on equity. A $202M substation earns that return for 40 years. A VPP contract earns nothing.

This paper asks: **How would changing utility incentive structures change how much VPP capacity gets integrated, node by node?** We answer it in three steps. Section 2 assesses VPP technology readiness and finds that adoption, not technology, is the binding constraint. Section 3 builds a transparent model of a shared-savings deferral incentive and applies it to two real Con Ed networks. Section 4 looks at the market and regulatory ecosystem that would carry the idea beyond New York City. Sections 5 and 6 give recommendations, a roadmap and limitations.

---

## 2. Technology assessment

⟦GAP · Jacob: this section condenses the existing draft in the team Google Doc ("Final Paper [INPUT COMPLETED SECTIONS HERE]"). Cut it to ~1.5 pages and keep Figures 1–2. The text below is the condensed version; check it against your full draft.⟧

**Maturity framework.** EnergyHub's VPP Maturity Model (2026) sorts VPPs into five levels, from basic demand response (Level 0) through operational parity with conventional generation (Level 3) to grid-integrated VPPs that continuously optimize across bulk-system, distribution and customer needs (Level 4). Because a VPP's level depends both on its technology and on the utility systems, market rules and regulation around it, we pair the DOE's Technology Readiness Levels (TRL) with its Adoption Readiness Levels (ARL), which score non-technical risk such as market acceptance and regulatory "license to operate" (U.S. DOE, n.d.).

**Readiness.** Technology readiness is high through Levels 0–2: connected thermostats, residential batteries, telemetry and DERMS software have operated commercially for over a decade. Level 3 has been demonstrated but is not routine; multi-device pilots have sustained reductions for about four hours, short of the model's six-hour benchmark (EnergyHub, 2026). Battery-only fleets approach Level 4 at small scale, but multi-device Level 4 operation has not been shown at scale (U.S. DOE, 2025). **Adoption readiness falls earlier than technology readiness**: most deployed VPPs operate at Levels 1–2 as peak-shaving programs run by customer-program teams. How mature a VPP is depends less on the technology available than on where it operates. *(Figure 1: TRL vs. ARL by maturity level.)*

**R&D frontiers.** The main technical frontier is integration with the utility systems that run the grid (SCADA, EMS and, at Level 4, ADMS). Every connection is custom-built today; EPRI's FLEXIT and the Mercury Consortium aim to standardize them on IEEE 2030.5 and OpenADR (U.S. DOE, 2025). Level 4 also needs dynamic operating envelopes, meaning time-varying local limits on what devices can draw or export, which require verified network models that many utilities lack (AEMO, 2023). Settlement accuracy is a further gap, because thermostat and EV reductions are estimated against baselines.

**Barriers.** Technical barriers are integration, visibility, measurement and cybersecurity (NERC, 2022). The infrastructure barrier is that few utilities have the distribution sensors and grid models Level 4 needs, and fewer than 1% of U.S. households own a battery (U.S. DOE, 2025). Four policy barriers stand out: standards are voluntary; program rules are designed around legacy demand response; wholesale market rules are uneven; and, most fundamentally for this paper, **utility incentives are misaligned**. Section 3 quantifies that last barrier at two real networks and tests a way to fix it.

---

## 3. Integration and impact: a shared-savings deferral incentive

### 3.1 The mechanism

Deferring an upgrade does not avoid its cost; it moves it later. Customers still pay for the substation, just starting a few years on. Because money paid later is worth less today, the deferral creates real **customer savings**: the difference between the present value of the upgrade's charges built on schedule and built later. At Parkview, a 3-year deferral saves $34.8M in present value, about 17% of the $202M cost. That is the honest size of the pot.

The incentive splits that pot (Figure 2):

1. The regulator lets Con Ed claim a share α of the customer savings as an **incentive**.
2. Con Ed keeps a share κ of the incentive as **profit**.
3. The rest is the **VPP incentive pool**. It pays customers a price per kW-year to enroll devices, pays an aggregator fee, and subsidizes a share of the cost of new devices.
4. Higher payments bring more enrollment. Only the share of enrolled capacity that reliably shows up, the **firm capacity**, counts.
5. If firm capacity covers the network's shortfall in every year of the deferral, the upgrade can wait.
6. Ratepayers keep the savings the regulator does not hand to Con Ed.

The tension is direct. If Con Ed keeps more, less money reaches customers, fewer enroll, and the deferral shrinks or disappears. If Con Ed keeps too little, it earns less than it would have by building on schedule, and it has no reason to agree.

*(Figure 2: money-flow funnel from the explorer, "Where the savings go".)*

### 3.2 Methodology

We built the model as an interactive decision tool for a Con Ed distribution planner (link in Appendix D) and a matching Python implementation. All equations and parameters are in Appendix B. In brief:

- **Shortfall.** G(t) = S₀ + g·(t − t₀): how far peak load on the hottest afternoon exceeds what the network can safely carry, growing linearly.
- **Customer cost of the upgrade.** The annual revenue requirement equals a return on the undepreciated balance at Con Ed's after-tax cost of capital (9.4% ROE, 48% equity, 4.9% debt, grossed up for a 26.7% composite income tax, giving w = 8.70%) plus 40-year straight-line depreciation, discounted at 7%. Customer savings = PV(built on schedule) − PV(built D years later).
- **Enrollment.** New enrolled MW = network peak × [s(p) − s($90)], where s(p) is an S-curve with a ceiling of 20% of peak (the DOE 2030 goal of 10–20%) and a midpoint at $105/kW-yr. At today's ~$90/kW-yr, s = 7.9%, which matches Con Ed's 998 MW of demand response pledged in 2024 against a 12,690 MW peak. Only capacity above today's level counts.
- **Reliability.** Firm MW = enrolled × reliability. The three tiers are 45% (CEC-measured California storage VPPs), 75% (Con Ed's 2024 demand response delivered 77% of pledged) and 90% (Con Ed's NWA underperformance threshold), each rising one point a year to 95%.
- **Program cost.** Payment p per enrolled kW-year, plus a $20 aggregator fee per firm kW-year, plus a one-time subsidy σ on new devices ($4,592/kW for a 4-hour home battery, EnergySage NY) beyond the capacity customers already own.
- **Solution.** The model finds the highest price the pool can afford and checks whether firm capacity covers the shortfall every year. If the target deferral is not funded, it reports the longest shorter deferral that is, and how much money the target would need.
- **Stakeholders.** Ratepayers gain savings minus incentive. Con Ed gains what it keeps minus the present value of earnings it gives up by building later. VPP providers receive the pool.

Every input is labeled Public, Derived, Proxy, Assumption or Data need (Appendix C). Of the 28 inputs, 15 are public, 3 derived, 2 proxies, 9 assumptions and 3 open data needs. (Some inputs carry two labels.)

### 3.3 Case 1: Parkview, South Bronx

**The node.** Con Ed's 2022 load forecast shows the Triboro network reaching 180 MW in 2029, against 174 MW of capability under its N-2 design standard: a **6 MW shortfall**, growing about 2.7 MW a year. The planned fix is a new Parkview area station, priced at **$202M** in DPS Staff testimony (Case 22-E-0064), with construction from August 2024 and service from June 2029. That works out to about **$34,000 per kW** of the first year's gap. The network serves an estimated 52,500 customers. In August 2022, Con Ed asked 63,700 customers in nearby Mott Haven, Melrose, Port Morris and Morrisania to conserve power and cut voltage 8% during equipment repairs. ⟦GAP · Ashish: Con Ed does not publish which neighborhoods the Triboro network serves. Either find a network map or DPS filing, or keep the "nearby area" wording.⟧

**Default result.** We assume a 3-year target, an 80% incentive, Con Ed keeping 50%, medium reliability, half of the 4-year need already installed (9.4 MW) and a 30% device subsidy:

| | Value |
|---|---|
| Customer savings from a 3-year deferral | $34.8M (17% of cost) |
| Con Ed incentive (80%) / kept as profit / VPP pool | $27.8M / $13.9M / $13.9M |
| Price paid to customers | ~$166/kW-yr |
| New VPP capacity enrolled / firm in 2029 | 16.5 MW / 12.9 MW (vs. 6 MW shortfall) |
| Ratepayers | **+$7.0M** (~$0.63 per Con Ed customer per year) |
| Con Ed shareholders | **+$1.1M** (keeps $13.9M, gives up $12.8M of earnings) |
| VPP providers | **+$13.9M** |
| Recommendation | **Defer to 2032 with a VPP program. 3 of 3 stakeholders better off.** The same terms could stretch to 4 years. |

*(Figure 3: explorer screenshot of the Parkview chart and recommendation card.)*

**Sensitivities.** Table 1 changes one setting at a time.

*Table 1. Parkview sensitivities (3-year target unless noted)*

| Change from defaults | Years funded | Con Ed | Stakeholders better off |
|---|---|---|---|
| Defaults (80% incentive, keep 50%) | 3 (up to 4) | +$1.1M | 3 of 3 |
| Incentive 30% (NY today) | 1 | −$2.7M | 2 of 3 |
| Incentive 50% (BQDM) | 2 | −$2.8M | 2 of 3 |
| Incentive 70% | 3 | −$0.6M | 2 of 3 |
| No devices already installed | 0 (build) | n/a | 0 of 3 |
| Installed = 100% of 4-year need | 3 (up to 5) | +$1.1M | 3 of 3 |
| Reliability low (45%) | 1 | +$0.4M | 3 of 3 |
| Reliability high (90%) | 3 (up to 5) | +$1.1M | 3 of 3 |
| Con Ed keeps 30% | 3 (up to 5) | −$4.4M | 2 of 3 |
| Con Ed keeps 70% | 2 | +$4.6M | 3 of 3 |
| Target 5 years, high reliability | 5 | +$1.7M | 3 of 3 |
| Target 10 years | 4 (10 unreachable) | +$1.4M | 3 of 3 |

Four findings stand out.

1. **Today's incentive levels are too low to move a utility.** Con Ed needs about 75–80% of customer savings before a 3-year deferral beats building on schedule for its shareholders. At New York's 30%, ratepayers still save money, but Con Ed is $2.7M worse off. That explains why screened projects still get built.
2. **Devices customers already own are decisive.** With none installed, the pool goes mostly to device subsidies and nothing is funded. Crediting existing thermostats and batteries is the cheapest capacity available.
3. **Reliability matters more than price.** Raising delivery from 75% to 90% stretches the feasible deferral from 4 to 5 years at the same cost. Dropping it to 45% cuts it to one year.
4. **There is a ceiling.** Deferrals of 8–10 years are out of reach at any price, because the shortfall grows faster than the most VPP capacity one network can enroll (20% of peak). VPPs buy time, typically 3–5 years, rather than replacing the upgrade.

⟦GAP · Ashish: add one sentence on what Con Ed could do with 3–5 years (re-forecast, since the Parkview need already slipped from 2027 to 2029 between forecasts; electrification; right-sizing the station). Optional: a heat-map figure of incentive × keep share from `data/scenario_results.csv`.⟧

### 3.4 Case 2: Bensonhurst No. 2, Southern Brooklyn

Bensonhurst No. 2 serves parts of the Flatbush and Brighton Beach networks. Its 2026 peak of 424 MW exceeds 416 MW of capability by **8 MW**, a gap expected to reach 37 MW by 2032 (about 4.8 MW a year). Con Ed's planned fix is a **$36M** fifth transformer, only about **$4,500 per kW** of the first year's gap. The area is visibly stressed. Con Ed asked about 132,000 customers around Flatbush to conserve in 2019, 100,000 in southeast Brooklyn in 2021, and 122,000 in Bensonhurst, Flatbush, Kensington and nearby neighborhoods on July 3, 2026.

The model never recommends deferral here at realistic settings. At the defaults, a 3-year deferral would need an $18.9M VPP pool; the deal provides $3.0M. Even at extreme settings (a 100% incentive, Con Ed keeping only 10%, high reliability and a full installed base), only one year is funded, and Con Ed loses money. **This matches reality.** In 2023, Con Ed reported it was "unable to assemble [a] portfolio of adequate, cost effective load reduction" for Bensonhurst and returned to the wires solution (Con Ed NWS report, Q3 2023). The model reproduces a real utility decision, which gives us some confidence in its Parkview result.

*(Figure 4: explorer screenshot of Bensonhurst, "Build on schedule".)*

### 3.5 Synergies, reliability and equity

**Synergy with batteries and AI.** Track 3 asks how the technology combines with AI and storage. In our model the link is direct. Battery storage is the firmest VPP resource, and its cost drives the subsidy. AI-driven load forecasting, device-level baselining and automated dispatch are what move a fleet from 45% to 90% delivered capacity, and the sensitivities show reliability to be one of the strongest levers on deferral length. AI also lowers the cost of measuring what was delivered (settlement), which Level 4 requires. ⟦GAP · Jacob or Ashish: one or two citations on AI forecasting or dispatch improving VPP delivery (EnergyHub, DOE Liftoff or LBNL).⟧

**Reliability.** A planner can only defer if the VPP shows up on the worst afternoon. Our reliability tiers come from measured data (CEC 34–46%, Con Ed 77%, Con Ed's 90% NWA threshold), but the hours requirement is a gap: we assume 4-hour events, and Con Ed does not publish overload hours per network. ⟦GAP · Ashish: overload hours per summer is a data need. Use the BQDM benchmark of ~40–48 hours or state it as a limitation.⟧

**Equity.** Upgrade costs are recovered across all 3.7M Con Ed customers, so the ratepayer gain is spread thin (about $0.63 per customer per year at Parkview). Device subsidies and payments flow to the households that enroll, which tend to be owners with the means to install batteries. The Parkview area (Mott Haven, Melrose, Port Morris, Morrisania) is among the lowest-income areas in New York City and has been asked to conserve during heat-driven equipment failures. A program there should reserve part of the pool for renters and low-income households, for example through building-level enrollment in multifamily housing. ⟦GAP · Mridu: add a statistic on median household income or renter share for these neighborhoods (ACS or NYC Furman Center) and one example of an equity-targeted VPP or DR program.⟧

---

## 4. Market and ecosystem outlook

⟦GAP · Khalid and Mridu: condense the ecosystem slides into this section, about 1.5 pages. The structure and the numbers already sourced are below.⟧

**Where this works: a screening rule.** The two cases suggest a simple screen for nodes where a shared-savings incentive could move the decision: (1) a **high upgrade cost per kW of shortfall**, since Parkview at ~$34,000/kW works and Bensonhurst at ~$4,500/kW does not; (2) **slow, uncertain load growth**, which keeps the shortfall within what VPPs can cover and makes waiting valuable; (3) **a base of devices already installed**; and (4) **a short shortfall window** (a few hundred hours a year). Lumpy, oversized upgrades triggered by a small near-term gap are the sweet spot. How many such nodes exist is not public. Utilities' NWA solicitations list the MW need and dates but not the wires cost; National Grid's 2026 New York RFI lists 8 sites, and PG&E's 2023 deferral report lists 16 candidates, both without per-project costs. ⟦GAP · Khalid: estimate the share of NY NWA-screened projects that pass this screen, or state it as future work.⟧

**Market scale.** North American VPP capacity reached about 47.2 GW in 2026, up 25.9% year on year, though deployments, unique buyers and monetized programs grew under 15% (Wood Mackenzie, 2026). The DOE's 2030 scenario is 80–160 GW, 10–20% of U.S. peak demand (U.S. DOE, 2025). Brattle (2023) modeled VPP capacity at roughly 40–60% lower net cost to a utility than a gas peaker. ⟦GAP · Khalid: the deck said "40% of gas peaker cost". Confirm the exact Brattle wording before citing.⟧

**Regulatory precedents.** The incentive tested here builds on existing tools:

| Jurisdiction | Mechanism | What it shows |
|---|---|---|
| New York, BQDM (2014) | Con Ed first offered 50% of net savings | Large deferrals need large incentives |
| New York, NWA framework | 30% of net benefits, plus a return on program costs and up to 100 bp for performance | Today's level; our model says it is too low for a large deferral |
| New York, Newtown | A completed Con Ed NWA earned a $7.28M incentive for 21 MW | Incentives are paid in practice |
| California (2016 pilot) | 4% of annual DER contract costs | Small "adder" incentives |
| SDG&E Partnership Pilot | Aggregator payments capped at 85% of one year's deferral value | Caps that protect ratepayers |
| Illinois (2026) | Performance-based annual incentive | Shift toward outcome-based regulation |
| Louisiana (2026) | PSC denied a utility DR incentive | Regulators may resist paying utilities for non-investment |
| UK (RIIO) | Totex: capex and opex treated alike | The structural alternative to bolt-on incentives |

⟦GAP · Mridu: the UK RIIO row has no source yet. Add an Ofgem citation and one sentence on totex, or drop the row.⟧

**Ecosystem.** Delivering the capacity in Section 3 takes four kinds of players (deck, slides 9–10). Device makers and owners (Tesla, Sunrun) supply batteries. Orchestration platforms (EnergyHub, Renew Home, Uplight) enroll and dispatch. Market aggregators (Voltus, CPower) monetize flexibility. Utilities and regulators (Con Ed, the NY PSC, FERC Order 2222) set the rules. The shared-savings incentive sits with the utility and its regulator, but the pool flows to platforms and customers, so platform-led and utility-led models both benefit. Interoperability standards (IEEE 2030.5, OpenADR, EPRI FLEXIT) lower the cost of reaching devices across brands, which lowers the price needed per kW.

---

## 5. Policy recommendations and roadmap

1. **Size the incentive to the utility's break-even, on the right nodes.** Our model suggests a deferral incentive of about 75–80% of customer savings for nodes like Parkview, scoped to projects that pass the screening rule in Section 4. Ratepayers still keep the rest, and the utility no longer loses money by choosing VPPs.
2. **Pay for verified firm capacity, and credit what customers already own.** Payments tied to measured delivery during peak hours protect ratepayers, and crediting existing devices is the cheapest capacity available.
3. **Publish node-level planning data.** Network boundaries, need dates, upgrade costs and overload hours are the inputs this analysis needed most and could not fully find. Publishing them would let aggregators, researchers and regulators screen every node, not just two.
4. **Tie reliability standards to planning.** Planners will count on VPPs only at Level 2–3 reliability (75–90% delivered). Adopting the EnergyHub maturity levels in NWA procurement would make "firm" mean the same thing across vendors.

*Figure 5: roadmap, 2026–2035.* ⟦GAP · Ashish or Khalid: draw the timeline.⟧
- **2026–2027 (pilot):** apply the shared-savings incentive at 2–3 high-cost-per-kW NY nodes (Parkview-type); publish node data for those networks.
- **2028–2030 (scale in NY):** screen every NWA-eligible project with the rule above; standard incentive tariff; EnergyHub Level 2+ reliability requirement.
- **2030–2035 (national):** other states adopt totex or shared-savings reforms; VPPs reach DOE's 80–160 GW scenario, with distribution deferral a standard planning option.

---

## 6. Limitations and future work

**Model limits.** We do not model hourly dispatch, feeder power flow, rebound after events, inflation, property taxes, VPP revenue from NYISO capacity markets, or partial deferral (we treat each upgrade as built in full or not at all). Revenue from wholesale markets would lower the price the pool must pay and so make deferral easier. On that point our results are conservative.

**Data needs.** Three inputs remain open (red in the sources table): (1) which neighborhoods and how many customers each network serves; (2) overload hours per summer; (3) devices already installed per network. The installed-capacity sensitivity shows the third matters most. ⟦GAP · Ashish: try a DPS data request or the Con Ed DER hosting-capacity maps for (1) and (3); otherwise keep them as stated limitations.⟧

**Assumptions.** The enrollment curve's shape and $105 midpoint, the aggregator fee and the keep/share split are our assumptions, calibrated where possible (the curve reproduces Con Ed's current 7.9% demand-response level at today's price). Parkview's growth rate is a Brooklyn proxy, and the need date has already slipped once.

**Expansion.** A New York overview could pair each utility's NWA solicitation (MW need and dates) with the wires cost from rate-case filings, then apply the screening rule across all five utilities under the same regulator.

---

## 7. Conclusion

VPPs are ready to defer distribution upgrades. Utilities are not rewarded for using them. Our two-node analysis shows that a well-sized shared-savings incentive can turn a $202M substation into a 3-year VPP program that leaves ratepayers, the utility and VPP providers all better off. It also shows that the same incentive cannot rescue a cheap upgrade, which matches Con Ed's real-world decision in Bensonhurst. The lever exists, and current settings are too weak to pull it. Sizing incentives to the utility's break-even, targeting them at the right nodes and publishing the data to find those nodes would let VPP integration grow node by node.

---

## Appendix A. Team roles and scope (required)

⟦GAP · All: fill in. Suggested starting point below.⟧

| Member | Role | Scope |
|---|---|---|
| Jacob Marre | Technology assessment | §2; Figures 1–2 (TRL/ARL) |
| Ashish Sharma | Integration & impact | §3, §6; model checks; Figures 3–5 |
| Maxx Goldstein | Model and explorer lead | Incentive model, interactive explorer, data and sources, handoff kit |
| Khalid Alharthi | Market & ecosystem | §4 market scale and players; roadmap figure |
| Mridu Jhangiani | Market & ecosystem, policy | §4 precedents, §3.5 equity, §5 |

## Appendix B. Model equations

See `MODEL_SPEC.md` (equations 1–10, inputs, worked example) and the explorer's methodology tab.

## Appendix C. Sources and assumptions

See `data/sources_assumptions.csv` (28 inputs with status and source) and `data/node_inputs.csv`.

## Appendix D. Interactive explorer and code

Explorer: shared by Maxx as a Claude artifact. Self-contained copy: `artifact/index.html` in the repo. Code and data: GitHub `maxxgoldstein/IES_Final_VPP_Integration_Explorer`.

---

## References (short list; full URLs in `data/sources_assumptions.csv`)

⟦GAP · All: convert to one citation style (APA, like the existing draft) and add any new sources.⟧

- AEMO (2023). *Project EDGE: Testing different DOE approaches.*
- Advanced Energy Economy (n.d.). *New York BQDM case study.*
- Brattle Group (2023). *Real Reliability: The Value of Virtual Power.*
- California Energy Commission (2026). *DSGS storage VPP analysis* (TN 266629).
- CAISO (2025). *Demand Response Issues and Performance 2024.*
- Con Edison (2022). *EIOP update exhibit*, Case 22-E-0064.
- Con Edison (2023). *Non-Wires Solutions Quarterly Report, Q3 2023.*
- Con Edison (2025). *Non-Wires Solutions Quarterly Report, Q4 2025.*
- Con Edison (2026). *Capital expenditure report*, March 2026; *Demand Response Forum*; *NWA performance verification plan*; press releases (2019, 2021, 2022, 2026).
- DSIRE Insight (2026). *VPP and supporting DER policy developments, Q2 2026.*
- EnergyHub (2026). *The VPP Maturity Model.*
- EnergySage (2026). *Cost of energy storage in New York.*
- NERC (2022). *Cyber security for DERs and DER aggregators.*
- NY DPS Staff (2022). *EIOP panel testimony*, Case 22-E-0064.
- SDG&E (2024). *Partnership Pilot overview.*
- U.S. DOE (2025). *Pathways to Commercial Liftoff: Virtual Power Plants 2025 Update.*
- U.S. DOE (n.d.). *Adoption Readiness Levels.*
- Wood Mackenzie (2026). *North American VPP market* (via deck).
