/-
Kai Theorem 3: for a matching-cut-free pattern `H`, the three-shore matching
graph `M₃(G₀)` is `H`-free if and only if `G₀` is `H`-free.
-/
import Mathlib.Data.Fin.Basic
import Mathlib.Data.Fintype.Basic
import Mathlib.Logic.Function.Basic
import Mathlib.Tactic.FinCases

namespace GrokEH2.KaiMatchingCut

structure Graph (n : ℕ) where
  adj : Fin n → Fin n → Bool
  symm : ∀ i j, adj i j = adj j i
  irrefl : ∀ i, adj i i = false

def Adj {n : ℕ} (G : Graph n) (i j : Fin n) : Prop := G.adj i j = true

def IsMatchingCut {n : ℕ} (G : Graph n) (side : Fin n → Bool) : Prop :=
  (∃ i, side i = true) ∧ (∃ i, side i = false) ∧
  (∀ i j k, side i ≠ side j → side i ≠ side k →
      Adj G i j → Adj G i k → j = k)

def MatchingCutFree {n : ℕ} (G : Graph n) : Prop :=
  ∀ side, ¬ IsMatchingCut G side

def Induces {m n : ℕ} (H : Graph m) (G : Graph n) (f : Fin m → Fin n) : Prop :=
  Function.Injective f ∧ ∀ i j, Adj H i j ↔ Adj G (f i) (f j)

def HFree {m n : ℕ} (H : Graph m) (G : Graph n) : Prop :=
  ∀ f, ¬ Induces H G f

abbrev M3Vert (n : ℕ) := Fin n × Fin 3

def crossShore (s t : Fin 3) : Bool :=
  (s = 0 && t = 1) || (s = 1 && t = 0) || (s = 1 && t = 2) || (s = 2 && t = 1)

def m3Adj {n : ℕ} (G : Graph n) (u v : M3Vert n) : Bool :=
  if u.2 = v.2 then G.adj u.1 v.1
  else if u.1 = v.1 && crossShore u.2 v.2 then true
  else false

lemma crossShore_symm (s t : Fin 3) : crossShore s t = crossShore t s := by
  fin_cases s <;> fin_cases t <;> rfl

