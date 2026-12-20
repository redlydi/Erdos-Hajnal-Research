"use strict";
// Finite structural checks only; run with Node.js.
const ok=(b,msg)=>{if(!b)throw Error(msg);};
const ids=n=>Array.from({length:n},(_,i)=>i);
const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
function sub(a,k) {
 const all=[];
 function f(i,x){if(x.length===k){all.push(x);return;}
 for(let j=i;j<=a.length-(k-x.length);j++)f(j+1,x.concat(a[j]));}
 f(0,[]);return all;
}
// Precompute true k-matchings between two banks of four labels.
const perms=a=>a.length?a.flatMap(x=>perms(a.filter(y=>y!==x)).map(t=>[x,...t])):[[]];
const banks=ids(4), all=[[],[],[],[],[]];
for(let r=1;r<=4;r++)for(const a of sub(banks,r))for(const b0 of sub(banks,r))for(const b of perms(b0)){
 let edge=0,other=0;
 for(let i=0;i<r;i++)for(let j=0;j<r;j++)
   if(i===j)edge|=1<<(4*a[i]+b[j]);else other|=1<<(4*a[i]+b[j]);
 all[r].push([edge,other]);
}
let covers=0, graphCount=0;
for(let mask=0;mask<65536;mask++){
 let n=0, im=0, edgeCount=mask.toString(2).replaceAll("0","").length;
 for(let r=1;r<=4;r++)for(const [e,o] of all[r])
   if((mask&e)===e){n=r;if(!(mask&o))im=r;}
 for(let r=2;r<=4;r++)if(im<r){
   ok(n*n<=2*(r-1)*edgeCount,"matching cover bound");covers++;
 }
 graphCount++;
}
// Exact physical six-label target checks.
const enc=(a,b)=>Math.min(a,b)*12+Math.max(a,b);
function pat(edges){const E=new Set(edges.map(q=>enc(...q)));return(a,b)=>a!==b&&E.has(enc(a,b));}
const p=pat([[0,1],[0,2],[1,2],[3,4],[3,5],[4,5],[0,3],[1,4],[2,5]]);
function iso(F,G,n) {
 const maps=perms(ids(n));return maps.some(m=>pairs(ids(n)).every(([i,j])=>F(i,j)===G(m[i],m[j])));
}
// Crown/prism switch: 0=x,1=y,2=a,3=b,4=u,5=v.
const switchP=pat([[0,2],[1,3],[2,3],[0,4],[1,4],[0,5],[1,5],[2,4],[3,5]]);
ok(iso(p,switchP,6),"prism rung switch");
// Stable palettes S=(0,1), T=(2,3), exterior (4,5).
const paletteP=pat([[0,2],[0,3],[1,2],[1,3],[4,0],[4,2],[5,1],[5,3],[4,5]]);
ok(iso(p,paletteP,6),"prism double trace");
// Check all small fan completions when a fixed active color has coherent
// or deranged symmetry on the leaves. Encode target bits on four roles.
const q=4;let seed=9182;
const rand=n=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)%n;
const ps=perms(ids(q));let fanChecks=0;
for(const c0 of [0,1])for(let t=0;t<80;t++){
 const targets=ids(6).map(()=>rand(2)),c=rand(2), g=(i,j)=> targets[2+i+j-2];
 const ij=pairs([1,2,3]);
 const order=ij.map(()=>{const a=ps.filter(s=>(s[0]===0)===(c0===1));return a[rand(a.length)];});
 const force=ids(3).map(i=>targets[i]!==c);
 const state=ids(3).map(i=>force[i]?0:-1);
 for(let i=0;i<3;i++)if(state[i]<0){
   const forbidden=new Set([0]);
   ij.forEach(([j,k],n)=>{
     if(j===i+1&&state[k-1]>=0)forbidden.add(order[n].indexOf(state[k-1]));
     if(k===i+1&&state[j-1]>=0)forbidden.add(order[n][state[j-1]]);
   });
   state[i]=ids(q).find(x=>!forbidden.has(x));ok(state[i]!==undefined,"fan available color");
 }
 ij.forEach(([j,k],n)=>ok((order[n][state[j-1]]===state[k-1])===(force[j-1]&&force[k-1]&&c0===1),"fan final correction"));
 fanChecks++;
}
const result={graphCount,covers,prismWitnesses:2,fanChecks};
console.log(JSON.stringify(result));
