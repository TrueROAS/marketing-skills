#!/usr/bin/env python3
"""Scale math for the will-it-scale skill. Python 3 standard library only, MIT licensed.

Every range here is a best case: it counts noise from order counts and order values,
not seasonality, promotions or tracking changes. Real ranges are wider.

  marginal  Marginal ROAS from a budget step (two equal-length windows), with its range.
            python3 scale_math.py marginal --before 14000 30800 385 --after 17500 35000 438 --breakeven 2.0
            Add --control BEFORE AFTER (sales of a series you did not touch) to adjust for the calendar.
  shrink    Rank rows after pulling small ones toward the group average.
            python3 scale_math.py shrink rows.csv --breakeven 2.0   (CSV columns: name,spend,orders,revenue)
  step      How readable a budget step will be, by step size and window length.
            python3 scale_math.py step --weekly-orders 150 --roas 3.0 --breakeven 2.0
  range     95% range on a row's ROAS from its order count.
            python3 scale_math.py range --orders 12 --roas 3.1

--cv is the order-value spread (standard deviation / mean of order values from a store export). Default 1.0, a cautious guess.
"""
import argparse
import csv
import math

Z = 1.96


def poisson_cdf(k, lam):
    if k < 0:
        return 0.0
    log_term, total = -lam, 0.0
    for i in range(k + 1):
        if i:
            log_term += math.log(lam) - math.log(i)
        total += math.exp(log_term)
    return min(total, 1.0)


def bisect(f, a, b):
    fa = f(a)
    for _ in range(100):
        m = (a + b) / 2
        fm = f(m)
        if (fm > 0) == (fa > 0):
            a, fa = m, fm
        else:
            b = m
    return (a + b) / 2


def garwood(n):
    """Exact 95% range for a Poisson count n."""
    lo = 0.0 if n == 0 else bisect(lambda x: 1 - poisson_cdf(n - 1, x) - 0.025, 1e-9, n)
    hi = bisect(lambda x: poisson_cdf(n, x) - 0.025, max(n, 1e-9), n + 10 * math.sqrt(n) + 10)
    return lo, hi


def verdict(lo, mid, hi, be, down=False):
    if down:
        if hi < be:
            return "whole range below break-even: the removed spend was losing money, keep the cut"
        if lo >= be:
            return "whole range above break-even: the removed spend was paying, restore it"
        return "range spans break-even: best estimate says " + ("keep the cut" if mid < be else "the removed spend was paying, consider restoring it")
    if lo >= be:
        return "whole range above break-even: the extra spend paid"
    if hi < be:
        return "whole range below break-even: the extra spend lost money, step back"
    if mid >= be:
        return "best estimate above break-even, range spans it: hold the new level and extend the read"
    return "best estimate below break-even, range spans it: roll back unless you chose to buy more data"


def cmd_marginal(a):
    s0, r0, n0 = a.before
    s1, r1, n1 = a.after
    g = a.control[1] / a.control[0] if a.control else 1.0
    ds = s1 - s0
    if ds == 0 or n0 <= 0 or n1 <= 0:
        raise SystemExit("Spend must change and both windows need orders.")
    m = (r1 - g * r0) / ds
    se = math.sqrt((r1 ** 2 / n1 + (g * r0) ** 2 / n0) * (1 + a.cv ** 2)) / abs(ds)
    lo, hi = m - Z * se, m + Z * se
    p = ds / s0
    print(f"Average ROAS: {r0 / s0:.2f}x before, {r1 / s1:.2f}x after. Spend step {p:+.0%}.")
    if a.control:
        print(f"Calendar adjustment: untouched series moved {g - 1:+.1%}, so 'before' sales are scaled by {g:.3f}.")
    print(f"Marginal ROAS on the {'removed' if ds < 0 else 'extra'} spend: {m:.2f}x, 95% range {lo:.2f}x to {hi:.2f}x (best case).")
    if not a.control and r1 > 0 and r0 > 0 and s1 > 0:
        b = math.log(r1 / r0) / math.log(s1 / s0)
        print(f"Power-curve reading: b = {b:.2f}, so marginal at the new level is about {b * r1 / s1:.2f}x.")
        if abs(p) < 0.3:
            print("A step under 30% gives too noisy a b to project where the curve goes next.")
        elif a.breakeven and 0 < b < 1:
            peak = s1 * (b * (r1 / s1) / a.breakeven) ** (1 / (1 - b))
            print(f"If that curve held, marginal ROAS would reach break-even near {peak:,.0f} spend per window. "
                  "Extrapolation: trust it only near spend levels you have tried.")
    if a.breakeven:
        print(f"Against break-even {a.breakeven:.2f}x: {verdict(lo, m, hi, a.breakeven, ds < 0)}.")


