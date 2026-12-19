import Std
namespace Robust
-- Each step removes a minimum-degree vertex and its closed neighbourhood.
-- The budget is the sum of residual closed degrees, initially T + 2e.
inductive Peel : Nat → Nat → Nat → Prop where
  | empty (b : Nat) : Peel 0 0 b
  | step {k n b r B : Nat} : Peel k n b → r*r + b ≤ B →
      Peel (k+1) (r+n) B

theorem square (x y : Nat) : x*y + y*x ≤ x*x + y*y := by
  rcases Nat.le_total x y with h|h
  · obtain ⟨k,rfl⟩ := Nat.exists_eq_add_of_le h
    simp only [Nat.add_mul, Nat.mul_add]
    omega
  · obtain ⟨k,rfl⟩ := Nat.exists_eq_add_of_le h
    simp only [Nat.add_mul, Nat.mul_add]
    omega

theorem linear (u v : Nat) {k n b : Nat} (p : Peel k n b) :
    u*n*v + v*n*u ≤ k*(u*u) + b*(v*v) := by
  induction p with
  | empty => simp
  | @step k n b r B p cost ih =>
    have h : u*r*v + v*r*u ≤ u*u + r*r*(v*v) := by
      rw [show u*r*v = u*(r*v) by ac_rfl, show v*r*u = r*v*u by ac_rfl,
          show r*r*(v*v) = r*v*(r*v) by ac_rfl]
      exact square u (r*v)
    have hc := Nat.mul_le_mul_right (v*v) cost
    rw [Nat.add_mul] at hc
    rw [Nat.mul_add, Nat.add_mul, Nat.mul_add v, Nat.add_mul, Nat.add_mul, Nat.one_mul]
    omega

theorem collision {k T b A D L : Nat} (p : Peel k T b)
    (hk : k ≤ A) (ht : 0 < T)
    (err : D*b ≤ D*T + L*(T*T)) :
    D*T ≤ D*A + A*L*T := by
  have h := linear T k p
  have hkpos : 0 < k := by cases p <;> omega
  have eq : k*(T*T) ≤ k*(b*k) := by
    rw [show T*T*k = k*(T*T) by ac_rfl, show k*T*T = k*(T*T) by ac_rfl,
        show b*(k*k) = k*(b*k) by ac_rfl] at h
    omega
  have e := Nat.le_of_mul_le_mul_left eq hkpos
  have g := Nat.mul_le_mul_left D (Nat.le_trans e (Nat.mul_le_mul_left b hk))
  apply Nat.le_of_mul_le_mul_left _ ht
  calc
    T*(D*T) = D*(T*T) := by ac_rfl
    _ ≤ D*(b*A) := g
    _ = D*b*A := by ac_rfl
    _ ≤ (D*T + L*(T*T))*A := Nat.mul_le_mul_right A err
    _ = T*(D*A + A*L*T) := by rw [Nat.add_mul, Nat.mul_add]; congr 1 <;> ac_rfl

#print axioms collision

-- A leaf records the two simultaneous robust ranks.
inductive Pattern where
  | leaf (a w : Nat)
  | union (l r : Pattern)
  | join (l r : Pattern)

def stable : Pattern → Nat
  | .leaf a _ => a
  | .union x y => stable x + stable y
  | .join x y => max (stable x) (stable y)

def clique : Pattern → Nat
  | .leaf _ w => w
  | .union x y => max (clique x) (clique y)
  | .join x y => clique x + clique y

def mass : Pattern → Nat
  | .leaf a w => a*w
  | .union x y | .join x y => mass x + mass y

theorem transfer (p : Pattern) : mass p ≤ stable p * clique p := by
  induction p with
  | leaf => exact Nat.le_refl _
  | union x y l r =>
    simp only [mass, stable, clique, Nat.add_mul]
    exact Nat.add_le_add (Nat.le_trans l (Nat.mul_le_mul_left _ (Nat.le_max_left _ _)))
      (Nat.le_trans r (Nat.mul_le_mul_left _ (Nat.le_max_right _ _)))
  | join x y l r =>
    simp only [mass, stable, clique, Nat.mul_add]
    exact Nat.add_le_add (Nat.le_trans l (Nat.mul_le_mul_right _ (Nat.le_max_left _ _)))
      (Nat.le_trans r (Nat.mul_le_mul_right _ (Nat.le_max_right _ _)))

theorem robust (p : Pattern) {A W k j b e D F L M : Nat}
    (sa : Peel k (stable p) b) (cw : Peel j (clique p) e)
    (ka : k ≤ A) (jw : j ≤ W) (ts : 0 < stable p) (tc : 0 < clique p)
    (es : D*b ≤ D*stable p + L*(stable p*stable p))
    (ec : F*e ≤ F*clique p + M*(clique p*clique p)) :
    (D-A*L)*(F-W*M)*mass p ≤ D*F*(A*W) := by
  have s := collision sa ka ts es
  have c := collision cw jw tc ec
  have hs : (D-A*L)*stable p ≤ D*A := by rw [Nat.sub_mul]; omega
  have hc : (F-W*M)*clique p ≤ F*W := by rw [Nat.sub_mul]; omega
  calc
    _ ≤ (D-A*L)*(F-W*M)*(stable p * clique p) := Nat.mul_le_mul_left _ (transfer p)
    _ = ((D-A*L)*stable p)*((F-W*M)*clique p) := by ac_rfl
    _ ≤ D*A*(F*W) := Nat.mul_le_mul hs hc
    _ = _ := by ac_rfl

#print axioms robust
end Robust
