import assert from "node:assert/strict";
const bit=(x,j)=>(x>>j)&1;
let phases=0,rows=0,fans=0,wideRemovals=0;
for(let n=1;n<=64;n++) for(let a=0;a<=n;a++) for(let b=0;b<=n;b++){
  const wrong=a*(n-b)+(n-a)*b, x=2*a<=n, y=2*b<=n;
  const losses=x===y ? x?[2*a,2*b]:[2*(n-a),2*(n-b)] : [n,n];
  for(const z of losses) assert(z*n<=2*wrong);
  phases++;
}
for(let c=0;c<64;c++){
 const [f,h,s,t,a,b]=[0,1,2,3,4,5].map(j=>bit(c,j));
 assert.equal(f^h^a^b,(f^s^a)^(s^t^b)^(t^h));fans++;
}
for(let G=0;G<4096;G++){
 const pairs=[[0,1],[0,2],[1,2]], adj=Array(6).fill(0);
 const loss=[0,0,0];let sumR=0;
 for(let h=0;h<3;h++){
  const [i,j]=pairs[h],m=(G>>(4*h))&15;
  let p=0;for(let u=0;u<2;u++)for(let v=0;v<2;v++)if(bit(m,2*u+v)){
   p++;const s=2*i+u,t=2*j+v;adj[s]|=1<<t;adj[t]|=1<<s;
  }
  const R=[0,1,2,3].reduce((x,y)=>x^bit(m,y),0)*4; // out of 16 ordered rectangles
  sumR+=R;loss[i]+=4*p+R;loss[j]+=4*p+R;
  assert(R<=16*p);
 }
 let alpha=0;
 for(let s=0;s<64;s++){
   let c=0,good=true;
   for(let v=0;v<6;v++)if(bit(s,v)){c++;if(adj[v]&s)good=false;}
   if(good)alpha=Math.max(alpha,c);
 }
 const U=loss.reduce((a,v)=>a+2*Math.max(0,16-v),0); // multiply U by 16
 assert(U*U <= alpha*(16*U+128*sumR));
 rows++;
}
// Exact count invariants for the robust row budget: at S/A≥4,
// retained X≥3S/4 and ordered defect degree sum≤S²/(8A).
for(let A=1;A<=255;A++)for(let S=4*A;S<=10*A;S++){
 assert(9*S*S*8*A > 16*A*(8*A*S+S*S));
 wideRemovals++;
}
console.log(JSON.stringify({phases,fans,rows,wideRemovals}));