def cmd_shrink(a):
    with open(a.csv, newline="") as fh:
        rows = [{k.strip().lower(): v for k, v in row.items()} for row in csv.DictReader(fh)]
    rows = [{"name": r["name"], "spend": float(r["spend"]), "orders": int(float(r["orders"])), "revenue": float(r["revenue"])}
            for r in rows if float(r["spend"]) > 0]
    spend, orders, revenue = (sum(r[x] for r in rows) for x in ("spend", "orders", "revenue"))
    rate, aov, cpa = orders / spend, revenue / orders, spend / orders
    k, note = a.k, "set by you"
    if k is None and len(rows) >= 8:
        xs = [r["orders"] / r["spend"] for r in rows]
        mean = sum(xs) / len(xs)
        observed = sum((x - mean) ** 2 for x in xs) / (len(xs) - 1)
        true_var = observed - rate * sum(1 / r["spend"] for r in rows) / len(rows)
        k, note = (rate ** 2 / true_var, "estimated from the rows") if true_var > 0 else (1e9, "rows differ no more than noise, so all shrink to the average")
    if k is None:
        k, note = 10.0, "a judgement call, too few rows to estimate it"
    print(f"Group: ROAS {revenue / spend:.2f}x, AOV {aov:,.2f}, CPA {cpa:,.2f}. k = {k:,.1f} phantom orders ({note}).")
    print(f"{'row':<24}{'spend':>10}{'orders':>8}{'raw ROAS':>10}{'95% range':>16}{'shrunk':>9}")
    for r in rows:
        r["raw"] = r["revenue"] / r["spend"]
        r["shrunk"] = (r["revenue"] + k * aov) / (r["spend"] + k * cpa)
        lo, hi = garwood(r["orders"])
        row_aov = r["revenue"] / r["orders"] if r["orders"] else aov
        r["band"] = f"{lo * row_aov / r['spend']:.2f}-{hi * row_aov / r['spend']:.2f}x"
    for r in sorted(rows, key=lambda r: -r["shrunk"]):
        flag = "" if not a.breakeven else ("  above BE" if r["shrunk"] >= a.breakeven else "  below BE")
        print(f"{r['name'][:23]:<24}{r['spend']:>10,.0f}{r['orders']:>8}{r['raw']:>9.2f}x{r['band']:>16}{r['shrunk']:>8.2f}x{flag}")


def cmd_step(a):
    target = a.target or 0.5 * a.breakeven
    print(f"95% half-width on marginal ROAS (current ROAS {a.roas:.2f}x, cv {a.cv}). Readable when at most {target:.2f}x.")
    print("Assumes the extra spend brings orders at half the current rate.")
    steps = [0.2, 0.3, 0.5, 1.0]
    print(f"{'window':<10}" + "".join(f"{'+' + format(p, '.0%'):>10}" for p in steps))
    for weeks in (1, 2, 3, 4):
        n0 = a.weekly_orders * weeks
        cells = []
        for p in steps:
            n1 = n0 * (1 + p / 2)
            hw = Z * a.roas * math.sqrt((n0 + n1) * (1 + a.cv ** 2)) / (p * n0)
            cells.append(f"{'+-' + format(hw, '.2f') + ('*' if hw <= target else ''):>10}")
        print(f"{str(weeks) + ' wk':<10}" + "".join(cells))
    print("* = readable. Three +20% steps judged together against the pre-scale baseline = +73%.")


def cmd_range(a):
    lo, hi = garwood(a.orders)
    print(f"{a.orders} orders: true count 95% range {lo:.1f} to {hi:.1f}.")
    if a.orders:
        print(f"ROAS {a.roas:.2f}x -> {a.roas * lo / a.orders:.2f}x to {a.roas * hi / a.orders:.2f}x (order count only).")
        rel = Z * math.sqrt((1 + a.cv ** 2) / a.orders)
        print(f"With order-value spread cv {a.cv}: about +-{rel:.0%}, so {a.roas * max(0, 1 - rel):.2f}x to {a.roas * (1 + rel):.2f}x.")


def main():
    ap = argparse.ArgumentParser(description="Scale math for the will-it-scale skill.")
    sub = ap.add_subparsers(dest="cmd", required=True)
    m = sub.add_parser("marginal")
    m.add_argument("--before", nargs=3, type=float, required=True, metavar=("SPEND", "REVENUE", "ORDERS"))
    m.add_argument("--after", nargs=3, type=float, required=True, metavar=("SPEND", "REVENUE", "ORDERS"))
    m.add_argument("--control", nargs=2, type=float, metavar=("BEFORE", "AFTER"))
    s = sub.add_parser("shrink")
    s.add_argument("csv")
    s.add_argument("--k", type=float)
    st = sub.add_parser("step")
    st.add_argument("--weekly-orders", type=float, required=True)
    st.add_argument("--roas", type=float, required=True)
    st.add_argument("--target", type=float)
    r = sub.add_parser("range")
    r.add_argument("--orders", type=int, required=True)
    r.add_argument("--roas", type=float, required=True)
    for p in (m, s, st, r):
        p.add_argument("--cv", type=float, default=1.0)
        p.add_argument("--breakeven", type=float, required=p is st)
    a = ap.parse_args()
    {"marginal": cmd_marginal, "shrink": cmd_shrink, "step": cmd_step, "range": cmd_range}[a.cmd](a)


if __name__ == "__main__":
    main()
