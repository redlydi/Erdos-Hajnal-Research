/-
Kai Theorem 1: universal three-shore price forcing on the transported triple LP.

The finite-sum argument uses the actual Astra R40 (40.2) unary and incident
pair ceilings. Under those ceilings each shore price sum is at most the cut
cost `h`, and the max-price sum is also at most `h`. The paper's constant `2`
is a weaker corollary.

The two-shore witness printed in the Round 1 note achieves ratio `2` only
because its edge laws violate the (40.2) pair ceiling. That violation is
checked here, together with an admissible witness that achieves ratio `1`.
-/
import Mathlib.Algebra.BigOperators.Field
import Mathlib.Algebra.BigOperators.Group.Finset.Basic
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Data.Fin.Basic
import Mathlib.Data.Rat.Lemmas
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Ring

open Finset
open scoped BigOperators

namespace GrokEH2.KaiPriceForcing

variable {nA nZ nX : ℕ}

/-- Maximum of three shore prices. -/
def max3 (ua uz ux : ℚ) : ℚ := max ua (max uz ux)

lemma max3_ge_left (ua uz ux : ℚ) : ua ≤ max3 ua uz ux := le_max_left _ _

lemma max3_ge_mid (ua uz ux : ℚ) : uz ≤ max3 ua uz ux :=
  le_trans (le_max_left uz ux) (le_max_right ua _)

lemma max3_ge_right (ua uz ux : ℚ) : ux ≤ max3 ua uz ux :=
  le_trans (le_max_right uz ux) (le_max_right ua _)

lemma max3_le_one {ua uz ux : ℚ} (ha : ua ≤ 1) (hz : uz ≤ 1) (hx : ux ≤ 1) :
    max3 ua uz ux ≤ 1 :=
  max_le ha (max_le hz hx)

/-- Surviving triples outside `E` satisfy `max3 * uz ≤ max(ua,uz) * max(uz,ux)`. -/
lemma max3_mul_mid_le {ua uz ux : ℚ} (huz : 0 ≤ uz) :
    max3 ua uz ux * uz ≤ max ua uz * max uz ux := by
  rcases le_total ua uz with haz | hza
  · rcases le_total uz ux with hzx | hxz
    · have h3 : max3 ua uz ux = ux := by
        simp [max3, max_eq_right hzx, max_eq_right (haz.trans hzx)]
      simp [h3, max_eq_right haz, max_eq_right hzx, mul_comm]
    · have h3 : max3 ua uz ux = uz := by
        simp [max3, max_eq_left hxz, max_eq_right haz]
      simp [h3, max_eq_right haz, max_eq_left hxz]
  · rcases le_total ua ux with hax | hxa
    · have huzx : uz ≤ ux := hza.trans hax
      have h3 : max3 ua uz ux = ux := by
        simp [max3, max_eq_right huzx, max_eq_right hax]
      have hmul : uz * ux ≤ ua * ux :=
        mul_le_mul_of_nonneg_right hza (huz.trans huzx)
      rw [h3, max_eq_left hza, max_eq_right huzx, mul_comm ux uz]
      exact hmul
    · have h3 : max3 ua uz ux = ua :=
        max_eq_left (max_le hza hxa)
      have hmul : ua * uz ≤ ua * max uz ux :=
        mul_le_mul_of_nonneg_left (le_max_left uz ux) (huz.trans hza)
      simpa [h3, max_eq_left hza] using hmul

/-- Induced two-edge law `J(a,z,x) = P(a,z) Q(z,x) / ρ_z`. -/
def inducedJ (P : Fin nA → Fin nZ → ℚ) (Q : Fin nZ → Fin nX → ℚ)
    (ρ : Fin nZ → ℚ) (a : Fin nA) (z : Fin nZ) (x : Fin nX) : ℚ :=
  if ρ z = 0 then 0 else P a z * Q z x / ρ z

