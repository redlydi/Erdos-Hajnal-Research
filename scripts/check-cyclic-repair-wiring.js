"use strict";
const A=require("node:assert/strict");
const pairs=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
const bit=(x,j)=>(x>>j)&1;
function cuts(n,P,G){
 const good=(S)=>{
  if((S&(S-1))===0)return true;
  const x=S&-S;
  for(let U=(S-1)&S;U;U=(U-1)&S)if((U&x)&&U!==S){
   let c=-1;if(P.every(([i,j],k)=>{
    if(!bit(S,i)||!bit(S,j)||bit(U,i)===bit(U,j))return true;
    const b=bit(G,k);
    if(c<0)c=b;
    return c===b;
   })&&good(U)&&good(S^U))return true;
  }
  return false;
 };
 return good((1<<n)-1);
}
function conn(S,P,R){
 let reached=S&-S;
 while(true){
  let Q=reached;
  P.forEach(([a,b],k)=>{if(bit(R,k)&&bit(S,a)&&bit(S,b)){
    if(bit(reached,a))Q|=1<<b;if(bit(reached,b))Q|=1<<a;
  }});
  if(Q===reached)return Q===S;
  reached=Q;
 }
}
let ternary=0;
const cographCounts=[];
const universalSupports=[];
for(let n=2;n<=5;n++){
 const P=pairs(n),m=P.length,last=(1<<m)-1;
 const extension=new Set();
 const all=[];
 for(let G=0;G<=last;G++)if(cuts(n,P,G)){
  all.push(G);
  for(let S=0;S<=last;S++)extension.add(S*(last+1)+(S&G));
 }
 cographCounts.push(all.length);
 let allGood=0;
 for(let S=0;S<=last;S++){
  let every=true;
  for(let R=S;;R=(R-1)&S){
   let b=true;
   for(let U=1;U<(1<<n);U++)if((U&(U-1))&&conn(U,P,R)&&conn(U,P,S^R)){b=false;break;}
   A.equal(extension.has(S*(last+1)+R),b);
   every=every&&b;ternary++;
   if(!R)break;
  }
  let sparse=true;
  for(let U=1;U<(1<<n);U++){
   const k=U.toString(2).replaceAll("0","").length;
   if(k<2)continue;
   const e=P.filter(([a,b],i)=>bit(U,a)&&bit(U,b)&&bit(S,i)).length;
   if(e>=2*(k-1)){sparse=false;break;}
  }
  A.equal(every,sparse);
  allGood+=every;
 }
 universalSupports.push(allGood);
}
const B=(x,y)=>[1,3,8,10].includes((x-y+11)%11);
const Hedges=new Set(["01","03","06","12","24","35","45","46"]);
function copies(ds,port){
 const ord=[];let total=0;const signed=new Set();
 function go(i,used){
  if(i===7){
   total++;
   if(port)signed.add((ord[port[1]]-ord[port[0]]+11)%11);
   return;
  }
  for(let j=0;j<11;j++)if(!bit(used,j)&&ord.every((k,a)=>B(j,k)===ds.has(a+""+i))){
   ord.push(j);go(i+1,used|(1<<j));ord.pop();
  }
 }
 go(0,0);
 return [total,[...signed].sort((a,b)=>a-b)];
}
A.deepEqual(copies(Hedges),[0,[]]);
const plus=copies(new Set([...Hedges,"23"]),[2,3]);
const minus=copies(new Set([...Hedges].filter(v=>v!=="12")),[1,2]);
A.deepEqual(plus,[154,[1,10]]);
A.deepEqual(minus,[22,[4,7]]);
const steps=[...plus[1],...minus[1]];
A(steps.every(a=>steps.every(b=>steps.every(c=>(a+b+c)%11))));
let gauss=0;
for(const q of [3,5,7,11,13,17,19,23,31]){
 const mod=x=>(x%q+q)%q,m=q*q;
 const S=Array.from({length:q},(_,t)=>[t,mod(t*t)]);
 const sum=new Set(S.flatMap(([a,b])=>S.map(([c,d])=>mod(a+c)*q+mod(b+d))));
 const squares=new Set(Array.from({length:q},(_,t)=>mod(t*t)));
 const T=Array.from({length:m},(_,i)=>i).filter(i=>!sum.has(i));
 A.equal(T.length,q*(q-1)/2);
 A(T.every(i=>!squares.has(mod(2*(i%q)-Math.floor(i/q)**2))));
 for(let shift=1;shift<q;shift++)A(T.some(i=>sum.has(Math.floor(i/q)*q+mod(i%q+shift))));
 gauss++;
}
console.log({ternary,cographCounts,universalSupports,plus,minus,gauss});
