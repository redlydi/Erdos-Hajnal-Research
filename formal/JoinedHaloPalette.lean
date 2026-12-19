import SingletonContactPrism

/-!
# Shared singleton testers in an exactly joined halo

The palette contains precisely those tester vertices realized as the only
chosen tester of some vertex on each shore. A triangle in the palette forces
a triangular prism. If the shores are stable, even a palette edge does.
-/

namespace ErdosHajnal.PrismFinitePattern

variable {V : Type} (R : V → V → Prop)

/-- The labels of two triangles, in complement-cycle order. The matching
pairs are `p-u`, `q-v`, and `r-w`. -/
def triangleMatchSlot (p q r u v w : V) (i : Fin 6) : V :=
  match i.val with
  | 0 => p
  | 1 => w
  | 2 => q
  | 3 => u
  | 4 => r
  | _ => v

private theorem slot_cases (i : Fin 6) :
    i = 0 ∨ i = 1 ∨ i = 2 ∨ i = 3 ∨ i = 4 ∨ i = 5 := by omega

/-- Two triangles with exactly the specified cross matching induce a prism.
All six labels are certified distinct by the first conclusion; the second
checks every pair, including all six off-diagonal cross nonedges. -/
theorem triangle_matching_induced_embedding
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x)
    {p q r u v w : V} (pq : R p q) (pr : R p r) (qr : R q r)
    (uv : R u v) (uw : R u w) (vw : R v w)
    (pu : R p u) (qv : R q v) (rw : R r w)
    (pv : ¬ R p v) (pw : ¬ R p w)
    (qu : ¬ R q u) (qw : ¬ R q w)
    (ru : ¬ R r u) (rv : ¬ R r v) :
    (∀ ⦃i j⦄, triangleMatchSlot p q r u v w i = triangleMatchSlot p q r u v w j → i = j) ∧
    (∀ i j, R (triangleMatchSlot p q r u v w i) (triangleMatchSlot p q r u v w j) ↔
      complementCycle i j = true) := by
  apply six_slot_embedding R
  have qp : R q p := symm pq
  have rp : R r p := symm pr
  have rq : R r q := symm qr
  have vu : R v u := symm uv
  have wu : R w u := symm uw
  have wv : R w v := symm vw
  have up : R u p := symm pu
  have vq : R v q := symm qv
  have wr : R w r := symm rw
  have vp : ¬ R v p := fun h => pv (symm h)
  have wp : ¬ R w p := fun h => pw (symm h)
  have uq : ¬ R u q := fun h => qu (symm h)
  have wq : ¬ R w q := fun h => qw (symm h)
  have ur : ¬ R u r := fun h => ru (symm h)
  have vr : ¬ R v r := fun h => rv (symm h)
  intro i j
  rcases slot_cases i with rfl | rfl | rfl | rfl | rfl | rfl <;>
    rcases slot_cases j with rfl | rfl | rfl | rfl | rfl | rfl <;>
    simp [triangleMatchSlot, prism, *] <;> decide

/-- A tester in the shared palette is the unique selected tester adjacent to
at least one root in each halo shore. The relation is written tester first. -/
def joinedHaloPalette (T X Y : V → Prop) (t : V) : Prop :=
  T t ∧ (∃ x, X x ∧ ∀ z, T z → (R z x ↔ z = t)) ∧
    (∃ y, Y y ∧ ∀ z, T z → (R z y ↔ z = t))

private theorem neq_of_edge (loopless : ∀ x, ¬ R x x) {u v : V} (h : R u v) : u ≠ v := by
  intro e
  subst v
  exact loopless u h

/-- For two adjacent testers, their private representatives across the joined
halo cannot have missing edges on both shores. -/
theorem halo_tester_edge_forces_shore_edge
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {T X Y : V → Prop} (join : ∀ x y, X x → Y y → R x y)
    {p q x x' y y' : V} (pq : R p q) (hp : T p) (hq : T q)
    (hx : X x) (hx' : X x') (hy : Y y) (hy' : Y y')
    (tx : ∀ t, T t → (R t x ↔ t = p)) (tx' : ∀ t, T t → (R t x' ↔ t = q))
    (ty : ∀ t, T t → (R t y ↔ t = p)) (ty' : ∀ t, T t → (R t y' ↔ t = q)) :
    ¬ ((¬ R x x') ∧ (¬ R y y')) := by
  have ne := neq_of_edge R loopless pq
  rintro ⟨nxx', nyy'⟩
  exact hfree (nearFrame_relational_certificate R loopless symm x x' y y' p q
    (join _ _ hx hy) (join _ _ hx hy') (join _ _ hx' hy) (join _ _ hx' hy')
    nxx' nyy' pq
    ((tx p hp).mpr rfl) ((ty p hp).mpr rfl)
    (fun e => ne ((tx' p hp).mp e)) (fun e => ne ((ty' p hp).mp e))
    ((tx' q hq).mpr rfl) ((ty' q hq).mpr rfl)
    (fun e => ne ((tx q hq).mp e).symm) (fun e => ne ((ty q hq).mp e).symm))

