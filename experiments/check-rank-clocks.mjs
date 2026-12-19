// Exact finite check of the rank-clock bound; run: node experiments/check-rank-clocks.mjs
const order = new Map();
function visit(p, mask) {
  if (p.length === 7) {
    let code = 0, seen = 0;
    for (const v of p) if (v < 4) code |= seen << (3 * v); else seen |= 1 << (v - 4);
    order.set(code, (order.get(code) ?? 0) + 1);
    return;
  }
  for (let v=0; v<7; v++) if (!(mask>>v&1)) visit([...p,v], mask | (1<<v));
}
visit([],0);
let checks=0, ties=0;
for (let g=0;g<4096;g++) {
  const edges=g.toString(2).replaceAll("0","").length;
  const h=[0,0,0,0,0];
  for (const [earlier, mult] of order) {
    let x=0;
    for(let i=0;i<4;i++) if (!((g&earlier)>>(3*i)&7)) x++;
    h[x]+=mult;
  }
  let numerator=0n, denominator=1n, tailNumerator=1n;
  // Because the tail denominators are nested, the finite sum shares each new denominator.
  for(let k=1;k<=4;k++) {
    const rate=BigInt(4*(5-k)), d=rate+BigInt(edges);
    denominator *= d; tailNumerator *= rate; numerator=numerator*d+tailNumerator;
    const marginal = BigInt(h.reduce((z,count,j)=>z+Math.min(k,j)*count,0));
    const lhs=denominator*marginal, rhs=numerator*5040n;
    if(lhs<rhs) throw Error(JSON.stringify({g,k}));
    checks++; if(lhs===rhs) ties++;
  }
}
if(checks!==16384||ties!==188) throw Error("unexpected regression");
console.log(JSON.stringify({checks,ties}));