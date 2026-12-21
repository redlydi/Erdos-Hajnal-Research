"use strict";
const out={};const assert=(x,s)=>{if(!x)throw Error(s)};
let seed=635171;const rnd=n=>((seed=(1664525*seed+1013904223)>>>0)%n);
for(let tr=0;tr<2000;tr++){
 const q=Array.from({length:3},()=>Array.from({length:3},()=>rnd(5)));
 const a=q.map(r=>r.reduce((x,y)=>x+y,0)), b=q[0].map((_,j)=>q.reduce((s,r)=>s+r[j],0));
 const s=q.reduce((u,r,i)=>u+r.reduce((v,t,j)=>v+(t?a[i]*b[j]:0),0),0);
 assert(a.reduce((u,v)=>u+v*v,0)<=s && b.reduce((u,v)=>u+v*v,0)<=s, "actual foreign bill dominates collisions");
}
out.actualCollisionTables=2000;
let guards=0;
for(let k=3;k<=12;k++)for(let copies=3;copies<=8;copies++){
 const c=0, N=4*k*copies, mod=(i,n)=>((i%n)+n)%n;
 const V=[];for(let i=0;i<copies;i++)for(let l=0;l<2;l++)for(let a=0;a<2*k;a++)V.push([i,l,a]);
 const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1]&&x[2]===y[2];
 const e=(x,y)=>{if(x[0]===y[0]&&x[1]===y[1]&&(x[2]<k)!==(y[2]<k))return true;if(x[1]===y[1]||x[2]!==y[2])return false; if(x[2]!==c)return x[0]===y[0];return x[1]===0?y[0]===mod(x[0]+1,copies):x[0]===mod(y[0]+1,copies)};
 const ns=V.map(x=>V.filter(y=>e(x,y)));assert(ns.every(n=>n.length===k+1)&&V.length===N,"switched degree");
 for(let i=0;i<copies;i++)for(let a=1;a<k;a++)for(let b=1;b<k;b++)if(a!==b){
   const x=[i,0,a],y=[i,1,b],X=V.filter(z=>e(x,z)),Y=V.filter(z=>e(y,z));
   assert(!e(x,y)&&!X.some(u=>Y.some(v=>eq(u,v))),"true cofibers");
   assert(X.flatMap(u=>Y.filter(v=>e(u,v))).length===3*k,"actual cross count");
   const mate=u=>u[2]===a?[i,1,k]:(u[2]===k?[i,0,b]:[i,1,u[2]]);
   assert(X.every(u=>e(u,mate(u))&&Y.some(v=>eq(v,mate(u)))),"exact matching");
   assert(new Set(X.map(u=>mate(u).join())).size===k+1,"distinct receivers");guards++;
 }
}
out.fixedAgeGuardChecks=guards;
let total=0;
for(let n=2;n<=5;n++){
 const a= n<3 ? 1/5:1/4, d=(1-a)/n, g=Math.ceil(n*a/(1-a))+1;
 const cells=Array.from({length:n},(_,c)=>Array.from({length:n},(_,i)=>[i,(c-i+n)%n,c]));
 let mx=0, cnt=0;
 function test(x,y,k,mass){if(k===n){mx=Math.max(mx,mass);cnt++;return;}test(x,y,k+1,mass);for(const r of cells[k])if((r[2]>=g||x<0||r[0]===x)&&(r[2]>=g||y<0||r[1]===y))test(x,y,k+1,mass+d);}
 for(let x=-1;x<n;x++)for(let y=-1;y<n;y++)if(x<0||y<0||x!==y)test(x,y,0,a*(+(x>=0)+ +(y>=0)));
 assert(Math.abs(mx-1)<1e-10,"exact stable budget");total+=cnt;
}
out.gridCompatibleWitnesses=total;
for(let k=2;k<15;k++){const a=1/k, d=Math.log(2);assert((Math.E**2/32)*d**3<1,"unit cubic test");assert(a+a-1<=0,"narrow packet sanity")}

let gapCases=0;
const masks=[0,1,2,3], bits=(x)=>((x&1)+((x>>1)&1)), H=z=>z>0&&z<1?-z*Math.log(z)-(1-z)*Math.log(1-z):0;
for(let g=0;g<64;g++){
 const E=Array.from({length:4},()=>Array(4).fill(false));let l=0;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)E[i][j]=E[j][i]=!!((g>>l++)&1);
 const deg=E.map(r=>r.reduce((s,e)=>s+ +e,0));if(deg.some(x=>x!==deg[0]))continue;
 let a=0;
 for(let k=1;k<16;k++){
   let ok=true;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if((k>>i&1)&&(k>>j&1)&&E[i][j])ok=false;
   if(ok)a=Math.max(a,k.toString(2).split("1").length-1);
 }
 for(let i=1;i<4;i++){
   const X=[0,i],Y=[1,2,3].filter(j=>j!==i), ax=E[X[0]][X[1]]?1:2, ay=E[Y[0]][Y[1]]?1:2;
   const gap=Math.log(2)-Math.log(a)+(Math.log(ax)+Math.log(ay))/2;
   let m=Infinity;for(const u of masks)for(const v of masks){
     let bill=(4-bits(u)-bits(v))/2;
     for(let j=0;j<2;j++)for(let k=0;k<2;k++)if((u>>j&1)&&(v>>k&1)&&E[X[j]][Y[k]])bill+=a/4;
     m=Math.min(m,bill);
   }
   assert(m+1e-12>=(Math.E**2/32)*gap**3,"unit entropy cubic");
   if(m<=1/16)assert(gap<=H(2*Math.sqrt(m))+1e-12,"binary entropy reverse");
   gapCases++;
 }
}
out.exactRegularFourNodeEntropyCuts=gapCases;
console.log(JSON.stringify(out));
