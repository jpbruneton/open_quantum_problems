"""Checks for the research note "A shared bit for three children".

Run from the repository root:
    python research/entries/intermediate-latents-shared-bit/checks/verify_shared_bit.py

Exact checks (integer or rational arithmetic, or arithmetic in Q(sqrt 5)):
  1. the F4 sharing isometry and its transversal Fourier readout (Section 3.1);
  2. all 4096 physical records of the transversal Bell measurement on two
     encoded registers: normalization, agreement of the three children, and
     the signed sum equal to the logical swap (Section 3.2);
  3. the 120 vertices of the 600-cell form a spherical 11-design (Section 5.2);
  4. the overlaps used in the proof of Theorem 3 (Section 6).
Floating-point checks (illustrative, not used in any proof):
  5. lambda = cos(pi/7) for the degree-10 weight, and K F = lambda F U for
     random qubit reflections with the 600-cell rule (Section 5.2).

Dependencies: Python 3 and numpy. Writes data/verification_record.json.
"""
import itertools
import json
import math
import sys
from fractions import Fraction
from pathlib import Path

import numpy as np

ENTRY = Path(__file__).resolve().parent.parent
RECORD = ENTRY / "data" / "verification_record.json"
results = {}

# ---------------------------------------------------------------- F4 arithmetic
# Elements 0,1,2,3 stand for 0, 1, w, w^2 = w + 1, encoded as 2-bit vectors
# (bit 0: coefficient of 1, bit 1: coefficient of w). Addition is XOR.
def f4_mul(a, b):
    # polynomial multiplication modulo w^2 = w + 1
    a0, a1 = a & 1, a >> 1
    b0, b1 = b & 1, b >> 1
    c0 = (a0 & b0) ^ (a1 & b1)
    c1 = (a0 & b1) ^ (a1 & b0) ^ (a1 & b1)
    return c0 | (c1 << 1)

def f4_tr(u):  # u + u^2, an element of {0, 1}
    t = u ^ f4_mul(u, u)
    assert t in (0, 1)
    return t

def chi(u):
    return -1 if f4_tr(u) else 1

F4 = range(4)
T = (1, 2, 3)  # evaluation points 1, w, w^2
assert f4_mul(2, 2) == 3 and f4_mul(2, 3) == 1  # w^2 = w + 1, w^3 = 1

def idx3(u1, u2, u3):
    return 16 * u1 + 4 * u2 + u3

# Encoding |s> -> (1/2) sum_r |s + t_i r>_i : integer matrix Venc2 = 2 V.
Venc2 = np.zeros((64, 4), dtype=np.int64)
for s in F4:
    for r in F4:
        Venc2[idx3(*(s ^ f4_mul(t, r) for t in T)), s] += 1
assert (Venc2.T @ Venc2 == 4 * np.eye(4, dtype=np.int64)).all()  # V is an isometry

# Fourier vectors (scaled by 2): phi_a(u) = chi(a u).
Phi2 = np.array([[chi(f4_mul(a, u)) for u in F4] for a in F4], dtype=np.int64)  # rows a
assert (Phi2 @ Phi2.T == 4 * np.eye(4, dtype=np.int64)).all()

# Amplitude of the physical Fourier triple (a1,a2,a3) on |s>, scaled by 16.
ok_amp = True
logical_effects = {a: np.zeros((4, 4), dtype=np.int64) for a in F4}
for a1, a2, a3 in itertools.product(F4, repeat=3):
    vec = np.kron(np.kron(Phi2[a1], Phi2[a2]), Phi2[a3])  # 8 * <a1 a2 a3|
    amp16 = vec @ Venc2  # 16 * amplitude, for each s
    constraint = f4_mul(1, a1) ^ f4_mul(2, a2) ^ f4_mul(3, a3)
    logical = a1 ^ a2 ^ a3
    expected = np.array([(4 if constraint == 0 else 0) * chi(f4_mul(s, logical)) for s in F4])
    ok_amp &= bool((amp16 == expected).all())
    # effect on the logical space, scaled by 256
    logical_effects[logical] += np.outer(amp16, amp16)
ok_proj = all((logical_effects[a] == 64 * np.outer(Phi2[a], Phi2[a])).all() for a in F4)
# two readouts determine the third (the constraint is solvable uniquely)
ok_pairs = True
for i, j in itertools.combinations(range(3), 2):
    for ai, aj in itertools.product(F4, repeat=2):
        sols = [ak for ak in F4 if (f4_mul(T[i], ai) ^ f4_mul(T[j], aj) ^ f4_mul(T[3 - i - j], ak)) == 0]
        ok_pairs &= len(sols) == 1
results["sharing_code"] = {
    "isometry": True,
    "fourier_amplitudes_match_formula": ok_amp,
    "four_triples_sum_to_logical_fourier_projector": ok_proj,
    "any_two_readouts_fix_the_third": ok_pairs,
}

