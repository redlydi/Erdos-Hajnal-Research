/-
Global form of Kai Theorem 1 on a transported cut of cost `h`.
-/
import GrokEH2.KaiPriceForcing
import Mathlib.Tactic.GCongr

open Finset
open scoped BigOperators

namespace GrokEH2.KaiPriceForcing

variable {nA nZ nX : ℕ}

/-- A transported cut `(A₀, Z₀, X₀, P_del, Q_del, E)`. -/
structure Cut (nA nZ nX : ℕ) where
  A0 : Fin nA → Bool
  Z0 : Fin nZ → Bool
  X0 : Fin nX → Bool
  Pdel : Fin nA → Fin nZ → Bool
  Qdel : Fin nZ → Fin nX → Bool
  E : Fin nA → Fin nX → Bool

def deleted (C : Cut nA nZ nX) (a : Fin nA) (z : Fin nZ) (x : Fin nX) : Bool :=
  C.A0 a || C.Z0 z || C.X0 x || C.Pdel a z || C.Qdel z x

def survivesAZ (C : Cut nA nZ nX) (a : Fin nA) (z : Fin nZ) : Bool :=
  !(C.A0 a) && !(C.Z0 z) && !(C.Pdel a z)

def survivesZX (C : Cut nA nZ nX) (z : Fin nZ) (x : Fin nX) : Bool :=
  !(C.Z0 z) && !(C.X0 x) && !(C.Qdel z x)

/-- Cut data attached to a pair of native laws. -/
structure CutData (nA nZ nX : ℕ) where
  F : FirstLaw nA nZ
  G : LastLaw nZ nX
  rho_eq : F.ρ = G.ρ
  uz_eq : F.uz = G.uz
  C : Cut nA nZ nX

def pairCapAZ (D : CutData nA nZ nX) (a : Fin nA) (z : Fin nZ) : ℚ :=
  D.F.τ a * D.F.ρ z / max (D.F.ua a) (D.F.uz z)

def pairCapZX (D : CutData nA nZ nX) (z : Fin nZ) (x : Fin nX) : ℚ :=
  D.G.ρ z * D.G.ν x / max (D.G.uz z) (D.G.ux x)

def D0 (D : CutData nA nZ nX) : ℚ :=
  (∑ a, if D.C.A0 a then D.F.τ a else 0) +
  (∑ z, if D.C.Z0 z then D.F.ρ z else 0) +
  (∑ x, if D.C.X0 x then D.G.ν x else 0) +
  (∑ a, ∑ z, if D.C.Pdel a z then pairCapAZ D a z else 0) +
  (∑ z, ∑ x, if D.C.Qdel z x then pairCapZX D z x else 0)

def Rz (D : CutData nA nZ nX) (z : Fin nZ) : ℚ :=
  if D.C.Z0 z then 0 else
    (∑ a, ∑ x,
      if survivesAZ D.C a z && survivesZX D.C z x && !(D.C.E a x)
      then D.F.τ a * D.G.ν x else 0) / D.F.uz z

def cutCost (D : CutData nA nZ nX) : ℚ :=
  D0 D +
  (∑ a, ∑ x, if D.C.E a x then D.F.τ a * D.G.ν x else 0) +
  (∑ z, D.F.ρ z * Rz D z)

def J (D : CutData nA nZ nX) : Fin nA → Fin nZ → Fin nX → ℚ :=
  inducedJ D.F.P D.G.Q D.F.ρ

lemma J_nonneg (D : CutData nA nZ nX) (a : Fin nA) (z : Fin nZ) (x : Fin nX) :
    0 ≤ J D a z x :=
  inducedJ_nonneg D.F.P_nonneg D.G.Q_nonneg D.F.ρ_nonneg a z x

lemma max_pos_left (D : CutData nA nZ nX) (a : Fin nA) (z : Fin nZ) :
    0 < max (D.F.ua a) (D.F.uz z) :=
  lt_of_lt_of_le (D.F.ua_pos a) (le_max_left _ _)

lemma max_pos_right (D : CutData nA nZ nX) (z : Fin nZ) (x : Fin nX) :
    0 < max (D.G.uz z) (D.G.ux x) :=
  lt_of_lt_of_le (D.G.uz_pos z) (le_max_left _ _)

lemma P_le_pairCap (D : CutData nA nZ nX) (a : Fin nA) (z : Fin nZ) :
    D.F.P a z ≤ pairCapAZ D a z := by
  have hpos := max_pos_left D a z
  exact (le_div_iff₀ hpos).2 (D.F.P_pair a z)

lemma Q_le_pairCap (D : CutData nA nZ nX) (z : Fin nZ) (x : Fin nX) :
    D.G.Q z x ≤ pairCapZX D z x := by
  have hpos := max_pos_right D z x
  exact (le_div_iff₀ hpos).2 (D.G.Q_pair z x)