lemma inducedJ_nonneg
    {P : Fin nA → Fin nZ → ℚ} {Q : Fin nZ → Fin nX → ℚ} {ρ : Fin nZ → ℚ}
    (hP : ∀ a z, 0 ≤ P a z) (hQ : ∀ z x, 0 ≤ Q z x) (hρ : ∀ z, 0 ≤ ρ z)
    (a : Fin nA) (z : Fin nZ) (x : Fin nX) :
    0 ≤ inducedJ P Q ρ a z x := by
  unfold inducedJ
  split_ifs with hz
  · exact le_rfl
  · exact div_nonneg (mul_nonneg (hP a z) (hQ z x)) (hρ z)

/-- Unary and pair ceilings of (40.2) for the first native law. -/
structure FirstLaw (nA nZ : ℕ) where
  τ : Fin nA → ℚ
  ρ : Fin nZ → ℚ
  ua : Fin nA → ℚ
  uz : Fin nZ → ℚ
  P : Fin nA → Fin nZ → ℚ
  τ_nonneg : ∀ a, 0 ≤ τ a
  ρ_nonneg : ∀ z, 0 ≤ ρ z
  ua_pos : ∀ a, 0 < ua a
  uz_pos : ∀ z, 0 < uz z
  ua_le_one : ∀ a, ua a ≤ 1
  uz_le_one : ∀ z, uz z ≤ 1
  P_nonneg : ∀ a z, 0 ≤ P a z
  P_unary_A : ∀ a, ∑ z, P a z ≤ τ a
  P_unary_Z : ∀ z, ∑ a, P a z ≤ ρ z
  P_pair : ∀ a z, P a z * max (ua a) (uz z) ≤ τ a * ρ z

/-- Unary and pair ceilings of (40.2) for the last native law. -/
structure LastLaw (nZ nX : ℕ) where
  ρ : Fin nZ → ℚ
  ν : Fin nX → ℚ
  uz : Fin nZ → ℚ
  ux : Fin nX → ℚ
  Q : Fin nZ → Fin nX → ℚ
  ρ_nonneg : ∀ z, 0 ≤ ρ z
  ν_nonneg : ∀ x, 0 ≤ ν x
  uz_pos : ∀ z, 0 < uz z
  ux_pos : ∀ x, 0 < ux x
  uz_le_one : ∀ z, uz z ≤ 1
  ux_le_one : ∀ x, ux x ≤ 1
  Q_nonneg : ∀ z x, 0 ≤ Q z x
  Q_unary_Z : ∀ z, ∑ x, Q z x ≤ ρ z
  Q_unary_X : ∀ x, ∑ z, Q z x ≤ ν x
  Q_pair : ∀ z x, Q z x * max (uz z) (ux x) ≤ ρ z * ν x

lemma last_zero_of_rho_zero (L : LastLaw nZ nX) {z : Fin nZ} (hz : L.ρ z = 0) (x : Fin nX) :
    L.Q z x = 0 := by
  have hsum : ∑ x, L.Q z x ≤ 0 := by simpa [hz] using L.Q_unary_Z z
  have hx : L.Q z x ≤ ∑ x, L.Q z x :=
    single_le_sum (fun i _ => L.Q_nonneg z i) (mem_univ x)
  exact le_antisymm (hx.trans hsum) (L.Q_nonneg z x)

lemma first_zero_of_rho_zero (L : FirstLaw nA nZ) {z : Fin nZ} (hz : L.ρ z = 0) (a : Fin nA) :
    L.P a z = 0 := by
  have hsum : ∑ a, L.P a z ≤ 0 := by simpa [hz] using L.P_unary_Z z
  have ha : L.P a z ≤ ∑ a, L.P a z :=
    single_le_sum (fun i _ => L.P_nonneg i z) (mem_univ a)
  exact le_antisymm (ha.trans hsum) (L.P_nonneg a z)

lemma sum_inducedJ_x
    (F : FirstLaw nA nZ) (G : LastLaw nZ nX)
    (a : Fin nA) (z : Fin nZ) (hz : F.ρ z ≠ 0) :
    ∑ x, inducedJ F.P G.Q F.ρ a z x = F.P a z * (∑ x, G.Q z x) / F.ρ z := by
  simp only [inducedJ, hz, ↓reduceIte]
  rw [← sum_div, ← mul_sum]

