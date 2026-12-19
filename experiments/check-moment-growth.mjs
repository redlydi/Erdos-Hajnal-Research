import assert from "node:assert/strict";
const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
const bit=(x,j)=>(x>>j)&1;
let spinGraphs=0,spinAssignments=0,cliqueClusterCases=0, momentCases=0;
for(let n=2;n<=6;n++){
 const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let tri=0,quad=0;
 for(let q=0;q<1<<E.length;q++){
   let odd=0;for(let i=0;i<E.length;i++)if(bit(q,i)){const [u,v]=E[i];odd^=(1<<u)|(1<<v);}
   let s=0;for(let spin=0;spin<1<<n;spin++){s+=pop(spin&odd)%2?-1:1;spinAssignments++;}
   assert.equal(s,odd?0:1<<n);
   if(!odd&&pop(q)===3)tri++;
   if(!odd&&pop(q)===4)quad++;
   spinGraphs++;
 }
 assert.equal(tri,n*(n-1)*(n-2)/6);assert.equal(quad,n<4?0:n*(n-1)*(n-2)*(n-3)/8);
}
const power=(a,b)=>BigInt(a)**BigInt(b);
function falling(n,k){let m=1n;for(let j=0;j<k;j++){if(j>=n)return 0n;m*=BigInt(n-j);}return m;}
for(let k=2;k<=128;k++){
  const nk=BigInt(k)+falling(k,k),n2k=BigInt(k);
  assert(n2k*power(k,k-1)<=nk*nk);
  assert.equal(falling(k,2*k),0n);
  cliqueClusterCases++;
}
// Signed-permutation/fractional rounding finite fixture: integer alphabet
// expresses a nontrivial rational auxiliary kernel in both colors.
// Check the generalized Holder moment monotonicity by integer powers.
for(let mask=0;mask<64;mask++){
 const W=Array.from({length:3},()=>Array(3).fill(0));
 let l=0;for(let i=0;i<3;i++)for(let j=i;j<3;j++)W[i][j]=W[j][i]=bit(mask,l++)?1:2;
 for(let col=0;col<2;col++){
   const sums=[0,0];
   for(let t=0;t<2;t++){
      const n=t+3;for(let q=0;q<3**n;q++){let v=q,ls=[];for(let j=0;j<n;j++){ls.push(v%3);v=Math.floor(v/3);}
        let a=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const h=W[ls[i]][ls[j]];a*=col?3-h:h;} sums[t]+=a;
      }
   }
   assert(power(sums[1],3)*power(3,24)<=power(sums[0],4)*power(3,30));momentCases++;
 }
}
console.log(JSON.stringify({spinGraphs,spinAssignments,cliqueClusterCases,momentCases}));