# ----------------------------------------------- transversal Bell measurement
# Two encoded registers (logical u, v). Each node holds one share of each and
# applies (x, y) -> (x, y + x); the first share is read in the Fourier basis,
# the second in the computational basis. Physical records: (a_i, h_i), i=1..3.
# Physical amplitude scaled by 2^7: Fourier factor 2 per share (3 shares) and
# encoding factor 2 per register.
V2 = np.kron(Venc2, Venc2)  # (4096 x 16), equals 4 V(x)V ; index (u-shares, v-shares)

def phys_index(xs, ys):
    return 64 * idx3(*xs) + idx3(*ys)

# Apply the transversal addition: permutation of the 4096 basis states.
perm = np.zeros(4096, dtype=np.int64)
for xs in itertools.product(F4, repeat=3):
    for ys in itertools.product(F4, repeat=3):
        perm[phys_index(xs, ys)] = phys_index(xs, tuple(y ^ x for x, y in zip(xs, ys)))
W = np.zeros_like(V2)
W[perm] = V2  # state after the addition, still scaled by 4

signed_sum = np.zeros((16, 16), dtype=np.int64)
total = np.zeros((16, 16), dtype=np.int64)
agree = True
records = 0
for a in itertools.product(F4, repeat=3):
    fvec = np.kron(np.kron(Phi2[a[0]], Phi2[a[1]]), Phi2[a[2]])  # 8 * Fourier bra
    for h in itertools.product(F4, repeat=3):
        records += 1
        # amplitude row: sum over x-shares of fvec[x] * W[(x, h)]
        rows = [phys_index(xs, h) for xs in itertools.product(F4, repeat=3)]
        amp = fvec @ W[rows]  # 32 * amplitude for each of the 16 logical inputs
        eff = np.outer(amp, amp)  # 1024 * effect
        if not amp.any():
            continue
        # logical outcomes inferred by each child from its two nodes
        A, H = set(), set()
        for i, j in itertools.combinations(range(3), 2):
            k = 3 - i - j
            ak = [x for x in F4 if (f4_mul(T[i], a[i]) ^ f4_mul(T[j], a[j]) ^ f4_mul(T[k], x)) == 0][0]
            A.add(a[i] ^ a[j] ^ ak)
            # computational readouts h_i are shares of a degree-one polynomial
            # whose constant term is the logical value: interpolate from i, j
            ti, tj = T[i], T[j]
            # h = s + t r  ->  r = (h_i + h_j)/(t_i + t_j), s = h_i + t_i r
            inv = [x for x in F4 if f4_mul(x, ti ^ tj) == 1][0]
            r = f4_mul(h[i] ^ h[j], inv)
            H.add(h[i] ^ f4_mul(ti, r))
        agree &= len(A) == 1 and len(H) == 1
        sign = chi(f4_mul(A.pop(), H.pop()))
        signed_sum += sign * eff
        total += eff
swap = np.zeros((16, 16), dtype=np.int64)
for u in F4:
    for v in F4:
        swap[4 * v + u, 4 * u + v] = 1
results["bell_measurement"] = {
    "physical_records": records,
    "effects_sum_to_identity": bool((total == 1024 * np.eye(16, dtype=np.int64)).all()),
    "three_children_agree": agree,
    "signed_sum_equals_logical_swap": bool((signed_sum == 1024 * swap).all()),
}

# ------------------------------------------------------- 600-cell 11-design
class Q5:
    """Exact numbers a + b sqrt5 with rational a, b."""
    __slots__ = ("a", "b")
    def __init__(self, a, b=0):
        self.a, self.b = Fraction(a), Fraction(b)
    def __add__(self, o):
        o = o if isinstance(o, Q5) else Q5(o)
        return Q5(self.a + o.a, self.b + o.b)
    __radd__ = __add__
    def __neg__(self):
        return Q5(-self.a, -self.b)
    def __mul__(self, o):
        o = o if isinstance(o, Q5) else Q5(o)
        return Q5(self.a * o.a + 5 * self.b * o.b, self.a * o.b + self.b * o.a)
    __rmul__ = __mul__
    def __eq__(self, o):
        o = o if isinstance(o, Q5) else Q5(o)
        return self.a == o.a and self.b == o.b
    def __hash__(self):
        return hash((self.a, self.b))

phi = Q5(Fraction(1, 2), Fraction(1, 2))       # golden ratio
phinv = Q5(Fraction(-1, 2), Fraction(1, 2))    # 1/phi
half = Q5(Fraction(1, 2))
verts = set()
for i in range(4):  # (+-1, 0, 0, 0)
    for s in (1, -1):
        v = [Q5(0)] * 4
        v[i] = Q5(s)
        verts.add(tuple(v))
for signs in itertools.product((1, -1), repeat=4):  # (+-1/2, ...)
    verts.add(tuple(Q5(Fraction(s, 2)) for s in signs))
even_perms = [p for p in itertools.permutations(range(4))
              if sum(1 for i in range(4) for j in range(i + 1, 4) if p[i] > p[j]) % 2 == 0]
base = (phi * half, half, phinv * half, Q5(0))
for p in even_perms:
    for signs in itertools.product((1, -1), repeat=3):
        coords = [base[0] * signs[0], base[1] * signs[1], base[2] * signs[2], Q5(0)]
        v = [None] * 4
        for k in range(4):
            v[p[k]] = coords[k]
        verts.add(tuple(v))
