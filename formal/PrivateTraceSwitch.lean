namespace EH.Round19
universe u
variable {V : Type u}

-- Explicit signs for a chordless cycle in the displayed order.
def Hex (E : V → V → Prop) (a b c d e f : V) : Prop :=
  [a,b,c,d,e,f].Nodup ∧ E a b ∧ E b c ∧ E c d ∧ E d e ∧ E e f ∧ E f a ∧
  ¬ E a c ∧ ¬ E a d ∧ ¬ E a e ∧ ¬ E b d ∧ ¬ E b e ∧ ¬ E b f ∧
  ¬ E c e ∧ ¬ E c f ∧ ¬ E d f

def NoHex (E : V → V → Prop) : Prop :=
  ∀ a b c d e f, ¬ Hex E a b c d e f

theorem privatePairCover
    {E : V → V → Prop} (free : NoHex E)
    {u a y v z d : V} (dist : [u,a,y,v,z,d].Nodup)
    (ua : E u a) (ay : E a y) (yv : E y v)
    (vz : E v z) (zd : E z d) (du : E d u)
    (uy : ¬ E u y) (uv : ¬ E u v) (uz : ¬ E u z)
    (av : ¬ E a v) (az : ¬ E a z)
    (yd : ¬ E y d) (vd : ¬ E v d) :
    E a d ∨ E y z := by
  classical
  by_cases ad : E a d
  · exact Or.inl ad
  by_cases yz : E y z
  · exact Or.inr yz
  exact False.elim (free u a y v z d
    ⟨dist, ua, ay, yv, vz, zd, du, uy, uv, uz, av, az, ad, yz, yd, vd⟩)

theorem privateEndpointsExcludePath
    {E : V → V → Prop} (free : NoHex E)
    {u a b c d v y z : V}
    (dist₁ : [u,a,y,v,z,d].Nodup) (dist₂ : [a,b,c,d,z,y].Nodup)
    (ua : E u a) (ay : E a y) (yv : E y v)
    (vz : E v z) (zd : E z d) (du : E d u)
    (uy : ¬ E u y) (uv : ¬ E u v) (uz : ¬ E u z)
    (av : ¬ E a v) (az : ¬ E a z)
    (yd : ¬ E y d) (vd : ¬ E v d)
    (ab : E a b) (bc : E b c) (cd : E c d)
    (dz : E d z) (ya : E y a)
    (ac : ¬ E a c) (ad : ¬ E a d) (bd : ¬ E b d)
    (bz : ¬ E b z) (by' : ¬ E b y) (cz : ¬ E c z)
    (cy : ¬ E c y) (dy : ¬ E d y)
    (symm : ∀ a b, E a b → E b a) : False := by
  have yz : E y z :=
    (privatePairCover free dist₁ ua ay yv vz zd du uy uv uz av az yd vd).resolve_left ad
  exact free a b c d z y
    ⟨dist₂, ab, bc, cd, dz, symm y z yz, ya, ac, ad, az, bd, bz, by', cz, cy, dy⟩

-- Logical gate after actual tuple comparison types have been made canonical.
-- A forbidden positive type must contain a designated hitting coordinate.
theorem stableUnderCanonicalMaskHit
    {Role Slot : Type u}
    (E : Role → Role → Prop) (equal : Role → Role → Slot → Prop)
    (hit : Role → Role → Slot → Prop)
    (activeHasHit : ∀ a b, a ≠ b → E a b → ∃ j, equal a b j ∧ hit a b j)
    (freeSlots : ∀ a b j, a ≠ b → equal a b j → ¬ hit a b j) :
    ∀ a b, a ≠ b → ¬ E a b := by
  intro a b distinct edge
  obtain ⟨j, hej, hh⟩ := activeHasHit a b distinct edge
  exact freeSlots a b j distinct hej hh

#print axioms stableUnderCanonicalMaskHit
#print axioms privatePairCover
#print axioms privateEndpointsExcludePath
end EH.Round19
