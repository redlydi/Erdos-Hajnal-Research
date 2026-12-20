"use strict";
// Finite structural checks. Run with Node.js. These do not prove the
// asymptotic rank or recurrence hypotheses of the accompanying note.
const ok=(b,msg)=>{if(!b)throw Error(msg);};
const ids=n=>Array.from({length:n},(_,i)=>i);
const pairs=a=>a.flatMap((u,i)=>a.slice(i+1).map(v=>[u,v]));
const key=(a,b)=>Math.min(a,b)*32+Math.max(a,b);
function sub(a,k) {
 const all=[];
 function f(i,x){if(x.length===k){all.push(x);return;}
 for(let j=i;j<=a.length-(k-x.length);j++)f(j+1,x.concat(a[j]));}f(0,[]);return all;
}
function make(edges) {const s=new Set(edges.map(([x,y])=>key(x,y)));return (a,b)=>a!==b&&s.has(key(a,b));}
function hasCycle(n,F,d){return sub(ids(n),d).some(S=>{if(!S.every(x=>S.filter(y=>F(x,y)).length===2))return false;const seen=[S[0]];for(let i=0;i<seen.length;i++)for(const y of S)if(F(seen[i],y)&&!seen.includes(y))seen.push(y);return seen.length===d;});}

// Directed socket greedy test, two true 3-label palettes with arbitrary signs.
let socketChecks=0;
for(let mask=0;mask<512;mask++) {
 const miss=9-ids(9).reduce((s,i)=>s+(mask>>i&1),0);
 for(let a=1;a<8;a++)for(let b=1;b<8;b++){
   const X=ids(3).filter(i=>a>>i&1),Y=ids(3).filter(i=>b>>i&1);
   if(miss>=X.length*Y.length)continue;
   ok(X.some(x=>Y.some(y=>mask>>(3*x+y)&1)),"actual directional pair missing");
   socketChecks++;
 }
}

// Forest rebate as a literal counting estimate on core assignments.
let forestChecks=0;
const coreForests=[[],[[0,1]],[[0,1],[1,2]]];
const V=ids(4), all=V.flatMap(a=>V.flatMap(b=>V.map(c=>[a,b,c])));
for(let mask=1;mask<64;mask++) {
 const F=make(pairs(V).filter((e,i)=>mask>>i&1));
 const delta=Math.max(...V.map(x=>V.filter(y=>F(x,y)).length));
 const walks=[null,V.map(x=>V.map(y=>+F(x,y)))];
 for(let L=2;L<=4;L++)
   walks.push(V.map(x=>V.map(y=>V.reduce((s,j)=>s+walks[L-1][x][j]*walks[1][j][y],0))));
 for(const forest of coreForests){
   const parts=forest.length===0?[[0],[1],[2]]:forest.length===1?[[0,1],[2]]:[[0,1,2]];
   const core=all.filter(Q=>forest.every(([i,j])=>F(Q[i],Q[j])));
   for(const x of V)for(const y of V)for(let I=0;I<8;I++)for(let J=0;J<8;J++){
     let upper=1;
     for(const B of parts){
       const i=B.find(b=>I>>b&1),j=B.find(b=>J>>b&1);
       if(i===undefined&&j===undefined) upper*=4*delta**(B.length-1);
       else if(i===undefined||j===undefined) upper*=delta**B.length;
       else {
         const l=Math.abs(i-j); // each nontrivial component is a consecutive path
         upper*=walks[l+2][x][y]*delta**(B.length-l-1);
       }
     }
     let n=0;
     for(const Q of core)
       if(ids(3).every(i=>(!(I>>i&1)||F(x,Q[i]))&&(!(J>>i&1)||F(y,Q[i]))))n++;
     ok(n<=upper,"anchored forest overcount");forestChecks++;
   }
 }
}

// C6 and C5 physical diagrams.
const base=[[0,1],[2,3],[4,5],[0,3],[1,2],[4,0],[4,2],[5,1],[5,3]];
const F6=make(base.concat([[6,7],[6,0],[6,1],[7,2],[7,3]]));
ok(!hasCycle(8,F6,6),"unexpected C6");
const F5=make(base.concat([[6,0],[6,1],[6,2],[6,3]]));
ok(!hasCycle(7,F5,5),"unexpected C5");
for(const F of [F6,F5])for(let i=0;i<2;i++){
 ok(F(4+i,i)&&F(4+i,2+i)&&!F(i,2+i),"own record");
 ok(F(i,2+(1-i))&&F(1-i,2+i),"two foreign failures");
}

// k=m+1, m=2: every partial matching triplet, compare completability to flatness.
const opts=[[],[[0,0]],[[1,1]],[[0,1]],[[1,0]],[[0,0],[1,1]],[[0,1],[1,0]]];
let permutationChecks=0, flat=0;
for(const a of opts)for(const b of opts)for(const c of opts){
 let feasible=false;
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)
   if(!a.some(([x,y])=>x===i&&y===j)&&!b.some(([x,y])=>x===i&&y===k)&&!c.some(([x,y])=>x===j&&y===k))feasible=true;
 const flat0=a.length===2&&b.length===2&&c.length===2&&((a[0][1]^b[0][1]^c[0][1])===0);
 ok(feasible!==flat0,"partial permutation feasibility");if(flat0)flat++;permutationChecks++;
}
const result={socketChecks,forestChecks,physicalGuardrails:2,permutationChecks,flat};
console.log(JSON.stringify(result));
