// Round 43 finite combinatorial checks. Run with node; no dependencies.
const assert=(x,m)=>{if(!x)throw Error(m)};
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k};
let checks={hall:0,stationarity:0,signSwap:0,primeSurgery:0,energyJensen:0,activeCut:0,provenanceBoundary:0};
for(let n=2;n<=5;n++){
 const pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 const all=(1<<n)-1;
 for(let e=0;e<1<<pairs.length;e++){
  const W=pairs.reduce((out,[i,j],k)=>(e>>k&1?(out[i]|=1<<j,out[j]|=1<<i):0,out),Array(n).fill(0));
  for(let mode=0;mode<2;mode++){
   const C=W.map((w,i)=>mode?all^(w|(1<<i)):w);
   for(let scale=0;scale<2;scale++){
    const a=Array.from({length:n},(_,i)=>scale?1+((i*5+e*7)%7):1);
    const wt=m=>a.reduce((r,x,i)=>r+((m>>i&1)?x:0),0);
    const is=(m)=>Array.from({length:n},(_,i)=>!(m>>i&1)||!(C[i]&m)).every(Boolean);
    let b=0,F=[];for(let m=1;m<=all;m++)if(is(m)){const w=wt(m);if(w>b)b=w,F=[m];else if(w===b)F.push(m)}
    for(const I of F)for(const J of F){
     for(let q=I;;q=(q-1)&I){
      let N=q;for(let i=0;i<n;i++)if(q>>i&1)N|=C[i];
      assert(wt(N&J)>=wt(q),'physical weighted Hall');checks.hall++;if(!q)break;
     }
     // Integer augmentation on the actual two copies. Capacities a are integer.
     const dim=2*n+2,S=2*n,T=S+1,cap=Array.from({length:dim},()=>Array(dim).fill(0));
     for(let i=0;i<n;i++)if(I>>i&1){cap[S][i]=a[i];for(let j=0;j<n;j++)if(J>>j&1 && (i===j||C[i]>>j&1))cap[i][n+j]=b}
     for(let j=0;j<n;j++)if(J>>j&1)cap[n+j][T]=a[j];
     let v=0;while(true){
      const path=Array(dim).fill(-1),q=[S];path[S]=S;
      for(let k=0;k<q.length;k++)for(let j=0;j<dim;j++)if(path[j]<0&&cap[q[k]][j]>0){path[j]=q[k];q.push(j)}
      if(path[T]<0)break;
      let d=Infinity;for(let j=T;j!==S;j=path[j])d=Math.min(d,cap[path[j]][j]);
      for(let j=T;j!==S;j=path[j])cap[path[j]][j]-=d,cap[j][path[j]]+=d;v+=d;
     }
     assert(v===b,'exact saturated old transport');checks.stationarity++;
    }
   }
  }
  // Quotient radius after simultaneous disjoint exact modular contractions.
  const prob=Array.from({length:n},(_,i)=>1+((i+2)*(e+3)%11));
  function raw(A,mu){let z=0;for(let i=0;i<A.length;i++){z=Math.max(z,mu[i]);let q=0;for(let j=0;j<A.length;j++)if(A[i]>>j&1)q+=mu[j];z=Math.max(z,q)}return z}
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
   let M=(1<<a)|(1<<b),F=(W[a]^W[b])&~M,q=Array.from({length:n},(_,i)=>i).filter(i=>!(F>>i&1)&&i!==b);
   let wn=q.map(i=>q.reduce((r,j,k)=>r+((W[i]>>j&1)?1<<k:0),0));
   let pm=q.map(i=>i===a?prob[a]+prob[b]:prob[i]);
   if((W[a]&W[b]&~M)===0)continue;
   assert(raw(wn,pm)<=raw(W,prob),'common neighbor pays compressed atom and sparse rows');checks.primeSurgery++;
  }
 }
}
for(let a=0;a<8;a++)for(let b=0;b<8;b++){
 const ok=(pop(a)===2&&pop(b)===2&&a!==b);
 let perm=false;for(let u=0;u<3;u++)for(let v=0;v<3;v++)for(let w=0;w<3;w++)if(new Set([u,v,w]).size===3){
 if((a>>u&b>>u&1)&&(a>>v&1)&&!(b>>v&1)&&!(a>>w&1)&&(b>>w&1))perm=true;
 }
 assert(ok===perm,'donor permutation');checks.signSwap++;
}
for(let i=1;i<=128;i++)for(let j=1;j<=128;j++){
 const m=[i/(i+j),j/(i+j)],rp=2+((i+3*j)%7)/11,k=[Math.sin(i),Math.cos(j)];
 const x=m.reduce((s,w,k0)=>s+Math.pow(w,rp)*Math.exp(k[k0]),0);
 const y=Math.exp(m.reduce((s,w,k0)=>s+w*((rp-1)*Math.log(w)+k[k0]),0));
 assert(x+1e-12>=y,'weighted active energy selector Jensen');checks.energyJensen++;
}
const N=13,P=13/6,adj=(x,y)=>[1,3,4,9,10,12].includes((x-y+13)%13);
const h={x:8,a:0,b:1,zA:9,zB:11},U=[10], Hmass=1/13;
assert(!adj(h.a,h.x)&&!adj(h.b,h.x)&&adj(h.a,h.zA)&&!adj(h.b,h.zA)&&!adj(h.a,h.zB)&&adj(h.b,h.zB)&&adj(h.x,h.zA)&&adj(h.x,h.zB),'exact Paley paid arms');
assert(!adj(h.x,U[0]),'same center lacks q');let pi=0;for(let x=0;x<N;x++)if(adj(x,U[0]))pi+=P/(N*N);
assert(Math.abs(pi-1/N)<1e-12,'global active trace credit positive');checks.provenanceBoundary++;
// Check cut accounting directly over all subsets of six physical histories and five receivers on deterministic weighted fixtures.
for(let seed=1;seed<=64;seed++){
 const n=7, mu=1/n,p=2, hmass=1/12,idx=[0,1,2,3,4,5],recv=[0,1,2,3,4],u=1/3;
 const edge=(x,q)=>x!==q&&((x+q+seed)%3!==0),pass=(h,q)=>((h*7+q*3+seed)%5>0);
 const omega=idx.map(()=>hmass/3),mU=recv.length*mu;
 for(let R=0;R<64;R++)for(let T=0;T<32;T++){
  let old=0,surv=0;for(const x of idx)for(const q of recv)if((R>>x&1)&&!(T>>q&1)&&edge(x,q)&&pass(x,q)){
   const C=mu*mu/(mU*u),source=hmass*mu/u,g=omega[x]*p*mu;
   old+=Math.min(source,C);surv+=g;
  }
  assert(surv<=old+1e-12,'native history cut edge minimum');checks.activeCut++;
 }
}
// Exact chord-word enumeration on a certified finite Paley13 owner.
const WQ=[1,3,12],WP=[4,9,10],WR=[5,6,11],WX=[7,8],masks=new Set();
let rooted=0;
for(const a of WQ)for(const b of WP)for(const c of WR)for(const x of WX)if(adj(a,x)&&adj(b,x)&&adj(c,x)){
 masks.add([adj(a,b),adj(a,c),adj(b,c)].map(Number).join(''));rooted++;
}
assert(rooted===8 && [...masks].sort().join(',')==='001,010,011,100,101,110','physical cyclic sign obstruction');
checks.paleyChordRecords=rooted;
checks.paleyNegativeClosingPaths=0;
for(const a of [0,1])for(const b of [2,12])for(const c of [5,9])if(adj(a,b)&&adj(b,c)){
 assert(adj(a,c),'prescribed negative closing absent');checks.paleyNegativeClosingPaths++;
}
assert(checks.paleyNegativeClosingPaths===2,'two literal paths');
// Guard-conditioned crossing LP pointwise charge; heterogeneous weights and history loads.
checks.guardConditionalCut=0;
for(const U of [.01,.1,.4,.9])for(const cx of [1,2,7,23])
for(let i=1;i<=12;i++)for(let j=1;j<=12;j++)for(let d=0;d<=8;d++){
 const mx=i/200,mq=j/1000,ux=i/31,uq=j/37,k=cx*mx*d/8;
 const a=mq/U/Math.max(ux,uq)*k;
 const b=Math.min(mx*mq/U/Math.max(ux,uq),mq/uq*k)*Math.max(cx,1/U);
 assert(a<=b+1e-12,'guard conditional native mincut');checks.guardConditionalCut++;
}
checks.depthEntropy=0;
const e0=x=>x>0?-x*Math.log(x):0;
const H=arr=>arr.reduce((s,x)=>s+e0(x),0);
for(let cut=0;cut<=25;cut++)for(let z=0;z<=25-cut;z++){
 const th=[cut/25,z/25,(25-cut-z)/25],sub=th[2];
 assert(H(th)<=H([sub,1-sub])+(1-sub)*Math.log(2)+1e-12,'actual layer entropy bound');checks.depthEntropy++;
}

console.log(JSON.stringify(checks));
