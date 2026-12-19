import Lean

namespace ScopedBlockerRound15

-- Arithmetic consequence of the actual Tutte certificate:
-- bD is the number of removed donors, a the number of removed
-- full bridges, b the number of removed one-ended bridges.
theorem cut_payment
    (m k d bD a b r oPlus oZero t w : Int)
    (tDef : t = m-a-b+oZero)
    (wCap : w ≤ bD+r-oPlus)
    (tutte : 2*k = 2*bD+2*a+b+r-oPlus-oZero) :
    m-2*k-d+bD+a ≤ t-d-w := by omega

theorem packed_at_least_half (m d k : Nat) (h : m ≤ 2*k+d) :
    (m-d+1)/2 ≤ k := by omega

theorem reactive_reservation (m d c k : Nat) (h : m ≤ 2*c+2*k+d) :
    (m-d+1)/2 ≤ c+k := by omega

theorem sharp_donor_capacity (m k : Nat) (h : 2*k ≤ m+1) :
    k ≤ (m+1)/2 := by omega

#print axioms cut_payment
#print axioms packed_at_least_half
#print axioms reactive_reservation
#print axioms sharp_donor_capacity

end ScopedBlockerRound15
