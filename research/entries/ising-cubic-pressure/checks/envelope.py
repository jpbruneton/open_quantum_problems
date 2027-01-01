"""Exact certificate for the two-scale upper bound. Python 3.10+, no packages."""
from fractions import Fraction as Q
from math import comb, factorial, isqrt

if not __debug__:
    raise RuntimeError("Run without -O")


def product(a,b):
    c = [0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            c[i+j] += x*y
    return c


def bernstein(p,l,h):
    n = len(p)-1
    # Power coefficients after the affine substitution u=l+(h-l)s.
    a = [sum(p[j]*comb(j,i)*l**(j-i) for j in range(i,n+1))*(h-l)**i
         for i in range(n+1)]
    return [sum(a[i]*Q(comb(k,i),comb(n,i)) for i in range(k+1))
            for k in range(n+1)]


def sine():
    S = [Q((-1)**i,factorial(2*i+1)) for i in range(6)]
    P = product(product(S,S), [1,Q(5,4),Q(1,4)])
    P[0] -= 1
    P[1] += Q(1,9)
    assert P[0] == 0
    for p in (S,P[1:]):
        for i in range(9):
            b = bernstein(p,i,i+1)
            assert min(b)>0
    print("Sine minorant verified on all 9 subintervals.")


def upper_ratio(t):
    # Upper approximation of a(t)/t, including the continuous value at zero.
    q = (4-t*t)/(4+3*t*t)
    scale = 10**8
    return Q(isqrt(q.numerator*scale**2//q.denominator)+1,scale)


def cosh_upper(t):
    # Truncate after degree 12 and dominate subsequent terms geometrically.
    return (sum(t**(2*i)/factorial(2*i) for i in range(7))+
            t**14/factorial(14)/(1-Q(4,15*16)))


def bound(n):
    total = 0
    for i in range(2*n):
        l,r = Q(i,n),Q(i+1,n)
        ratio = upper_ratio(l)
        a = r*ratio
        d = (max(0,1-ratio)*(2-r)*max(0,9-2*a-a*r-2*r)
             / ((9+r*r)*(a+2)))
        total += (10**12*d/cosh_upper(r)**2)//n
    print("Integrated saving, rounded down in units of 10^-12:",total)
    assert total>37*10**9
    return total


def run_checks():
    sine()
    bound(500)

if __name__ == "__main__":
    from contextlib import redirect_stdout
    from io import StringIO
    from pathlib import Path

    report = StringIO()
    with redirect_stdout(report):
        run_checks()
    output = report.getvalue()
    target = Path(__file__).resolve().parents[1] / "data" / "envelope.txt"
    target.write_text(output, encoding="utf-8", newline="\n")
    print(output, end="")
