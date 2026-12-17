# Con Edison VPP incentive: questions for the team

Draft for the brainstorm doc, Dec 16 2026 (v3, after the policy working notes). Answer inline. Write "don't understand" or "double-click" where needed. ★ = needed before building the artifact.

**Proposal as the working notes define it:** a Locational VPP Capacity Readiness Incentive, a regulator-approved, recurring $/firm-kW/year shareholder reward for securing dependable VPP capacity where infrastructure is forecast to be constrained. It sits alongside separate payments to aggregators and customers (including a ~30% DER subsidy). It is funded only where avoided or postponed charges exceed program costs plus rewards.

## What the notes settle, and what I checked

- **The deferral math checks out.** I reproduced the notes' example exactly with their MVP assumptions: deferring $100M by 5 years postpones $45.6M of charges and creates $28.5M of PV benefit. Rule of thumb: each year of deferral is worth about 5.7% of the capex in PV, before VPP costs and rewards.
- **Already answered, so I dropped those questions:** ROE (9.4%), equity share (48%), debt cost (~4.9%), asset life (40 yrs), discount rate (7%), existing NWA shared savings (30%), the incentive form ($/firm-kW/yr), the capex source (2026–2030 Electric Capital Forecast), battery cost benchmarks (REopt/ATB), the 5/10/20-year horizons, and the MVP scope (no power flow, no hourly dispatch, no adoption forecast).
- **Not shared with us yet:** the Con Edison VPP Data Packet (CSVs, JSON, validate.py). Can someone drop it into the project?

## 1. Decisions the notes force (answer these first)

1. ★ **One node or the whole portfolio?** The notes model Con Ed's $6.881bn expansion pool with synthetic duration shares. The earlier plan was one real Brooklyn node as a case study, with scaling covered qualitatively. Options: (a) portfolio model only; (b) one node only; (c) portfolio model, with one node (e.g. Bensonhurst or BQDM) as the worked example and sanity check. Which one?
2. ★ **Does a bigger incentive mean more VPPs?** The notes say "subsidy changes cost, not predicted adoption" and skip adoption forecasting. The story from the call was "bigger incentive → more VPP integrated". Do we (a) keep adoption fixed and show the incentive's feasible range, (b) add a simple assumed adoption response, or (c) show "MW procurable at each price" as a scenario dial?
3. ★ **What does "make the utility willing" mean?** Do we match the earnings Con Ed would book on the capex, or only its return above a shareholder hurdle rate? The notes ask for a hurdle-rate sensitivity. With taxes, my earlier model put these at about 50% vs. about 6–7% of the savings. Which one goes in the headline?
4. ★ **How do we size the readiness reward?** Is the $25/firm-kW/yr in the notes a starting guess, or something we derive (e.g. the reward that closes the hurdle-rate gap)?
5. ★ **How do we handle reliability?** The notes assume 80% dependable. California measured 34–46% of nameplate. Do we keep 80% as the default, set it to 40%, or show both? Is the reward paid only on verified firm kW?
6. ★ **"The answer can be no viable incentive":** do we agree the artifact should show a clear "no viable incentive" state, and that this is a legitimate finding for some durations (e.g. 10–12 h)?
7. ★ **How do the new reward and the existing incentives fit together?** NWA shared savings (30%), DR earnings incentives and returns on NWA spending already exist. Is the new reward a replacement, an add-on with an offset, or a pre-NWA stage only (before a full NWA is committed)?

## 2. Assumptions to confirm or change