lemma sum_J_A0 (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, (if D.C.A0 a then J D a z x else 0) ≤
      ∑ a, if D.C.A0 a then D.F.τ a else 0 := by
  refine sum_le_sum ?_
  intro a _
  by_cases ha : D.C.A0 a
  · simp [ha]
    exact inducedJ_unary_A D.F D.G D.rho_eq a
  · simp [ha]

lemma sum_J_Z0 (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, (if D.C.Z0 z then J D a z x else 0) ≤
      ∑ z, if D.C.Z0 z then D.F.ρ z else 0 := by
  have hswap :
      ∑ a, ∑ z, ∑ x, (if D.C.Z0 z then J D a z x else 0) =
        ∑ z, ∑ a, ∑ x, (if D.C.Z0 z then J D a z x else 0) :=
    sum_comm
  rw [hswap]
  refine sum_le_sum ?_
  intro z _
  by_cases hz : D.C.Z0 z
  · simp [hz]
    exact inducedJ_unary_Z D.F D.G D.rho_eq z
  · simp [hz]

lemma sum_J_X0 (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, (if D.C.X0 x then J D a z x else 0) ≤
      ∑ x, if D.C.X0 x then D.G.ν x else 0 := by
  have hswap :
      ∑ a, ∑ z, ∑ x, (if D.C.X0 x then J D a z x else 0) =
        ∑ x, ∑ a, ∑ z, (if D.C.X0 x then J D a z x else 0) := by
    calc
      ∑ a, ∑ z, ∑ x, (if D.C.X0 x then J D a z x else 0)
          = ∑ a, ∑ x, ∑ z, (if D.C.X0 x then J D a z x else 0) := by
            refine sum_congr rfl ?_
            intro a _; exact sum_comm
      _ = ∑ x, ∑ a, ∑ z, (if D.C.X0 x then J D a z x else 0) := sum_comm
  rw [hswap]
  refine sum_le_sum ?_
  intro x _
  by_cases hx : D.C.X0 x
  · simp [hx]
    exact inducedJ_unary_X D.F D.G D.rho_eq x
  · simp [hx]

lemma sum_J_of_pair_AZ (D : CutData nA nZ nX) (a : Fin nA) (z : Fin nZ) :
    ∑ x, J D a z x ≤ D.F.P a z := by
  by_cases hz : D.F.ρ z = 0
  · simp [J, inducedJ, hz, first_zero_of_rho_zero D.F hz a]
  · have hρpos : 0 < D.F.ρ z := lt_of_le_of_ne (D.F.ρ_nonneg z) (Ne.symm hz)
    have hGρ : D.G.ρ z = D.F.ρ z := (congrFun D.rho_eq z).symm
    have hQ : ∑ x, D.G.Q z x ≤ D.F.ρ z := by simpa [hGρ] using D.G.Q_unary_Z z
    change ∑ x, inducedJ D.F.P D.G.Q D.F.ρ a z x ≤ D.F.P a z
    rw [sum_inducedJ_x D.F D.G a z hz]
    have hmul : D.F.P a z * (∑ x, D.G.Q z x) ≤ D.F.P a z * D.F.ρ z :=
      mul_le_mul_of_nonneg_left hQ (D.F.P_nonneg a z)
    have := div_le_div_of_nonneg_right hmul hρpos.le
    simpa [mul_div_cancel_right₀ _ hz] using this

lemma sum_J_Pdel (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, (if D.C.Pdel a z then J D a z x else 0) ≤
      ∑ a, ∑ z, if D.C.Pdel a z then pairCapAZ D a z else 0 := by
  refine sum_le_sum ?_
  intro a _
  refine sum_le_sum ?_
  intro z _
  by_cases hp : D.C.Pdel a z
  · simp [hp]
    exact (sum_J_of_pair_AZ D a z).trans (P_le_pairCap D a z)
  · simp [hp]

lemma sum_J_of_pair_ZX (D : CutData nA nZ nX) (z : Fin nZ) (x : Fin nX) :
    ∑ a, J D a z x ≤ D.G.Q z x := by
  by_cases hz : D.F.ρ z = 0
  · have hG : D.G.ρ z = 0 := by simpa [← congrFun D.rho_eq z] using hz
    simp [J, inducedJ, hz, last_zero_of_rho_zero D.G hG x]
  · have hρpos : 0 < D.F.ρ z := lt_of_le_of_ne (D.F.ρ_nonneg z) (Ne.symm hz)
    change ∑ a, inducedJ D.F.P D.G.Q D.F.ρ a z x ≤ D.G.Q z x
    rw [sum_inducedJ_a D.F D.G z x hz]
    have hmul : (∑ a, D.F.P a z) * D.G.Q z x ≤ D.F.ρ z * D.G.Q z x :=
      mul_le_mul_of_nonneg_right (D.F.P_unary_Z z) (D.G.Q_nonneg z x)
    have hdiv := div_le_div_of_nonneg_right hmul hρpos.le
    have hcancel : D.F.ρ z * D.G.Q z x / D.F.ρ z = D.G.Q z x := by
      field_simp [hz]
    exact hdiv.trans_eq hcancel

lemma sum_J_Qdel (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, (if D.C.Qdel z x then J D a z x else 0) ≤
      ∑ z, ∑ x, if D.C.Qdel z x then pairCapZX D z x else 0 := by
  have hswap :
      ∑ a, ∑ z, ∑ x, (if D.C.Qdel z x then J D a z x else 0) =
        ∑ z, ∑ x, ∑ a, (if D.C.Qdel z x then J D a z x else 0) := by
    calc
      ∑ a, ∑ z, ∑ x, (if D.C.Qdel z x then J D a z x else 0)
          = ∑ z, ∑ a, ∑ x, (if D.C.Qdel z x then J D a z x else 0) := sum_comm
      _ = ∑ z, ∑ x, ∑ a, (if D.C.Qdel z x then J D a z x else 0) := by
            refine sum_congr rfl ?_
            intro z _; exact sum_comm
  rw [hswap]
  refine sum_le_sum ?_
  intro z _
  refine sum_le_sum ?_
  intro x _
  by_cases hq : D.C.Qdel z x
  · simp [hq]
    exact (sum_J_of_pair_ZX D z x).trans (Q_le_pairCap D z x)
  · simp [hq]

lemma ite_J_le_sum (D : CutData nA nZ nX) (p : Bool) (a : Fin nA) (z : Fin nZ) (x : Fin nX) :
    0 ≤ (if p then J D a z x else 0) := by
  split_ifs <;> simp [J_nonneg]

lemma deleted_le_five (D : CutData nA nZ nX) (a : Fin nA) (z : Fin nZ) (x : Fin nX) :
    (if deleted D.C a z x then J D a z x else 0) ≤
      (if D.C.A0 a then J D a z x else 0) +
      (if D.C.Z0 z then J D a z x else 0) +
      (if D.C.X0 x then J D a z x else 0) +
      (if D.C.Pdel a z then J D a z x else 0) +
      (if D.C.Qdel z x then J D a z x else 0) := by
  have hJ := J_nonneg D a z x
  unfold deleted
  cases hA : D.C.A0 a <;> cases hZ : D.C.Z0 z <;> cases hX : D.C.X0 x <;>
    cases hP : D.C.Pdel a z <;> cases hQ : D.C.Qdel z x <;>
    simp_all <;> linarith

lemma deleted_mass_le_D0 (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, (if deleted D.C a z x then J D a z x else 0) ≤ D0 D := by
  have hsum :
      ∑ a, ∑ z, ∑ x, (if deleted D.C a z x then J D a z x else 0) ≤
        ∑ a, ∑ z, ∑ x,
          ((if D.C.A0 a then J D a z x else 0) +
           (if D.C.Z0 z then J D a z x else 0) +
           (if D.C.X0 x then J D a z x else 0) +
           (if D.C.Pdel a z then J D a z x else 0) +
           (if D.C.Qdel z x then J D a z x else 0)) :=
    sum_le_sum fun a _ => sum_le_sum fun z _ => sum_le_sum fun x _ => deleted_le_five D a z x
  have hdist :
      ∑ a, ∑ z, ∑ x,
          ((if D.C.A0 a then J D a z x else 0) +
           (if D.C.Z0 z then J D a z x else 0) +
           (if D.C.X0 x then J D a z x else 0) +
           (if D.C.Pdel a z then J D a z x else 0) +
           (if D.C.Qdel z x then J D a z x else 0)) =
        (∑ a, ∑ z, ∑ x, (if D.C.A0 a then J D a z x else 0)) +
        (∑ a, ∑ z, ∑ x, (if D.C.Z0 z then J D a z x else 0)) +
        (∑ a, ∑ z, ∑ x, (if D.C.X0 x then J D a z x else 0)) +
        (∑ a, ∑ z, ∑ x, (if D.C.Pdel a z then J D a z x else 0)) +
        (∑ a, ∑ z, ∑ x, (if D.C.Qdel z x then J D a z x else 0)) := by
    simp [sum_add_distrib]
  calc
    ∑ a, ∑ z, ∑ x, (if deleted D.C a z x then J D a z x else 0)
        ≤ _ := hsum
    _ = _ := hdist
    _ ≤ D0 D := by
      unfold D0
      linarith [sum_J_A0 D, sum_J_Z0 D, sum_J_X0 D, sum_J_Pdel D, sum_J_Qdel D]

lemma deleted_weight_le (D : CutData nA nZ nX)
    (w : Fin nA → Fin nZ → Fin nX → ℚ)
    (hw : ∀ a z x, w a z x ≤ 1) :
    ∑ a, ∑ z, ∑ x, (if deleted D.C a z x then J D a z x * w a z x else 0) ≤
      ∑ a, ∑ z, ∑ x, (if deleted D.C a z x then J D a z x else 0) := by
  refine sum_le_sum fun a _ => sum_le_sum fun z _ => sum_le_sum fun x _ => ?_
  by_cases hd : deleted D.C a z x
  · simp [hd]
    exact mul_le_of_le_one_right (J_nonneg D a z x) (hw a z x)
  · simp [hd]

lemma deleted_price_le_D0 (D : CutData nA nZ nX)
    (w : Fin nA → Fin nZ → Fin nX → ℚ) (hw : ∀ a z x, w a z x ≤ 1) :
    ∑ a, ∑ z, ∑ x, (if deleted D.C a z x then J D a z x * w a z x else 0) ≤ D0 D :=
  (deleted_weight_le D w hw).trans (deleted_mass_le_D0 D)

lemma surviving_pair_sum_le
    (D : CutData nA nZ nX)
    (w : Fin nA → Fin nZ → Fin nX → ℚ)
    (hw : ∀ a z x, 0 ≤ w a z x)
    (hpair : ∀ a x, ∑ z, J D a z x * w a z x ≤ D.F.τ a * D.G.ν x)
    (keepE : Bool) :
    ∑ a, ∑ z, ∑ x,
        (if !(deleted D.C a z x) && (D.C.E a x == keepE)
          then J D a z x * w a z x else 0) ≤
      ∑ a, ∑ x, if D.C.E a x == keepE then D.F.τ a * D.G.ν x else 0 := by
  have hswap :
      ∑ a, ∑ z, ∑ x,
          (if !(deleted D.C a z x) && (D.C.E a x == keepE)
            then J D a z x * w a z x else 0) =
        ∑ a, ∑ x, ∑ z,
          (if !(deleted D.C a z x) && (D.C.E a x == keepE)
            then J D a z x * w a z x else 0) := by
    refine sum_congr rfl ?_
    intro a _; exact sum_comm
  rw [hswap]
  refine sum_le_sum ?_
  intro a _
  refine sum_le_sum ?_
  intro x _
  by_cases hE : D.C.E a x == keepE
  · have hEtrue : (D.C.E a x == keepE) = true := hE
    simp [hEtrue]
    have hterm : ∀ z,
        (if deleted D.C a z x = false then J D a z x * w a z x else 0) ≤
          J D a z x * w a z x := by
      intro z
      by_cases hd : deleted D.C a z x = false
      · simp [hd]
      · simp [hd]
        exact mul_nonneg (J_nonneg D a z x) (hw a z x)
    exact (sum_le_sum fun z _ => hterm z).trans (hpair a x)
  · have hEfalse : (D.C.E a x == keepE) = false := by
      cases h : D.C.E a x == keepE <;> simp_all
    simp [hEfalse]

lemma not_deleted_survives (C : Cut nA nZ nX) (a : Fin nA) (z : Fin nZ) (x : Fin nX)
    (h : deleted C a z x = false) :
    survivesAZ C a z = true ∧ survivesZX C z x = true := by
  unfold deleted survivesAZ survivesZX at *
  cases hA : C.A0 a <;> cases hZ : C.Z0 z <;> cases hX : C.X0 x <;>
    cases hP : C.Pdel a z <;> cases hQ : C.Qdel z x <;> simp_all

lemma outside_pointwise (D : CutData nA nZ nX)
    (a : Fin nA) (z : Fin nZ) (x : Fin nX) :
    J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) ≤
      D.F.τ a * D.F.ρ z * D.G.ν x / D.F.uz z := by
  by_cases hz : D.F.ρ z = 0
  · have hJ : J D a z x = 0 := by simp [J, inducedJ, hz]
    have hR : 0 ≤ D.F.τ a * D.F.ρ z * D.G.ν x / D.F.uz z :=
      div_nonneg
        (mul_nonneg (mul_nonneg (D.F.τ_nonneg a) (D.F.ρ_nonneg z)) (D.G.ν_nonneg x))
        (le_of_lt (D.F.uz_pos z))
    simpa [hJ] using hR
  · have hρpos : 0 < D.F.ρ z := lt_of_le_of_ne (D.F.ρ_nonneg z) (Ne.symm hz)
    have hGρ : D.G.ρ z = D.F.ρ z := (congrFun D.rho_eq z).symm
    have huz' : D.G.uz z = D.F.uz z := (congrFun D.uz_eq z).symm
    have hP : D.F.P a z ≤ D.F.τ a * D.F.ρ z / max (D.F.ua a) (D.F.uz z) :=
      P_le_pairCap D a z
    have hQ : D.G.Q z x ≤ D.F.ρ z * D.G.ν x / max (D.F.uz z) (D.G.ux x) := by
      have := Q_le_pairCap D z x
      simpa [pairCapZX, hGρ, huz'] using this
    have hmaxL := max_pos_left D a z
    have hmaxR : 0 < max (D.F.uz z) (D.G.ux x) :=
      lt_of_lt_of_le (D.F.uz_pos z) (le_max_left _ _)
    have hJ : J D a z x = D.F.P a z * D.G.Q z x / D.F.ρ z := by
      simp [J, inducedJ, hz]
    have hprod :
        D.F.P a z * D.G.Q z x ≤
          (D.F.τ a * D.F.ρ z / max (D.F.ua a) (D.F.uz z)) *
            (D.F.ρ z * D.G.ν x / max (D.F.uz z) (D.G.ux x)) :=
      mul_le_mul hP hQ (D.G.Q_nonneg z x)
        (div_nonneg (mul_nonneg (D.F.τ_nonneg a) (D.F.ρ_nonneg z)) hmaxL.le)
    have hJle :
        J D a z x ≤
          D.F.τ a * D.G.ν x * D.F.ρ z /
            (max (D.F.ua a) (D.F.uz z) * max (D.F.uz z) (D.G.ux x)) := by
      rw [hJ]
      have := div_le_div_of_nonneg_right hprod hρpos.le
      refine this.trans_eq ?_
      field_simp [hz, ne_of_gt hmaxL, ne_of_gt hmaxR]
    have hmul :=
      mul_le_mul_of_nonneg_right hJle
        (le_trans (le_of_lt (D.F.ua_pos a))
          (max3_ge_left (D.F.ua a) (D.F.uz z) (D.G.ux x)))
    have hmax3nn : 0 ≤ max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) :=
      le_trans (le_of_lt (D.F.ua_pos a))
        (max3_ge_left (D.F.ua a) (D.F.uz z) (D.G.ux x))
    have hstep :
        J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) ≤
          (D.F.τ a * D.G.ν x * D.F.ρ z /
            (max (D.F.ua a) (D.F.uz z) * max (D.F.uz z) (D.G.ux x))) *
            max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) :=
      mul_le_mul_of_nonneg_right hJle hmax3nn
    have hcmp := max3_mul_mid_le (ua := D.F.ua a) (uz := D.F.uz z) (ux := D.G.ux x)
      (le_of_lt (D.F.uz_pos z))
    have hden : 0 < max (D.F.ua a) (D.F.uz z) * max (D.F.uz z) (D.G.ux x) :=
      mul_pos hmaxL hmaxR
    have hfrac :
        max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) /
            (max (D.F.ua a) (D.F.uz z) * max (D.F.uz z) (D.G.ux x)) ≤
          1 / D.F.uz z := by
      have huzpos := D.F.uz_pos z
      rw [div_le_div_iff₀ hden huzpos]
      simpa [mul_comm, mul_left_comm, mul_assoc] using hcmp
    have hτνρ : 0 ≤ D.F.τ a * D.G.ν x * D.F.ρ z :=
      mul_nonneg (mul_nonneg (D.F.τ_nonneg a) (D.G.ν_nonneg x)) (D.F.ρ_nonneg z)
    calc
      J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x)
          ≤ _ := hstep
      _ = (D.F.τ a * D.G.ν x * D.F.ρ z) *
            (max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) /
              (max (D.F.ua a) (D.F.uz z) * max (D.F.uz z) (D.G.ux x))) := by
            field_simp [ne_of_gt hden]
      _ ≤ (D.F.τ a * D.G.ν x * D.F.ρ z) * (1 / D.F.uz z) :=
            mul_le_mul_of_nonneg_left hfrac hτνρ
      _ = D.F.τ a * D.F.ρ z * D.G.ν x / D.F.uz z := by
            field_simp [ne_of_gt (D.F.uz_pos z)]

