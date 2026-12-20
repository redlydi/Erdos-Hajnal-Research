/* Colored induced-profile saturation for Dot-2's recursive fixture.
   A profile has k<=5 labels marked terminal (0) or donor (1).
   Root apex is added only after closure, outside the recursion. */
"use strict";
const K=5;
const permutations = Array.from({length:K+1},(_,n)=>{
 const p=[],t=[];function go(){if(t.length===n){p.push(t.slice());return}for(let j=0;j<n;j++)if(!t.includes(j)){t.push(j);go();t.pop();}}go();return p;
});
const cache=new Map();
function make(n,M,colors){
 let input=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)input=2*input+M[i][j];
 let c=colors.reduce((v,x,i)=>v+(x<<i),0), key=n+":"+c+":"+input;
 if(cache.has(key))return cache.get(key);
 let best=Infinity,bp;
 for(const p of permutations[n]){
  // All terminal labels first. Remaining order is chosen canonically.
  if(p.some((x,i)=>i>0&&colors[p[i-1]]>colors[x]))continue;
  let m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)m=2*m+M[p[i]][p[j]];
  if(m<best){best=m;bp=p;}
 }
 const k=colors.reduce((a,b)=>a+b,0), out={n,m:best,M:bp.map(i=>bp.map(j=>M[i][j])),b:bp.map(i=>colors[i]),key:k+":"+best};
 cache.set(key,out);return out;
}
const words=[];for(let m=0;m<16;m++)if(m!==9)words.push(m);
const selections=Array.from({length:K+1},()=>[]);
(function take(a,j){selections[a.length].push(a.slice());if(a.length<K)for(let i=j;i<words.length;i++){a.push(words[i]);take(a,i+1);a.pop();}})([],0);
const internal=(a,b)=>+( !((a===1&&(b===4||b===12))||((a===2||a===3)&&b===8)) );
const T=make(1,[[0]],[0]), empty=make(0,[],[]);
function next(P){
 const Q=Array.from({length:K+1},()=>new Map());let examined=0;
 const children=[];
 function build(root){
  const A=root.map(m=>({child:-1,b:1,m,i:0}));
  for(let j=0;j<children.length;j++){const v=children[j];for(let i=0;i<v.n;i++)A.push({child:j,b:v.b[i],i});}
  const n=A.length, M=Array.from({length:n},()=>Array(n).fill(0));
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
   const x=A[a],y=A[b];let z;
   if(x.child===-1&&y.child===-1) z=internal(x.m,y.m);
   else if(x.child===-1) z=y.b?+(!((x.m===1&&y.child===3)||(x.m===8&&y.child===0))):((x.m>>y.child)&1);
   else if(x.child===y.child) z=children[x.child].M[x.i][y.i];
   else z=+(x.b&&y.b || y.child-x.child===1);
   M[a][b]=M[b][a]=z;
  }
  const f=make(n,M,A.map(v=>v.b));Q[n].set(f.key,f);examined++;
 }
 function visit(total){
  if(children.length===4){for(let i=0;i<=K-total;i++)for(const r of selections[i])build(r);return;}
  for(let i=0;i<=K-total;i++)for(const p of P[i].values()){
   children.push(p);visit(total+i);children.pop();
  }
 }
 visit(0);return {Q,examined};
}
const cycle = M=>M.length===5&&M.every(r=>r.reduce((x,y)=>x+y,0)===2);
let P=Array.from({length:K+1},()=>new Map());
P[0].set(empty.key,empty);P[1].set(T.key,T);
let report=[];
for(let h=0;h<=32;h++){
 for(const a of P[5].values())if(cycle(a.M))throw Error("C5 without apex at depth "+h+" "+JSON.stringify(a));
 for(const a of P[4].values())if(cycle([...a.M.map((r,i)=>[...r,a.b[i]]),[...a.b,0]]))throw Error("C5 with apex at depth "+h+" "+JSON.stringify(a));
 const {Q,examined}=next(P), counts=P.map(s=>s.size);
 report.push({h,counts,examined});
 if(P.every((s,i)=>s.size===Q[i].size&&[...s.keys()].every(k=>Q[i].has(k))))break;
 if(h===32)throw Error("No fixed point");
 P=Q;
}
console.log(JSON.stringify({profileFixedPoint:report,allDepthsHaveNoC5:true}));
