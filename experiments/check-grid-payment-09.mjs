import assert from 'node:assert/strict';

function ranks(adj, allowed = (1 << adj.length) - 1) {
  let a = 0, w = 0;
  for (let mask = allowed; mask; mask = (mask - 1) & allowed) {
    let count = 0, stable = true, clique = true;
    for (let i=0; i<adj.length; i++) if (mask & (1<<i)) {
      count++;
      const rest = mask & ~(1<<i);
      stable &&= (adj[i]&rest)===0;
      clique &&= (adj[i]&rest)===rest;
    }
    if(stable) a=Math.max(a,count);
    if(clique) w=Math.max(w,count);
  }
  return [a,w];
}
const banks=[[0,1],[2,3],[4,5]];
const bridgeLists=[[],[[0,1]],[[0,1],[1,2]],[[0,1],[1,2],[0,2]],[[0,1],[0,1],[0,2]]];
let tests=0;
for(const bridges of bridgeLists) for(let gm=0;gm<(1<<15);gm+=31) {
  const N=6+2*bridges.length, adj=Array(N).fill(0);
  const add=(i,j)=>{adj[i]|=1<<j; adj[j]|=1<<i;};
  let k=0;
  for(let i=0;i<6;i++) for(let j=i+1;j<6;j++,k++) if(gm&(1<<k)) add(i,j);
  const d=[0,0,0];
  bridges.forEach(([i,j],b)=>{
    const u=6+2*b,v=u+1; add(u,v);
    d[i]++;d[j]++;
    banks[i].forEach(w=>add(w,u)); banks[j].forEach(w=>add(w,v));
  });
  const M=bridges.length;
  const [A,W]=ranks(adj);
  let exactA=0;
  for(let I=0;I<8;I++) {
    let mask=0; banks.forEach((v,i)=>{if(I&(1<<i)) v.forEach(u=>mask|=1<<u);});
    const E=bridges.filter(([i,j])=>(I&(1<<i))&&(I&(1<<j))).length;
    exactA=Math.max(exactA,M+ranks(adj,mask)[0]-E);
  }
  assert.equal(A,exactA);
  let exactW=Math.max(ranks(adj,63)[1],M?2:0);
  banks.forEach(([u,v],i)=>{if(d[i]) exactW=Math.max(exactW,1+ranks(adj,(1<<u)|(1<<v))[1]);});
  assert.equal(W,exactW);
  for(let S=0;S<64;S++) {
    let ok=true,a=0,def=0;
    for(let i=0;i<6;i++) if(S&(1<<i)) {a++; if(adj[i]&S) ok=false;}
    if(!ok) continue;
    banks.forEach(([u,v],i)=>{def+=Math.max(0,d[i]-Number(!!(S&(1<<u)))-Number(!!(S&(1<<v))));});
    assert.ok(def**2<=4*M*(A-a));
  }
  tests++;
}
const theta=(u,v)=>u!==v && ((u===0&&v>=2&&v<=4)||(v===0&&u>=2&&u<=4)||(u===1&&v>=5)||(v===1&&u>=5)||(Math.min(u,v)>=2&&Math.abs(u-v)===3));
const seq=[2,0,3,6,1,7];
for(let i=0;i<6;i++) for(let j=i+1;j<6;j++) assert.equal(theta(seq[i],seq[j]),j===i+1);
console.log('PASS:',tests,'port/guard graphs; both ranks, all stable guard profiles, and induced theta path');
