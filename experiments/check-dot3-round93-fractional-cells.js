// R93 overlapping fractional cells: exact activation expectation/collision audits + actual pushed rows.
'use strict';
let seed=62173;
let rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),sum=a=>a.reduce((x,y)=>x+y,0),ck=(b,s)=>{if(!b)throw Error(s)};
let graphs=0,subsets=0,conditional=0,rows=0,duals=0,scale=0;
for(let it=0;it<800;it++){
 const n=7+Math.floor(rnd()*3),h=3,k=4+Math.floor(rnd()*4);
 let w=Array.from({length:n},()=>.5+rnd()),total=sum(w);w=w.map(x=>x/total);
 let A=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)A[x][y]=A[y][x]=+(rnd()<.4);
 const old=w.map((_,z)=>sum(w.map((m,v)=>m*A[z][v]))),y=Math.max(...w,...old);
 let C=[],seen=new Set();
 for(let j=0;j<k;j++){let v=[];while(v.length<2+Math.floor(rnd()*2)){let z=Math.floor(rnd()*n);if(!v.includes(z))v.push(z)}v=v.sort((a,b)=>a-b);let key=v.join(',');if(!seen.has(key)){C.push(v);seen.add(key)}}
 if(!C.length)continue;
 let c=C.map(v=>sum(v.map(z=>w[z]))),a=Math.max(...c);if(a>y+1e-12)continue;
 let t=C.map(()=>.002+.015*rnd()),load=w.map((_,z)=>sum(C.map((v,j)=>v.includes(z)?t[j]:0))),ell=Math.max(...load),q=sum(t.map((u,j)=>u*c[j]));
 if(ell>1/(2*h))throw Error('load too high');
 let overlap=C.map((v,i)=>C.map((u,j)=>i!==j&&v.some(x=>u.includes(x))));
 let conditionalR=C.map(()=>0), ER=0;
 let Q=C.map((v,j)=>{let p=v.map(z=>w[z]/c[j]);let u=p.map(()=>rnd()*2-1),mean=sum(u.map((x,i)=>x*p[i]));return p.map((a,i)=>a*(1+(u[i]-mean)/2))});
 Q.forEach((v,j)=>{ck(Math.abs(sum(v)-1)<1e-12,'bias sum');v.forEach((q,i)=>ck(q>=0&&q<=2*w[C[j][i]]/c[j]+1e-12,'bias cap'))});
 for(let S=0;S<(1<<C.length);S++){
   let active=C.map((_,i)=>i).filter(i=>(S>>i)&1),keep=active.filter(i=>!active.some(j=>overlap[i][j]));
   let discard=active.filter(i=>!keep.includes(i)),R=sum(discard.map(i=>c[i])),prob=t.reduce((z,p,i)=>z*(((S>>i)&1)?p:1-p),1);
   ER+=prob*R;for(let i of active)conditionalR[i]+=prob*R/t[i];
   // deterministic actual rep choices are enough to check degree identity for all selections;
   // choose rep from the actual biased distributions.
   let rep=C.map((v,i)=>{let a0=rnd();for(let j=0;j<v.length;j++){a0-=Q[i][j];if(a0<=0)return v[j]}return v[v.length-1]});
   let live=w.map((_,z)=>z).filter(z=>!keep.some(i=>C[i].includes(z)&&z!==rep[i]));
   let mass=z=>{let i=keep.find(i=>rep[i]===z);return i===undefined?w[z]:c[i]};
   for(let z of live){
     let unaltered=old[z]+sum(active.map(i=>c[i]*A[z][rep[i]]-sum(C[i].map(v=>w[v]*A[z][v]))));
     let actual=sum(live.map(v=>v===z?0:mass(v)*A[z][v]));
     let keptformula=old[z]+sum(keep.map(i=>c[i]*A[z][rep[i]]-sum(C[i].map(v=>w[v]*A[z][v]))));
     ck(Math.abs(actual-keptformula)<1e-11&&actual<=unaltered+R+1e-11,'actual pushed row');rows++;
   }
   subsets++;
 }
 ck(ER<=h*ell*q+1e-12,'collision expected');
 for(let v of conditionalR){ck(v<=h*ell*q+a*(1+h*ell)+1e-12,'conditional collision expected');conditional++}
 // Exact fractional-row dual defect algebra for random probability nu.
 let nu=w.map(()=>rnd()),tot=sum(nu);nu=nu.map(z=>z/tot);
 let d=old.map((v,z)=>v+sum(C.map((V,i)=>t[i]*(c[i]*sum(V.map((u,j)=>Q[i][j]*A[z][u]))-sum(V.map(u=>w[u]*A[z][u]))))));
 let mixed=sum(nu.map((p,z)=>p*d[z])),formula=sum(nu.map((p,z)=>p*old[z]));
 for(let i=0;i<C.length;i++){
   let g=C[i].map(v=>sum(nu.map((p,z)=>p*A[z][v]))),mean=sum(g.map((v,j)=>v*w[C[i][j]]/c[i]));
   formula+=t[i]*c[i]*(sum(Q[i].map((p,j)=>p*g[j]))-mean);
   let ord=g.map((_,j)=>j).sort((j,k)=>g[j]-g[k]),rem=1,low=0;
   for(let j of ord){let b=Math.min(rem,2*w[C[i][j]]/c[i]);low+=b*g[j];rem-=b}
   let mad=sum(g.map((v,j)=>w[C[i][j]]/c[i]*Math.abs(v-mean)));
   ck(mean-low>=mad/2-1e-11&&mean-low<=mad+1e-11,'dual spread');duals++;
 }
 ck(Math.abs(mixed-formula)<1e-11,'full row mixture expectation');
 graphs++;
}
for(let k=60;k<140;k++){let s=1/k,la=-(k**4),logp=k*k,A=3,d=4,a0log=-2*logp; 
 // Wide grade, inverse-cell mass activation: t*c = a^(3/4) P exactly.
 let logc=la-.8/s,logP=a0log+s*la,logt=.75*la+logP-logc;
 ck(Math.abs((logt+logc)-(.75*la+logP))<1e-5,'exact inverse activation');
 let load=A*logp+(.75-d*s)*la+1/s;
 ck(load<=A*logp+(.75-d*s-2/logp)*la+1e-5,'wide load bound');
 let logQ=.75*la+logP;ck(logQ-la>=-la/8,'wide grade Q/a');scale++;
}
console.log(JSON.stringify({graphs,subsets,conditional,rows,duals,scale}));
