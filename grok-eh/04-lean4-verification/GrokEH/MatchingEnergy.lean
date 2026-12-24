/- Port of formal/MatchingEnergy.lean from research/astra-general-eh
   (identical on dot1/dot2). Original target: Lean 4.19.0 + Mathlib v4.19.0.
   This copy updates `card_insert_of_not_mem` to `card_insert_of_notMem`
   so the same proofs check on Lean 4.37.1 + Mathlib v4.37.1.
   No extra axioms. Not a formalization of Erdős–Hajnal. -/
import Mathlib.Combinatorics.Hall.Finite
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Tactic.Linarith
import Mathlib.Combinatorics.SimpleGraph.Clique

namespace MatchingEnergy
open Finset
variable {ι : Type*} (R : ι → ι → Prop) [DecidableRel R]

def cost (s : Finset ι) := ∑ x ∈ s, (s.filter (R x)).card

-- Remove a smallest closed neighbourhood. Only outgoing conflicts
-- from deleted indices are charged to the current step.
theorem charge (refl : ∀ i, R i i) (sym : ∀ i j, R i j → R j i)
    (u v : ℕ) (s : Finset ι) (r : ℕ)
    (cap : ∀ t : Finset ι, t ⊆ s → (∀ i ∈ t, ∀ j ∈ t, i ≠ j → ¬ R i j) →
      t.card ≤ r) :
    2*u*v*s.card ≤ r*u^2 + cost R s*v^2 := by
  classical
  induction s using Finset.strongInductionOn generalizing r with
  | _ s ih =>
    rcases s.eq_empty_or_nonempty with h|h
    · simp [h]
    obtain ⟨x,hx,hmin⟩ := exists_min_image s (fun i => (s.filter (R i)).card) h
    let d := s.filter (R x)
    let b := SDiff.sdiff s d
    have ds : d ⊆ s := filter_subset _ _
    have xd : x ∈ d := mem_filter.mpr ⟨hx,refl x⟩
    have bs : b ⊆ s := sdiff_subset
    have xb : x ∉ b := fun H => (mem_sdiff.mp H).2 xd
    have lt : b ⊂ s := ⟨bs,fun H => xb (H hx)⟩
    have hr : 1 ≤ r := by
      simpa using cap {x} (singleton_subset_iff.mpr hx) (by simp)
    have small : ∀ t : Finset ι, t ⊆ b →
        (∀ i ∈ t, ∀ j ∈ t, i ≠ j → ¬ R i j) → t.card ≤ r-1 := by
      intro t ht hi
      have miss : ∀ i ∈ t, ¬ R x i := by
        intro i hit H
        exact (mem_sdiff.mp (ht hit)).2 (mem_filter.mpr ⟨bs (ht hit),H⟩)
      have bound := cap (insert x t) (insert_subset hx (Subset.trans ht bs)) (by
        intro i hi' j hj' ne
        rcases mem_insert.mp hi' with rfl|a <;> rcases mem_insert.mp hj' with rfl|b'
        · exact (ne rfl).elim
        · exact miss _ b'
        · exact fun H => miss _ a (sym _ _ H)
        · exact hi _ a _ b' ne)
      rw [card_insert_of_notMem (fun H => xb (ht H))] at bound
      omega
    have old := ih b lt (r-1) small
    have costBound : cost R b + d.card*d.card ≤ cost R s := by
      unfold cost
      rw [← sum_sdiff ds]
      apply Nat.add_le_add
      · exact sum_le_sum fun i _ => card_le_card (filter_subset_filter _ bs)
      · calc
          _ = ∑ _i ∈ d, d.card := by simp
          _ ≤ _ := sum_le_sum fun i hi => hmin i (ds hi)
    have part : b.card + d.card = s.card := card_sdiff_add_card_eq_card ds
    have sq : 2*u*v*d.card ≤ u^2 + d.card*d.card*v^2 := by
      rcases le_total u (d.card*v) with h'|h'
      · nlinarith [Nat.mul_le_mul_left u h', Nat.mul_le_mul_right (d.card*v) h']
      · nlinarith [Nat.mul_le_mul_left u h', Nat.mul_le_mul_right (d.card*v) h']
    rw [← part, Nat.mul_add]
    have eq : r - 1 + 1 = r := by omega
    nlinarith [Nat.mul_le_mul_right (v^2) costBound,
      congrArg (fun z => z*u^2) eq]

-- R i j means the left endpoint of matched edge i sees the right
-- endpoint of matched edge j. Independent indices give an identity minor.
theorem matching_bound (diag : ∀ i, R i i) (s : Finset ι) (r : ℕ) (pos : 0 < r)
    (cap : ∀ t : Finset ι, t ⊆ s → (∀ i ∈ t, ∀ j ∈ t, i ≠ j → ¬ R i j) →
      t.card ≤ r) :
    s.card^2 + r*s.card ≤ 2*r*cost R s := by
  classical
  let C := fun i j => R i j ∨ R j i
  have hc := charge C (fun i => Or.inl (diag i)) (fun _ _ h => Or.symm h)
    s.card r s r (fun t sub ht => cap t sub
      (fun i a j b ne e => ht i a j b ne (Or.inl e)))
  have tur : s.card^2 ≤ r * cost C s := by
    apply Nat.le_of_mul_le_mul_left _ pos
    nlinarith
  have bound : cost C s + s.card ≤ 2 * cost R s := by
    let f := fun i j => if R i j then (1:ℕ) else 0
    have eq : cost R s = ∑ i ∈ s, ∑ j ∈ s, f i j := by simp [cost,f]
    rw [eq, two_mul]
    conv_rhs => rhs; rw [sum_comm]
    unfold cost
    have ones : s.card = ∑ _i ∈ s, (1:ℕ) := by simp
    rw [ones]
    rw [← sum_add_distrib, ← sum_add_distrib]
    apply sum_le_sum
    intro i hi
    have one : (1:ℕ) = ∑ j ∈ s, if i = j then 1 else 0 := by simp [hi]
    rw [one, ← sum_add_distrib]
    have cc : (s.filter (C i)).card = ∑ j ∈ s, if C i j then (1:ℕ) else 0 := by rw [sum_boole]; rfl
    rw [cc, ← sum_add_distrib]
    apply sum_le_sum
    intro j _
    by_cases h : i = j
    · subst j; simp [C,f,diag]
    · by_cases a : R i j <;> by_cases b : R j i <;> simp [C,f,h,a,b]
  nlinarith [Nat.mul_le_mul_left r bound]

#print axioms matching_bound

variable {X Y : Type*} [Fintype X] [Fintype Y]
variable (E : X → Y → Prop) [DecidableRel E]

-- Every zero rectangle has total side size at most A. Hall with
-- A - |Y| dummy columns gives a large actual matching.
theorem deficit (A : ℕ)
    (bound : ∀ s : Finset X, ∀ t : Finset Y, (∀ x ∈ s, ∀ y ∈ t, ¬ E x y) →
       s.card + t.card ≤ A) :
    ∃ (s : Finset X) (f : X → Option Y),
      Fintype.card X + Fintype.card Y ≤ A + s.card ∧
      (∀ i ∈ s, ∃ y, f i = some y ∧ E i y) ∧
      Set.InjOn f ↑s := by
  classical
  have ay := bound ∅ univ (by simp)
  simp at ay
  let d := A - Fintype.card Y
  let N := fun x => univ.filter (E x)
  let T := fun x => (N x).disjSum (univ : Finset (Fin d))
  have hall : ∀ s : Finset X, s.card ≤ (s.biUnion T).card := by
    intro s
    rcases s.eq_empty_or_nonempty with h|⟨a,ha⟩
    · simp [h]
    let B := s.biUnion N
    have q := bound s Bᶜ (by
      intro i hi y hy e
      exact (mem_compl.mp hy) (mem_biUnion.mpr ⟨i,hi,mem_filter.mpr ⟨mem_univ _,e⟩⟩))
    rw [card_compl] at q
    have sub : B.disjSum (univ : Finset (Fin d)) ⊆ s.biUnion T := by
      intro z hz
      cases z with
      | inl y =>
        obtain ⟨i,hi,hy⟩ := mem_biUnion.mp (inl_mem_disjSum.mp hz)
        exact mem_biUnion.mpr ⟨i,hi,inl_mem_disjSum.mpr hy⟩
      | inr j => exact mem_biUnion.mpr ⟨a,ha,inr_mem_disjSum.mpr (mem_univ j)⟩
    apply le_trans _ (card_le_card sub)
    rw [card_disjSum, card_univ, Fintype.card_fin]
    unfold d
    omega
  obtain ⟨g, inj, hg⟩ := (all_card_le_biUnion_card_iff_existsInjective' T).mp hall
  let s := univ.filter fun i => ∃ y, g i = Sum.inl y
  let f := fun i => Sum.elim some (fun _ => none) (g i)
  have get : ∀ i ∈ s, ∃ y, g i = Sum.inl y ∧ f i = some y ∧ E i y := by
    intro i hi
    obtain ⟨y,h⟩ := (mem_filter.mp hi).2
    have m := hg i
    rw [h] at m
    exact ⟨y,h,by simp [f,h],(mem_filter.mp (inl_mem_disjSum.mp m)).2⟩
  refine ⟨s,f,?_,?_,?_⟩
  · have sub : sᶜ.image g ⊆ (∅ : Finset Y).disjSum (univ : Finset (Fin d)) := by
      intro z hz
      obtain ⟨i,hi,rfl⟩ := mem_image.mp hz
      cases e : g i with
      | inl y => exact ((mem_compl.mp hi) (mem_filter.mpr ⟨mem_univ _,y,e⟩)).elim
      | inr j => exact inr_mem_disjSum.mpr (mem_univ _)
    have h := card_le_card sub
    rw [card_image_of_injective _ inj, card_compl, card_disjSum, card_empty,
      card_univ, Fintype.card_fin] at h
    unfold d at h
    omega
  · intro i hi
    obtain ⟨y,_,h,e⟩ := get i hi
    exact ⟨y,h,e⟩
  · intro i hi j hj eq
    obtain ⟨y,gy,fy,_⟩ := get i hi
    obtain ⟨z,gz,fz,_⟩ := get j hj
    rw [fy,fz] at eq
    have : y = z := Option.some.inj eq
    exact inj (by rw [gy,gz,this])

#print axioms deficit

-- Integral weights can represent rational distributions by repetition.
-- A root is an arbitrary test on matched indices. It need not be shared
-- by all edges and tests may overlap.
theorem fractional_cap {Ω : Type*} (roots : Finset Ω) (s : Finset ι)
    (test : Ω → ι → Prop) [∀ a, DecidablePred (test a)]
    (w : Ω → ℕ) (D r : ℕ)
    (cover : ∀ i ∈ s, D ≤ ∑ a ∈ roots, if test a i then w a else 0)
    (localCap : ∀ a ∈ roots, (s.filter (test a)).card ≤ r) :
    s.card * D ≤ r * ∑ a ∈ roots, w a := by
  calc
    _ = ∑ _i ∈ s, D := by simp
    _ ≤ ∑ i ∈ s, ∑ a ∈ roots, if test a i then w a else 0 :=
      sum_le_sum cover
    _ = ∑ a ∈ roots, ∑ i ∈ s, if test a i then w a else 0 := sum_comm
    _ ≤ _ := by
      rw [mul_sum]
      apply sum_le_sum
      intro a ha
      rw [← sum_filter, sum_const, smul_eq_mul]
      exact Nat.mul_le_mul_right _ (localCap a ha)

-- Edge count in the bipartite input matrix.
def edges := ∑ x : X, (univ.filter (E x)).card

-- The cap is stated on actual identity submatrices of E.
theorem stable_loss (A r : ℕ) (pos : 0 < r)
    (bound : ∀ s : Finset X, ∀ t : Finset Y, (∀ x ∈ s, ∀ y ∈ t, ¬ E x y) →
       s.card + t.card ≤ A)
    (cap : ∀ (t : Finset X) (f : X → Option Y), Set.InjOn f ↑t →
      (∀ i ∈ t, ∃ y, f i = some y ∧ E i y) →
      (∀ i ∈ t, ∀ j ∈ t, i ≠ j → ∀ y, f j = some y → ¬ E i y) →
      t.card ≤ r) :
    let m := Fintype.card X + Fintype.card Y - A
    m^2 + r*m ≤ 2*r*edges E := by
  classical
  obtain ⟨s,f,sz,diag,inj⟩ := deficit E A bound
  let C := fun i j => i = j ∨ ∃ y, f j = some y ∧ E i y
  have b := matching_bound C (fun _ => Or.inl rfl) s r pos (by
    intro t sub indep
    apply cap t f (inj.mono (show (↑t : Set X) ⊆ ↑s from sub))
    · exact fun i hi => diag i (sub hi)
    · exact fun i hi j hj ne y fy e => indep i hi j hj ne (Or.inr ⟨y,fy,e⟩))
  have ec : cost C s ≤ edges E := by
    unfold cost edges
    apply le_trans _ (sum_le_sum_of_subset_of_nonneg (subset_univ s)
      (fun i _ _ => Nat.zero_le _))
    apply sum_le_sum
    intro i hi
    have sub : (s.filter (C i)).image f ⊆ (univ.filter (E i)).image some := by
      intro z hz
      obtain ⟨j,hj,rfl⟩ := mem_image.mp hz
      obtain ⟨js,c⟩ := mem_filter.mp hj
      have hh : ∃ y, f j = some y ∧ E i y := by
        rcases c with eq|e
        · subst j; exact diag i hi
        · exact e
      obtain ⟨y,h,e⟩ := hh
      exact mem_image.mpr ⟨y,mem_filter.mpr ⟨mem_univ _,e⟩,h.symm⟩
    have z := card_le_card sub
    rw [card_image_of_injOn (inj.mono (show (↑(s.filter (C i)) : Set X) ⊆ ↑s
      from filter_subset _ _))] at z
    exact le_trans z card_image_le
  have q : Fintype.card X + Fintype.card Y - A ≤ s.card := by omega
  exact le_trans (Nat.add_le_add (Nat.pow_le_pow_left q 2) (Nat.mul_le_mul_left r q))
    (le_trans b (Nat.mul_le_mul_left _ ec))

#print axioms fractional_cap
#print axioms stable_loss
end MatchingEnergy
