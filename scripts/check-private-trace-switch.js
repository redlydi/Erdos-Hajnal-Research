"use strict";
const assert = require("node:assert/strict");
const g = n => Array.from({length:n}, () => new Uint8Array(n));
const put = (G,a,b) => { G[a][b]=G[b][a]=1; };
function comb(n,k,fn,p=[],at=0) {
  if(k===0) return !!fn(p);
  for(let i=at;i<=n-k;i++) if(comb(n,k-1,fn,[...p,i],i+1)) return true;
  return false;
}
function cycle(G,S) {
  if(!S.every(u=>S.reduce((a,v)=>a+G[u][v],0)===2)) return false;
  const seen=new Set([S[0]]);
  for(const u of seen) for(const v of S) if(G[u][v]) seen.add(v);
  return seen.size===S.length;
}
const isC6 = G=>comb(G.length,6,S=>cycle(G,S));
const isPrism = G=>comb(G.length,6,S=>cycle(G.map((row,i)=>row.map((b,j)=>+(i!==j&&!b))),S));
function p4(G,S){
  const ds=S.map(u=>S.reduce((a,v)=>a+G[u][v],0)).sort();
  return ds.join('')==='1122';
}
function pairCount(k){return k*(k-1)/2;}
function addMask(G,k,off,mask){
  let bit=0;
  for(let i=0;i<k;i++) for(let j=i+1;j<k;j++)
    if((mask>>bit++)&1) put(G,off+i,off+j);
}
function rank(G,k,off,s) {
  for(let r=k;r>0;r--) if(comb(k,r,S=>S.every((u,i)=>
    S.slice(i+1).every(v=>G[off+u][off+v]===s)))) return r;
  return 0;
}
function bipole(k,maskX,maskY){
  const G=g(2*k+2);
  for(let i=0;i<k;i++) {
    put(G,0,2+i); put(G,1,2+k+i); put(G,2+i,2+k+i);
  }
  addMask(G,k,2,maskX); addMask(G,k,2+k,maskY);
  return G;
}
let checked=0, free=0;
for(let k=1;k<=4;k++){
  const q=1<<pairCount(k);
  for(let x=0;x<q;x++) for(let y=0;y<q;y++){
    const G=bipole(k,x,y); checked++;
    const X=Array.from({length:k},(_,i)=>i+2);
    const Y=X.map(i=>i+k);
    const cover=X.every((a,i)=>X.slice(i+1).every((b,j)=>G[a][b]||G[Y[i]][Y[i+j+1]]));
    const predicted=cover && (k!==4 || (!p4(G,X)&&!p4(G,Y)));
    const actual=!isC6(G);
    assert.equal(actual,predicted);
    if(!actual) continue;
    free++;
    if(k===4) { assert(!p4(G,X)); assert(!p4(G,Y)); }
    assert(k<=rank(G,k,2,1)*rank(G,k,2+k,1));
    for(let i=0;i<k;i++) for(let j=i+1;j<k;j++) assert(G[X[i]][X[j]]||G[Y[i]][Y[j]]);
  }
}
let bothSigns=0;
for(let sign=0;sign<2;sign++){
  // 0,1 roots; 2,3,4,5 path; 6,7 endpoint-private in the other shore.
  const G=g(8);
  for(const a of [2,3,4,5]) put(G,0,a);
  for(const a of [6,7]) put(G,1,a);
  for(const [a,b] of [[2,3],[3,4],[4,5],[2,6],[5,7]]) put(G,a,b);
  if(sign) put(G,6,7);
  const witness=sign?[2,3,4,5,7,6]:[0,2,6,1,7,5];
  assert(cycle(G,witness)); bothSigns++;
}
let prismFixtures=0;
for(let k=2;k<=10;k++) {
  const G=bipole(k,0,0);
  assert(!isPrism(G));
  assert.equal(rank(G,k,2,1)*rank(G,k,k+2,1),1);
  prismFixtures++;
}
let cycleCases=0;
for(let k=3;k<=25;k++) for(let a=0;a<2;a++) for(let b=0;b<2;b++) for(let c=0;c<2;c++) {
  const s=a+c;
  const [L,t]=s===0 ? (b?[2*k-2,1]:[k,1]) :
                s===1 ? (b?[2*k-1,1]:[k+1,2]) : [2*k,k];
  const order=t===1 ? Array.from({length:L},(_,i)=>i) :
                     t===2 ? [0,2,1,...Array.from({length:L-3},(_,i)=>i+3)] :
                     Array.from({length:L},(_,i)=>i%2===0 ? i/2 : t+(i-1)/2);
  const G=g(2*L);
  const between=(i,j)=>a*(i<j[0]&&i<j[1])+b*((i<j[0])!==(i<j[1]))+c*(i>j[0]&&i>j[1]);
  const kept=Array.from({length:L},(_,i)=>i+L);
  for(let i=0;i<L;i++) {
    put(G,order[i],L+(i+L-1)%L); put(G,order[i],L+i);
    if(between(order[i],[order[(i+L-1)%L],order[(i+1)%L]])) put(G,L+(i+L-1)%L,L+i);
    else kept.push(order[i]);
  }
  assert.equal(kept.length,2*k);
  assert(cycle(G,kept)); cycleCases++;
}
function maskTest(H,mode,seed) {
  const r=H.length, t=H[0].length, h=r+t;
  const edges=[];
  for(let i=0;i<r;i++) for(let j=0;j<t;j++) if(H[i][j]) edges.push([i,j+r]);
  const m=edges.length; if(m===0) return null;
  const bin=t*(t-1)/2, gsize=1+r*(m-1)*bin, d=1+r*gsize;
  const orders=Array.from({length:d},(_,j)=>{
    if(j===d-1) return Array.from({length:t},(_,v)=>v);
    const i=Math.floor(j/gsize);
    return Array.from({length:t},(_,v)=>v).sort((a,b)=>H[i][b]-H[i][a]||a-b);
  });
  const strict=Array.from({length:t},(_,i)=>orders.map(o=>o.indexOf(i)));
  const comp=(a,b)=>a.map((z,j)=>z<b[j]?0:z>b[j]?1:2);
  const vectors=[Array(d).fill(0)];
  for(let u=0;u<t;u++) for(let v=u+1;v<t;v++) vectors.push(comp(strict[u],strict[v]));
  let support=Array.from({length:d},(_,j)=>[j]);
  for(let i=0;i<d;i++) for(let j=i+1;j<Math.min(d,i+5);j++) support.push([i,j]);
  if(mode===2) support=support.filter(M=>M.includes(seed%d));
  if(mode===3) support=support.filter(M=>M[0]===seed%gsize||M[M.length-1]===d-2);
  support=support.filter(M=>M.length<=r);
  const keys=new Set(support.map(M=>M.join(',')));
  const sense=(J,sigma)=>{
    if(J.length===0||!keys.has(J.join(','))) return false;
    if(mode===0||mode===2) return true;
    const eq=new Set(J);
    const rem=sigma.filter((_,k)=>!eq.has(k));
    // Symmetric under reversal; depends on more than the mask alone.
    return rem.length<2 || rem[0]===rem[1] || seed%3===0;
  };
  const joined=(a,b)=>{
    const sig=comp(a,b), J=sig.reduce((u,v,j)=>(v===2&&u.push(j),u),[]);
    assert(J.length<d);
    return sense(J,sig);
  };
  const hit=new Set();
  for(const vector of vectors){
    const used=new Set(), packing=[];
    for(const M of support) if(M.every(j=>!used.has(j))&&sense(M,vector)){
      packing.push(M); for(const j of M) used.add(j);
      if(packing.length===m) break;
    }
    if(packing.length===m){
      const W=Array.from({length:h},()=>Array(d));
      for(let j=0;j<d;j++){
        const k=packing.findIndex(M=>M.includes(j));
        const [u,v]=k===-1?[-1,-1]:edges[k];
        for(let i=0;i<h;i++){
          let z=(i<r?i:r+1+i);
          if(i===u||i===v) z=r;
          W[i][j]=vector[j]===0?z:2*h-z;
        }
      }
      for(let i=0;i<h;i++) for(let j=i+1;j<h;j++)
        assert.equal(joined(W[i],W[j]),i<r&&j>=r&&!!H[i][j-r]);
      return "packed";
    }
    if(vector!==vectors[0]) for(const j of used) hit.add(j);
  }
  const slots=Array.from({length:r},(_,i)=>{
    for(let j=i*gsize;j<(i+1)*gsize;j++) if(!hit.has(j)) return j;
    throw Error("no fresh slot");
  });
  const W=strict.map(a=>[...a]);
  slots.forEach((j,i)=>{
    const deg=H[i].reduce((a,b)=>a+b,0);
    for(let a=0;a<t;a++){
      if(H[i][a]) W[a][j]=0;
      else W[a][j]=1+strict[a][j]-deg;
      assert.equal(W[a][j]===0,!!H[i][a]);
    }
  });
  for(let a=0;a<t;a++) for(let b=a+1;b<t;b++) assert(!joined(W[a],W[b]));
  return "hit";
}
let packed=0, hit=0;
for(let r=1;r<=3;r++) for(let t=1;t<=3;t++)
 for(let Hmask=1;Hmask<1<<(r*t);Hmask++){
  const H=Array.from({length:r},(_,i)=>Array.from({length:t},(_,j)=>(Hmask>>(i*t+j))&1));
  for(let mode=0;mode<4;mode++){
    const kind=maskTest(H,mode,Hmask);
    if(kind==="packed") packed++; else if(kind==="hit") hit++;
  }
}
console.log({checked,free,bothSigns,prismFixtures,cycleCases,packed,hit});
