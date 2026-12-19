// Node.js or plain V8. Exact finite check of the global edit/cograph certificate.
"use strict";
const n=5, U=(1<<n)-1;
const slots=[];
function tree(i,j){if(j===i+1)return {mask:1<<i};let k=(i+j)>>1;
  let A=tree(i,k), B=tree(k,j), obj={A,B,mask:A.mask|B.mask,id:slots.length};
  slots.push(obj);return obj;}
const T=tree(0,n), edges=[];
for(let i=0;i<n;++i)for(let j=i+1;j<n;++j)edges.push([i,j]);
function pc(x){let c=0; for(;x;x&=x-1)++c; return c;}
function stageSize(t,J,tags){
 if(!t.A)return (J&t.mask)?1:0;
 const a=stageSize(t.A,J,tags),b=stageSize(t.B,J,tags);
 return tags[t.id] ? a+b : Math.max(a,b);
}
function power(k){return BigInt(k)**BigInt(k);}
let certificates=0, strict=0;
for(let g=0;g<(1<<edges.length);++g){
 for(let q=0;q<3**slots.length;++q){
  const tags=slots.map((_,i)=>Math.floor(q/3**i)%3);
  const W=Array(n).fill(0);
  let num=1n,den=1n;
  for(const node of slots) if(tags[node.id]){
   num*=power(pc(node.mask));den*=power(pc(node.A.mask))*power(pc(node.B.mask));
   edges.forEach(([i,j],k)=>{
    if(!(node.A.mask&(1<<i))||!(node.B.mask&(1<<j)))return;
    if(Boolean(g&(1<<k)) !== (tags[node.id]===2)){W[i]|=1<<j; W[j]|=1<<i;}
   });
  }
  let best=0;
  for(let J=1;J<=U;++J)
   if(W.every((row,i)=>!(J&(1<<i))||!(row&J)))best=Math.max(best,stageSize(T,J,tags));
  const lhs=(BigInt(best)**BigInt(n))*den*W.reduce((z,row)=>z*BigInt(pc(row)+1),1n);
  if(lhs<num)throw Error("global edit inequality");
  if(lhs===num)++strict;
  ++certificates;
 }
}
console.log(JSON.stringify({n,graphs:1<<edges.length,certificates,equalities:strict}));
for(let d=3;d<=8;++d){
 const N=1<<d;
 let wrong=0;
 for(let a=0;a<N;++a)for(let b=a+1;b<N;++b){
  const diff=a^b;
  if((diff&(diff-1))===0){
   if(pc(a)%2===pc(b)%2)throw Error("error-parity");
   ++wrong;
  }
 }
 if(wrong!==d*N/2)throw Error("wrong pairs count");
 for(let j=0;j<d-1;++j){
  const half=1<<j+1;
  for(let x=0;x<half;++x){
   if((x^1)===x)throw Error("antimatching permutation");
  }
 }
}
console.log("hypercube parity/error counts checked for dimensions 3 through 8");
