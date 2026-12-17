"""
VPP deferral incentive model (Python port of the explorer's JavaScript model).

Question: if the regulator lets Con Ed keep a share of the customer savings from
deferring a distribution upgrade, does the part Con Ed passes on buy enough firm
VPP capacity to cover the shortfall, and who comes out ahead?

Units: money in $M (2026 dollars, present value), capacity in MW, prices in $/kW-yr.
This file reproduces the numbers in the explorer exactly. See MODEL_SPEC.md for
the equations and sources/assumptions.csv for where every input comes from.

Run:  python vpp_model.py            -> prints the default Parkview and Bensonhurst cases
      python vpp_model.py --grid     -> writes scenario_results.csv (sensitivity grid)
"""
import math, csv, sys, itertools, os

FIN = dict(roe=0.094, eq=0.48, kd=0.049, life=40, dr=0.07, coned_customers=3.7e6,
           coned_peak_mw=12690, device_per_kw=1148 * 4, tax=0.267, tax_on=True,
           fee=20, y0=2026, cap=2050)
REL = {"low": 0.45, "med": 0.75, "high": 0.90}
NODES = {
    # C = capability MW, t0 = year needed, S0 = first-year shortfall MW, g = growth MW/yr, K = upgrade cost $M
    "parkview":    dict(name="Parkview", C=174, t0=2029, S0=6, g=2.7, K=202),
    "bensonhurst": dict(name="Bensonhurst No. 2", C=416, t0=2026, S0=8, g=4.83, K=36),
}
DEFAULTS = dict(target=3, reward=0.8, keep=0.5, rel="med", inst_frac=0.5, subsidy=0.3, smax=0.20)
P_TODAY, P_MAX = 90, 2000


def wacc():
    e, roe, kd, tax = FIN["eq"], FIN["roe"], FIN["kd"], FIN["tax"]
    return e * roe / (1 - tax) + (1 - e) * kd if FIN["tax_on"] else e * roe + (1 - e) * kd

def disc(t):  # end-of-year discount factor divisor, base 2026
    return (1 + FIN["dr"]) ** (t - FIN["y0"] + 1)

def pv_asset(K, s, kind):
    """PV of revenue requirement ('rr') or Con Ed net income ('ni') for an asset of cost K in service in year s."""
    v, w, L = 0.0, wacc(), FIN["life"]
    for a in range(L):
        nb = K * (1 - (a + 0.5) / L)
        flow = nb * w + K / L if kind == "rr" else nb * FIN["eq"] * FIN["roe"]
        v += flow / disc(s + a)
    return v

def share(p, o):  # share of network peak enrolled at price p
    return o["smax"] / (1 + math.exp(-(p - 105) / 35))

def enr_mw(p, N, o):  # NEW enrolled MW above today's level
    return max(0.0, share(p, o) - share(P_TODAY, o)) * (N["C"] + N["S0"])

def rel_at(o, t):
    return min(0.95, REL[o["rel"]] + 0.01 * (t - FIN["y0"]))

def need_at(N, t):
    return N["S0"] + N["g"] * (t - N["t0"])

def ref_mw(N):  # installed capacity that would cover a 4-year deferral at 75% reliability
    return need_at(N, N["t0"] + 3) / 0.75

def cost(p, N, o, D):
    E = enr_mw(p, N, o)
    c = sum((p * E * 1000 + FIN["fee"] * E * rel_at(o, t) * 1000) / 1e6 / disc(t) for t in range(N["t0"], N["t0"] + D))
    return c + max(0.0, E - o["inst"]) * 1000 * o["subsidy"] * FIN["device_per_kw"] / 1e6 / disc(N["t0"])

def covers(E, N, o, D):
    return D > 0 and all(E * rel_at(o, t) >= need_at(N, t) - 1e-9 for t in range(N["t0"], N["t0"] + D))

def pool(N, D):  # customer savings from building D years later
    return pv_asset(N["K"], N["t0"], "rr") - pv_asset(N["K"], N["t0"] + D, "rr")