verts = sorted(verts, key=lambda v: tuple((c.a, c.b) for c in v))
assert len(verts) == 120
assert all(sum((c * c for c in v), Q5(0)) == 1 for v in verts)

def dfact(n):  # (n-1)!! style helper: product of odd numbers below n
    return math.prod(range(n - 1, 0, -2)) if n > 0 else 1

def sphere_moment(alpha, n=4):
    if any(k % 2 for k in alpha):
        return Fraction(0)
    num = math.prod(dfact(k) for k in alpha)
    m = sum(alpha)
    den = math.prod(n + 2 * j for j in range(m // 2))
    return Fraction(num, den)

def power(c, k):
    r = Q5(1)
    for _ in range(k):
        r = r * c
    return r

design_ok = True
checked = 0
for deg in range(12):
    for alpha in itertools.product(range(deg + 1), repeat=4):
        if sum(alpha) != deg:
            continue
        checked += 1
        s = Q5(0)
        for v in verts:
            term = Q5(1)
            for c, k in zip(v, alpha):
                if k:
                    term = term * power(c, k)
            s = s + term
        design_ok &= (s.a == 120 * sphere_moment(alpha) and s.b == 0)
# degree 12 fails for at least one monomial (sharpness of the rule)
alpha12 = (12, 0, 0, 0)
s12 = Q5(0)
for v in verts:
    s12 = s12 + power(v[0], 12)
results["600_cell"] = {
    "vertices": len(verts),
    "monomials_checked_degree_0_to_11": checked,
    "spherical_11_design": design_ok,
    "not_a_12_design": not (s12.a == 120 * sphere_moment(alpha12) and s12.b == 0),
}

# --------------------------------------------------- Theorem 3 overlaps
Hw = np.array([[1, 1, 1, 1], [1, -1, 1, -1], [1, 1, -1, -1], [1, -1, -1, 1]])
Z1 = np.diag([-1, 1, 1, 1])
G = Hw @ Z1 @ Hw.T  # 4 * <w_k| Z_1 |w_l>
results["theorem3_overlaps"] = {
    "all_overlaps_one_half": bool((np.abs(G) == 2).all()),
}

# ------------------------------------------- floating-point illustration
J = np.diag([0.5] * 5, 1) + np.diag([0.5] * 5, -1)
coef = np.array([math.sin((j + 1) * math.pi / 7) for j in range(6)])
lam = float(coef @ J @ coef / (coef @ coef))
# f(t) = (sum_j c_j U_j(t))^2 with U_j Chebyshev polynomials of the second kind
def U(j, t):
    th = np.arccos(np.clip(t, -1, 1))
    return np.sin((j + 1) * th) / np.sin(th)
def f(t):
    t = np.clip(t, -1 + 1e-15, 1 - 1e-15)
    return sum(c * U(j, t) for j, c in enumerate(coef)) ** 2
P = np.array([[float(c.a) + float(c.b) * math.sqrt(5) for c in v] for v in verts])  # 120 x 4
Z = P[:, 0] + 1j * P[:, 1], P[:, 2] + 1j * P[:, 3]
Zc = np.stack(Z, axis=1)  # 120 x 2 complex points
F = np.sqrt(2 / 120) * Zc.conj()  # rows sqrt(D/N) z_i^dagger
rng = np.random.default_rng(7)
cvals = f(np.cos(np.linspace(0, math.pi, 200001)))
w = np.sin(np.linspace(0, math.pi, 200001)) ** 2
cmean = float((cvals * w).sum() / w.sum())
max_err = 0.0
for _ in range(6):
    A = rng.normal(size=(2, 2)) + 1j * rng.normal(size=(2, 2))
    Hm = (A + A.conj().T) / 2
    vals, vecs = np.linalg.eigh(Hm)
    Ur = vecs @ np.diag(np.sign(vals)) @ vecs.conj().T  # a reflection
    inner = np.real(Zc.conj() @ (Ur @ Zc.T))  # Re <z_i, U z_j>
    K = f(inner) / (120 * cmean)
    max_err = max(max_err, float(np.abs(K @ F - lam * F @ Ur).max()), float(np.abs(K.sum(1) - 1).max()))
results["floating_point_illustration"] = {
    "lambda": lam,
    "cos_pi_over_7": math.cos(math.pi / 7),
    "max_error_KF_minus_lambda_FU_and_row_sums": max_err,
}

ok = (all(results["sharing_code"].values())
      and all(v for k, v in results["bell_measurement"].items() if k != "physical_records")
      and results["600_cell"]["spherical_11_design"] and results["600_cell"]["not_a_12_design"]
      and results["theorem3_overlaps"]["all_overlaps_one_half"]
      and abs(lam - math.cos(math.pi / 7)) < 1e-12 and max_err < 1e-8)
results["all_checks_passed"] = bool(ok)
RECORD.write_text(json.dumps(results, indent=1) + "\n")
print(json.dumps(results, indent=1))
sys.exit(0 if ok else 1)