lemma m3Adj_symm {n : ℕ} (G : Graph n) (u v : M3Vert n) :
    m3Adj G u v = m3Adj G v u := by
  unfold m3Adj
  by_cases hs : u.2 = v.2
  · simp [hs, G.symm]
  · have hs' : ¬ v.2 = u.2 := fun h => hs h.symm
    simp [hs, hs']
    by_cases hl : u.1 = v.1
    · simp [hl, crossShore_symm]
    · have hl' : ¬ v.1 = u.1 := fun h => hl h.symm
      simp [hl, hl']

lemma m3Adj_irrefl {n : ℕ} (G : Graph n) (u : M3Vert n) : m3Adj G u u = false := by
  simp [m3Adj, G.irrefl]

def embed0 {n : ℕ} (i : Fin n) : M3Vert n := (i, 0)

lemma embed0_injective {n : ℕ} : Function.Injective (embed0 (n := n)) := by
  intro i j h
  exact congrArg Prod.fst h

lemma embed0_adj {n : ℕ} (G : Graph n) (i j : Fin n) :
    m3Adj G (embed0 i) (embed0 j) = G.adj i j := by
  simp [m3Adj, embed0]

lemma shore0_cross_unique {n : ℕ} (G : Graph n)
    {u v w : M3Vert n}
    (hu : u.2 = 0) (hv : v.2 ≠ 0) (hw : w.2 ≠ 0)
    (huv : m3Adj G u v = true) (huw : m3Adj G u w = true) : v = w := by
  have hne_v : u.2 ≠ v.2 := by intro h; exact hv (h ▸ hu)
  have hne_w : u.2 ≠ w.2 := by intro h; exact hw (h ▸ hu)
  have hv' : u.1 = v.1 ∧ crossShore u.2 v.2 = true := by
    simp [m3Adj, hne_v] at huv
    exact huv
  have hw' : u.1 = w.1 ∧ crossShore u.2 w.2 = true := by
    simp [m3Adj, hne_w] at huw
    exact huw
  have hv1 : v.2 = 1 := by
    have := hv'.2
    simp [crossShore, hu] at this
    rcases v with ⟨vl, vs⟩
    fin_cases vs <;> simp_all
  have hw1 : w.2 = 1 := by
    have := hw'.2
    simp [crossShore, hu] at this
    rcases w with ⟨wl, ws⟩
    fin_cases ws <;> simp_all
  exact Prod.ext (hv'.1.symm.trans hw'.1) (hv1.trans hw1.symm)

lemma outside_shore0_unique {n : ℕ} (G : Graph n)
    {u v w : M3Vert n}
    (hu : u.2 ≠ 0) (hv : v.2 = 0) (hw : w.2 = 0)
    (huv : m3Adj G u v = true) (huw : m3Adj G u w = true) : v = w := by
  have hne_v : u.2 ≠ v.2 := by intro h; exact hu (h.trans hv)
  have hne_w : u.2 ≠ w.2 := by intro h; exact hu (h.trans hw)
  have hv' : u.1 = v.1 := by
    simp [m3Adj, hne_v] at huv
    exact huv.1
  have hw' : u.1 = w.1 := by
    simp [m3Adj, hne_w] at huw
    exact huw.1
  exact Prod.ext (hv'.symm.trans hw') (hv.trans hw.symm)

lemma shore0_cut_of_mixed {m n : ℕ} {H : Graph m} {G : Graph n}
    {f : Fin m → M3Vert n} (hf : Function.Injective f)
    (hadj : ∀ i j, Adj H i j ↔ m3Adj G (f i) (f j) = true)
    (h0 : ∃ i, (f i).2 = 0) (h1 : ∃ i, (f i).2 ≠ 0) :
    IsMatchingCut H (fun i => decide ((f i).2 = 0)) := by
  refine ⟨?_, ?_, ?_⟩
  · obtain ⟨i, hi⟩ := h0; exact ⟨i, by simp [hi]⟩
  · obtain ⟨i, hi⟩ := h1; exact ⟨i, by simp [hi]⟩
  · intro i j k hij hik hadjij hadjik
    by_cases hi0 : (f i).2 = 0
    · have hj0 : (f j).2 ≠ 0 := by
        intro hj
        apply hij
        simp [hi0, hj]
      have hk0 : (f k).2 ≠ 0 := by
        intro hk
        apply hik
        simp [hi0, hk]
      exact hf (shore0_cross_unique G hi0 hj0 hk0
        ((hadj i j).1 hadjij) ((hadj i k).1 hadjik))
    · have hj0 : (f j).2 = 0 := by
        by_contra hj
        apply hij
        simp [hi0, hj]
      have hk0 : (f k).2 = 0 := by
        by_contra hk
        apply hik
        simp [hi0, hk]
      exact hf (outside_shore0_unique G hi0 hj0 hk0
        ((hadj i j).1 hadjij) ((hadj i k).1 hadjik))

lemma shore12_cross_unique {n : ℕ} (G : Graph n)
    {u v w : M3Vert n}
    (hu : u.2 = 1) (hv : v.2 = 2) (hw : w.2 = 2)
    (huv : m3Adj G u v = true) (huw : m3Adj G u w = true) : v = w := by
  have hne_v : u.2 ≠ v.2 := by simp [hu, hv]
  have hne_w : u.2 ≠ w.2 := by simp [hu, hw]
  have hv' : u.1 = v.1 := by
    simp [m3Adj, hne_v] at huv
    exact huv.1
  have hw' : u.1 = w.1 := by
    simp [m3Adj, hne_w] at huw
    exact huw.1
  exact Prod.ext (hv'.symm.trans hw') (hv.trans hw.symm)

lemma shore21_cross_unique {n : ℕ} (G : Graph n)
    {u v w : M3Vert n}
    (hu : u.2 = 2) (hv : v.2 = 1) (hw : w.2 = 1)
    (huv : m3Adj G u v = true) (huw : m3Adj G u w = true) : v = w := by
  have hne_v : u.2 ≠ v.2 := by simp [hu, hv]
  have hne_w : u.2 ≠ w.2 := by simp [hu, hw]
  have hv' : u.1 = v.1 := by
    simp [m3Adj, hne_v] at huv
    exact huv.1
  have hw' : u.1 = w.1 := by
    simp [m3Adj, hne_w] at huw
    exact huw.1
  exact Prod.ext (hv'.symm.trans hw') (hv.trans hw.symm)

lemma shore_ne_zero_cases {n : ℕ} {u : M3Vert n} (h : u.2 ≠ 0) :
    u.2 = 1 ∨ u.2 = 2 := by
  rcases u with ⟨ul, us⟩
  fin_cases us <;> simp_all

lemma shore1_cut_of_mixed {m n : ℕ} {H : Graph m} {G : Graph n}
    {f : Fin m → M3Vert n} (hf : Function.Injective f)
    (hadj : ∀ i j, Adj H i j ↔ m3Adj G (f i) (f j) = true)
    (hno0 : ∀ i, (f i).2 ≠ 0)
    (h1 : ∃ i, (f i).2 = 1) (h2 : ∃ i, (f i).2 = 2) :
    IsMatchingCut H (fun i => decide ((f i).2 = 1)) := by
  refine ⟨?_, ?_, ?_⟩
  · obtain ⟨i, hi⟩ := h1; exact ⟨i, by simp [hi]⟩
  · obtain ⟨i, hi⟩ := h2; exact ⟨i, by simp [hi]⟩
  · intro i j k hij hik hadjij hadjik
    by_cases hi1 : (f i).2 = 1
    · have hj2 : (f j).2 = 2 := by
        have hne : (f j).2 ≠ 1 := by
          intro hj
          apply hij
          simp [hi1, hj]
        rcases shore_ne_zero_cases (hno0 j) with h | h
        · exact (hne h).elim
        · exact h
      have hk2 : (f k).2 = 2 := by
        have hne : (f k).2 ≠ 1 := by
          intro hk
          apply hik
          simp [hi1, hk]
        rcases shore_ne_zero_cases (hno0 k) with h | h
        · exact (hne h).elim
        · exact h
      exact hf (shore12_cross_unique G hi1 hj2 hk2
        ((hadj i j).1 hadjij) ((hadj i k).1 hadjik))
    · have hi2 : (f i).2 = 2 := by
        rcases shore_ne_zero_cases (hno0 i) with h | h
        · exact (hi1 h).elim
        · exact h
      have hj1 : (f j).2 = 1 := by
        by_contra hj
        apply hij
        simp [hi1, hj]
      have hk1 : (f k).2 = 1 := by
        by_contra hk
        apply hik
        simp [hi1, hk]
      exact hf (shore21_cross_unique G hi2 hj1 hk1
        ((hadj i j).1 hadjij) ((hadj i k).1 hadjik))

lemma copy_inside_shore {m n : ℕ} {H : Graph m} {G : Graph n}
    {f : Fin m → M3Vert n} (hf : Function.Injective f)
    (hadj : ∀ i j, Adj H i j ↔ m3Adj G (f i) (f j) = true)
    (s : Fin 3) (hs : ∀ i, (f i).2 = s) :
    Induces H G (fun i => (f i).1) := by
  constructor
  · intro i j hij
    apply hf
    exact Prod.ext hij ((hs i).trans (hs j).symm)
  · intro i j
    have := hadj i j
    simpa [Adj, m3Adj, hs i, hs j] using this

/-- Kai Theorem 3. -/
theorem m3_hfree_iff {m n : ℕ} (H : Graph m) (G : Graph n)
    (hfree : MatchingCutFree H) :
    (∀ f : Fin m → M3Vert n,
        ¬ (Function.Injective f ∧ ∀ i j, Adj H i j ↔ m3Adj G (f i) (f j) = true))
      ↔ HFree H G := by
  constructor
  · intro hM f hf
    apply hM (fun i => embed0 (f i))
    refine ⟨embed0_injective.comp hf.1, ?_⟩
    intro i j
    simpa [Adj, embed0_adj] using hf.2 i j
  · intro hG f hf
    by_cases h0 : ∃ i, (f i).2 = 0
    · by_cases hrest : ∃ i, (f i).2 ≠ 0
      · exact hfree _ (shore0_cut_of_mixed hf.1 hf.2 h0 hrest)
      · have hs : ∀ i, (f i).2 = 0 := by
          intro i
          by_contra hne
          exact hrest ⟨i, hne⟩
        exact hG _ (copy_inside_shore hf.1 hf.2 0 hs)
    · have hno0 : ∀ i, (f i).2 ≠ 0 := fun i hi => h0 ⟨i, hi⟩
      by_cases h1 : ∃ i, (f i).2 = 1
      · by_cases h2 : ∃ i, (f i).2 = 2
        · exact hfree _ (shore1_cut_of_mixed hf.1 hf.2 hno0 h1 h2)
        · have hs : ∀ i, (f i).2 = 1 := by
            intro i
            rcases shore_ne_zero_cases (hno0 i) with h | h
            · exact h
            · exact (h2 ⟨i, h⟩).elim
          exact hG _ (copy_inside_shore hf.1 hf.2 1 hs)
      · have hs : ∀ i, (f i).2 = 2 := by
          intro i
          rcases shore_ne_zero_cases (hno0 i) with h | h
          · exact (h1 ⟨i, h⟩).elim
          · exact h
        exact hG _ (copy_inside_shore hf.1 hf.2 2 hs)

end GrokEH2.KaiMatchingCut
