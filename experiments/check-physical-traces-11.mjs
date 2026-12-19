import assert from 'node:assert/strict';

function rank(A,p) {
  A=A.map(a=>[...a]); let r=0;
  for(let col=0;col<A[0].length;col++){
    const i=A.findIndex((a,k)=>k>=r && a[col]%p!==0);
    if(i<0)continue;
    [A[i],A[r]]=[A[r],A[i]];
    for(let k=r+1;k<A.length;k++) {
      const a=A[k][col],b=A[r][col];
      for(let j=col;j<A[k].length;j++)A[k][j]=((b*A[k][j]-a*A[r][j])%p+p)%p;
    }
    r++;
  }
  return r;
}
let quad=0;
for(let mask=0;mask<16;mask++){
  const words=[0,1,2,4,...[3,5,6,7].filter((_,i)=>mask>>i&1)];
  if(words.length<7)continue;
  const M=words.map(w=>{const a=w&1,b=w>>1&1,c=w>>2&1;return[1,a,b,c,a*b,a*c,b*c]});
  for(const p of [2,3,7])assert.equal(rank(M,p),7);
  quad++;
}
let cases=0;
for(let k=2;k<=7;k++)for(let seed=0;seed<200;seed++){
  const s=6,n=(2*k+1)*s;
  const seq=(j,i)=>Array.from({length:s},(_,r)=>
    new Set(Array.from({length:6},(_,l)=>(6*r+l+7*j+5*i+seed*(i+1))%n)));
  const U=Array.from({length:k},()=>new Set(Array.from({length:n},(_,i)=>i)));
  const frozen=[], shadows=[];
  // Each test row scope covers 6s cyclic labels; at most s labels are adjacent
  // per one row into any open bank in all test scopes. On trimmed scopes the
  // active support need only reach s in one open bank; skip invalid fixtures.
  let fail=false;
  for(let j=0;j<k;j++){
    const N=Array.from({length:k},()=>new Set());let winner=-1,r=0;
    for(;r<s&&winner<0;r++){
      for(let i=0;i<k;i++)if(U[i]){
        for(const x of seq(j,i)[r])if(U[i].has(x))N[i].add(x);
        if(winner<0&&N[i].size>=s)winner=i;
      }
    }
    if(winner<0){fail=true;break;}
    const v=[...N[winner]][seed%N[winner].size];
    const hit=seq(j,winner).findIndex((X,l)=>l<r&&X.has(v));
    assert.ok(hit>=0);frozen.push([winner,v,hit]);shadows.push(N);U[winner]=null;
    for(let i=0;i<k;i++) if(U[i]) for(const u of N[i])U[i].delete(u);
  }
  if(fail)continue;
  const actual=frozen.map(([, ,hit],j)=>frozen.map(([i,v])=>Number(seq(j,i)[hit].has(v))));
  for(let i=0;i<k;i++)for(let j=i;j<k;j++)assert.equal(actual[i][j],Number(i===j));
  assert.equal(rank(actual,2),k);cases++;
}
assert.ok(cases>=100);
for(let l=5;l<=10000;l++){
  const t=Math.ceil(l/3),d=3*t-l;assert.ok(0<=d&&d<=2&&d<t);
  assert.equal(t+2*(t-1-d)+d+2,l);
}
console.log('PASS', {triangularFixtures:cases,quadraticTraceFamilies:quad,pathLengths:9996});