lemma sum_inducedJ_a
    (F : FirstLaw nA nZ) (G : LastLaw nZ nX)
    (z : Fin nZ) (x : Fin nX) (hz : F.ρ z ≠ 0) :
    ∑ a, inducedJ F.P G.Q F.ρ a z x = (∑ a, F.P a z) * G.Q z x / F.ρ z := by
  simp only [inducedJ, hz, ↓reduceIte]
  rw [← sum_div, ← sum_mul]

/-- `J` inherits the marker unary ceiling. -/
lemma inducedJ_unary_A
    (F : FirstLaw nA nZ) (G : LastLaw nZ nX) (hρ : F.ρ = G.ρ) (a : Fin nA) :
    ∑ z, ∑ x, inducedJ F.P G.Q F.ρ a z x ≤ F.τ a := by
  have hinner : ∀ z, ∑ x, inducedJ F.P G.Q F.ρ a z x ≤ F.P a z := by
    intro z
    by_cases hz : F.ρ z = 0
    · simp [inducedJ, hz, first_zero_of_rho_zero F hz a]
    · have hρpos : 0 < F.ρ z := lt_of_le_of_ne (F.ρ_nonneg z) (Ne.symm hz)
      have hGρ : G.ρ z = F.ρ z := (congrFun hρ z).symm
      have hQ : ∑ x, G.Q z x ≤ F.ρ z := by simpa [hGρ] using G.Q_unary_Z z
      rw [sum_inducedJ_x F G a z hz]
      have hmul : F.P a z * (∑ x, G.Q z x) ≤ F.P a z * F.ρ z :=
        mul_le_mul_of_nonneg_left hQ (F.P_nonneg a z)
      have := div_le_div_of_nonneg_right hmul hρpos.le
      simpa [mul_div_cancel_right₀ _ hz] using this
  exact (sum_le_sum fun z _ => hinner z).trans (F.P_unary_A a)

lemma inducedJ_unary_X
    (F : FirstLaw nA nZ) (G : LastLaw nZ nX) (hρ : F.ρ = G.ρ) (x : Fin nX) :
    ∑ a, ∑ z, inducedJ F.P G.Q F.ρ a z x ≤ G.ν x := by
  have hinner : ∀ z, ∑ a, inducedJ F.P G.Q F.ρ a z x ≤ G.Q z x := by
    intro z
    by_cases hz : F.ρ z = 0
    · have hG : G.ρ z = 0 := by simpa [← congrFun hρ z] using hz
      simp [inducedJ, hz, last_zero_of_rho_zero G hG x]
    · have hρpos : 0 < F.ρ z := lt_of_le_of_ne (F.ρ_nonneg z) (Ne.symm hz)
      rw [sum_inducedJ_a F G z x hz]
      have hmul : (∑ a, F.P a z) * G.Q z x ≤ F.ρ z * G.Q z x :=
        mul_le_mul_of_nonneg_right (F.P_unary_Z z) (G.Q_nonneg z x)
      have hdiv := div_le_div_of_nonneg_right hmul hρpos.le
      have hcancel : F.ρ z * G.Q z x / F.ρ z = G.Q z x := by
        field_simp [hz]
      exact hdiv.trans_eq hcancel
  have hswap :
      ∑ a, ∑ z, inducedJ F.P G.Q F.ρ a z x =
        ∑ z, ∑ a, inducedJ F.P G.Q F.ρ a z x :=
    sum_comm
  exact (hswap ▸ sum_le_sum fun z _ => hinner z).trans (G.Q_unary_X x)

lemma inducedJ_unary_Z
    (F : FirstLaw nA nZ) (G : LastLaw nZ nX) (hρ : F.ρ = G.ρ) (z : Fin nZ) :
    ∑ a, ∑ x, inducedJ F.P G.Q F.ρ a z x ≤ F.ρ z := by
  by_cases hz : F.ρ z = 0
  · simp [inducedJ, hz]
  · have hρpos : 0 < F.ρ z := lt_of_le_of_ne (F.ρ_nonneg z) (Ne.symm hz)
    have hGρ : G.ρ z = F.ρ z := (congrFun hρ z).symm
    have hsum :
        ∑ a, ∑ x, inducedJ F.P G.Q F.ρ a z x =
          (∑ a, F.P a z) * (∑ x, G.Q z x) / F.ρ z := by
      simp only [inducedJ, hz, ↓reduceIte]
      simp_rw [← sum_div, ← mul_sum, ← sum_mul]
    rw [hsum]
    have hQ : ∑ x, G.Q z x ≤ F.ρ z := by simpa [hGρ] using G.Q_unary_Z z
    have hmul :
        (∑ a, F.P a z) * (∑ x, G.Q z x) ≤ F.ρ z * F.ρ z :=
      mul_le_mul (F.P_unary_Z z) hQ (sum_nonneg fun x _ => G.Q_nonneg z x) (F.ρ_nonneg z)
    have := div_le_div_of_nonneg_right hmul hρpos.le
    simpa [mul_div_cancel_left₀ _ hz] using this

