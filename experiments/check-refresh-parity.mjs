// Exact checks of the finite rectangle and parity identities.
import assert from "node:assert/strict";
let matrices=0,rectangles=0,armPairs=0,slotBounds=0;
const bit=(x,j)=>(x>>j)&1;
const parity=x=>{let p=0;for(;x;x&=x-1)p^=1;return p;};
for(let m=0;m<512;m++){
 const f=(i,j)=>bit(m,3*i+j);
 let p=0,row=0,col=0,R=0,minErr=10;
 for(let i=0;i<3;i++){let s=0,t=0;for(let j=0;j<3;j++){s+=f(i,j);t+=f(j,i);}p+=s;row=Math.max(row,s);col=Math.max(col,t);}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   let e=0;for(let u=0;u<3;u++)for(let v=0;v<3;v++){
     const a=f(i,j)^f(i,v)^f(u,j)^f(u,v);e+=a;R+=a;rectangles++;
   } minErr=Math.min(minErr,e);
 }
 assert(minErr*9<=R);assert(R>=36*p-24*Math.max(row,col)*p-4*p*p);
 if(R===0) assert.equal(minErr,0);matrices++;
}
const laws=[];
for(let c=1;c<81;c++){let a=[],n=c;for(let k=0;k<4;k++){a.push(n%3);n=Math.floor(n/3);}
 const T=a.reduce((s,v)=>s+v,0);const gaps=[0,1].map(i=>{
   const w=[0,0];for(let s=0;s<4;s++)w[bit(s,i)]+=a[s];
   const span=w[0]*w[1];if(!span)return [1,1];
   // In a two-point space the optimal marginal-label gap is E Var(g|rest)/Var(g).
   // Multiply the two nonzero conditional denominators to get integer numerator & denominator.
   const u=a[0]+a[1<<i], v=a[1<<(1-i)]+a[3], cost=(u||1)*(v||1);
   return [T*(a[0]*a[1<<i]*(v||1)+a[1<<(1-i)]*a[3]*(u||1)), cost*span];
 });laws.push({a,T,gaps});}
for(const {a,T,gaps} of laws)for(const {a:b,T:S,gaps:h} of laws){
 // Slot real edge functions are chosen from three well-defined binary 2x2 matrices.
 for(const fs of [[8,8,8,8],[6,9,10,12],[1,2,4,8]]){
  const g=(i,j,u,v)=>bit(fs[2*i+j],2*u+v);
  let z=0;for(let x=0;x<4;x++)for(let y=0;y<4;y++){
   let q=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++)q^=g(i,j,bit(x,i),bit(y,j)); z+=q*a[x]*b[y];
  }
  z=Math.min(z,T*S-z); armPairs++;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
   let R=0;for(let x=0;x<4;x++)for(let X=0;X<4;X++)for(let y=0;y<4;y++)for(let Y=0;Y<4;Y++){
     const u=bit(x,i),U=bit(X,i),v=bit(y,j),V=bit(Y,j);
     R+=(g(i,j,u,v)^g(i,j,U,v)^g(i,j,u,V)^g(i,j,U,V))*a[x]*a[X]*b[y]*b[Y];
   }
   assert(R*gaps[i][0]*h[j][0]<=4*z*T*S*gaps[i][1]*h[j][1]);slotBounds++;
  }
 }
}
const even=[0,3,5,6]; const counts=Array(512).fill(0);
for(let I=0;I<64;I++)for(let J=0;J<64;J++){
 let M=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const a=bit(even[(I>>(2*i))&3],j),b=bit(even[(J>>(2*j))&3],i);M|=(a^b)<<(3*i+j);
 }counts[M]++;
}
assert(counts.every((v,i)=>v===(parity(i)?0:16)));
console.log(JSON.stringify({matrices,rectangles,armPairs,slotBounds,evenParityWords:counts.filter(Boolean).length}));

// Independent exact integration checks for the shared-supplier sampling
// and the weighted packet-mass identity, beyond the refresh module.
let supplierFamilies=0,supplierMomentChecks=0,energyChecks=0,energyEqual=0;
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const subsets=[...Array(16).keys()];
for(let X=0;X<4096;X++){
 const banks=[X&15,(X>>4)&15,(X>>8)&15];
 const counts=Array(8).fill(0);
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
   const L=(1<<a)|(1<<b)|(1<<c); let chosen=0;
   for(let j=0;j<3;j++)if((banks[j]&L)===L)chosen|=1<<j;
   for(let r=1;r<8;r++)if((chosen&r)===r)counts[r]++;
 }
 for(let r=1;r<8;r++){
   let M=15;for(let j=0;j<3;j++)if(bit(r,j))M&=banks[j];
   assert.equal(counts[r],pop(M)**3);supplierMomentChecks++;
 }
 supplierFamilies++;
}
for(let graph=0;graph<64;graph++){
 const N=[1,2,4,8];let slot=0;
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++) if(bit(graph,slot++)){N[i]|=1<<j;N[j]|=1<<i;}
 const feasible=subsets.filter(s=>N.every((n,i)=>!(bit(s,i)&&(n&s)!==(1<<i))));
 for(let wc=0;wc<81;wc++){
   let a=wc,w=[];for(let i=0;i<4;i++){w.push(1+a%3);a=Math.floor(a/3);}
   const W=Math.max(...feasible.map(s=>w.reduce((acc,v,i)=>acc+v*bit(s,i),0)));
   for(let k0=0;k0<=6;k0++)for(let k1=0;k1<=6-k0;k1++)for(let k2=0;k2<=6-k0-k1;k2++){
     const k=[k0,k1,k2,6-k0-k1-k2];
     const lhs=W*k.reduce((a,v,i)=>a+(6/w[i])*v*k.reduce((b,u,j)=>b+u*bit(N[i],j),0),0);
     assert(lhs>=216);energyChecks++;if(lhs===216)energyEqual++;
   }
 }
}
console.log(JSON.stringify({supplierFamilies,supplierMomentChecks,energyChecks,energyEqual}));
