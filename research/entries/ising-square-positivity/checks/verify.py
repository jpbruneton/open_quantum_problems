"""Contact counting, signs and interlacing. Standard library only."""
from collections import Counter
from itertools import product
from pathlib import Path
from hashlib import sha256
from math import comb, gcd, isqrt
from fractions import Fraction as F
import json

if not __debug__:
    raise RuntimeError("Run without -O")

root = Path(__file__).resolve().parents[1]
data = json.loads((root / "data/coefficients.json").read_text())["n_b_n"]
steps = ((0,1),(0,-1),(1,0),(-1,0))

def norm(a):
    x,y = min(a)
    return frozenset((i-x,j-y) for i,j in a)

def p(a):
    return sum((x+i,y+j) not in a for x,y in a for i,j in steps)//2

def grow(shapes):
    return {norm(a|{(i+x,j+y)}) for a in shapes for x,y in a
            for i,j in steps if (i+x,j+y) not in a}

def order_nine(shapes):
    # A counts connected sets up to translation by half-perimeter.
    # The supplied row stores 9 b_9. Divide out u^6 from both polynomials.
    A = Counter(map(p, shapes))
    assert A == {6: 1, 7: 72, 8: 656, 9: 2708, 10: 6473}
    assert data[9][:6] == [0]*6
    scaled = [9*A[j] for j in range(6,len(data[9]))]
    lower = [10*b-9*a for b,a in zip(data[9][6:],scaled)]
    upper = [11*a-10*b for b,a in zip(data[9][6:],scaled)]
    # Positive Bernstein coefficients give the two strict inequalities
    # throughout [0,left] after division. At right the lower one fails.
    left, right = F(3989720,10**8), F(3989721,10**8)
    for poly in (lower, upper):
        d = len(poly)-1
        for k in range(d+1):
            assert sum(poly[i]*left**i*comb(k,i)/comb(d,i)
                       for i in range(k+1)) > 0
    assert sum(c*right**i for i,c in enumerate(lower)) < 0
    print("n=9, 9910 shapes, first 10% relative error in (0.03989720, 0.03989721).")

def contacts(limit=8):
    levels = [set(),{frozenset([(0,0)])}]
    print("area, shapes, ordered splits, maximum cut size")
    for n in range(2,limit+1):
        levels.append(grow(levels[-1]))
        split = Counter()
        for i in range(1,n):
            for a,b in product(levels[i],levels[n-i]):
                s = {(x-h,y-k) for x,y in a for h,k in b}
                t = {(x+h,y+k) for x,y in s for h,k in steps} - s
                P = p(a)+p(b)
                assert 8*(len(s)+len(t)) <= 3*P*len(t)
                for h,k in t:
                    g = norm(a | {(x+h,y+k) for x,y in b})
                    assert g in levels[n]
                    r = P-p(g)
                    assert r>=1
                    split[g,r] += 1
        for (g,r),v in split.items():
            assert v <= 12*(p(g)+r-1)*comb(2*n,r-1)
        print(n,len(levels[n]),sum(split.values()),max(r for g,r in split))
    if limit == 8:
        order_nine(grow(levels[-1]))

def constants():
    x=F(2,65536)
    assert 12*(1/(1-x)+x/(2*(1-x)**2))<13
    y=F(13*20**2*3*3,8*65536)
    assert y/(1-y)+F(1,2**15) < F(1,10)
    assert (64*4)**2*72*5 < 8192**2
    assert (F(8192)**8)*(F(1,65536)**7)==F(1,256)
    assert F(1,2)*(1-F(1,2**15))-F(1,2**15)-F(1,10)>0
    print("Relative error cap",float(y/(1-y)+F(1,2**15)))

def horner(coefficients, x):
    value = 0
    for coefficient in reversed(coefficients):
        value = value*x + coefficient
    return value


def scaled_coefficients(p, a, b):
    degree = len(p)-1
    return [v*a**i*b**(degree-i) for i,v in enumerate(p)]


