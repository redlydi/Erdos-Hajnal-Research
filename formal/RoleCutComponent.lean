import Std

/-! A local modular step for a two-coloured role cell. Use the edge
relation for the adjacent-shadow case and the complementary edge
relation for the nonadjacent-shadow case. No extraction theorem is
assumed or claimed by this file. -/
namespace RoleCutComponent

variable {V : Type} {R : V → V → Prop} {C : V → Prop}

/-- There is no edge inside C whose endpoints an opposite-side
vertex distinguishes, in either ordering of the two endpoints. -/
def NoFork (R : V → V → Prop) (C : V → Prop) : Prop :=
  ¬ ∃ x u v, ¬ C x ∧ C u ∧ C v ∧ R u v ∧ R x u ∧ ¬ R x v

/-- Reachability along edges with all vertices on the selected side. -/
inductive Reach (R : V → V → Prop) (C : V → Prop) (a : V) : V → Prop where
  | here : C a → Reach R C a a
  | step {b c : V} : Reach R C a b → R b c → C c → Reach R C a c

def IsModule (R : V → V → Prop) (M : V → Prop) : Prop :=
  ∀ x, ¬ M x → ∀ u v, M u → M v → (R x u ↔ R x v)

theorem sideOf {a b : V} (p : Reach R C a b) : C b := by
  cases p with
  | here h => exact h
  | step _ _ h => exact h

theorem edgeTrace (rs : ∀ a b, R a b → R b a) (nf : NoFork R C)
    {x u v : V} (hx : ¬ C x) (hu : C u) (hv : C v) (uv : R u v) :
    R x u ↔ R x v := by
  constructor
  · intro xu
    exact Classical.byContradiction fun xv => nf ⟨x, u, v, hx, hu, hv, uv, xu, xv⟩
  · intro xv
    exact Classical.byContradiction fun xu => nf ⟨x, v, u, hx, hv, hu, rs _ _ uv, xv, xu⟩

theorem tracePath (rs : ∀ a b, R a b → R b a) (nf : NoFork R C)
    {x a b : V} (hx : ¬ C x) (p : Reach R C a b) : R x a ↔ R x b := by
  induction p with
  | here _ => exact Iff.rfl
  | step prev edge inside ih =>
    exact ih.trans (edgeTrace rs nf hx (sideOf prev) inside edge)

/-- Every connected component of the selected side is a module of the
whole graph, not merely of that side. -/
theorem component_module (rs : ∀ a b, R a b → R b a) (nf : NoFork R C) (a : V) :
    IsModule R (Reach R C a) := by
  intro x out u v pu pv
  by_cases hx : C x
  · have nu : ¬ R x u := fun h => out (.step pu (rs _ _ h) hx)
    have nv : ¬ R x v := fun h => out (.step pv (rs _ _ h) hx)
    exact ⟨fun h => (nu h).elim, fun h => (nv h).elim⟩
  · exact (tracePath rs nf hx pu).symm.trans (tracePath rs nf hx pv)

/-- In a prime graph every proper module has at most one element.
For a nontrivial cut with no such fork, the chosen side is stable
in the chosen relation. Applying the same result to both sides gives
a bipartite graph (or a co-bipartite graph using complement edges). -/
theorem prime_cut_side_stable
    (rs : ∀ a b, R a b → R b a) (nf : NoFork R C)
    (prime : ∀ M : V → Prop, IsModule R M → (∃ x, ¬ M x) →
      ∀ u v, M u → M v → u = v)
    (proper : ∃ t, ¬ C t) {u v : V} (hu : C u) (hv : C v) (hne : u ≠ v) :
    ¬ R u v := by
  intro edge
  obtain ⟨t, ht⟩ := proper
  have start : Reach R C u u := .here hu
  have stop : Reach R C u v := .step start edge hv
  exact hne (prime _ (component_module rs nf u)
    ⟨t, fun p => ht (sideOf p)⟩ u v start stop)

#print axioms component_module
#print axioms prime_cut_side_stable

/-- Repeated use of a period. -/
private theorem repeatedPeriod {f : Nat → Nat} {d : Nat} (pd : ∀ i, f (i + d) = f i)
    (i k : Nat) : f (i + k * d) = f i := by
  induction k with
  | zero => simp
  | succ k ih =>
    rw [Nat.succ_mul, ← Nat.add_assoc, pd, ih]

/-- Every length-four window of binary labels on the periodic lift of an
odd cycle has even sum. Then the labels are constant. The same calculation
applies to an antihole, because the four consecutive vertices induce a
complementary P4, itself a P4. -/
theorem odd_cycle_even_windows_constant (b : Nat → Nat) (k : Nat)
    (bits : ∀ i, b i ≤ 1) (per : ∀ i, b (i + (2 * k + 1)) = b i)
    (even : ∀ i, (b i + b (i+1) + b (i+2) + b (i+3)) % 2 = 0) :
    ∀ i, b i = b 0 := by
  have p4 (i : Nat) : b (i + 4) = b i := by
    have e0 := even i
    have e1 : (b (i+1) + b (i+2) + b (i+3) + b (i+4)) % 2 = 0 := even (i+1)
    have h0 := bits i
    have h4 := bits (i+4)
    omega
  have p2 (i : Nat) : b (i + 2) = b i := by
    calc
      b (i + 2) = b ((i + 2) + k * 4) := (repeatedPeriod p4 (i + 2) k).symm
      _ = b ((i + (2 * k + 1)) + (2 * k + 1)) := by congr 1 <;> omega
      _ = b (i + (2 * k + 1)) := per (i + (2 * k + 1))
      _ = b i := per i
  have p1 (i : Nat) : b (i + 1) = b i := by
    calc
      b (i + 1) = b ((i + 1) + k * 2) := (repeatedPeriod p2 (i + 1) k).symm
      _ = b (i + (2 * k + 1)) := by congr 1 <;> omega
      _ = b i := per i
  intro i
  induction i with
  | zero => rfl
  | succ i ih => exact (p1 i).trans ih

#print axioms odd_cycle_even_windows_constant

end RoleCutComponent