/-- The palette is triangle-free even when neither halo shore is stable. -/
theorem joinedHaloPalette_triangleFree
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {T X Y : V → Prop} (join : ∀ x y, X x → Y y → R x y)
    {p q r : V} (hp : joinedHaloPalette R T X Y p) (hq : joinedHaloPalette R T X Y q)
    (hr : joinedHaloPalette R T X Y r) (pq : R p q) (pr : R p r) : ¬ R q r := by
  classical
  intro qr
  obtain ⟨hpt, ⟨x, hx, tx⟩, ⟨y, hy, ty⟩⟩ := hp
  obtain ⟨hqt, ⟨x', hx', tx'⟩, ⟨y', hy', ty'⟩⟩ := hq
  obtain ⟨hrt, ⟨x'', hx'', tx''⟩, ⟨y'', hy'', ty''⟩⟩ := hr
  have nPQ := neq_of_edge R loopless pq
  have nPR := neq_of_edge R loopless pr
  have nQR := neq_of_edge R loopless qr
  have forbidTriangle {u v w : V} (uv : R u v) (uw : R u w) (vw : R v w)
      (tu : ∀ t, T t → (R t u ↔ t = p)) (tv : ∀ t, T t → (R t v ↔ t = q))
      (tw : ∀ t, T t → (R t w ↔ t = r)) : False := by
    refine hfree ⟨triangleMatchSlot p q r u v w, ?_⟩
    exact triangle_matching_induced_embedding R loopless symm pq pr qr uv uw vw
      ((tu p hpt).mpr rfl) ((tv q hqt).mpr rfl) ((tw r hrt).mpr rfl)
      (fun e => nPQ ((tv p hpt).mp e)) (fun e => nPR ((tw p hpt).mp e))
      (fun e => nPQ ((tu q hqt).mp e).symm) (fun e => nQR ((tw q hqt).mp e))
      (fun e => nPR ((tu r hrt).mp e).symm) (fun e => nQR ((tv r hrt).mp e).symm)
  by_cases ex : R x x'
  · exact forbidTriangle ex (join _ _ hx hy'') (join _ _ hx' hy'') tx tx' ty''
  by_cases ey : R y y'
  · exact forbidTriangle ey (symm (join _ _ hx'' hy)) (symm (join _ _ hx'' hy')) ty ty' tx''
  exact halo_tester_edge_forces_shore_edge R loopless symm hfree join pq hpt hqt hx hx' hy hy'
    tx tx' ty ty' ⟨ex, ey⟩

/-- With stable shores, the same palette is stable, not just triangle-free. -/
theorem joinedHaloPalette_stable
    (loopless : ∀ x, ¬ R x x) (symm : ∀ {x y}, R x y → R y x) (hfree : PrismFree R)
    {T X Y : V → Prop} (join : ∀ x y, X x → Y y → R x y)
    (stableX : ∀ x x', X x → X x' → ¬ R x x') (stableY : ∀ y y', Y y → Y y' → ¬ R y y')
    {p q : V} (hp : joinedHaloPalette R T X Y p) (hq : joinedHaloPalette R T X Y q) : ¬ R p q := by
  intro pq
  obtain ⟨hpt, ⟨x, hx, tx⟩, ⟨y, hy, ty⟩⟩ := hp
  obtain ⟨hqt, ⟨x', hx', tx'⟩, ⟨y', hy', ty'⟩⟩ := hq
  exact halo_tester_edge_forces_shore_edge R loopless symm hfree join pq hpt hqt hx hx' hy hy'
    tx tx' ty ty' ⟨stableX _ _ hx hx', stableY _ _ hy hy'⟩

#print axioms triangle_matching_induced_embedding
#print axioms halo_tester_edge_forces_shore_edge
#print axioms joinedHaloPalette_triangleFree
#print axioms joinedHaloPalette_stable

end ErdosHajnal.PrismFinitePattern
