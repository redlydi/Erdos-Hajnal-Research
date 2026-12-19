import NestedSignRectangles

namespace ErdosHajnal.PrismFinitePattern

variable {V : Type} (R : V → V → Prop)

/-- For an actual root edge of a prism-free host, a clique on one exclusive
side admits simultaneous pure rectangles to any list of clique banks in
the other side. The original clique loses at most a factor two per bank. -/
theorem rootEdge_cliqueBanks_pure_rectangles
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {u v : V} (uv : R u v) (A : List V) (banks : List (List V))
    (subA : ∀ a ∈ A, rootExclusiveSide R v u a)
    (cliqueA : ∀ a ∈ A, ∀ b ∈ A, a ≠ b → R a b)
    (subBank : ∀ B ∈ banks, ∀ x ∈ B, rootExclusiveSide R u v x)
    (cliqueBank : ∀ B ∈ banks, ∀ x ∈ B, ∀ y ∈ B, x ≠ y → R x y) :
    ∃ S : List V, S.Sublist A ∧ A.length ≤ 2 ^ banks.length * S.length ∧
      ∀ B ∈ banks, ∃ T : List V, T.Sublist B ∧ B.length ≤ 2 * T.length ∧ PureCross R S T := by
  classical
  apply simultaneous_nested_pure_rectangles R A banks
  intro B hB a ha b hb
  by_cases eq : a = b
  · subst b
    exact Or.inl (fun _ _ h => h)
  · exact rootEdge_traces_nested_on_clique R loopless symm hfree uv (subA a ha) (subA b hb)
      (cliqueA a ha b hb eq) (subBank B hB)
      (fun x y hx hy ne => cliqueBank B hB x hx y hy ne)

#print axioms rootEdge_cliqueBanks_pure_rectangles

end ErdosHajnal.PrismFinitePattern
