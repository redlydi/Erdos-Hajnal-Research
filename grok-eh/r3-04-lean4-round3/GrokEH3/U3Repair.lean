/-
Repaired Theorem U3: the missing factor `c_k = (200(k-1))^{-4k}` and the
exact cell count `J_k = k(k+1) 2^{k_roots}`.

R84 §3 produces a deficient set `C` with `π(C) ≥ η₀/2` and no-width-step
exponent `β = 1/(4k)`, hence `m(C) ≥ (η₀/2)^{1/β} m(B_i)`. With
`η₀ = 1/(100(k-1))` this is exactly `c_k m(B_i)`. The tester mass constant
is then `B_k^{rep} = ℓ · L_* · g_*` with `L_* = c_k a₀ / 20` and
`g_* = (25/(2^{17} k)) K a₀^s`.
-/
import Mathlib.Data.Nat.Basic
import Mathlib.Data.Fintype.Pi
import Mathlib.Data.Fintype.Prod
import Mathlib.Basic.Real.Basic
import Mathlib.Data.Fintype.BigOperators
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.Ring

namespace GrokEH3.U3Repair

/-- R84 no-width-step exponent for a `k`-bank tree. -/
def beta (k : ℕ) : ℚ := 1 / (4 * k)

/-- Near-full tree deficit. -/
def eta0 (k : ℕ) : ℚ := 1 / (100 * (k - 1))

/-- Repaired highset mass factor. -/
def c_k (k : ℕ) : ℚ := (1 / (200 * (k - 1))) ^ (4 * k)

/-- Exact identity `(η₀/2)^{1/β} = (200(k-1))^{-4k}` for `k ≥ 2`. -/
theorem ck_eq_eta_half_pow {k : ℕ} (hk : 2 ≤ k) :
    (eta0 k / 2) ^ (4 * k) = c_k k := by
  have hk1 : 1 ≤ k - 1 := Nat.le_sub_one_of_lt (lt_of_lt_of_le (by decide : 1 < 2) hk)
  have hden : (200 * ((k - 1 : ℕ) : ℚ)) ≠ 0 := by
    have hkpos : (0 : ℚ) < ((k - 1 : ℕ) : ℚ) := by
      exact_mod_cast (Nat.succ_le_iff.mp hk1)
    exact mul_ne_zero (by norm_num) (ne_of_gt hkpos)
  simp [eta0, c_k]
  congr 1
  field_simp [hden]
  ring

/-- Equivalent exponential form: `1/β = 4k`, so raising to `1/β` is raising
to the fourth power of `k` after the half-deficit. -/
theorem one_div_beta {k : ℕ} (hk : 2 ≤ k) : (1 : ℚ) / beta k = 4 * k := by
  have : (k : ℚ) ≠ 0 := by
    have : (0 : ℕ) < k := lt_of_lt_of_le (by decide : 0 < 2) hk
    exact_mod_cast (ne_of_gt this)
  simp [beta]

/-- Cell types for `k` mobile banks and `k_roots` frozen roots:
selected side (`k`) × bank status (`k+1`) × adjacency word (`2^{k_roots}`). -/
def Jk (k kRoots : ℕ) : ℕ := k * (k + 1) * 2 ^ kRoots

/-- The repaired cell count is the cardinality of the type space. -/
theorem Jk_eq_card (k kRoots : ℕ) :
    Fintype.card (Fin k × Fin (k + 1) × (Fin kRoots → Bool)) = Jk k kRoots := by
  simp [Jk, Fintype.card_prod, Fintype.card_fin, Fintype.card_pi, Fintype.card_bool]
  ring

/-- The unrepaired U3 count `6 · 2^k` is the special case `k = 2`,
`k_roots = k`, and is **not** the general formula. -/
theorem two_bank_cell_count (kRoots : ℕ) :
    Jk 2 kRoots = 6 * 2 ^ kRoots := by
  simp [Jk]

theorem Jk_ne_six_pow_of_three :
    Jk 3 3 ≠ 6 * 2 ^ 3 := by
  decide

/-- Dual mass threshold used in the repaired U3 chain. -/
def Lstar (ck a0 : ℚ) : ℚ := ck * a0 / 20