lemma outside_sum_le (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x,
        (if !(deleted D.C a z x) && !(D.C.E a x)
          then J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) else 0) ≤
      ∑ z, D.F.ρ z * Rz D z := by
  have hswap :
      ∑ a, ∑ z, ∑ x,
          (if !(deleted D.C a z x) && !(D.C.E a x)
            then J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) else 0) =
        ∑ z, ∑ a, ∑ x,
          (if !(deleted D.C a z x) && !(D.C.E a x)
            then J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) else 0) := by
    exact sum_comm
  rw [hswap]
  refine sum_le_sum ?_
  intro z _
  by_cases hz0 : D.C.Z0 z
  · -- deleted donor: every triple is deleted, left side is 0, Rz = 0
    have hleft :
        ∑ a, ∑ x,
          (if !(deleted D.C a z x) && !(D.C.E a x)
            then J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) else 0) = 0 := by
      refine sum_eq_zero ?_
      intro a _
      refine sum_eq_zero ?_
      intro x _
      simp [deleted, hz0]
    rw [hleft]
    simp [Rz, hz0]
  · have hterm : ∀ a x,
        (if !(deleted D.C a z x) && !(D.C.E a x)
          then J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) else 0) ≤
          (if survivesAZ D.C a z && survivesZX D.C z x && !(D.C.E a x)
            then D.F.τ a * D.G.ν x / D.F.uz z else 0) * D.F.ρ z := by
      intro a x
      by_cases hkeep : (!(deleted D.C a z x) && !(D.C.E a x)) = true
      · have hdel : deleted D.C a z x = false := by
          simp at hkeep; exact hkeep.1
        have hE : D.C.E a x = false := by
          simp at hkeep; exact hkeep.2
        have hs := not_deleted_survives D.C a z x hdel
        have hpt := outside_pointwise D a z x
        have hcond :
            (survivesAZ D.C a z && survivesZX D.C z x && !(D.C.E a x)) = true := by
          simp [hs.1, hs.2, hE]
        simp [hkeep, hcond]
        have hrew :
            D.F.τ a * D.G.ν x / D.F.uz z * D.F.ρ z =
              D.F.τ a * D.F.ρ z * D.G.ν x / D.F.uz z := by
          field_simp [ne_of_gt (D.F.uz_pos z)]
        exact hpt.trans_eq hrew.symm
      · have hfalse : (!(deleted D.C a z x) && !(D.C.E a x)) = false := by
          cases h : (!(deleted D.C a z x) && !(D.C.E a x)) <;> simp_all
        simp [hfalse]
        split_ifs
        · exact mul_nonneg
            (div_nonneg (mul_nonneg (D.F.τ_nonneg a) (D.G.ν_nonneg x))
              (le_of_lt (D.F.uz_pos z)))
            (D.F.ρ_nonneg z)
        · simp
    have hsum :
        ∑ a, ∑ x,
          (if !(deleted D.C a z x) && !(D.C.E a x)
            then J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) else 0) ≤
          ∑ a, ∑ x,
            ((if survivesAZ D.C a z && survivesZX D.C z x && !(D.C.E a x)
              then D.F.τ a * D.G.ν x / D.F.uz z else 0) * D.F.ρ z) :=
      sum_le_sum fun a _ => sum_le_sum fun x _ => hterm a x
    have hfactor :
        ∑ a, ∑ x,
          ((if survivesAZ D.C a z && survivesZX D.C z x && !(D.C.E a x)
            then D.F.τ a * D.G.ν x / D.F.uz z else 0) * D.F.ρ z) =
          D.F.ρ z * Rz D z := by
      simp [Rz, hz0, mul_sum, div_eq_mul_inv, mul_comm, mul_left_comm, mul_assoc]
    exact hsum.trans_eq hfactor

