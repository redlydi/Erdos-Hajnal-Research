// Exact independent certificate for the triangle-free Cayley-13 positive optimizer.
const N=13,P=(x,y)=>[1,5,8,12].includes((x-y+13)%13);
const assert=(x,m)=>{if(!x)throw Error(m)};
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k};
const A=Array.from({length:13},(_,i)=>Array.from({length:13},(_,j)=>j).reduce((a,j)=>a+(P(i,j)?1<<j:0),0));
const adj=Array.from({length:1<<N},()=>false);adj[0]=true;
for(let m=1;m<(1<<N);m++){const bit=m&-m,i=31-Math.clz32(bit);adj[m]=adj[m^bit]&&!(A[i]&m)}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x}return a}
function reduced(a,b){if(b<0n)a=-a,b=-b;const g=gcd(a,b);return[a/g,b/g]}
function add([a,b],[c,d]){return reduced(a*d+b*c,b*d)}
function gauss(rows,n){
 let M=rows.map(r=>Array.from({length:n},(_,i)=>BigInt(r>>i&1)).concat(1n));
 for(let k=0;k<n;k++){
  const j=M.findIndex((a,i)=>i>=k&&a[k]);if(j<0)return null;
  [M[k],M[j]]=[M[j],M[k]];
  for(let i=0;i<n;i++)if(i!==k&&M[i][k]){
   const p=M[k][k],q=M[i][k],r=M[i].map((x,z)=>p*x-q*M[k][z]);
   const g=r.reduce(gcd,0n);M[i]=g?r.map(x=>x/g):r;
  }
 }
 return M.map((x,i)=>reduced(x[n],x[i]));
}
function choose(v,k,fn,S=[],start=0){if(!k){fn(S);return}for(let i=start;i<=v.length-k;i++)choose(v,k-1,fn,S.concat(v[i]),i+1)}
function ceilPow(a,b){
 let l=0n,h=1000000n;const z=10n**30n*a**6n,q=b**6n;
 while(l<h){const mid=(l+h)>>1n;if(mid**5n*q>=z)h=mid;else l=mid+1n;}return Number(l);
}
const idx=m=>Array.from({length:N},(_,i)=>i).filter(i=>m>>i&1);
const seen=new Set(),stats={};let fullUniform=false;
for(let m=1;m<(1<<13);m++){if(seen.has(m))continue;const S=idx(m),n=S.length;
 for(const a of [1,5,8,12])for(let b=0;b<13;b++)seen.add(S.reduce((M,x)=>M|1<<((a*x+b)%13),0));
 const Q=[S[0]],color=new Map([[S[0],0]]);let bip=true;
 for(let h=0;h<Q.length;h++)for(const y of S)if(P(Q[h],y)){if(!color.has(y)){color.set(y,1-color.get(Q[h]));Q.push(y)}else if(color.get(y)===color.get(Q[h]))bip=false}
 if(bip||Q.length!==n)continue;const out=stats[n]??(stats[n]=[0,0,0,0]);out[0]++;
 let rr=[];
 for(let z=m;z;z=(z-1)&m)if(adj[z]&&S.every(i=>(z>>i&1)||(A[i]&z)))rr.push(S.reduce((sum,i,k)=>sum|((z>>i&1)<<k),0));
 const k=new Set(rr.map(pop));if(n==13){fullUniform=k.size===1&&k.has(4);}
 function accept(x){
  if(!x||x.some(z=>z[0]<=0n))return;
  for(const a of rr){const sum=x.reduce((s,v,i)=>(a>>i&1)?add(s,v):s,[0n,1n]);if(sum[0]>sum[1])return;}
  out[2]++;out[3]=Math.max(out[3],x.reduce((s,[u,v])=>s+ceilPow(u,2n*v),0));
 }
 if(k.size===1){accept(Array(n).fill([1n,BigInt([...k][0])]));}
 else choose(rr,n,B=>{out[1]++;accept(gauss(B,n));});
}
assert(fullUniform,'full stable extreme uniform');assert(13n**13n>8n**16n,'positive full score at stated exponent');
for(const [n,a] of Object.entries(stats))if(+n<13)assert(a[3]<=1e6,'proper price bound:'+n);
const words=[[],[],[],[]];for(let x=0;x<13;x++)if(x!==0&&x!==4)words[2*+P(0,x)+ +P(4,x)].push(x);
const rows=words[0].map(x=>[3,2,1].map(k=>+words[k].some(y=>P(x,y))).join(''));
assert(rows.join(',')==='011,110,110,101,101','full donor scope pinned role checks');
console.log(JSON.stringify({stats,words,rows}));