/-- Tester mass floor `g_* = (25 / (2^{17} k)) K a0^s`. Written without the
real power `a0^s` by treating `a0s` as the already-computed quantity `a0^s`. -/
def gstar (k : ℕ) (K a0s : ℚ) : ℚ := (25 / (2 ^ 17 * k)) * K * a0s

/-- Repaired tester-mass constant
`B_k^{rep} = (5 c_k / (2^{19} k)) K ℓ a0^{1+s}`. -/
def BkRep (k : ℕ) (ck K ell a0 a0s : ℚ) : ℚ :=
  (5 * ck / (2 ^ 19 * k)) * K * ell * (a0 * a0s)

/-- Algebraic assembly of the repaired constant:
`ℓ · (c_k a₀ / 20) · (25/(2^{17} k) K a₀^s) = B_k^{rep}`. -/
theorem BkRep_eq_product
    {k : ℕ} (hk : 2 ≤ k) {ck K ell a0 a0s : ℚ} :
    ell * Lstar ck a0 * gstar k K a0s = BkRep k ck K ell a0 a0s := by
  have hk0 : (k : ℚ) ≠ 0 := by
    have : (0 : ℕ) < k := lt_of_lt_of_le (by decide : 0 < 2) hk
    exact_mod_cast (ne_of_gt this)
  simp [Lstar, gstar, BkRep]
  field_simp [hk0]
  ring

/-- Collision trim for `k` banks: `k · k_roots · C · K⁻¹ · M^{1-s} ≤ 1/4`. -/
def collisionTrim (k kRoots : ℕ) (C Kinv Ms : ℚ) : Prop :=
  (k : ℚ) * kRoots * C * Kinv * Ms ≤ 1 / 4

/-- Hypermatching scale `Λ_k = 8 J_k`. -/
def LambdaK (k kRoots : ℕ) : ℕ := 8 * Jk k kRoots

theorem LambdaK_eq (k kRoots : ℕ) :
    LambdaK k kRoots = 8 * k * (k + 1) * 2 ^ kRoots := by
  simp [LambdaK, Jk]
  ring

/-- Direct-tree mass: the sharp exponent is `2`, not `k`. For `k ≥ 2` and
`0 < εℓ ≤ 1` the conservative threshold `0.99 (εℓ)^k` is at most the sharp
threshold `0.99 (εℓ)^2`. -/
theorem sharp_direct_mass_exponent
    {k : ℕ} (hk : 2 ≤ k) {t : ℚ} (ht0 : 0 < t) (ht1 : t ≤ 1) :
    t ^ k ≤ t ^ 2 := by
  have hk2 : 2 ≤ k := hk
  exact pow_le_pow_of_le_one (le_of_lt ht0) ht1 hk2

/-- Highset contradiction factor of R84 §3: `21/16 - 1/64 = 83/64 > 1`. -/
theorem packet_hull_contradiction :
    (21 / 16 : ℚ) - 1 / 64 = 83 / 64 ∧ (1 : ℚ) < 83 / 64 := by
  constructor <;> norm_num

/-- Polar rank ratio used by U1/U3:
`(ρ + Δ²/64) / (1 - Δ/4) = 55321/62976` at `ρ = 27/32`, `Δ = 5/32`.
The increment `Δ²/64` is `2 g_F / U`. -/
theorem polar_rank_ratio :
    ((27 / 32 : ℚ) + (5 / 32) ^ 2 / 64) / (1 - (5 / 32) / 4) = 55321 / 62976 := by
  norm_num

theorem polar_rank_ratio_lt_one_sub_half_delta :
    (55321 / 62976 : ℚ) < 1 - (5 / 32) / 2 := by
  norm_num

/-- Omission factor of unrepaired U3 at `k = 2`: `c_2 = 200^{-8}`. -/
theorem c2_omission : c_k 2 = (1 / 200) ^ 8 := by
  norm_num [c_k]

/-- At `k = 3` (Strict Overlap 3-star) the omitted factor is `400^{-12}`. -/
theorem c3_omission : c_k 3 = (1 / 400) ^ 12 := by
  simp [c_k]
  norm_num

end GrokEH3.U3Repair
