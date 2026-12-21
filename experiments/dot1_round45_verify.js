// Literal pinned scopes and the 3-arm native packing/deletion ledger.
const A=(c,m)=>{if(!c)throw Error(m)};
const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const bits=(s,n)=>Array.from({length:n},(_,i)=>i).filter(i=>s>>i&1), pop=x=>bits(x,16).length;
const pms=perm.map(p=>p.reduce((r,j,i)=>r|1<<(3*i+j),0));
const killer=[];
for(let d=0;d<512;d++)if(pms.every(m=>m&d))killer.push(d);
let matrices=0, reuseImproved=0,revived=0;
for(let t=0;t<3**9;t++){
 let u=t,q=[];for(let i=0;i<9;i++){q.push(u%3);u=Math.floor(u/3)}
 let b=Infinity;
 for(let I=1;I<8;I++)for(let W=0;W<8;W++)if(pop(I)>pop(W)){
  let s=0;for(let i=0;i<3;i++)if(I>>i&1)for(let j=0;j<3;j++)if(!(W>>j&1))s+=q[3*i+j];
  b=Math.min(b,s/(pop(I)-pop(W)));
 }
 let tau=Infinity;const cost=new Int8Array(512);for(let m=1;m<512;m++){const k=m&-m;cost[m]=cost[m^k]+q[31-Math.clz32(k)];}for(const m of killer)tau=Math.min(tau,cost[m]);
 A(Math.abs(tau-b)<1e-10,"local Hall/destruction");
 const permMass=perm.reduce((a,p)=>a+p.reduce((b,j,i)=>b*q[3*i+j],1),0);
 A(permMass>=b**3/64-1e-10,"independent actual product check");
 let pool=Math.min(...[0,1,2].map(j=>q[j]+q[j+3]+q[j+6]));
 if(pool>b+1e-10){reuseImproved++;if(b===0)revived++;}
 matrices++;
}
let rounding=0;const g=48;
for(let h0=0;h0<=g;h0++)for(let a=0;a<=g-h0;a++)for(let b=0;b<=g-h0-a;b++){
 const h=[a/g,b/g,(g-h0-a-b)/g];let m=0;
 for(const p of perm){const [x,y,z]=p.map(i=>h[i]);m+=2*Math.max(0,Math.min(.5,(1-1.5*z)/2)-Math.max(0,1.5*x,1.5*y-.5))/6;}
 A(m<=1.5*h0/g+1e-12,"fractional receiver no-pass charge");rounding++;
}
const N=13,V=Array.from({length:N},(_,i)=>i);
const testGraph=(d)=>{
 const edge=(x,y)=>d.includes((x-y+13)%13);
 let bad=new Set(),rings={};let goodCount=0;
 for(let a=0;a<N;a++)for(let b=a+1;b<N;b++){
  const W=[[],[],[],[]];for(const u of V)if(u!==a&&u!==b)W[2*+edge(a,u)+ +edge(b,u)].push(u);
  const c=W[0].filter(x=>[1,2,3].every(i=>W[i].some(y=>edge(x,y)))).length;
  if(c===0&&!edge(a,b)&&W[1].length&&W[2].length&&W[3].length)bad.add(a*N+b);else if(c>0)goodCount++;
 }
 for(let s=1;s<1<<N;s++)if(pop(s)===5&&bits(s,N).length===5){
  const U=bits(s,N);if(!U.every(x=>U.filter(y=>edge(x,y)).length===2))continue;
  // A 2-regular finite simple graph on exactly 5 vertices is one C5.
  let k=0;for(const i of U)for(const j of U)if(i<j&&bad.has(i*N+j))k++;
  rings[k]=(rings[k]??0)+1;
 }
 return [goodCount,rings];
};
const paley=testGraph([1,3,4,9,10,12]),cayley=testGraph([1,5,8,12]);
A(paley[0]===78&&paley[1][0]===39,"Paley whole D");
A(cayley[1][2]===26&&cayley[1][4]===26,"Cayley whole D and C5");
const F=[[0,3],[3,5],[2,0],[2,3],[2,5],[2,1],[2,6],[4,1],[4,6]].map(e=>e.sort().join(","));
const fe=(i,j)=>F.includes([i,j].sort().join(","));
const word=(i)=>2*+fe(0,i)+ +fe(1,i), q=[2,3,4], expected=['110','101'];
A(q.map(word).join()==='3,2,1',"known EH motif actual wings");
A([5,6].every((x,i)=>word(x)===0&&q.map(y=>+fe(x,y)).join('')===expected[i]),"known EH motif actual conjunction stocks");
// Verify algebraic bound for pair-law overlap using exact small rational grid.
let pairGrid=0;
for(let a=0;a<=24;a++)for(let b=a;b<=24;b++)for(let c=b;c<=24;c++){
 A(2*a+b<=24+4*a*b*c/(24*24)+1e-12,"one-arm marginal lower J");pairGrid++;
}
console.log(JSON.stringify({matrices,reuseImproved,revived,rounding,paley,cayley,pairGrid}));