/-- Per-pair max-price bound: `∑_z J(a,z,x) max3 ≤ τ_a ν_x`. -/
lemma pair_max_sum_le
    (F : FirstLaw nA nZ) (G : LastLaw nZ nX) (hρ : F.ρ = G.ρ) (huz : F.uz = G.uz)
    (a : Fin nA) (x : Fin nX) :
    ∑ z, inducedJ F.P G.Q F.ρ a z x * max3 (F.ua a) (F.uz z) (G.ux x)
      ≤ F.τ a * G.ν x := by
  rcases le_total (F.ua a) (G.ux x) with hax | hxa
  · have hterm : ∀ z,
        inducedJ F.P G.Q F.ρ a z x * max3 (F.ua a) (F.uz z) (G.ux x)
          ≤ F.P a z * G.ν x := by
      intro z
      by_cases hz : F.ρ z = 0
      · simp [inducedJ, hz, mul_nonneg (F.P_nonneg a z) (G.ν_nonneg x)]
      · have hρpos : 0 < F.ρ z := lt_of_le_of_ne (F.ρ_nonneg z) (Ne.symm hz)
        have hmax : max3 (F.ua a) (F.uz z) (G.ux x) = max (F.uz z) (G.ux x) :=
          max_eq_right (hax.trans (le_max_right _ _))
        have hGρ : G.ρ z = F.ρ z := (congrFun hρ z).symm
        have huz' : G.uz z = F.uz z := (congrFun huz z).symm
        have hcap : G.Q z x * max (F.uz z) (G.ux x) ≤ F.ρ z * G.ν x := by
          simpa [huz', hGρ] using G.Q_pair z x
        have hdiv : G.Q z x * max (F.uz z) (G.ux x) / F.ρ z ≤ G.ν x :=
          (div_le_iff₀ hρpos).2 (by
            simpa [mul_comm, mul_left_comm, mul_assoc] using hcap)
        have hJ : inducedJ F.P G.Q F.ρ a z x = F.P a z * G.Q z x / F.ρ z := by
          simp [inducedJ, hz]
        rw [hJ, hmax]
        calc
          F.P a z * G.Q z x / F.ρ z * max (F.uz z) (G.ux x)
              = F.P a z * (G.Q z x * max (F.uz z) (G.ux x) / F.ρ z) := by
                field_simp [hz]
          _ ≤ F.P a z * G.ν x :=
                mul_le_mul_of_nonneg_left hdiv (F.P_nonneg a z)
    calc
      ∑ z, inducedJ F.P G.Q F.ρ a z x * max3 (F.ua a) (F.uz z) (G.ux x)
          ≤ ∑ z, F.P a z * G.ν x := sum_le_sum fun z _ => hterm z
      _ = (∑ z, F.P a z) * G.ν x := by rw [sum_mul]
      _ ≤ F.τ a * G.ν x :=
        mul_le_mul_of_nonneg_right (F.P_unary_A a) (G.ν_nonneg x)
  · have hterm : ∀ z,
        inducedJ F.P G.Q F.ρ a z x * max3 (F.ua a) (F.uz z) (G.ux x)
          ≤ G.Q z x * F.τ a := by
      intro z
      by_cases hz : F.ρ z = 0
      · simp [inducedJ, hz, mul_nonneg (G.Q_nonneg z x) (F.τ_nonneg a)]
      · have hρpos : 0 < F.ρ z := lt_of_le_of_ne (F.ρ_nonneg z) (Ne.symm hz)
        have hmax : max3 (F.ua a) (F.uz z) (G.ux x) = max (F.ua a) (F.uz z) := by
          apply le_antisymm
          · exact max_le (le_max_left _ _)
              (max_le (le_max_right _ _) (hxa.trans (le_max_left _ _)))
          · exact max_le (le_max_left _ _)
              (le_trans (le_max_left _ _) (le_max_right _ _))
        have hcap : F.P a z * max (F.ua a) (F.uz z) ≤ F.τ a * F.ρ z := F.P_pair a z
        have hdiv : F.P a z * max (F.ua a) (F.uz z) / F.ρ z ≤ F.τ a :=
          (div_le_iff₀ hρpos).2 (by
            simpa [mul_comm, mul_left_comm, mul_assoc] using hcap)
        have hJ : inducedJ F.P G.Q F.ρ a z x = F.P a z * G.Q z x / F.ρ z := by
          simp [inducedJ, hz]
        rw [hJ, hmax]
        calc
          F.P a z * G.Q z x / F.ρ z * max (F.ua a) (F.uz z)
              = G.Q z x * (F.P a z * max (F.ua a) (F.uz z) / F.ρ z) := by
                field_simp [hz]
          _ ≤ G.Q z x * F.τ a :=
                mul_le_mul_of_nonneg_left hdiv (G.Q_nonneg z x)
    calc
      ∑ z, inducedJ F.P G.Q F.ρ a z x * max3 (F.ua a) (F.uz z) (G.ux x)
          ≤ ∑ z, G.Q z x * F.τ a := sum_le_sum fun z _ => hterm z
      _ = (∑ z, G.Q z x) * F.τ a := by rw [sum_mul]
      _ ≤ G.ν x * F.τ a :=
        mul_le_mul_of_nonneg_right (G.Q_unary_X x) (F.τ_nonneg a)
      _ = F.τ a * G.ν x := mul_comm _ _

/-- Per-pair bound for the marker price. -/
lemma pair_ua_sum_le
    (F : FirstLaw nA nZ) (G : LastLaw nZ nX) (hρ : F.ρ = G.ρ)
    (a : Fin nA) (x : Fin nX) :
    ∑ z, inducedJ F.P G.Q F.ρ a z x * F.ua a ≤ F.τ a * G.ν x := by
  have hle : ∀ z,
      inducedJ F.P G.Q F.ρ a z x * F.ua a ≤
        inducedJ F.P G.Q F.ρ a z x * max3 (F.ua a) (F.uz z) (G.ux x) :=
    fun z =>
      mul_le_mul_of_nonneg_left (max3_ge_left _ _ _)
        (inducedJ_nonneg F.P_nonneg G.Q_nonneg F.ρ_nonneg a z x)
  -- The max bound needs `F.uz = G.uz`. Use a direct argument instead.
  rcases le_total (F.ua a) (G.ux x) with hax | hxa
  · have hterm : ∀ z, inducedJ F.P G.Q F.ρ a z x * F.ua a ≤ F.P a z * G.ν x := by
      intro z
      by_cases hz : F.ρ z = 0
      · simp [inducedJ, hz, mul_nonneg (F.P_nonneg a z) (G.ν_nonneg x)]
      · have hρpos : 0 < F.ρ z := lt_of_le_of_ne (F.ρ_nonneg z) (Ne.symm hz)
        have hle' : F.ua a ≤ max (G.uz z) (G.ux x) := hax.trans (le_max_right _ _)
        have hGρ : G.ρ z = F.ρ z := (congrFun hρ z).symm
        have hcap : G.Q z x * F.ua a ≤ F.ρ z * G.ν x :=
          (mul_le_mul_of_nonneg_left hle' (G.Q_nonneg z x)).trans
            (by simpa [hGρ] using G.Q_pair z x)
        have hdiv : G.Q z x * F.ua a / F.ρ z ≤ G.ν x :=
          (div_le_iff₀ hρpos).2 (by
            simpa [mul_comm, mul_left_comm, mul_assoc] using hcap)
        have hJ : inducedJ F.P G.Q F.ρ a z x = F.P a z * G.Q z x / F.ρ z := by
          simp [inducedJ, hz]
        rw [hJ]
        calc
          F.P a z * G.Q z x / F.ρ z * F.ua a
              = F.P a z * (G.Q z x * F.ua a / F.ρ z) := by field_simp [hz]
          _ ≤ F.P a z * G.ν x :=
                mul_le_mul_of_nonneg_left hdiv (F.P_nonneg a z)
    calc
      ∑ z, inducedJ F.P G.Q F.ρ a z x * F.ua a
          ≤ ∑ z, F.P a z * G.ν x := sum_le_sum fun z _ => hterm z
      _ = (∑ z, F.P a z) * G.ν x := by rw [sum_mul]
      _ ≤ F.τ a * G.ν x :=
        mul_le_mul_of_nonneg_right (F.P_unary_A a) (G.ν_nonneg x)
  · have hterm : ∀ z, inducedJ F.P G.Q F.ρ a z x * F.ua a ≤ G.Q z x * F.τ a := by
      intro z
      by_cases hz : F.ρ z = 0
      · simp [inducedJ, hz, mul_nonneg (G.Q_nonneg z x) (F.τ_nonneg a)]
      · have hρpos : 0 < F.ρ z := lt_of_le_of_ne (F.ρ_nonneg z) (Ne.symm hz)
        have hle' : F.ua a ≤ max (F.ua a) (F.uz z) := le_max_left _ _
        have hcap : F.P a z * F.ua a ≤ F.τ a * F.ρ z :=
          (mul_le_mul_of_nonneg_left hle' (F.P_nonneg a z)).trans (F.P_pair a z)
        have hdiv : F.P a z * F.ua a / F.ρ z ≤ F.τ a :=
          (div_le_iff₀ hρpos).2 (by
            simpa [mul_comm, mul_left_comm, mul_assoc] using hcap)
        have hJ : inducedJ F.P G.Q F.ρ a z x = F.P a z * G.Q z x / F.ρ z := by
          simp [inducedJ, hz]
        rw [hJ]
        calc
          F.P a z * G.Q z x / F.ρ z * F.ua a
              = G.Q z x * (F.P a z * F.ua a / F.ρ z) := by field_simp [hz]
          _ ≤ G.Q z x * F.τ a :=
                mul_le_mul_of_nonneg_left hdiv (G.Q_nonneg z x)
    calc
      ∑ z, inducedJ F.P G.Q F.ρ a z x * F.ua a
          ≤ ∑ z, G.Q z x * F.τ a := sum_le_sum fun z _ => hterm z
      _ = (∑ z, G.Q z x) * F.τ a := by rw [sum_mul]
      _ ≤ G.ν x * F.τ a :=
        mul_le_mul_of_nonneg_right (G.Q_unary_X x) (F.τ_nonneg a)
      _ = F.τ a * G.ν x := mul_comm _ _

/-- Per-pair bound for the apex price. -/
lemma pair_ux_sum_le
    (F : FirstLaw nA nZ) (G : LastLaw nZ nX) (hρ : F.ρ = G.ρ)
    (a : Fin nA) (x : Fin nX) :
    ∑ z, inducedJ F.P G.Q F.ρ a z x * G.ux x ≤ F.τ a * G.ν x := by
  rcases le_total (G.ux x) (F.ua a) with hxa | hax
  · have hterm : ∀ z, inducedJ F.P G.Q F.ρ a z x * G.ux x ≤ G.Q z x * F.τ a := by
      intro z
      by_cases hz : F.ρ z = 0
      · simp [inducedJ, hz, mul_nonneg (G.Q_nonneg z x) (F.τ_nonneg a)]
      · have hρpos : 0 < F.ρ z := lt_of_le_of_ne (F.ρ_nonneg z) (Ne.symm hz)
        have hle' : G.ux x ≤ max (F.ua a) (F.uz z) := hxa.trans (le_max_left _ _)
        have hcap : F.P a z * G.ux x ≤ F.τ a * F.ρ z :=
          (mul_le_mul_of_nonneg_left hle' (F.P_nonneg a z)).trans (F.P_pair a z)
        have hdiv : F.P a z * G.ux x / F.ρ z ≤ F.τ a :=
          (div_le_iff₀ hρpos).2 (by
            simpa [mul_comm, mul_left_comm, mul_assoc] using hcap)
        have hJ : inducedJ F.P G.Q F.ρ a z x = F.P a z * G.Q z x / F.ρ z := by
          simp [inducedJ, hz]
        rw [hJ]
        calc
          F.P a z * G.Q z x / F.ρ z * G.ux x
              = G.Q z x * (F.P a z * G.ux x / F.ρ z) := by field_simp [hz]
          _ ≤ G.Q z x * F.τ a :=
                mul_le_mul_of_nonneg_left hdiv (G.Q_nonneg z x)
    calc
      ∑ z, inducedJ F.P G.Q F.ρ a z x * G.ux x
          ≤ ∑ z, G.Q z x * F.τ a := sum_le_sum fun z _ => hterm z
      _ = (∑ z, G.Q z x) * F.τ a := by rw [sum_mul]
      _ ≤ G.ν x * F.τ a :=
        mul_le_mul_of_nonneg_right (G.Q_unary_X x) (F.τ_nonneg a)
      _ = F.τ a * G.ν x := mul_comm _ _
  · have hterm : ∀ z, inducedJ F.P G.Q F.ρ a z x * G.ux x ≤ F.P a z * G.ν x := by
      intro z
      by_cases hz : F.ρ z = 0
      · simp [inducedJ, hz, mul_nonneg (F.P_nonneg a z) (G.ν_nonneg x)]
      · have hρpos : 0 < F.ρ z := lt_of_le_of_ne (F.ρ_nonneg z) (Ne.symm hz)
        have hle' : G.ux x ≤ max (G.uz z) (G.ux x) := le_max_right _ _
        have hGρ : G.ρ z = F.ρ z := (congrFun hρ z).symm
        have hcap : G.Q z x * G.ux x ≤ F.ρ z * G.ν x :=
          (mul_le_mul_of_nonneg_left hle' (G.Q_nonneg z x)).trans
            (by simpa [hGρ] using G.Q_pair z x)
        have hdiv : G.Q z x * G.ux x / F.ρ z ≤ G.ν x :=
          (div_le_iff₀ hρpos).2 (by
            simpa [mul_comm, mul_left_comm, mul_assoc] using hcap)
        have hJ : inducedJ F.P G.Q F.ρ a z x = F.P a z * G.Q z x / F.ρ z := by
          simp [inducedJ, hz]
        rw [hJ]
        calc
          F.P a z * G.Q z x / F.ρ z * G.ux x
              = F.P a z * (G.Q z x * G.ux x / F.ρ z) := by field_simp [hz]
          _ ≤ F.P a z * G.ν x :=
                mul_le_mul_of_nonneg_left hdiv (F.P_nonneg a z)
    calc
      ∑ z, inducedJ F.P G.Q F.ρ a z x * G.ux x
          ≤ ∑ z, F.P a z * G.ν x := sum_le_sum fun z _ => hterm z
      _ = (∑ z, F.P a z) * G.ν x := by rw [sum_mul]
      _ ≤ F.τ a * G.ν x :=
        mul_le_mul_of_nonneg_right (F.P_unary_A a) (G.ν_nonneg x)

/-- Per-pair bound for the donor price. -/
lemma pair_uz_sum_le
    (F : FirstLaw nA nZ) (G : LastLaw nZ nX) (hρ : F.ρ = G.ρ) (huz : F.uz = G.uz)
    (a : Fin nA) (x : Fin nX) :
    ∑ z, inducedJ F.P G.Q F.ρ a z x * F.uz z ≤ F.τ a * G.ν x := by
  have hle : ∀ z,
      inducedJ F.P G.Q F.ρ a z x * F.uz z ≤
        inducedJ F.P G.Q F.ρ a z x * max3 (F.ua a) (F.uz z) (G.ux x) :=
    fun z =>
      mul_le_mul_of_nonneg_left (max3_ge_mid _ _ _)
        (inducedJ_nonneg F.P_nonneg G.Q_nonneg F.ρ_nonneg a z x)
  exact (sum_le_sum fun z _ => hle z).trans (pair_max_sum_le F G hρ huz a x)

end GrokEH2.KaiPriceForcing
