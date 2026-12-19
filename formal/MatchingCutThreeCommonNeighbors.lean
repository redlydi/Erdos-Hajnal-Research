import Lean

namespace Dot3.Round25

def IsMatchingCut {V : Type} (adj : V → V → Prop) (side : V → Bool) : Prop :=
  ∀ x y z, adj x y → adj x z → side x ≠ side y → side x ≠ side z → y = z

theorem sameSide_of_threeCommonNeighbors
    {V : Type} {adj : V → V → Prop} {side : V → Bool}
    (cut : IsMatchingCut adj side) {x y a b c : V}
    (ha : adj x a ∧ adj y a) (hb : adj x b ∧ adj y b)
    (hc : adj x c ∧ adj y c) (hab : a ≠ b) (hac : a ≠ c) (hbc : b ≠ c) :
    side x = side y := by
  apply Classical.byContradiction
  intro hxy
  have pair_eq (u v : V) (xu : adj x u) (xv : adj x v)
      (yu : adj y u) (yv : adj y v) (huv : side u = side v) : u = v := by
    by_cases h : side x = side u
    · have hyu : side y ≠ side u := by
        intro h'
        exact hxy (h.trans h'.symm)
      have hyv : side y ≠ side v := fun h' => hyu (h'.trans huv.symm)
      exact cut y u v yu yv hyu hyv
    · have hxv : side x ≠ side v := fun h' => h (h'.trans huv.symm)
      exact cut x u v xu xv h hxv
  have same_pair : side a = side b ∨ side a = side c ∨ side b = side c := by
    cases side a <;> cases side b <;> cases side c <;> decide
  rcases same_pair with hab' | hac' | hbc'
  · exact hab (pair_eq a b ha.1 hb.1 ha.2 hb.2 hab')
  · exact hac (pair_eq a c ha.1 hc.1 ha.2 hc.2 hac')
  · exact hbc (pair_eq b c hb.1 hc.1 hb.2 hc.2 hbc')

#print axioms sameSide_of_threeCommonNeighbors

end Dot3.Round25
