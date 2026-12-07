"""Generate PN4 Gram and amplitude coefficients with rational enclosures only."""
from fractions import Fraction as F
from math import isqrt

Q = 1 << 40
PREC = 1 << 96

def sqrt_bounds(x):
    t = isqrt(x.numerator*PREC**2 // x.denominator)
    return F(t, PREC), F(t+1, PREC)

def times(interval, factor):
    a,b = (x*factor for x in interval)
    return min(a,b), max(a,b)

def rounded(interval):
    a,b = interval
    k = round(Q*(a+b)/2)
    assert k-1 <= Q*a <= Q*b <= k+1
    return k

def log_inverse(x):
    """Enclose -ln x by summing 2 atanh((1-x)/(1+x)) for 1/4 < x <= 1."""
    y = (1-x)/(1+x)
    assert 0 <= y < F(3,5)
    # Round each term to a dyadic scale; powers descend with directed rounding.
    yl,yu = y*PREC//1, -(-y*PREC//1)
    zl,zu = yl*yl//PREC, -(-yu*yu//PREC)
    l,u = yl,yu
    lower=upper=0
    for k in range(1,202,2):
        lower += l//k
        upper += -(-u//k)
        l = l*zl//PREC
        u = -(-u*zu//PREC)
    return F(2*lower,PREC), F(2*upper,PREC)+2*y**203/(203*(1-y*y))

r5 = sqrt_bounds(F(5))
ca = ((r5[0]-1)/4,(r5[1]-1)/4)
cb = (-(r5[1]+1)/4,-(r5[0]+1)/4)
sa = (sqrt_bounds(10+2*r5[0])[0]/4,sqrt_bounds(10+2*r5[1])[1]/4)
sb = (sqrt_bounds(10-2*r5[1])[0]/4,sqrt_bounds(10-2*r5[0])[1]/4)
cos = [(F(1),F(1)),ca,cb,cb,ca]
sin = [(F(0),F(0)),sa,sb,times(sb,-1),times(sa,-1)]
s = ((5+r5[0])/10,(5+r5[1])/10)
t = (1-s[1],1-s[0])
def ent_interval(ab):
    a,b=ab
    return a*log_inverse(b)[0], b*log_inverse(a)[1]
h,k,ln2=ent_interval(s),ent_interval(t),log_inverse(F(1,2))
target = (6*ln2[0]+5*(h[0]+k[0]),6*ln2[1]+5*(h[1]+k[1]))
v=rounded(target)+2
assert v>Q*target[1]
print(v)

def amplitude(interval):
    products=[a/b for a in interval for b in r5]
    return rounded((min(products),max(products)))

amps=[]
for i in range(5):
    print(*[Q*int(i==j) for j in range(5)], *([0]*20))
    amps.append([v for j in range(5) for v in (Q*int(i==j),0)])
for a in range(5):
    for k in range(5):
        phase=[(a*i*i+k*i)%5 for i in range(5)]
        row=[rounded((F(1,5),F(1,5)))]*5
        for i in range(5):
            for j in range(i+1,5):
                d=(phase[i]-phase[j])%5
                row.extend([rounded(times(cos[d],F(2,5))),rounded(times(sin[d],F(-2,5)))])
        print(*row)
        amps.append([v for d in phase for v in (amplitude(cos[d]),amplitude(times(sin[d],-1)))])
for row in amps:
    print(*row)