lemma surviving_weight_nonneg (D : CutData nA nZ nX)
    (w : Fin nA → Fin nZ → Fin nX → ℚ) (hw : ∀ a z x, 0 ≤ w a z x)
    (a : Fin nA) (z : Fin nZ) (x : Fin nX) :
    0 ≤ J D a z x * w a z x :=
  mul_nonneg (J_nonneg D a z x) (hw a z x)

/-- Partition a weighted sum into deleted, surviving-`E`, and surviving-outside-`E`. -/
lemma weighted_partition (D : CutData nA nZ nX)
    (w : Fin nA → Fin nZ → Fin nX → ℚ) :
    ∑ a, ∑ z, ∑ x, J D a z x * w a z x =
      (∑ a, ∑ z, ∑ x, (if deleted D.C a z x then J D a z x * w a z x else 0)) +
      (∑ a, ∑ z, ∑ x,
        (if !(deleted D.C a z x) && D.C.E a x then J D a z x * w a z x else 0)) +
      (∑ a, ∑ z, ∑ x,
        (if !(deleted D.C a z x) && !(D.C.E a x) then J D a z x * w a z x else 0)) := by
  simp_rw [← sum_add_distrib]
  refine sum_congr rfl ?_
  intro a _
  refine sum_congr rfl ?_
  intro z _
  refine sum_congr rfl ?_
  intro x _
  cases hd : deleted D.C a z x <;> cases hE : D.C.E a x <;> simp

