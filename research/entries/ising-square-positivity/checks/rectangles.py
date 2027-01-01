"""Rebuild small orders independently by an exact transfer over sites."""
from math import comb
from pathlib import Path
import json

if not __debug__:
    raise RuntimeError("Run without -O")

ROOT = Path(__file__).resolve().parents[1]


def rectangles(width, order):
    """Yield the partition sums for successive heights, with a plus exterior."""
    height = order + 1 - width
    bits = width * height + 1  # more than log2 of the number of subsets
    stride = bits * (2 * order + 1)
    keep = (1 << (stride * (order + 1))) - 1
    states = {0: 1}
    for row in range(height):
        for col in range(width):
            slot = 1 << col
            nxt = {}
            for mask, value in states.items():
                # The bit at col is the upper neighbour. Earlier bits are current.
                left = int(col > 0 and bool(mask & (slot >> 1)))
                above = int(bool(mask & slot))
                empty = mask & ~slot
                full = mask | slot
                nxt[empty] = nxt.get(empty, 0) + value
                weight = (value << (stride + bits * (2 - left - above))) & keep
                nxt[full] = nxt.get(full, 0) + weight
            states = nxt
        if row + 1 >= max(width, height - 3):
            packed = sum(states.values())
            yield row + 1, [[(packed >> (j*stride + i*bits)) & ((1 << bits)-1)
                             for i in range(2*j+1)] for j in range(order+1)]


def rebuild(order):
    result = [[0]*(2*n+1) for n in range(order+1)]
    for width in range(1, (order+1)//2+1):
        for height, q in rectangles(width, order):
            gap = order + 1 - width - height
            factor = (1 if height == width else 2) * (-1)**gap * comb(3, gap)
            # H = z Q'/Q, hence Q H = z Q'.
            h = [[0]]
            for n in range(1, order+1):
                row = [n*v for v in q[n]]
                for j in range(1, n):
                    for i, v in enumerate(q[j]):
                        if v:
                            for k, u in enumerate(h[n-j]):
                                row[i+k] -= v*u
                h.append(row)
                for i, v in enumerate(row):
                    result[n][i] += factor*v
    return result


if __name__ == "__main__":
    table = json.loads((ROOT / "data/coefficients.json").read_text(encoding="utf-8"))
    lines = []
    for n in (12, 20):
        rebuilt = rebuild(n)
        assert rebuilt[1:] == table["n_b_n"][1:n+1]
        lines.append(f"Cutoff {n}: rows 1 to {n} agree exactly ({n*(n+2)} entries).")
    report = "\n".join(lines)+"\n"
    (ROOT / "data/rectangles.txt").write_text(report, encoding="utf-8", newline="\n")
    print(report, end="")
