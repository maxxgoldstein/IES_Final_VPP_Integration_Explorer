"""Utility indifference model: substation (rate base) vs. VPP / non-wires alternative.
All money in $M, nominal, flat (no inflation) for clarity. Run: python3 indifference_model.py
"""
ROE, EQ, KD, TAX = 0.097, 0.50, 0.05, 0.26     # authorized ROE, equity ratio, debt cost, composite tax
COE = 0.085                                    # investors' required cost of equity (below authorized ROE)
WACC_PRE = EQ*ROE/(1-TAX) + (1-EQ)*KD          # pre-tax return customers pay on rate base
DR = EQ*ROE + (1-EQ)*KD*(1-TAX)                # customer discount rate (after-tax WACC)
LIFE, OM, H = 40, 0.02, 40                     # book life, O&M+prop tax as % of capex, horizon (yrs)

pv = lambda s, r: sum(x/(1+r)**(t+1) for t, x in enumerate(s))

def substation(K, start=0):
    rr, ni = [0.0]*H, [0.0]*H
    for t in range(start, H):
        nb = K*(1-(t-start+0.5)/LIFE)           # mid-year net book value
        rr[t] = nb*WACC_PRE + K/LIFE + K*OM     # revenue requirement customers pay
        ni[t] = nb*EQ*ROE                       # shareholder net income
    return rr, ni

def capitalized(payments, amort=10, adder_bp=0):
    """VPP payments booked as a regulatory asset, amortized over `amort` yrs (BQDM style)."""
    rr, ni = [0.0]*H, [0.0]*H
    roe = ROE + adder_bp/1e4
    wacc = EQ*roe/(1-TAX) + (1-EQ)*KD
    for t0, P in enumerate(payments):
        for k in range(amort):
            t = t0+k
            if t >= H: break
            nb = P*(1-(k+0.5)/amort)
            rr[t] += nb*wacc + P/amort
            ni[t] += nb*EQ*roe
    return rr, ni

def case(name, K, vpp_cost_yr, vpp_years, defer_yrs=None):
    """defer_yrs=None means substation avoided for the horizon; else built after deferral."""
    sub_rr, sub_ni = substation(K)
    pay = [vpp_cost_yr if t < vpp_years else 0 for t in range(H)]
    late_rr, late_ni = substation(K, defer_yrs) if defer_yrs else ([0]*H, [0]*H)
    gross_saving = pv(sub_rr, DR) - pv(pay, DR) - pv(late_rr, DR)   # customer saving before any utility incentive
    out = {"case": name}
    out["Customer PV cost, substation ($M)"] = pv(sub_rr, DR)
    out["Shareholder PV earnings, substation @CoE"] = pv(sub_ni, COE)
    # equity value = PV(NI + equity returned via depreciation) - equity invested
    eq_cf = [sub_ni[t] + (EQ*K/LIFE if t < LIFE else 0) for t in range(H)]
    out["Shareholder NPV, substation (ROE-CoE spread)"] = pv(eq_cf, COE) - EQ*K
    npv_sub = pv(eq_cf, COE) - EQ*K
    out["VPP PV cost ($M)"] = pv(pay, DR)
    out["Customer gross saving, VPP path, before incentive"] = gross_saving
    # Option A: expense pass-through -> 0 earnings
    base_ni = pv(late_ni, COE)  # earnings if substation is later built anyway
    target = pv(sub_ni, COE) - base_ni
    out["Earnings gap to close (PV @CoE)"] = target
    # Option B: capitalize payments at authorized ROE
    c_rr, c_ni = capitalized(pay)
    out["B: capitalized VPP earnings (PV)"] = pv(c_ni, COE)
    out["B: share of gap closed"] = pv(c_ni, COE)/target
    # Option C: ROE adder on capitalized VPP needed to close gap (search)
    lo, hi = 0, 20000
    for _ in range(60):
        m = (lo+hi)/2
        if pv(capitalized(pay, adder_bp=m)[1], COE) < target: lo = m
        else: hi = m
    out["C: ROE adder on capitalized VPP to match (bp)"] = hi
    # Option D: shared savings on top of capitalized base: share s of gross saving (paid as after-tax earnings)
    s = (target - pv(c_ni, COE)) / (gross_saving*(1-TAX)) if gross_saving > 0 else float('nan')
    out["D: shared-savings % needed (with B)"] = s*100
    s_only = target/(gross_saving*(1-TAX)) if gross_saving > 0 else float('nan')
    out["E: shared-savings % needed (expensed VPP)"] = s_only*100
    # Value frame: match only the economic profit (ROE above cost of equity), not accounting earnings
    late_eq = [late_ni[t] + (EQ*K/LIFE if defer_yrs and defer_yrs <= t < defer_yrs+LIFE else 0) for t in range(H)]
    npv_late = (pv(late_eq, COE) - EQ*K/(1+COE)**defer_yrs) if defer_yrs else 0
    out["F: shared-savings % needed, value frame (expensed VPP)"] = (npv_sub-npv_late)/(gross_saving*(1-TAX))*100 if gross_saving > 0 else float('nan')
    # customer outcome under D: pay capitalized carrying cost instead of raw payments + share of savings
    cust_cost_D = pv(c_rr, DR) + pv(late_rr, DR) + max(s, 0)*gross_saving
    out["D: customer PV cost"] = cust_cost_D
    out["D: customer saving vs substation (%)"] = (1 - cust_cost_D/pv(sub_rr, DR))*100
    return out

def fmt(o):
    w = max(len(k) for k in o)
    return "\n".join(f"{k:<{w}}  {v:,.1f}" if isinstance(v, float) else f"{k:<{w}}  {v}" for k, v in o.items())

if __name__ == "__main__":
    print(f"pre-tax WACC {WACC_PRE:.2%}, customer discount rate {DR:.2%}, ROE {ROE:.1%}, CoE {COE:.1%}\n")
    cases = [
      # BQDM-style: $1,000M traditional package, ~$200M NWA spent over 5 yrs, substation deferred ~10 yrs
      ("BQDM-style: $1B substation, $40M/yr x5 NWA, deferred 10y", 1000, 40, 5, 10),
      ("BQDM-style, but substation avoided for good (VPP runs 40y)", 1000, 40, 40, None),
      # Generic suburban feeder: 50 MW need, $150M substation ($3,000/kW); VPP 50 MW delivered at $100/kW-yr
      ("Generic: $150M substation vs 50 MW VPP @$100/kW-yr, avoided", 150, 5, 40, None),
      # Same, but VPP paid on enrolled MW and only 40% delivers -> 2.5x enrollment (CEC 34-46%)
      ("Generic, paid on enrolled, 40% delivers (2.5x cost)", 150, 12.5, 40, None),
    ]
    for c in cases:
        print(fmt(case(*c))); print()