lemma E_mass_le (D : CutData nA nZ nX) :
    ∑ a, ∑ x, (if D.C.E a x then D.F.τ a * D.G.ν x else 0) ≤ cutCost D := by
  have hD0 : 0 ≤ D0 D := by
    unfold D0 pairCapAZ pairCapZX
    refine add_nonneg (add_nonneg (add_nonneg (add_nonneg ?_ ?_) ?_) ?_) ?_
    · exact sum_nonneg fun a _ => by split_ifs <;> simp [D.F.τ_nonneg]
    · exact sum_nonneg fun z _ => by split_ifs <;> simp [D.F.ρ_nonneg]
    · exact sum_nonneg fun x _ => by split_ifs <;> simp [D.G.ν_nonneg]
    · refine sum_nonneg fun a _ => sum_nonneg fun z _ => ?_
      split_ifs
      · exact div_nonneg (mul_nonneg (D.F.τ_nonneg a) (D.F.ρ_nonneg z))
          (le_of_lt (max_pos_left D a z))
      · exact le_rfl
    · refine sum_nonneg fun z _ => sum_nonneg fun x _ => ?_
      split_ifs
      · exact div_nonneg (mul_nonneg (D.G.ρ_nonneg z) (D.G.ν_nonneg x))
          (le_of_lt (max_pos_right D z x))
      · exact le_rfl
  have hR : 0 ≤ ∑ z, D.F.ρ z * Rz D z := by
    refine sum_nonneg fun z _ => mul_nonneg (D.F.ρ_nonneg z) ?_
    unfold Rz
    split_ifs
    · exact le_rfl
    · refine div_nonneg ?_ (le_of_lt (D.F.uz_pos z))
      exact sum_nonneg fun a _ => sum_nonneg fun x _ => by
        split_ifs <;> simp [mul_nonneg (D.F.τ_nonneg a) (D.G.ν_nonneg x)]
  unfold cutCost
  linarith

