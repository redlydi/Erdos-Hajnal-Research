/-
Explicit witnesses for Kai Theorem 1.

The Round 1 note claims a two-vertex witness with ratio `2`. That witness
uses `P = Q = diag(1/2, 1/2)` at marker price `1`, which exceeds the (40.2)
pair ceiling `1/4`. The arithmetic identity `∑ J max = 2h` is recorded, and
so is the pair-ceiling violation. An admissible witness achieves ratio `1`.
-/
import Mathlib.Algebra.BigOperators.Fin
import Mathlib.Data.Rat.Lemmas
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.FinCases

open Finset
open scoped BigOperators

namespace GrokEH2.KaiWitness

def half : ℚ := 1 / 2
def eps : ℚ := 1 / 100

def tau2 : Fin 2 → ℚ := fun _ => half
def rho2 : Fin 2 → ℚ := fun _ => half
def nu2 : Fin 2 → ℚ := fun _ => half

def uaPaper : Fin 2 → ℚ := fun i => if i = 0 then 1 else eps
def uxPaper : Fin 2 → ℚ := fun i => if i = 1 then 1 else eps
def uzPaper : Fin 2 → ℚ := fun _ => eps

def diagHalf : Fin 2 → Fin 2 → ℚ := fun i j => if i = j then half else 0

def paperJ (a z x : Fin 2) : ℚ :=
  diagHalf a z * diagHalf z x / rho2 z

def paperMax (a z x : Fin 2) : ℚ :=
  max (uaPaper a) (max (uzPaper z) (uxPaper x))

lemma paper_max_sum :
    ∑ a : Fin 2, ∑ z : Fin 2, ∑ x : Fin 2, paperJ a z x * paperMax a z x = 1 := by
  simp [Fin.sum_univ_two, paperJ, diagHalf, rho2, half, paperMax, uaPaper, uzPaper, uxPaper, eps]
  norm_num

lemma paper_pair_cap :
    tau2 0 * rho2 0 / max (uaPaper 0) (uzPaper 0) = 1 / 4 := by
  norm_num [tau2, rho2, uaPaper, uzPaper, half, eps]

/-- The paper witness violates the (40.2) pair ceiling. -/
theorem paper_witness_violates_pair_cap :
    ¬ (diagHalf 0 0 ≤ tau2 0 * rho2 0 / max (uaPaper 0) (uzPaper 0)) := by
  rw [paper_pair_cap]
  norm_num [diagHalf, half]

lemma paper_E_mass :
    ∑ a : Fin 2, ∑ x : Fin 2, (if a = x then tau2 a * nu2 x else 0) = 1 / 2 := by
  simp [tau2, nu2, half]

theorem paper_ratio_two :
    (∑ a : Fin 2, ∑ z : Fin 2, ∑ x : Fin 2, paperJ a z x * paperMax a z x) /
      (∑ a : Fin 2, ∑ x : Fin 2, (if a = x then tau2 a * nu2 x else 0)) = 2 := by
  rw [paper_max_sum, paper_E_mass]
  norm_num

def onePrice : Fin 2 → ℚ := fun _ => 1
def quarter : Fin 2 → Fin 2 → ℚ := fun _ _ => 1 / 4

def admJ (a z x : Fin 2) : ℚ :=
  quarter a z * quarter z x / half

lemma adm_max_sum :
    ∑ a : Fin 2, ∑ z : Fin 2, ∑ x : Fin 2, admJ a z x * 1 = 1 := by
  simp [admJ, quarter, half]
  norm_num

lemma adm_pair_cap_ok (a z : Fin 2) :
    quarter a z ≤ tau2 a * rho2 z / max (onePrice a) (onePrice z) := by
  norm_num [quarter, tau2, rho2, onePrice, half]

lemma adm_unary_ok (a : Fin 2) : ∑ z : Fin 2, quarter a z = tau2 a := by
  simp [quarter, tau2, half]
  norm_num

lemma adm_cost_empty_E :
    ∑ z : Fin 2, rho2 z * ((∑ a : Fin 2, ∑ x : Fin 2, tau2 a * nu2 x) / 1) = 1 := by
  simp [rho2, tau2, nu2, half]

theorem admissible_ratio_one :
    (∑ a : Fin 2, ∑ z : Fin 2, ∑ x : Fin 2, admJ a z x * 1) /
      (∑ z : Fin 2, rho2 z * ((∑ a : Fin 2, ∑ x : Fin 2, tau2 a * nu2 x) / 1)) = 1 := by
  rw [adm_max_sum, adm_cost_empty_E]
  norm_num

end GrokEH2.KaiWitness
