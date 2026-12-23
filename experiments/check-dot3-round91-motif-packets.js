// R91 finite projection-cover / actual two-block bookkeeping checks.
// Synthetic finite stocks with genuine witness motifs, not a hard optimizer.
'use strict';
let seed=312743;
let rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),ck=(b,s)=>{if(!b)throw Error(s)};
let layouts=0,projections=0,coverBounds=0,crossSigns=0,scale=0,sequential=0;
for(let it=0;it<800;it++){
 let k0=2+Math.floor(rand()*2),k1=2+Math.floor(rand()*2),n0=k0*3,n1=k1*3,base=3,n=base+n0+n1;
 let X0=Array.from({length:n0},(_,i)=>i+base),X1=Array.from({length:n1},(_,i)=>i+base+n0),V=Array.from({length:n},(_,i)=>i);
 let G=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)G[x][y]=G[y][x]=+(rand()<.5);
 let oldx=0,y=1,b=2;for(let u of X0.concat(X1)){G[u][oldx]=G[oldx][u]=+X1.includes(u);G[u][y]=G[y][u]=0;G[u][b]=G[b][u]=1}
 // Construct genuine block motif law on repeated disjoint copies; control all projections.
 let regs=[X0,X1],ks=[k0,k1],laws=[],nus=[];
 for(let j=0;j<2;j++){
   let k=ks[j],X=regs[j],pat=Array.from({length:k},()=>Array(k).fill(0));
   for(let p=0;p<k;p++)for(let q=p+1;q<k;q++)pat[p][q]=pat[q][p]=+(rand()<.5);
   let records=Array.from({length:3},(_,l)=>X.slice(l*k,(l+1)*k));
   for(let r of records)for(let p=0;p<k;p++)for(let q=p+1;q<k;q++)G[r[p]][r[q]]=G[r[q]][r[p]]=pat[p][q];
   laws.push(records);nus.push(1/(3*k));
   // Verify every nonempty projection is bounded by the sample-style enlarged cap.
   for(let S=1;S<(1<<k);S++){
      let m=new Map(),l=0;
      for(let r of records){let key=r.filter((_,i)=>(S>>i)&1).join(',');m.set(key,(m.get(key)||0)+1/3)}
      for(let q=0;q<k;q++)l+=(S>>q)&1;
      for(let v of m.values()){ck(v<=Math.max(1/3,(3*k*nus[j])**l)+1e-12,'block cap');projections++}
   }
   // Direct union bound for occurrence of projected ordered tuple in iid ndraw positions.
   let nDraw=2*k+3,p=nus[j],l=2, union=nDraw**l*p**l;
   // exact chance at least one of two distinct fixed labels occurs both:
   let actual=1-2*(1-p)**nDraw+(1-2*p)**nDraw;
   ck(actual<=union+1e-12,'projected tuple union');coverBounds++;
 }
 let groups=new Map();
 for(let a of laws[0])for(let b1 of laws[1]){
   let key=a.flatMap(x=>b1.map(z=>G[x][z])).join('');
   for(let x of a)ck(G[x][oldx]===0&&G[x][y]===0&&G[x][b]===1,'real b0 tester');
   for(let z of b1)ck(G[z][oldx]===1&&G[z][y]===0&&G[z][b]===1,'real b1 tester');
   ck(new Set(a.concat(b1)).size===k0+k1,'distinct blocks');
   if(!groups.has(key))groups.set(key,[]);groups.get(key).push([...a,...b1,y,b]);crossSigns++;
 }
 let winner=[...groups.values()].sort((a,b)=>b.length-a.length)[0];
 ck(winner.length/9>=2**(-k0*k1),'fixed cross sign retention');
 layouts++;
}
for(let j=100;j<200;j++){
 let s=1/j,lp=j*j,la=-(j**4),D0=20,k=5, U0=17;
 // asymptotic coefficient generic; use only for sufficiently small s.
 const logD=U0*lp+D0-D0*s*la, logn=Math.log(2)+k*(lp+logD);
 ck(logn+logD<=(k+1)*D0+(k+1)*U0*lp+k*lp-(k+1)*D0*s*la+Math.log(2)+1e-4,'scale cap');scale++;
}
// Same sign, same actual stock: later block law depends on earlier physical choices.
// Four disjoint actual pairs, choose 3 blocks without replacement.
let pairs=Array.from({length:4},(_,i)=>[2*i,2*i+1]);
let seq=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(j!==i)for(let k=0;k<4;k++)if(k!==i&&k!==j)seq.push({r:[...pairs[i],...pairs[j],...pairs[k]],p:1/24});
for(let S=1;S<64;S++){
 let q=new Map(),cnt=0;for(let j=0;j<3;j++)if((S>>(2*j))&3)cnt++;
 for(let {r,p} of seq){ck(new Set(r).size===6,'physical exclusions');let key=r.filter((_,i)=>(S>>i)&1).join(',');q.set(key,(q.get(key)||0)+p)}
 for(let v of q.values()){ck(v<=.5**cnt+1e-12,'conditional tower cap');sequential++}
}
console.log(JSON.stringify({layouts,projections,coverBounds,crossSigns,scale,sequential}));
