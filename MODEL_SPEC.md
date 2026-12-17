# Model specification

The explorer (`artifact/src/model.js`) and `model/vpp_model.py` implement exactly this. Money is in $M (2026 dollars, present value), capacity in MW, prices in $/kW-yr. Worked example: **Parkview at the defaults** (3-year target, incentive α = 80%, keep κ = 50%, medium reliability, installed X = 9.4 MW, subsidy σ = 30%, s_max = 20%).

## Inputs

| Symbol | Meaning | Parkview | Bensonhurst | Status |
|---|---|---|---|---|
| K | Upgrade cost | $202M | $36M | Public |
| C | Network capability | 174 MW | 416 MW | Public |
| t0 | Year the upgrade is needed | 2029 | 2026 | Public |
| S0 | First-year shortfall | 6 MW | 8 MW | Public |
| g | Shortfall growth | 2.7 MW/yr | 4.83 MW/yr | Proxy / Derived |
| T | Target deferral (slider) | 3 yr | 3 yr | Planner choice |
| α | Con Ed incentive, share of customer savings (slider) | 80% | 80% | Assumption (NY today 30%, BQDM 50%) |
| κ | Share of incentive Con Ed keeps as profit (slider, 10–90%) | 50% | 50% | Assumption |
| ρ0 | Reliability tier: low / med / high | 45 / 75 / 90% | same | Public + assumption |
| X | MW already installed (slider; 100% = G(t0+3)/0.75) | 9.4 of 18.8 MW | 15 of 30 MW | Data need |
| σ | Device subsidy, share of new-device cost | 30% | 30% | Assumption |
| s_max | Most VPP a network could reach, share of peak | 20% | 20% | DOE Liftoff 10–20% |

Fixed financial inputs: ROE 9.4%, equity share e = 48%, debt cost k_d = 4.9%, income tax τ = 26.7% (21% federal + 7.25% NY net of federal; can be switched off), asset life 40 yr straight line, discount rate r = 7%, aggregator fee f = $20 per firm kW-yr, new device cost c_dev = $4,592/kW (4-hour battery at $1,148/kWh), 3.7M Con Ed customers, today's DR price $90/kW-yr.

## Equations

**1. Shortfall.** G(t) = S0 + g·(t − t0), for t = t0 … t0+D−1.
*Parkview: 6, 8.7, 11.4 MW in 2029–2031.*

**2. Revenue requirement of the upgrade.** For asset age a = 0…39:
B_a = K·(1 − (a + ½)/40)  (mid-year undepreciated balance)
RR_a = B_a·w + K/40
w = e·ROE/(1 − τ) + (1 − e)·k_d = 0.48×9.4%/(1 − 26.7%) + 0.52×4.9% = **8.70%** (7.06% without tax)

**3. Present value and customer savings.**
DF(t) = 1/(1 + r)^(t − 2025)  (end-of-year discounting, base 2026)
PV_RR(s) = Σ_a RR_a·DF(s + a)
Savings(D) = PV_RR(t0) − PV_RR(t0 + D)
*Parkview: PV_RR(2029) = $189.3M. Built in 2032 instead, savings = $34.8M, or 17% of the $202M cost. Deferral never avoids the cost; it only pushes it later.*

**4. Splitting the savings.**
I = α·Savings; Keep = κ·I; Pool = (1 − κ)·I; Ratepayers' gain = Savings − I.
*Parkview: I = $27.8M; Con Ed keeps $13.9M; VPP pool $13.9M; ratepayers keep $7.0M.*

**5. Enrollment curve.**
s(p) = s_max / (1 + e^(−(p − 105)/35))
E(p) = (C + S0)·[s(p) − s(90)]  (new MW above today's level)
Calibration: s(90) = 7.9%, matching Con Ed's 998 MW of DR pledged in 2024 (7.9% of its 12,690 MW peak) at about $90/kW-yr (DLRP/CSRP).

**6. Firm capacity.** ρ(t) = min(0.95, ρ0 + 0.01·(t − 2026)); F(t) = E·ρ(t).

**7. Program cost.**
Cost(p, D) = Σ_{t=t0}^{t0+D−1} [p·E + f·F(t)]·DF(t) + max(0, E − X)·σ·c_dev·DF(t0)
Payment to every enrolled kW, a fee per firm kW, and a one-time subsidy on new devices beyond the X MW already installed.

**8. Solve and test.**
p* = max{p ∈ [0, 2000] : Cost(p, D) ≤ Pool}  (bisection)
Funded if and only if F(t) ≥ G(t) in every deferred year.
If target T isn't funded: report the longest D < T that is funded (else 0, meaning build on schedule), plus the pool the target would need, Cost(p_min, T), where p_min = min{p : covered}. If even p = 2000 can't cover it, the target is unreachable at any price.
*Parkview: p\* = $166/kW-yr; E = 180×(17.1% − 7.9%) = 16.5 MW; firm 12.9–13.2 MW vs. a 6–11.4 MW shortfall, so it's funded. The same terms would fund up to 4 years.*

**9. Stakeholders.**
NI_a = B_a·e·ROE; Lost = PV_NI(t0) − PV_NI(t0 + D); Δ_ConEd = Keep − Lost.
Ratepayers: + (Savings − I), shown per customer per year as /3.7M/D. VPP providers: receive the Pool.
"Better off" means: ratepayers > 0, Con Ed ≥ 0, VPP providers > 0 (only when D > 0).
*Parkview: Lost = $69.6M − $56.8M = $12.8M; Δ_ConEd = +$1.1M; ratepayers +$7.0M ($0.63 per customer per year); VPP providers $13.9M. 3 of 3 better off.*

**10. Recommendation logic (explorer).** No D works → "Build on schedule". Funded but Con Ed < 0 → "Defer only if the incentive improves" (break-even means Keep ≥ Lost). Target only partly funded → "Defer D years, not T". Target fully funded with all three better off → "Defer T years with a VPP program".

## Sensitivities (Parkview; each changes one setting from the defaults)

| Change | Result |
|---|---|
| Defaults | Defer 3 yr (could stretch to 4); 3 of 3 better off; Con Ed +$1.1M |
| Incentive 30% (NY today) | Only 1 yr funded; Con Ed −$2.7M |
| Incentive 50% (BQDM) | 2 yr funded; Con Ed −$2.8M |
| Incentive 70% | 3 yr funded; Con Ed −$0.6M |
| No installed capacity | Not funded at all |
| Installed = 100% | 3 yr funded; could stretch to 5 |
| Reliability high (90%) | 3 yr funded; could stretch to 5 |
| Reliability low (45%) | 1 yr funded |
| Keep 30% | 3 yr funded (could stretch to 5); Con Ed −$4.4M |
| Keep 70% | 2 yr funded; Con Ed +$4.6M |
| Target 5 yr | 4 of 5 funded |
| Target 5 yr + high reliability | 5 yr funded; Con Ed +$1.7M; ratepayers +$10.9M |
| Target 10 yr | Unreachable at any price (enrollment ceiling); 4 yr funded |

Bensonhurst: not funded at the defaults or at any realistic setting. Even at 100% incentive, 10% kept, high reliability and full installed capacity, only 1 year is funded and Con Ed loses money. The reason is the cheap upgrade: about $4,500 per kW of the first-year gap, against about $34,000 at Parkview.

## Not modeled

Hourly dispatch and event hours; feeder power flow; rebound after events; inflation; property taxes; NYISO capacity revenue for VPPs; partial deferral (the whole upgrade moves or none of it does); customer churn beyond the reliability tier.