def _bisect(f):
    lo, hi = 0.0, float(P_MAX)
    if f(hi):
        return hi
    for _ in range(50):
        m = (lo + hi) / 2
        lo, hi = (m, hi) if f(m) else (lo, m)
    return lo

def plan(N, o, D):
    pl = pool(N, D); budget = o["reward"] * pl; keep = o["keep"] * budget; shr = budget - keep
    p = _bisect(lambda q: cost(q, N, o, D) <= shr); E = enr_mw(p, N, o)
    p_need = need = None
    if D > 0 and covers(enr_mw(P_MAX, N, o), N, o, D):
        lo, hi = 0.0, float(P_MAX)
        for _ in range(50):
            m = (lo + hi) / 2
            lo, hi = (lo, m) if covers(enr_mw(m, N, o), N, o, D) else (m, hi)
        p_need, need = hi, cost(hi, N, o, D)
    return dict(D=D, pool=pl, budget=budget, keep=keep, share=shr, p=p, E=E, ok=covers(E, N, o, D), p_need=p_need, need=need)

def run(N, o):
    o = dict(o); o.setdefault("inst", o.get("inst_frac", 0.5) * ref_mw(N))
    T = o["target"]; tgt = plan(N, o, T)
    max_d = max([D for D in range(1, FIN["cap"] - N["t0"] + 2) if plan(N, o, D)["ok"]], default=0)
    best = tgt
    if not tgt["ok"]:
        best = plan(N, o, 0)
        for D in range(T - 1, 0, -1):
            pl = plan(N, o, D)
            if pl["ok"]:
                best = pl; break
    D = best["D"]; tb = N["t0"] + D
    sq_ni, pr_ni = pv_asset(N["K"], N["t0"], "ni"), pv_asset(N["K"], tb, "ni")
    lost = sq_ni - pr_ni; rp = best["pool"] - best["budget"]; ce = best["keep"] - lost
    status = ("win" if ce >= 0 else "rponly") if tgt["ok"] else ("partial" if D > 0 else "none")
    better = sum([D > 0 and rp > 0.005, D > 0 and ce >= 0, D > 0 and best["share"] > 0.005])
    return dict(node=N["name"], target=T, status=status, deferral_years=D, build_year=tb, max_fundable_years=max_d,
                savings=best["pool"], incentive=best["budget"], coned_keeps=best["keep"], vpp_pool=best["share"],
                price_per_kw_yr=best["p"] if D else 0.0, new_enrolled_mw=best["E"] if D else 0.0,
                ratepayer_gain=rp, coned_lost_earnings=lost, coned_net=ce,
                target_pool_needed=tgt["need"], target_pool_available=tgt["share"], stakeholders_better_off=better,
                installed_mw=o["inst"], ratepayer_per_customer_yr=rp * 1e6 / FIN["coned_customers"] / max(D, 1))

def _fmt(r):
    return "\n".join(f"  {k:28s} {v:.2f}" if isinstance(v, float) else f"  {k:28s} {v}" for k, v in r.items())

if __name__ == "__main__":
    if "--grid" in sys.argv:
        out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "scenario_results.csv")
        rows = []
        for n, T, rw, kp, rl, inst in itertools.product(NODES, [1, 3, 5, 8, 10], [0.3, 0.5, 0.8], [0.3, 0.5, 0.7], ["low", "med", "high"], [0, 0.5, 1.0]):
            o = dict(DEFAULTS, target=T, reward=rw, keep=kp, rel=rl, inst_frac=inst)
            r = run(NODES[n], o)
            rows.append(dict(node=n, target_years=T, incentive_pct=rw, keep_pct=kp, reliability=rl, installed_frac=inst,
                             subsidy=o["subsidy"], smax=o["smax"], **{k: (round(v, 3) if isinstance(v, float) else v) for k, v in r.items() if k not in ("node", "target")}))
        with open(out, "w", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)
        print(f"wrote {len(rows)} rows to {os.path.normpath(out)}")
    else:
        for n in NODES:
            print(f"{NODES[n]['name']} (defaults):"); print(_fmt(run(NODES[n], DEFAULTS))); print()
