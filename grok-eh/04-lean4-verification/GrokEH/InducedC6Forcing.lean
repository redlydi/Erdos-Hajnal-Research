/-
Local induced-`C₆` forcing lemmas. These are genuine graph statements:
an induced six-cycle is an explicit six-tuple with the nine chords absent.
They do **not** prove extraction, density, or Erdős–Hajnal.
-/

namespace GrokEH.InducedC6Forcing

universe u
variable {V : Type u}

/-- The fifteen unordered pair requirements for an induced six-cycle,
plus actual distinctness of the six labels. -/
def IsCycle6 (E : V → V → Prop) (a b c d e f : V) : Prop :=
  [a, b, c, d, e, f].Nodup ∧
  E a b ∧ E b c ∧ E c d ∧ E d e ∧ E e f ∧ E f a ∧
  ¬ E a c ∧ ¬ E a d ∧ ¬ E a e ∧ ¬ E b d ∧ ¬ E b e ∧
  ¬ E b f ∧ ¬ E c e ∧ ¬ E c f ∧ ¬ E d f

def Cycle6Free (E : V → V → Prop) : Prop :=
  ∀ a b c d e f, ¬ IsCycle6 E a b c d e f

/-- Two nonadjacent rows force the two opposite private-neighbour buckets
to be completely joined. All six labels come from the original graph. -/
theorem private_buckets_joined {E : V → V → Prop}
    (symm : ∀ {u v}, E u v → E v u)
    (free : Cycle6Free E) {a b x x' y y' : V}
    (realLabels : [a, x, y, b, y', x'].Nodup)
    (hab : ¬ E a b) (hax : E a x) (hax' : E a x')
    (hay : ¬ E a y) (hay' : ¬ E a y')
    (hbx : ¬ E b x) (hbx' : ¬ E b x')
    (hby : E b y) (hby' : E b y')
    (hxx' : ¬ E x x') (hxy : E x y) (hx'y' : E x' y')
    (hxy' : ¬ E x y') (hx'y : ¬ E x' y)
    (dec : Decidable (E y y')) : E y y' := by
  cases dec with
  | isTrue h => exact h
  | isFalse hyy' =>
    exact False.elim (free a x y b y' x'
      ⟨realLabels, hax, hxy, symm hby, hby', symm hx'y', symm hax',
        hay, hab, hay', (fun h => hbx (symm h)), hxy',
        hxx', hyy', (fun h => hx'y (symm h)), hbx'⟩)

/-- A path on one actual matched shore and adjacency of its opposite matched
endpoints close an induced six-cycle. -/
theorem path_cannot_close {E : V → V → Prop}
    (symm : ∀ {u v}, E u v → E v u)
    (free : Cycle6Free E) {x z a b c d : V}
    (realLabels : [x, a, b, c, d, z].Nodup)
    (hxa : E x a) (hab : E a b) (hbc : E b c) (hcd : E c d)
    (hzd : E z d) (hxb : ¬ E x b) (hxc : ¬ E x c) (hxd : ¬ E x d)
    (hac : ¬ E a c) (had : ¬ E a d) (hbd : ¬ E b d)
    (hza : ¬ E z a) (hzb : ¬ E z b) (hzc : ¬ E z c) : ¬ E x z := by
  intro hxz
  exact free x a b c d z
    ⟨realLabels, hxa, hab, hbc, hcd, symm hzd, symm hxz,
      hxb, hxc, hxd, hac, had, (fun h => hza (symm h)),
      hbd, (fun h => hzb (symm h)), (fun h => hzc (symm h))⟩

/-- Opposite-sign rectangles cannot share both diagonal corners. -/
theorem opposite_rectangles {r : V → V → Bool}
    (A B C D : V → Prop)
    (red : ∀ {x y}, A x → B y → r x y = true)
    (blue : ∀ {x y}, C x → D y → r x y = false)
    {x y : V} (a : A x) (c : C x) (b : B y) (d : D y) : False := by
  have h : true = false := (red a b).symm.trans (blue c d)
  cases h

#print axioms private_buckets_joined
#print axioms path_cannot_close
#print axioms opposite_rectangles

end GrokEH.InducedC6Forcing
