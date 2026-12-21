// Standalone integer/rational re-check of the cited Paley13 finite optimum.
const N=13, B=1000000n, E=10n**36n, sq=new Set([1,3,4,9,10,12]);
const assert=(x,m)=>{if(!x)throw Error(m)};
const adj=(i,j)=>sq.has((i-j+N)%N);
const labels=k=>Array.from({length:N},(_,i)=>i).filter(i=>k>>i&1);
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b!==0n){const r=a%b;a=b;b=r}return a;}
function norm(a,b){assert(b!==0n,"denominator");if(b<0n)a=-a,b=-b;const g=gcd(a,b);return[a/g,b/g];}
function plus([a,b],[c,d]){return norm(a*d+b*c,b*d);}
function times([a,b],[c,d]){return norm(a*c,b*d);}
function solveRows(rows,n){
 const A=rows.map(r=>Array.from({length:n},(_,i)=>BigInt(r>>i&1)).concat(1n));
 for(let k=0;k<n;k++){
  const j=A.findIndex((r,i)=>i>=k&&r[k]!==0n);if(j<0)return null;
  [A[k],A[j]]=[A[j],A[k]];
  for(let i=0;i<n;i++)if(i!==k && A[i][k]!==0n){
   const p=A[k][k],q=A[i][k];const row=A[i].map((x,j)=>p*x-q*A[k][j]);
   const g=row.reduce(gcd,0n);A[i]=g!==0n?row.map(x=>x/g):row;
  }
 }
 return A.map((r,i)=>norm(r[n],r[i]));
}
function eachChoose(v,k,fn,S=[],start=0){if(!k){fn(S);return}
 for(let i=start;i<=v.length-k;i++)eachChoose(v,k-1,fn,S.concat(v[i]),i+1);}
const pop=x=>{let v=0;for(;x;x&=x-1)v++;return v;};
function polytRows(S,sgn){
 const n=S.length,all=(1<<n)-1,F=[];
 for(let m=1;m<=all;m++){
  if(pop(m)>3)continue;
  const T=S.filter((_,i)=>m>>i&1);let ok=true;
  for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++)ok&&=adj(T[i],T[j])===sgn;
  if(ok)F.push(m);
 }
 return F.filter(x=>!F.some(y=>x!==y&&(x&y)===x));
}
function verts(R,n){
 const sizes=new Set(R.map(pop));if(sizes.size===1)return[Array(n).fill([1n,BigInt([...sizes][0])])];
 const out=new Map;
 eachChoose(R,n,L=>{const x=solveRows(L,n);
  if(!x||x.some(y=>y[0]<=0n))return;
  for(const r of R){const z=x.reduce((s,v,i)=>(r>>i&1)?plus(s,v):s,[0n,1n]);if(z[0]>z[1])return;}
  out.set(x.map(z=>z.join('/')).join(','),x);
 });
 return [...out.values()];
}
function ceilPower([a,b]){
 let lo=0n,hi=B;const target=E*a**7n,d=b**7n;
 while(lo<hi){const m=(lo+hi)>>1n;if(m**6n*d>=target)hi=m;else lo=m+1n;}return Number(lo);
}
const seen=new Set(),stats={};let fullBothUniform=false;
for(let m=1;m<1<<N;m++){
 if(seen.has(m))continue;const S=labels(m),n=S.length;
 for(let a=1;a<N;a++)for(let b=0;b<N;b++)seen.add(S.reduce((x,i)=>x|1<<((a*i+b)%N),0));
 const out=stats[n]??(stats[n]=[0,0,0,0]);out[0]++;
 const R0=polytRows(S,false),R1=polytRows(S,true);
 if(R0.length<n||R1.length<n)continue;out[1]++;
 const A=verts(R0,n),C=verts(R1,n);if(!A.length||!C.length)continue;out[2]++;
 for(const a of A)for(const c of C)out[3]=Math.max(out[3],a.reduce((r,x,i)=>r+ceilPower(times(x,c[i])),0));
 if(n===N)fullBothUniform=[...A,...C].every(x=>x.every(([a,b])=>a===1n&&b===3n));
}
for(let n=1;n<N;n++)assert(stats[n][3]<=1e6,"proper support integer budget at n="+n);
assert(fullBothUniform,"full support only positive uniform vertex");
assert(13n**59993n>9n**70000n,"positive full score at stated exponent");
console.log(JSON.stringify(stats));
