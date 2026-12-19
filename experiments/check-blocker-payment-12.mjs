import assert from 'node:assert/strict';

function subset(n,k,callback){
  function go(i,L){ if(L.length===k){callback(L);return;} for(let q=i;q<=n-k+L.length;q++)go(q+1,[...L,q]); }
  go(0,[]);
}
function check(M,S){
  let checked=0;
  for(let mask=0;mask<2**(2*M*S);mask++){
    const bit=(u,i)=>Boolean(mask & (1<<(u*S+i)));
    const adj=(a,b)=>a!==b && (a<2*M&&b<2*M ? ((a^1)===b) : (a>=2*M&&b>=2*M ? false : bit(Math.min(a,b),Math.max(a,b)-2*M)));
    let c5=false,tri=false;
    subset(2*M+S,5,L=>{if(L.every(i=>L.filter(j=>adj(i,j)).length===2))c5=true;});
    for(let i=0;i<2*M;i+=2) for(let j=0;j<S;j++)if(bit(i,j)&&bit(i+1,j))tri=true;
    const over=(u,v)=>[...Array(S).keys()].some(i=>bit(u,i)&&bit(v,i));
    let local=false,count=0;
    for(let u=0;u<2*M;u++)for(let v=u+1;v<2*M;v++)if(over(u,v))count++;
    for(let i=0;i<2*M;i+=2)for(let w=0;w<2*M;w++)if(w!==i&&w!==i+1){
      let left=false,right=false;
      for(let j=0;j<S;j++){
        left||=bit(i,j)&&!bit(i+1,j)&&bit(w,j);
        right||=bit(i+1,j)&&!bit(i,j)&&bit(w,j);
      }
      local||=left&&right;
    }
    assert.equal(local,c5);
    if(!c5&&!tri)assert.ok(count<=M*(M-1));
    checked++;
  }
  return checked;
}
function choose(n,k){
  if(k>n)return 0n; let v=1n;
  for(let j=1;j<=k;j++)v=v*BigInt(n-j+1)/BigInt(j);
  return v;
}
let hyper=0;
for(let A=20;A<=150;A++)for(let d=0;d<=Math.floor(A/8);d++)for(let b=0;b<=Math.floor(A/4);b++){
  const num=choose(A-b,d), den=choose(A,d);
  assert.ok(num*BigInt(A-d+1)**BigInt(d)>=den*BigInt(A-d+1-b)**BigInt(d));hyper++;
}
let cap=0;
for(let edges=0;edges<1024;edges++){
  const n=5, lists=Array(n).fill(0);let ix=0;
  for(let u=0;u<n;u++)for(let v=u+1;v<n;v++,ix++)if(edges&(1<<ix)){lists[u]|=1<<v;lists[v]|=1<<u;}
  const pop=L=>L.toString(2).replaceAll('0','').length;
  const stable=L=>lists.every((v,i)=>!(L&(1<<i))||!(L&v));
  const A=Math.max(...[...Array(32).keys()].filter(stable).map(pop));
  for(let S=0;S<32;S++)if(stable(S))for(let J=S;;J=(J-1)&S){
    let Y=0;
    for(let v=0;v<n;v++)if(!(S&(1<<v))&&!(lists[v]&(S&~J)))Y|=1<<v;
    for(let R=Y;;R=(R-1)&Y){if(stable(R))assert.ok(pop(R)<=A-pop(S)+pop(J)); if(!R)break;}
    cap++;if(!J)break;
  }
}
console.log('PASS', {cycleMatrices:check(2,3)+check(3,2),hypergeometricBounds:hyper,capacityInstances:cap});