lemma D0_nonneg (D : CutData nA nZ nX) : 0 ≤ D0 D := by
  unfold D0 pairCapAZ pairCapZX
  refine add_nonneg (add_nonneg (add_nonneg (add_nonneg ?_ ?_) ?_) ?_) ?_
  · exact sum_nonneg fun a _ => by split_ifs <;> simp [D.F.τ_nonneg]
  · exact sum_nonneg fun z _ => by split_ifs <;> simp [D.F.ρ_nonneg]
  · exact sum_nonneg fun x _ => by split_ifs <;> simp [D.G.ν_nonneg]
  · refine sum_nonneg fun a _ => sum_nonneg fun z _ => ?_
    split_ifs
    · exact div_nonneg (mul_nonneg (D.F.τ_nonneg a) (D.F.ρ_nonneg z))
        (le_of_lt (max_pos_left D a z))
    · exact le_rfl
  · refine sum_nonneg fun z _ => sum_nonneg fun x _ => ?_
    split_ifs
    · exact div_nonneg (mul_nonneg (D.G.ρ_nonneg z) (D.G.ν_nonneg x))
        (le_of_lt (max_pos_right D z x))
    · exact le_rfl

lemma Rsum_nonneg (D : CutData nA nZ nX) : 0 ≤ ∑ z, D.F.ρ z * Rz D z := by
  refine sum_nonneg fun z _ => mul_nonneg (D.F.ρ_nonneg z) ?_
  unfold Rz
  split_ifs
  · exact le_rfl
  · refine div_nonneg ?_ (le_of_lt (D.F.uz_pos z))
    exact sum_nonneg fun a _ => sum_nonneg fun x _ => by
      split_ifs <;> simp [mul_nonneg (D.F.τ_nonneg a) (D.G.ν_nonneg x)]