8. ★ Addressable share: 20% of the $6.881bn expansion pool (range 0–50%). Keep?
9. ★ Duration mix of addressable capex: 35% ≤4h, 25% ≤6h, 22% ≤8h, 13% ≤10h, 5% ≤12h. Keep, or replace with Con Ed's NWA filings where they state a duration?
10. ★ Firm MW per $M deferred: 0.10 MW/$M (that implies ~$10,000/kW of wires, between BQDM's ~$14,500/kW and typical suburban costs). Range 0.02–1.1. Keep 0.10 as the default?
11. ★ Deferral period default: 5 years. Keep?
12. ★ Taxes excluded in the MVP. Fine for v1? Excluding them understates customer charges per $ of capex by roughly 10–15%, which also understates the savings.
13. Capex growth beyond 2030: 2%/yr. Keep?
14. 50% of devices new (subsidized), 50% existing. Keep?
15. Customer payment $30/enrolled kW/yr and aggregator fee $20/firm kW/yr. Keep, or anchor to Smart Usage Rewards tariff rates?
16. 15 events/year. Is that enough to cover the overload hours we assume?
17. 30% DER installation subsidy. Keep as the default, and should it be a slider?
18. Battery device: 5 kW / 12.5 kWh, 85% round-trip (a 2.5-hour device). How do we reach 4–12 h needs: more devices per firm kW, or larger batteries?
19. Battery cost $705/kW + $616/kWh (REopt, not NY quotes). Do we add an NYC premium?
20. Success probability: what default, and does failure mean Con Ed builds early at full cost?
21. Discount rate 7% for ratepayers. What shareholder hurdle rate range (e.g. 7–10%)?

## 3. Case study and public data

22. ★ If we keep a worked example, which node: Bensonhurst (named in the notes as a historical reference), BQDM (Brownsville/Crown Heights), or a Flatbush/Brighton Beach load area?
23. ★ For that node, what MW, cost, year needed and duration does the public filing give?
24. Which of the 52 capex line items in the forecast are plausibly VPP-addressable, and who reviews the list?
25. Do Con Ed's NWA implementation plan or hosting capacity data give any project-level duration or MW needs we can use instead of synthetic shares?
26. For BQDM, do we know contracted vs. delivered MW and the substation's current timing? (It shows how deferrals play out.)
27. Which numbers are we comfortable labeling as assumptions in the paper, and which must be public data?

## 4. Grid and integration story

28. ★ How does the Track 3 integration story show up if we skip hourly dispatch and feeder modeling? Is "duration needed" plus "firm MW secured" enough?
29. Which devices count toward firm MW: batteries only, or also thermostats, water heaters, EV managed charging, C&I HVAC?
30. Which devices could add local load (EV charging, battery recharge after events), and do we just note that qualitatively?
31. How does AI fit in (forecasting, dispatch, verification), and does it change any assumption (e.g. dependable %)?
32. Do we link to the scenarios from the class presentation (BAU / DOE / Aspirational) and the roadmap (see the grid / control the load / build fewer wires)?
33. Does winter peaking from building electrification change the duration mix over a 20-year horizon?

## 5. Utility economics

34. ★ Does the model need to show Con Ed's earnings with and without the program each year, or just a PV comparison?
35. ★ How do we treat "avoided equity investment" (Con Ed doesn't have to raise equity for the deferred capex) in the shareholder view?
36. Is a predictable recurring reward worth more to Con Ed than lumpy capex earnings? What evidence (credit metrics, financing needs for a $25.6bn plan)?
37. What happens to Con Ed's earnings if the VPP underdelivers and it must build early?
38. Should the reward be capped (e.g. a share of net benefits) so customers always keep a minimum?

## 6. VPP, aggregator and customer economics

39. ★ How should the bill impact be shown: $/month for a typical residential customer, % of bill, or total $?
40. ★ Do we show participants and non-participants separately?
41. What other revenue can NYC aggregators stack (NYISO capacity, Value Stack), and does it lower what Con Ed must pay?
42. Which aggregators operate in Con Ed territory today?
43. Is a 30% subsidy realistic for NYC households given fire codes, apartments and renters?
44. How do renters and multifamily buildings take part?
45. How do we avoid the Puerto Rico problem (program costs raising rates for everyone)?

## 7. Policy and regulation

46. ★ What does the PSC need to approve, and in what proceeding (rate case, EAM, NWA framework)?
47. How do we prevent paying twice for the same kW (NYISO capacity, DR programs, NWA contracts, the new reward)?
48. What does the UK (totex, flexibility allowances, unmet flex tenders) teach us?
49. What did Illinois, Colorado and Virginia's 2025–26 VPP laws do on utility incentives?
50. What would consumer advocates, Con Ed and aggregators each object to?
51. Where does "VPPs as a hedge against market and policy risk" (class feedback) fit in the paper?
52. Which 3–5 policy recommendations end the paper?

## 8. Artifact UX (builds on the explorer's structure and the notes' dashboard list)

The explorer has: a controls row (pill buttons + slider, hover tips), a scrubbable timeline with Play, milestone cards grouped Solves / Mixed / Creates with threshold charts, a "So what?" block with stat tiles and a summary table, Measured / Modeled / Assumed source tags, and a methodology panel. The notes ask for: controls, an annual bill-impact chart, a duration sweep and an incentive feasibility range.

53. ★ What one sentence goes in the "So what?" headline (e.g. "A reward of $X–$Y per firm kW-yr makes Con Ed willing while customers save $Z")?
54. ★ Controls: horizon (5/10/20), addressable share, deferral years, duration, procurement cost, reward rate, dependable %. Which are pill buttons, which sliders, and which go in an "advanced" panel?
55. ★ Main chart: the explorer's scrubbable timeline (annual bill impact, status quo vs. VPP path, by year), or the incentive feasibility range (reward on the x-axis, utility gain and customer savings on the y-axis, with the viable band shaded)?
56. ★ Duration sweep: one chart showing net savings by duration (4–12 h), marking where it turns negative?
57. ★ Do we keep milestone cards? Candidates: "Viable incentive exists" and "Customers save" (Solves); "Longer durations cost more than they save" (Mixed); "Counting on MW that may not show up" and "Non-participants pay" (Creates).
58. Stat tiles: which four? Candidates: firm MW secured, capex deferred, Con Ed gain vs. building, customer savings per month.
59. Do we show the "pot" as a stacked bar (postponed charges split into VPP payments, subsidy, utility reward, customer savings)?
60. How do we show the no-program baseline and the "no viable incentive" state so they read clearly?
61. Do we reuse the source table with Measured / Modeled / Assumed tags for every input (e.g. capex = Measured, duration mix = Assumed)?
62. Does the CAISO explorer stay in the paper as the system-level story, or do we drop it?
63. Which 3–4 screenshots become figures in the paper?
64. What do we cut if the 3–4 hour build runs over?
65. Which edge cases must pass before we share it: zero deferral, negative savings, no program (from the notes), and 40% delivery?
66. Who reviews the artifact for "this looks wrong because..." and by when?
