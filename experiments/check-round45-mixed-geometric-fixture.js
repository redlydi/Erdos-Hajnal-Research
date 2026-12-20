/* Finite audit of the geometric fixture, NOT a proof of all field sizes.
   Run: node experiments/check-round45-mixed-geometric-fixture.js */
"use strict";
function game(r,h,singletonVariant){
  function norm(v){const j=v.findIndex(a=>a!==0);if(j<0)return null;let x=1;while(x*v[j]%r!==1)x++;return v.map(a=>a*x%r);}
  const mod=x=>((x%r)+r)%r, key=v=>v.join(",");
  const P=[], map=new Map();
  for(let a=0;a<r;a++)for(let b=0;b<r;b++)for(let c=0;c<r;c++)for(let d=0;d<r;d++){
    const v=norm([a,b,c,d]);if(v&&!map.has(key(v))){map.set(key(v),P.length);P.push(v);}
  }
  const lines=new Map();
  const orth=(v,w)=>mod(v[0]*w[2]-v[2]*w[0]+v[1]*w[3]-v[3]*w[1])===0;
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(orth(P[i],P[j])){
    const V=[j];for(let x=0;x<r;x++)V.push(map.get(key(norm(P[i].map((a,t)=>mod(a+x*P[j][t]))))));
    V.sort((a,b)=>a-b);lines.set(V.join(","),V);
  }
  const n=P.length;if(n!==(r+1)*(r*r+1)||lines.size!==n)throw Error("projective count");
  const loc=[...lines.values()], pairSeen=new Set(), incidence=Array(n).fill(0);
  for(const s of loc){if(new Set(s).size!==r+1)throw Error("line size");for(const a of s){incidence[a]++;for(const b of s)if(a<b){const t=a*n+b;if(pairSeen.has(t))throw Error("two points on two lines");pairSeen.add(t);}}}
  if(incidence.some(x=>x!==r+1))throw Error("point degree");
  const full=(1<<h)-1, omit=singletonVariant?full-1:full;
  const valid=Array.from({length:full},(_,i)=>i+1).filter(x=>x!==omit);
  const a=Array.from({length:n+n*h+n*valid.length},()=>new Set());
  const join=(x,y)=>{a[x].add(y);a[y].add(x);};
  for(let i=0;i<n;i++){
    const start=n+i*h;for(let u=0;u<h;u++)for(let v=u+1;v<h;v++)join(start+u,start+v);
    loc[i].forEach((x,j)=>{const bits=singletonVariant?(1<<((j+2*i)%h)):valid[(j+3*i)%valid.length];for(let p=0;p<h;p++)if(bits>>p&1)join(x,start+p);});
    valid.forEach((bits,j)=>{for(let p=0;p<h;p++)if(bits>>p&1)join(n+n*h+i*valid.length+j,start+p);});
  }
  let steps=0;
  function checkCycle(k){
    for(let root=0;root<a.length;root++){
      const p=[root], used=new Set(p);
      function add(x){for(const z of a[x]){
        if(z<=root||used.has(z))continue;
        if(p.length===k-1){if(!a[z].has(root))continue;let chord=false;for(let j=1;j<p.length-1;j++)if(a[z].has(p[j]))chord=true;if(!chord)throw Error("forbidden cycle "+[...p,z]);}
        else {let chord=false;for(let j=0;j<p.length-1;j++)if(a[z].has(p[j]))chord=true;if(chord)continue;steps++;used.add(z);p.push(z);add(z);p.pop();used.delete(z);}
      }}
      add(root);
    }
  }
  checkCycle(5);checkCycle(6);
  const triangles=[];for(let x=0;x<a.length;x++)for(const y of a[x])if(y>x)for(const z of a[y])if(z>y&&a[x].has(z))triangles.push([x,y,z]);
  let pairs=0;for(let i=0;i<triangles.length;i++)for(let j=i+1;j<triangles.length;j++){
    const X=triangles[i],Y=triangles[j];if(X.some(x=>Y.includes(x)))continue;pairs++;
    if(X.every(x=>Y.filter(y=>a[x].has(y)).length===1)&&Y.every(y=>X.filter(x=>a[y].has(x)).length===1))throw Error("prism");
  }
  return {r,h,mixed:singletonVariant,labels:a.length,steps,disjointTrianglePairs:pairs,verified:true};
}
let checkedMarginals=0;
for(let h=2;h<=8;h++)for(let j=0;j<20;j++){
 const S=101n, z=Array.from({length:h},(_,i)=>BigInt(1+(17*i+31*j)%13)), full=(1<<h)-1;
 const bits=Array.from({length:full+1},(_,x)=>x.toString(2).replaceAll("0","").length);
 const Q=bits.map((_,x)=>z.reduce((v,t,i)=>v*(x>>i&1?t:S-t),1n));
 let ix=z.indexOf(z.reduce((a,b)=>a>b?a:b,0n));
 for(const W of h===2?[full]:[full,full^(1<<ix)]){
  const p=Q.map((q,m)=>q-((bits[m]&1)===(bits[W]&1)?Q[W]:-Q[W]));
  if(p[W]!==0n||p.some(x=>x<0n))throw Error("invalid parity law");
  for(let i=0;i<h;i++)for(let u=0;u<=full;u++)if(!(u>>i&1)){
    if(p[u]+p[u^(1<<i)]!==Q[u]+Q[u^(1<<i)])throw Error("proper marginal changed");
    checkedMarginals++;
  }
 }
}
console.log(JSON.stringify({geometry:[game(2,2,false),game(2,3,false),game(2,4,true),game(3,3,true)],checkedMarginals}));