lemma Esum_nonneg (D : CutData nA nZ nX) :
    0 ≤ ∑ a, ∑ x, if D.C.E a x then D.F.τ a * D.G.ν x else 0 :=
  sum_nonneg fun a _ => sum_nonneg fun x _ => by
    split_ifs <;> simp [mul_nonneg (D.F.τ_nonneg a) (D.G.ν_nonneg x)]

lemma D0_le_cost (D : CutData nA nZ nX) : D0 D ≤ cutCost D := by
  have hE : 0 ≤ ∑ a, ∑ x, if D.C.E a x then D.F.τ a * D.G.ν x else 0 :=
    sum_nonneg fun a _ => sum_nonneg fun x _ => by
      split_ifs <;> simp [mul_nonneg (D.F.τ_nonneg a) (D.G.ν_nonneg x)]
  have hR : 0 ≤ ∑ z, D.F.ρ z * Rz D z := by
    refine sum_nonneg fun z _ => mul_nonneg (D.F.ρ_nonneg z) ?_
    unfold Rz
    split_ifs
    · exact le_rfl
    · refine div_nonneg ?_ (le_of_lt (D.F.uz_pos z))
      exact sum_nonneg fun a _ => sum_nonneg fun x _ => by
        split_ifs <;> simp [mul_nonneg (D.F.τ_nonneg a) (D.G.ν_nonneg x)]
  unfold cutCost
  linarith

lemma R_le_cost (D : CutData nA nZ nX) : ∑ z, D.F.ρ z * Rz D z ≤ cutCost D := by
  have hD0 := D0_nonneg D
  have hE := Esum_nonneg D
  unfold cutCost
  linarith

/-- Outside-`E` bound for a single shore price, using `u ≤ max3` and prices `≤ 1`
only on the deleted part. On the surviving outside part we use the max bound. -/
lemma outside_price_le (D : CutData nA nZ nX)
    (w : Fin nA → Fin nZ → Fin nX → ℚ)
    (hw : ∀ a z x, w a z x ≤ max3 (D.F.ua a) (D.F.uz z) (D.G.ux x)) :
    ∑ a, ∑ z, ∑ x,
        (if !(deleted D.C a z x) && !(D.C.E a x) then J D a z x * w a z x else 0) ≤
      ∑ z, D.F.ρ z * Rz D z := by
  have hle :
      ∑ a, ∑ z, ∑ x,
          (if !(deleted D.C a z x) && !(D.C.E a x) then J D a z x * w a z x else 0) ≤
        ∑ a, ∑ z, ∑ x,
          (if !(deleted D.C a z x) && !(D.C.E a x)
            then J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) else 0) := by
    refine sum_le_sum fun a _ => sum_le_sum fun z _ => sum_le_sum fun x _ => ?_
    split_ifs
    · exact mul_le_mul_of_nonneg_left (hw a z x) (J_nonneg D a z x)
    · exact le_rfl
  exact hle.trans (outside_sum_le D)

