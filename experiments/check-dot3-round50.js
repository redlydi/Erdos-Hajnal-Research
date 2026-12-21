/* Round 50 finite sanity tests (not an asymptotic proof). */
(() => {
 let seed=5050, ncases=0, legal=0, max2=0, max3=0, nonempty=0;const U=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 const check=(v,m)=>{if(!v)throw Error(m)};
 function dual(recs,cost) {
  const H=cost.length,L=recs.length,D=H+L+1, A=Array.from({length:H+1},()=>Array(D).fill(0));
  for(let i=0;i<H;i++){A[i][L+i]=1;A[i][D-1]=cost[i]}
  recs.forEach((xs,j)=>{A[H][j]=-1;for(let i of xs)A[i][j]=1});
  for(let iter=0;iter<10000;iter++){
   const j=A[H].findIndex((z,k)=>k<D-1&&z< -1e-9);
   if(j<0)return [A[H][D-1],A[H].slice(L,L+H)];
   let r=-1;for(let i=0;i<H;i++)if(A[i][j]>1e-9&&(r<0||A[i][D-1]/A[i][j]<A[r][D-1]/A[r][j]-1e-9))r=i;
   check(r>=0,'unbounded'); const a=A[r][j]; for(let k=0;k<D;k++)A[r][k]/=a;
   for(let i=0;i<=H;i++)if(i!==r){const f=A[i][j];for(let k=0;k<D;k++)A[i][k]-=f*A[r][k]}
  }throw Error('simplex iteration limit')
 }
 function cut(pairs,c){
  const ids=[...new Set(pairs.flat())]; let best=Infinity,ans=[];
  for(let m=0;m<2**ids.length;m++){const S=ids.filter((x,i)=>m&(1<<i));const v=S.reduce((s,j)=>s+c[j],0);
   if(v<best&&pairs.every(r=>r.some(j=>S.includes(j)))){best=v;ans=S;}
  }return ans;
 }
 for(let i=0;i<1200;i++){
  const S=(U()>>>18)&15, R=(U()>>>17)&15;
  const c=Array.from({length:24},()=> (U()>>>20)%8);const rec=[];
  for(let t=0;t<16;t++){const a=t&1,b=(t>>1)&1,z=(t>>2)&1,d=(t>>3)&1,ac=2*a+z,bd=2*b+d;
   if((S&(1<<ac))&&(R&(1<<bd)))rec.push({b,d,es:[2*a+b,4+2*b+z,8+2*a+d,12+2*d+z,16+ac,20+bd]})
  }
  ncases++;legal+=rec.length;if(rec.length)nonempty++;
  for(const full of [false,true]){
   const cs=c.slice(0,full?24:16);const [opt,f]=dual(rec.map(t=>t.es.slice(0,full?6:4)),cs);
   const groups=full?3:2, split=Array.from({length:groups},(_,i)=>cs.slice(i*8,(i+1)*8).reduce((s,v,j)=>s+v*f[i*8+j],0));
   const tt=split.map(v=>Math.sqrt(Math.max(0,v))+1e-6);const den=tt.reduce((s,v)=>s+v,0);const threshold=tt.map(v=>v/den);
   const kill=new Set();for(let g=0;g<2;g++)for(let pivot=0;pivot<2;pivot++){
    const edges=rec.filter(t=>(g===0?t.b:t.d)===pivot).map(t=>t.es.slice(g*2,g*2+2)).filter(es=>f[es[0]]+f[es[1]]>=threshold[g]-1e-8);
    cut(edges,c).forEach(j=>kill.add(j));
   }
   if(full)cut(rec.map(t=>t.es.slice(4,6)).filter(es=>f[es[0]]+f[es[1]]>=threshold[2]-1e-8),c).forEach(j=>kill.add(j));
   check(rec.every(t=>t.es.some(j=>kill.has(j))),'surviving literal record');
   const cost=[...kill].reduce((s,j)=>s+c[j],0);
   check(cost<=groups*opt+0.02,'rounding factor');
   if(opt>0){if(full)max3=Math.max(max3,cost/opt);else max2=Math.max(max2,cost/opt);}
  }
 }
 // A literal five-record odd-cycle native nonintegrality certificate.
 const cyclic=[[0,0,0,0],[1,1,0,0],[1,1,1,1],[2,0,1,1],[0,0,1,2]], legs=[[0,1],[1,2],[0,3],[2,3]];
 const map=legs.map(([a,b])=>[...new Set(cyclic.map(t=>t[a]+','+t[b]))]);
 let size=0;const maps=map.map(u=>new Map(u.map(k=>[k,size++])));const old=Array(size).fill(1), real=[];
 for(let a=0;a<3;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)for(let d=0;d<3;d++){
  const t=[a,b,c,d], es=legs.map(([i,j],k)=>maps[k].get(t[i]+','+t[j]));if(es.every(e=>e!==undefined))real.push(es);
 }
 check(real.length===5&&Math.abs(dual(real,old)[0]-2.5)<1e-8,'odd integral gap packing');
 let min=Infinity; for(let x=0;x<2**size;x++){
   const sel=old.map((_,j)=>j).filter(j=>x&(1<<j));
   if(sel.length<min&&real.every(r=>r.some(j=>sel.includes(j))))min=sel.length;
 } check(min===3,'odd integral gap deletion');
 const ACr=new Set(cyclic.map(t=>t[0]+','+t[2])), BDr=new Set(cyclic.map(t=>t[1]+','+t[3]));let raw=0,joint=0,diagA=0,diagB=0;
 for(let a=0;a<3;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)for(let d=0;d<3;d++){
  const t=[a,b,c,d];
  if(!legs.every(([i,j],k)=>map[k].includes(t[i]+','+t[j]) || (k===2 && ((a===2&&d===0)||(a===1&&d===2)))))continue;
  raw++;const x=ACr.has(a+','+c),y=BDr.has(b+','+d);joint+=x&&y;diagA+=x;diagB+=y;
 }check(raw===7&&joint===5&&diagA===6&&diagB===6,'active diagonal odd gap');
 const [A,B,C,D]=[[0,1,4],[3,5,10],[2,7,9],[8,11,12]], ps=new Set([1,3,4,9,10,12]);
 const adj=(a,b)=>ps.has((a-b+13)%13);let paley=0;
 for(const a of A)for(const b of B)for(const c of C)for(const d of D)
  if(!adj(a,b)&&adj(b,c)&&adj(a,d)&&!adj(d,c)&&!adj(a,c)&&!adj(b,d))paley++;
 check(!paley,'literal Paley signed return');
 const res={ncases,nonempty,legal,max2,max3,oddGap:[2.5,3],activeDiagonals:[raw,diagA,diagB,joint],paley};console.log(JSON.stringify(res));return res
})()
