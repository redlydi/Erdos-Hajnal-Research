// Finite certificates only. Run: node experiments/c6-r5-partner-catalog.mjs
// No external packages. Vertices of the prism: faces 012,345, rungs 03,14,25.
import assert from 'node:assert/strict';

const bit = i => 1 << i;
const full = n => bit(n) - 1;
const has = (mask,i) => Boolean(mask & bit(i));
function vertices(mask) {
  const arr = [];
  for (let i=0; mask; ++i, mask >>>= 1) if (mask & 1) arr.push(i);
  return arr;
}
const size = mask => vertices(mask).length;
const prismEdge = (i,j) => i !== j && (Math.floor(i/3) === Math.floor(j/3) || i%3 === j%3);
function join(g,i,j) { assert.notEqual(i,j); g[i] |= bit(j); g[j] |= bit(i); }
const seed = Array(6).fill(0);
for (let i=0; i<6; i++) for (let j=0; j<i; j++) if (prismEdge(i,j)) join(seed,i,j);

// Rooted types for splitter trace y on S. u sees y, v misses y. On common
// edge ab, u sees a and misses b. Both u,v distinguish the ends of that edge.
// Opposite ends, uv absent => P4; same end, uv present => paw.
function colors(g,S,yMask) {
  const ids = vertices(S), result = new Set();
  for (const u of ids) for (const v of ids) {
    if (!has(yMask,u) || has(yMask,v)) continue;
    for (const a of ids) for (const b of ids) {
      if (new Set([a,b,u,v]).size !== 4 || !has(g[a],b)) continue;
      if (!has(g[u],a) || has(g[u],b)) continue;
      if (has(g[v],a) === has(g[v],b)) continue;
      const paw = has(g[u],v);
      if (paw !== has(g[v],a)) continue;
      result.add(4*Number(paw) + 2*Number(has(yMask,a)) + Number(has(yMask,b)));
    }
  }
  return [...result].sort((a,b)=>a-b);
}
const seedCuts = Array.from({length:62}, (_,j) => colors(seed,63,j+1));
const cutFamily = [...new Set(seedCuts.map(I=>I.join(',')))].sort();
assert.deepEqual(cutFamily, [
  '0,1,2,3,4,5,6,7','0,2,6','0,4','1,4,5','1,5,6','1,6,7','2','2,3,5','3,7'
].sort());

// A five-anchor completion cell is recovered from every six-set inducing a
// prism. Check its exact graph: two triangles with each vertex of degree three.
function inspect(g) {
  const n = g.length, U = full(n), cells = new Map();
  let sixCycles = 0;
  for (let s=1; s<=U; ++s) {
    const vs = vertices(s); if (vs.length!==6) continue;
    const deg = vs.map(i=>size(g[i]&s));
    // A connected 2-regular graph is a cycle.
    if (deg.every(d=>d===2)) {
      let seen=bit(vs[0]);
      for (let j=0;j<6;++j) for (const i of vertices(seen)) seen |= g[i]&s;
      if (seen === s) sixCycles++;
    }
    if (!deg.every(d=>d===3)) continue;
    let twoTriangles=false;
    for (const a of vs) for (const b of vs) for (const c of vs) {
      if (!(a<b && b<c && has(g[a],b) && has(g[b],c) && has(g[c],a))) continue;
      const rest=s ^ (bit(a)|bit(b)|bit(c));
      if (vertices(rest).every(v=>size(g[v]&rest)===2)) twoTriangles=true;
    }
    if (!twoTriangles) continue;
    for (const v of vs) {
      const A=s ^ bit(v);
      cells.set(A, (cells.get(A) ?? 0) | bit(v));
    }
  }
  // Exhaust ALL subsets, so no modular-decomposition oracle is used.
  let properModules=0;
  for (let s=1; s<U; ++s) {
    if ((s & (s-1))===0) continue;
    if (vertices(U ^ s).every(i=>(g[i]&s)===0 || (g[i]&s)===s)) properModules++;
  }
  return {largeCells:[...cells].filter(([,S])=>size(S)>=4), sixCycles, properModules};
}

// Missing vertex 5 of outer P. Anchors are 0..4, and valid role profile is 28.
// S comprises a prism on 5..10 and, optionally, z=11 with trace zMask on P.
// The last vertex y has outer trace m and inner trace yMask (relative to S).
function host(m,yMask,zMask=null) {
  const n = zMask===null ? 12 : 13, y=n-1, g=Array(n).fill(0);
  for (let i=0;i<5;i++) for (let j=0;j<i;j++) if (prismEdge(i,j)) join(g,i,j);
  for (let i=5;i<y;i++) for (let a=0;a<5;a++) if (prismEdge(5,a)) join(g,i,a);
  for (let i=0;i<6;i++) for (let j=0;j<i;j++) if (prismEdge(i,j)) join(g,i+5,j+5);
  if (zMask!==null) for (const i of vertices(zMask)) join(g,11,i+5);
  for (const a of vertices(m)) join(g,y,a);
  for (const i of vertices(yMask)) join(g,y,i+5);
  return g;
}
let checkedHosts=0;
function certify(m,yMask,zMask,expected) {
  const g=host(m,yMask,zMask), y=g.length-1, A=31, S=full(y)^A;
  const {largeCells,sixCycles,properModules}=inspect(g);
  assert.equal(sixCycles,0); assert.equal(properModules,0);
  assert.deepEqual(largeCells,[[A,S]]); // excludes ALL alternative rootings
  assert.deepEqual(colors(g,S,g[y]),expected);
  checkedHosts++;
  return expected;
}

// The six necessity witnesses are prime, C6-free, have a role containing P,
// and, even allowing rerooting, exhibit EXACTLY the indicated external colors.
const witnesses = [
  certify(0,7,null,[2]), certify(0,14,null,[1,5,6]),
  certify(0,64,1,[0]), certify(0,63,1,[3]),
  certify(0,64,62,[4]), certify(0,63,62,[7])
];
const required=[0,2,3,4,7], oneOf=[1,5,6], propagation=[0,3,4,7];
let passing=0;
for (let family=0;family<256;family++) {
  const intersects=I=>I.some(i=>has(family,i));
  const necessary=witnesses.every(intersects);
  const sufficient=propagation.every(i=>has(family,i)) && seedCuts.every(intersects);
  const criterion=required.every(i=>has(family,i)) && intersects(oneOf);
  assert.equal(necessary,criterion); assert.equal(sufficient,criterion);
  if (criterion) ++passing;
}
assert.equal(passing,7);

// For each foreign anchor trace, isolate each of the two shape classes.
// The choice of y's polarity avoids accidental rerooting through y.
const orbitMasks = new Set(), exceptional=new Set([14,15,21,23]);
for (let m=0;m<32;m++) if (m!==28) {
  const swap=[1,0,2,4,3];
  const swapped=vertices(m).reduce((a,i)=>a|bit(swap[i]),0);
  orbitMasks.add(Math.min(m,swapped));
  certify(m,7,null,[2]); // P4 only
  certify(m,14,null,[1,5,6]); // all these colors occur, no other root
  if (exceptional.has(m)) certify(m,63,62,[7]); // paw only
  else certify(m,64,62,[4]);
}
assert.equal(orbitMasks.size,19);
console.log('PASS: 62 prism cuts; 256 catalogs (7 passing, 3 inclusion-minimal); '
  + '31 foreign anchor masks, 19 orbits; '+checkedHosts+' prime C6-free host checks '
  + '(including repeated witnesses); global rerooting audited.');