/-- Kai Theorem 1, max-price form: `∑ J max3 ≤ h`. -/
theorem kai_max_price_le_cost (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) ≤ cutCost D := by
  let w : Fin nA → Fin nZ → Fin nX → ℚ :=
    fun a z x => max3 (D.F.ua a) (D.F.uz z) (D.G.ux x)
  have hw1 : ∀ a z x, w a z x ≤ 1 := fun a z x =>
    max3_le_one (D.F.ua_le_one a) (D.F.uz_le_one z) (D.G.ux_le_one x)
  have hw0 : ∀ a z x, 0 ≤ w a z x := fun a z x =>
    le_trans (le_of_lt (D.F.ua_pos a)) (max3_ge_left _ _ _)
  have hpair : ∀ a x, ∑ z, J D a z x * w a z x ≤ D.F.τ a * D.G.ν x :=
    fun a x => pair_max_sum_le D.F D.G D.rho_eq D.uz_eq a x
  rw [weighted_partition D w]
  have hdel := deleted_price_le_D0 D w hw1
  have hE := surviving_pair_sum_le D w hw0 hpair true
  have hOut := outside_price_le D w (fun _ _ _ => le_rfl)
  have hE' :
      ∑ a, ∑ x, (if D.C.E a x == true then D.F.τ a * D.G.ν x else 0) =
        ∑ a, ∑ x, (if D.C.E a x then D.F.τ a * D.G.ν x else 0) := by
    simp
  -- surviving_pair_sum_le with keepE = true uses `E == true`
  have hEbound :
      ∑ a, ∑ z, ∑ x,
          (if !(deleted D.C a z x) && D.C.E a x then J D a z x * w a z x else 0) ≤
        ∑ a, ∑ x, if D.C.E a x then D.F.τ a * D.G.ν x else 0 := by
    simpa using hE
  have hcost :
      D0 D +
        (∑ a, ∑ x, if D.C.E a x then D.F.τ a * D.G.ν x else 0) +
        (∑ z, D.F.ρ z * Rz D z) = cutCost D := rfl
  linarith

lemma shore_price_le_cost (D : CutData nA nZ nX)
    (w : Fin nA → Fin nZ → Fin nX → ℚ)
    (hw1 : ∀ a z x, w a z x ≤ 1)
    (hw0 : ∀ a z x, 0 ≤ w a z x)
    (hwmax : ∀ a z x, w a z x ≤ max3 (D.F.ua a) (D.F.uz z) (D.G.ux x))
    (hpair : ∀ a x, ∑ z, J D a z x * w a z x ≤ D.F.τ a * D.G.ν x) :
    ∑ a, ∑ z, ∑ x, J D a z x * w a z x ≤ cutCost D := by
  rw [weighted_partition D w]
  have hdel := deleted_price_le_D0 D w hw1
  have hE := surviving_pair_sum_le D w hw0 hpair true
  have hOut := outside_price_le D w hwmax
  have hEbound :
      ∑ a, ∑ z, ∑ x,
          (if !(deleted D.C a z x) && D.C.E a x then J D a z x * w a z x else 0) ≤
        ∑ a, ∑ x, if D.C.E a x then D.F.τ a * D.G.ν x else 0 := by
    simpa using hE
  have hcost :
      D0 D +
        (∑ a, ∑ x, if D.C.E a x then D.F.τ a * D.G.ν x else 0) +
        (∑ z, D.F.ρ z * Rz D z) = cutCost D := rfl
  linarith

theorem kai_ua_le_cost (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, J D a z x * D.F.ua a ≤ cutCost D :=
  shore_price_le_cost D (fun a _ _ => D.F.ua a)
    (fun a _ _ => D.F.ua_le_one a)
    (fun a _ _ => le_of_lt (D.F.ua_pos a))
    (fun a z x => max3_ge_left (D.F.ua a) (D.F.uz z) (D.G.ux x))
    (fun a x => pair_ua_sum_le D.F D.G D.rho_eq a x)

theorem kai_ux_le_cost (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, J D a z x * D.G.ux x ≤ cutCost D :=
  shore_price_le_cost D (fun _ _ x => D.G.ux x)
    (fun _ _ x => D.G.ux_le_one x)
    (fun _ _ x => le_of_lt (D.G.ux_pos x))
    (fun a z x => max3_ge_right (D.F.ua a) (D.F.uz z) (D.G.ux x))
    (fun a x => pair_ux_sum_le D.F D.G D.rho_eq a x)

theorem kai_uz_le_cost (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, J D a z x * D.F.uz z ≤ cutCost D :=
  shore_price_le_cost D (fun _ z _ => D.F.uz z)
    (fun _ z _ => D.F.uz_le_one z)
    (fun _ z _ => le_of_lt (D.F.uz_pos z))
    (fun a z x => max3_ge_mid (D.F.ua a) (D.F.uz z) (D.G.ux x))
    (fun a x => pair_uz_sum_le D.F D.G D.rho_eq D.uz_eq a x)

/-- The paper's weaker constant: `∑ J max3 ≤ 2h`. -/
theorem kai_max_price_le_two_cost (D : CutData nA nZ nX) :
    ∑ a, ∑ z, ∑ x, J D a z x * max3 (D.F.ua a) (D.F.uz z) (D.G.ux x) ≤
      2 * cutCost D := by
  have h := kai_max_price_le_cost D
  have h0 : 0 ≤ cutCost D := by
    have hD0 := D0_nonneg D
    have hE := Esum_nonneg D
    have hR := Rsum_nonneg D
    unfold cutCost
    linarith
  linarith

end GrokEH2.KaiPriceForcing
