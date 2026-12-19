// Node.js or plain V8. Exact finite check of the deterministic replay.
"use strict";
const n = 5, all = (1 << n) - 1;
function pc(x) { let r = 0; for (; x; x &= x - 1) ++r; return r; }
function fact(k) { let a = 1; while (k) a *= k--; return a; }
function choose(k, j) { return fact(k) / (fact(j) * fact(k - j)); }
function pivot(A, live) {
  let best = -1, max = -1;
  for (let v = 0; v < n; ++v) if (live & (1 << v)) {
    const d = pc(A[v] & live);
    if (d > max) { best = v; max = d; }
  }
  return best;
}
function replay(A, selected, stop) {
  let live = all, seen = 0;
  while (pc(live) > stop) {
    const v = pivot(A, live), b = 1 << v;
    if (selected & b) { seen |= b; live &= ~A[v]; }
    live &= ~b;
  }
  return {live, seen};
}
const pairs = [];
for (let i = 0; i < n; ++i) for (let j = i + 1; j < n; ++j) pairs.push([i, j]);
let replays = 0, curves = 0, normalized = 0;
for (let code = 0; code < (1 << pairs.length); ++code) {
  const edge = Array(n).fill(0);
  pairs.forEach(([i, j], t) => {
    if (code & (1 << t)) { edge[i] |= 1 << j; edge[j] |= 1 << i; }
  });
  const signs = [edge, edge.map((row, i) => all ^ row ^ (1 << i))];
  function yNum(B) {
    return Math.min(...signs.map(A => 1 + pc(A[pivot(A, B)] & B)));
  }
  const X = yNum(all);
  const tilted = Array.from({length: all}, (_, i) => i + 1)
    .every(B => yNum(B) * n * n >= X * pc(B) ** 2); // lambda = 1
  if (tilted) ++normalized;
  for (let stop = 1; stop < n; ++stop) {
    const cnt = Array(n + 1).fill(0);
    const L = Math.ceil(n * (n - stop) / (stop * X));
    for (const A of signs) for (let S = 0; S <= all; ++S) {
      if (A.some((row, i) => (S & (1 << i)) && (S & row))) continue;
      const orig = replay(A, S, stop);
      const again = replay(A, orig.seen, stop);
      if (orig.live !== again.live || orig.seen !== again.seen ||
          (S & ~(orig.live | orig.seen)) !== 0 ||
          (tilted && pc(orig.seen) > L)) throw Error("replay violation");
      cnt[pc(S)]++;
      ++replays;
    }
    for (let k = 1; tilted && k <= n; ++k) {
      let rhsInteger = 0;
      for (let j = 0; j <= Math.min(k, L); ++j)
        rhsInteger += 2 * choose(k, j) * stop ** (k - j) * n ** j;
      if (cnt[k] * fact(k) > rhsInteger) throw Error("bound violation");
      ++curves;
    }
  }
}
console.log(JSON.stringify({n, graphs: 1 << pairs.length, normalized, replays, curves}));
const gen = new Set([1, 2, 4, 8, 15]);
const D = (i,j) => i !== j && gen.has(i^j);
const repaired = (i,j) => (i===3 && j===7)||(i===7 && j===3);
const hh = (i,j) => i !== j && !D(i,j);
const gg = (i,j) => hh(i,j)||repaired(i,j);
const V = Array.from({length:15}, (_,i)=>i+1);
const maxd = A => Math.max(...V.map(i=>V.filter(j=>A(i,j)).length));
if (maxd(hh)!==10 || maxd(gg)!==10) throw Error("Clebsch degree");
let edges=0;
for (const i of V) for (const j of V) if (i<j && hh(i,j)) {
  if (!V.some(k=>k!==i && k!==j && !gg(i,k) && !gg(j,k))) throw Error("Clebsch critical edge");
  ++edges;
}
console.log(JSON.stringify({primeRepairFixtureOrder:V.length, originalRankCriticalEdges:edges}));
