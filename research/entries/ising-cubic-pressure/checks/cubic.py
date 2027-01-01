"""Seven orders on the simple cubic lattice, by finite boxes. Python 3.10+."""
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations_with_replacement, product
from math import comb
from decimal import Decimal as D, getcontext
if not __debug__:
    raise RuntimeError("Run without -O")
getcontext().prec=60

def decimal(q):
    return D(q.numerator)/D(q.denominator)

def box(sides,N):
    # Enumerate flipped sites with exterior plus spins.
    sites=list(product(*(range(a) for a in sides)))
    prev=[sum(1<<j for j,t in enumerate(sites[:i]) if
              sum(abs(x-y) for x,y in zip(s,t))==1) for i,s in enumerate(sites)]
    Q=[[0]*(3*j+1) for j in range(N+1)]
    def walk(start,bits,j,r):
        Q[j][r]+=1
        if j<N:
            for i in range(start,len(sites)):
                walk(i+1,bits|(1<<i),j+1,r+3-(bits&prev[i]).bit_count())
    walk(0,0,0,0)
    H=[[0]]
    for m in range(1,N+1):
        a=[m*x for x in Q[m]]
        for j in range(1,m):
            for i,x in enumerate(Q[j]):
                if x:
                    for k,v in enumerate(H[m-j]):
                        a[i+k]-=x*v
        H.append(a)
    return H

def cubic(N):
    G=[[0]*(3*j+1) for j in range(N+1)]
    for s in combinations_with_replacement(range(1,N+1),3):
        d=N+2-sum(s)
        if not 0<=d<=5:continue
        w=(-1)**(d+1)*comb(5,d)*[0,1,3,6][len(set(s))]
        for j,row in enumerate(box(s,N)):
            for i,v in enumerate(row):
                G[j][i]+=w*v
    assert G[1]==[0,0,0,-1] and G[2]==[0]*5+[-6,7] and G[3]==[0]*7+[-45,108,-64]
    for j in range(1,N+1):
        assert sum(G[j])==(-1)**j
    return G

@lru_cache(None)
def log1p(q,R=80):
    assert 0<=q<=1
    t=q/(2+q)
    val=2*sum(t**(2*i+1)/(2*i+1) for i in range(R))
    return val, val+2*t**(2*R+1)/((2*R+1)*(1-t*t))

@lru_cache(None)
def integral(j,k,z,R=80):
    # Integral on [0,z] by expansion about z^k.
    a=z**k
    t=a/(1+a)
    term=z**j/(j*(1+a)**2)
    s=term
    for r in range(1,R):
        term*=F((r+1)*k,j+k*r)*t
        s+=term
    # Next ratio <= (R+1)/(2R), a decreasing bound.
    return s,s+term*F(R+1,R-1)

def bounds(g,z):
    k=len(g)
    v=4*z/(1+z)**2
    ell,L=log1p(z)
    lo,hi=log1p(z**k)
    lo/=k
    hi/=k
    tail=min(F(963,1000),2*z**k/(1+z**k))/k
    for j in range(1,k):
        a,b=integral(j,k,z)
        c,d=integral(2*k-j,k,z)
        terms=(-g[j]*(a-d),-g[j]*(b-c))
        lo+=min(terms)
        hi+=max(terms)
        m=F(comb(2*j,j)+2*sum(comb(2*j,j-i)*g[i] for i in range(1,j+1)),4**j)
        assert 0<=m<=1
        ell-=m*v**j/(2*j)
        L-=m*v**j/(2*j)
    assert hi-lo<F(1,10**18)
    hi0=hi
    # Intersect with the direct upper bound and the all-plus lower bound.
    lo=max(F(0),lo-tail)
    hi=min(hi,L)
    assert lo<=hi
    return lo,hi,hi0,ell

def main():
    G=cubic(7)
    assert cubic(6)==G[:7]
    # A finite instance of the exact-data lower construction.
    y=F(1,10000)
    g=[sum(x*y**i for i,x in enumerate(row)) for row in G]
    lam=2*sum(map(abs,g[1:]))
    assert lam<1 and sum(map(abs,g[2:])) < -g[1]==y**3
    # Spanning tree upper bound on f_y(1) and certified lower on F(1).
    lower=(1-lam)*log1p(F(1))[0]/8-sum(g[j]/j for j in range(1,8))
    assert lower-log1p(F(1,100))[1] > F(76,1000)
    print("Admissibility inequalities for m=8 and y=1/10000 verified, gap > 0.076.")
    print('G_1,...,G_7 (ascending powers)',G[1:])
    for u in [F(0),F(1,4),F(1,2),F(3,4),F(1)]:
        g=[sum(x*u**i for i,x in enumerate(row)) for row in G]
        for z in [F(1),F(1,2)]:
            lo,hi,upper,old=bounds(g,z)
            print('y,z',u,z,'intersection, filtered upper, direct upper',
                  *[f'{decimal(q):.12f}' for q in (lo,hi,upper,old)])
            if u==F(1,2) and z==1:
                assert lo>F(121443,10**6) and hi<F(241819,10**6)
            if u==1:
                a,b=log1p(z)
                assert a<=hi and lo<=b
            if u==0:assert lo==0

def run_checks():
    main()

if __name__ == "__main__":
    from contextlib import redirect_stdout
    from io import StringIO
    from pathlib import Path

    report = StringIO()
    with redirect_stdout(report):
        run_checks()
    output = report.getvalue()
    target = Path(__file__).resolve().parents[1] / "data" / "cubic.txt"
    target.write_text(output, encoding="utf-8", newline="\n")
    print(output, end="")