def disk_count(p, a, b):
    """Roots in |u|<a/b, also checking that the circle contains no root."""
    c = scaled_coefficients(p, a, b)
    steps = []
    while len(c)>1:
        first, last = c[0], c[-1]
        assert abs(first)!=abs(last), "degenerate Schur step"
        steps.append((len(c)-1, abs(first)<abs(last)))
        nxt = [last*x-first*y for x,y in zip(c[1:],c[-2::-1])]
        common = gcd(*nxt)
        c = [x//common for x in nxt]
    number = 0
    for degree, leading in reversed(steps):
        number = 1+number if leading else degree-1-number
    return number


def isolate(p, previous):
    scaled = scaled_coefficients(p, 1, GRID)
    lefts = [GRID//4] + [v for _,v in previous]
    rights = [v for v,_ in previous] + [GRID]
    isolated = []
    for a,b in zip(lefts,rights):
        sign = horner(scaled,a)
        assert sign*horner(scaled,b)<0
        while a+1 < b:
            middle=(a+b)//2
            s=horner(scaled,middle)
            if s==0:
                a=b=middle
                break
            if (s>0)==(sign>0):
                a=middle
            else:
                b=middle
        isolated.append((a,b))
    return isolated


def temperature_polynomials(polys):
    previous = []
    for n,full in enumerate(polys[2:],2):
        v = next(j for j,c in enumerate(full) if c!=0)
        p=full[v:]
        assert v==1+isqrt(4*n-1) and p[0]>0
        assert len(full)==2*n+1 and sum(full)==(-1)**(n+1)
        d=len(p)-1
        # Coefficients of 4^d (1+t)^d p(t/[4(1+t)]).
        assert all(sum(p[i]*4**(d-i)*comb(d-i,r-i) for i in range(r+1))>0
                   for r in range(d+1))
        zeros=isolate(p,previous)
        remaining=len(p)-1-len(zeros)
        assert len(zeros)==n-1 and disk_count(p,157,1000)==remaining, n
        assert all(l<pl and pr<r for (_,l),(pl,pr),(r,_) in
                   zip(zeros,previous,zeros[1:]))
        previous=zeros
    assert sum(range(1,len(polys)-1))==630
    print("630 simple roots in (1/4,1) with strict interlacing.")
    print("All remaining roots satisfy |u| < 157/1000.")
    for label,(a,b) in zip(("min","max"),(zeros[0],zeros[-1])):
        print(f"n=36, {label} : [{a}/{GRID}, {b}/{GRID}]")



GRID = 1 << 40
def run_checks():
    assert len(data)==37 and data[1]==[0,0,1]
    shared = json.dumps(data[1:29],separators=(',',':')).encode('ascii')
    assert sha256(shared).hexdigest()=='cf4aed7e8ce7d26e567d273bf62079fbe9e6acc98a21f955d8c56db0c20effc4'
    print("Orders 1-28 match the recorded digest of Zhang's scaled rows.")
    for n,row in enumerate(data[1:],1):
        assert all(type(v) is int for v in row)
        assert sum(i*v for i,v in enumerate(row))==2*n*n*(-1)**(n+1)
        # Fold the moments and check exact divisibility at u=1.
        c=[comb(2*n,n)//2]+[0]*(2*n)
        for j in range(1,n+1):
            for i,v in enumerate(data[j]):
                c[i]-=comb(2*n,n+j)*v
        for _ in range(n):
            for i in range(1,len(c)):
                c[i]+=c[i-1]
            assert c.pop()==0
    print("Independent-spin derivatives and moment divisibility through order 36.")
    constants()
    contacts()
    temperature_polynomials(data)

if __name__ == "__main__":
    from contextlib import redirect_stdout
    from io import StringIO
    from pathlib import Path

    report = StringIO()
    with redirect_stdout(report):
        run_checks()
    output = report.getvalue()
    target = Path(__file__).resolve().parents[1] / "data" / "verify.txt"
    target.write_text(output, encoding="utf-8", newline="\n")
    print(output, end="")
