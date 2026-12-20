"use strict";
// Replay with Node.js. Finite checks are not asymptotic proofs.
const assert=(x,s)=>{if(!x)throw Error(s);};
const ids=n=>Array.from({length:n},(_,i)=>i);
function subsets(xs,k) {
 const out=[];function go(i,a){if(a.length===k){out.push(a);return;}
 for(let j=i;j<=xs.length-(k-a.length);j++)go(j+1,a.concat(xs[j]));}go(0,[]);return out;
}
function perms(xs){if(!xs.length)return [[]];return xs.flatMap((x,i)=>perms(xs.filter((_,j)=>i!==j)).map(p=>[x,...p]));}
function pairs(a){return a.flatMap((u,i)=>a.slice(i+1).map(v=>[u,v]));}
function key(u,v){return Math.min(u,v)*1000+Math.max(u,v);}

// Exact common-priority partition probabilities on every 5-label graph.
const V=ids(5),P=pairs(V), orders=perms(V);let minhashPairChecks=0;
for(let mask=0;mask<1024;mask++){
 const h=new Set(P.filter((e,i)=>(mask>>i)&1).map(e=>key(...e)));
 const N=V.map(u=>V.filter(v=>u===v||h.has(key(u,v))));
 const eq=P.map(()=>0);
 for(const order of orders){
   const rep=V.map(v=>order.find(u=>N[v].includes(u)));
   P.forEach(([u,v],i)=>{if(rep[u]===rep[v])eq[i]++;});
 }
 P.forEach(([u,v],i)=>{
   const m=N[u].filter(x=>N[v].includes(x)).length;
   assert(eq[i]*(N[u].length+N[v].length-m)===orders.length*m,"priority identity");
   minhashPairChecks++;
 });
}

// Exact crown absence in the actual seed, and feasibility of proper arms.
const r=4, C=ids(r+(r-1)*2**r);
function ce(u,v){
 if(u===v)return false;
 if(u>=r&&v>=r)return ((u-r)>>r)===((v-r)>>r);
 if(u<r&&v<r)return false;
 return !!(((Math.max(u,v)-r)%(2**r))>>Math.min(u,v)&1);
}
let crownStableShores=0, crownSignatureCandidates=0;
for(const A of subsets(C,r)){
 if(pairs(A).some(([u,v])=>ce(u,v)))continue;
 crownStableShores++;
 const banks=A.map(i=>C.filter(v=>!A.includes(v)&&A.every(a=>ce(v,a)===(a!==i))));
 if(!banks.every(b=>b.length))continue;crownSignatureCandidates++;
 function exists(i,B) {if(i===r)return true;return banks[i].some(v=>B.every(w=>!ce(w,v))&&exists(i+1,[...B,v]));}
 assert(!exists(0,[]),"unexpected induced crown");
}
const pp=[0,1,2,3].map(i=>C.filter(v=>v>=r&&((v-r)%(2**r))===((2**r-1)^(1<<i))));
const proper=[];
for(const k of [1,2,3,4]){
 const out=[];
 for(const a of subsets(ids(r),k)){
   function count(j,B){return j===k?1:pp[a[j]].filter(v=>B.every(w=>!ce(v,w))).reduce((s,v)=>s+count(j+1,[...B,v]),0);}
   out.push(count(0,[]));
 }
 assert(out.every(x=>x===out[0]),"nonuniform proper counts");proper.push(out[0]);
}
assert(proper.join(",")==="3,6,6,0","proper injection counts");

// All 7/8-label envelopes of the fixed labeled prism.
const base=new Set([[0,1],[1,2],[0,2],[3,4],[4,5],[3,5],[0,3],[1,4],[2,5]].map(e=>key(...e)));
function envelope(n,S) {
 const W=ids(n), E=(u,v)=>S.has(key(u,v));
 const holes=subsets(W,5).filter(a=>a.every(x=>a.filter(y=>E(x,y)).length===2));
 const prism=subsets(W,6).filter(a=>a.every(x=>a.filter(y=>E(x,y)).length===3)&&
   subsets(a,3).some(T=>pairs(T).every(([x,y])=>E(x,y))));
 if(!holes.length||!prism.length)return false;
 const common=pairs(W).filter(([u,v])=>E(u,v)&&holes.some(a=>a.includes(u)&&a.includes(v))&&prism.some(a=>a.includes(u)&&a.includes(v)));
 return W.every(x=>common.some(e=>e.includes(x)));
}
let envelopes7=0,envelopes8=0;
for(const n of [7,8]){
 const D=pairs(ids(n)).filter(([u,v])=>v>=6);
 for(let m=0;m<2**D.length;m++){
   const h=new Set([...base,...D.filter((_,i)=>m>>i&1).map(e=>key(...e))]);
   if(envelope(n,h)){if(n===7)envelopes7++;else envelopes8++;}
 }
}
assert(envelopes7===0&&envelopes8===42,"envelope enumeration");
const explicit=new Set([...base,...[[0,7],[1,7],[2,6],[3,7],[4,6],[5,6],[6,7]].map(e=>key(...e))]);
assert(envelope(8,explicit),"explicit envelope");

// Check actual one-coordinate invariance in all held pair-sign CSPs on
// three banks of 2 labels and all fixed candidate wrong/sign words.
const X=ids(8).map(i=>[i&1,i>>1&1,i>>2&1]);
let reconfigurationMoves=0, noFullSystems=0;
for(let masks=0;masks<4096;masks++){
 const H=X.filter(([a,b,c])=>((masks>>(2*a+b))&1)&&((masks>>(4+2*a+c))&1)&&((masks>>(8+2*b+c))&1));
 if(!H.length)continue;
 for(let f=0;f<64;f++){
   const bad=x=>x.map((a,j)=>j).filter(j=>f>>(2*j+x[j])&1);
   if(H.some(x=>!bad(x).length))continue;
   noFullSystems++;
   for(const [x,y] of pairs(H))if(x.filter((v,j)=>v!==y[j]).length===1&&bad(x).length===1&&bad(y).length===1){
     assert(bad(x)[0]===bad(y)[0],"wrong index switches without a bad state");reconfigurationMoves++;
   }
 }
}
const result={minhashPairChecks,crownStableShores,crownSignatureCandidates,proper,envelopes7,envelopes8,noFullSystems,reconfigurationMoves};
console.log(JSON.stringify(result));
