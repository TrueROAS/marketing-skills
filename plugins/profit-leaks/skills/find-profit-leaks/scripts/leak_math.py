#!/usr/bin/env python3
"""Leak math for the find-profit-leaks skill. Python 3 standard library only, MIT licensed.

Every amount is the most it can be, not a forecast. Break-even ROAS is 1 / contribution margin,
on the same revenue basis as the sales you pass in.

  chance   Is a count too low (or too high) to be chance? Poisson, one side.
           python3 leak_math.py chance --observed 1 --expected 6
  due      Orders a row should have brought at break-even, and the spend where no order is 1 in 20.
           python3 leak_math.py due --spend 2400 --breakeven 2.5 --aov 60
  loss     What a row lost after product costs: spend - sales / break-even ROAS.
           python3 leak_math.py loss --spend 2400 --sales 1500 --breakeven 2.5
  ceiling  The most moving money could win: moved x gap in return / break-even ROAS.
           python3 leak_math.py ceiling --moved 9000 --gap 0.6 --breakeven 2.5
  split    Every group of a breakdown against the rest, with the chance test and the ceiling.
           python3 leak_math.py split rows.csv --breakeven 2.5 [--orders-ratio 0.6]
           CSV columns: name,spend,purchases,value. --orders-ratio is the store's orders tied to these
           campaigns / the platform's value for them, to turn the platform's value into the orders' view.
"""
import argparse
import csv
import math

CHANCE = 0.05
MIN_SIDE = 15
MIN_SHARE = 0.05


def poisson_cdf(k, lam):
    if k < 0:
        return 0.0
    if lam <= 0:
        return 1.0
    log_term, total = -lam, 0.0
    for i in range(int(k) + 1):
        if i:
            log_term += math.log(lam) - math.log(i)
        total += math.exp(log_term)
    return min(total, 1.0)


def low_tail(observed, expected):
    return poisson_cdf(observed, expected)


def high_tail(observed, expected):
    return 1.0 - poisson_cdf(observed - 1, expected)


def money(x):
    return f"{x:,.0f}"


def cmd_chance(a):
    p_low, p_high = low_tail(a.observed, a.expected), high_tail(a.observed, a.expected)
    side, p = ("too low", p_low) if a.observed < a.expected else ("too high", p_high)
    verdict = "beyond chance" if p < CHANCE else "could be chance"
    print(f"observed {a.observed} against {a.expected:.1f} expected: {side}, chance {p:.3f} (1 in {1 / p:.0f}) -> {verdict}" if p > 0 else f"observed {a.observed} against {a.expected:.1f}: beyond chance")


def cmd_due(a):
    due = a.spend * a.breakeven / a.aov
    floor = 3 * a.aov / a.breakeven
    print(f"orders due at break-even: {due:.1f}" + ("" if due >= 5 else " (under 5: too few to judge a campaign, DT-43)"))
    print(f"spend where no order happens only 1 time in 20 at break-even (DT-27): {money(floor)}")


def cmd_loss(a):
    loss = a.spend - a.sales / a.breakeven
    print(f"after product costs: {'loses' if loss > 0 else 'makes'} {money(abs(loss))} (spend {money(a.spend)}, sales {money(a.sales)}, break-even {a.breakeven})")


def cmd_ceiling(a):
    print(f"ceiling: {money(a.moved * a.gap / a.breakeven)} (the most, not a forecast)")


def cmd_split(a):
    with open(a.csv, newline="") as f:
        rows = [{"name": r["name"], "spend": float(r["spend"]), "pu": float(r["purchases"]), "pv": float(r["value"])} for r in csv.DictReader(f)]
    total = {k: sum(r[k] for r in rows) for k in ("spend", "pu", "pv")}
    ratio = a.orders_ratio or 1.0
    label = "on the orders" if a.orders_ratio else "in the platform's count"
    print(f"{'group':24} {'share':>6} {'pu':>6} {'due':>7} {'chance':>7} {'ret':>6} {'rest':>6} {'ceiling':>10}  verdict")
    for r in rows:
        rest = {k: total[k] - r[k] for k in ("spend", "pu", "pv")}
        share = r["spend"] / total["spend"] if total["spend"] else 0
        if rest["spend"] <= 0 or rest["pu"] <= 0:
            continue
        due = r["spend"] * rest["pu"] / rest["spend"]
        p = low_tail(r["pu"], due) if r["pu"] < due else high_tail(r["pu"], due)
        ret = r["pv"] * ratio / r["spend"] if r["spend"] else 0
        rest_ret = rest["pv"] * ratio / rest["spend"]
        moved = min(r["spend"], rest["spend"])
        ceiling = moved * abs(rest_ret - ret) / a.breakeven
        why = []
        if share < MIN_SHARE:
            why.append("under 5% of spend")
        if r["pu"] < MIN_SIDE or rest["pu"] < MIN_SIDE:
            why.append("under 15 purchases a side")
        if p >= CHANCE:
            why.append("could be chance")
        if ceiling < 0.01 * total["spend"]:
            why.append("under 1% of spend")
        side = "worse" if ret < rest_ret else "better"
        verdict = f"{side} than the rest: " + ("run the campaign check" if not why else "; ".join(why))
        print(f"{r['name'][:24]:24} {share:6.0%} {r['pu']:6.0f} {due:7.1f} {p:7.3f} {ret:6.2f} {rest_ret:6.2f} {money(ceiling):>10}  {verdict}")
    print(f"returns {label}; ceiling = the smaller spend x the gap in return / break-even {a.breakeven}")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = parser.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("chance")
    p.add_argument("--observed", type=int, required=True)
    p.add_argument("--expected", type=float, required=True)
    p.set_defaults(run=cmd_chance)
    p = sub.add_parser("due")
    p.add_argument("--spend", type=float, required=True)
    p.add_argument("--breakeven", type=float, required=True)
    p.add_argument("--aov", type=float, required=True)
    p.set_defaults(run=cmd_due)
    p = sub.add_parser("loss")
    p.add_argument("--spend", type=float, required=True)
    p.add_argument("--sales", type=float, required=True)
    p.add_argument("--breakeven", type=float, required=True)
    p.set_defaults(run=cmd_loss)
    p = sub.add_parser("ceiling")
    p.add_argument("--moved", type=float, required=True)
    p.add_argument("--gap", type=float, required=True)
    p.add_argument("--breakeven", type=float, required=True)
    p.set_defaults(run=cmd_ceiling)
    p = sub.add_parser("split")
    p.add_argument("csv")
    p.add_argument("--breakeven", type=float, required=True)
    p.add_argument("--orders-ratio", type=float, default=None)
    p.set_defaults(run=cmd_split)
    args = parser.parse_args()
    args.run(args)


if __name__ == "__main__":
    main()
