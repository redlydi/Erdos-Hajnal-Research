// Standalone finite regressions; no external dependencies.
'use strict';
const assert=require('node:assert/strict');
const pop=v=>v?1+pop(v&(v-1)):0;
let instances=0, bits=0, empty=0;
for(let mask=0;mask<4096;mask++){
  const rows=Array.from({length:4},(_,i)=>(mask>>(3*i))&7);
  for(let r=1;r<=3;r++)for(let pattern=0;pattern<2**r;pattern++){
    let first=0, second=0, alive=0;
    for(let i=0;i<4**r;i++){
      let row=Array.from({length:r},(_,j)=>rows[(i>>(2*j))&3]);
      let k=0;
      for(let s=0;s<3;s++)if(row.every((w,j)=>((w>>s)&1)===((pattern>>j)&1)))k++;
      first+=k;second+=k*k;if(k)alive++;
    }
    const p=pop(pattern),q=r-p;
    let f=0,h=0;
    for(let s=0;s<3;s++){
      const n=rows.filter(w=>w&(1<<s)).length;f+=n**p*(4-n)**q;
      for(let u=0;u<3;u++){
        const common=rows.filter(w=>(w&(1<<s))&&(w&(1<<u))).length;
        const zero=rows.filter(w=>!(w&((1<<s)|(1<<u)))).length;
        h+=common**p*zero**q;bits++;
      }
    }
    assert.equal(first,f);assert.equal(second,h);
    assert(first*first<=alive*second);
    instances++;if(!alive)empty++;
  }
}
console.log(JSON.stringify({momentInstances:instances,sensorPairTerms:bits,emptySupports:empty}));
const demo=[1,3,6,4]; let m1=0,m2=0,nz=0;
for(const a of demo)for(const b of demo){const n=pop(a&~b);m1+=n;m2+=n*n;if(n)nz++;}
console.log(JSON.stringify({demo:[m1,m2,nz]}));

// Separate test: the full unthinned supports of two prime repaired types can miss.
const n5=5, ordered=[];
function perms(a,L=[]){if(!a.length){ordered.push(L);return;}for(const x of a)perms(a.filter(y=>y!==x),L.concat(x));}
perms([0,1,2,3,4]);
function code(adj,P) {
  let n=0,k=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++,k++)if(adj(P[i],P[j]))n|=1<<k;
  return n;
}
const p5=(a,b)=>Math.abs(a-b)===1;
const cyc=(a,b)=>p5(a,b)||Math.abs(a-b)===4;
const house=(a,b)=>cyc(a,b)||(Math.min(a,b)===0&&Math.max(a,b)===3);
const ct=[p5,cyc,house].map(g=>new Set(ordered.map(P=>code(g,P))));
const lex=(a,b)=>Math.floor(a/5)===Math.floor(b/5)?house(a%5,b%5):cyc(Math.floor(a/5),Math.floor(b/5));
let counts=[0,0,0], support=[new Set(),new Set(),new Set()], checked=0;
for(let a=0;a<25;a++)for(let b=a+1;b<25;b++)for(let c=b+1;c<25;c++)for(let d=c+1;d<25;d++)for(let e=d+1;e<25;e++){
  const S=[a,b,c,d,e], k=code(lex,S);checked++;
  for(let ix=0;ix<3;ix++)if(ct[ix].has(k)){
    counts[ix]++;
    for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)support[ix].add(25*S[i]+S[j]);
  }
}
assert.equal(checked,53130);assert.equal(counts.join(),[0,3125,5].join());
assert.equal(support[1].size,250);assert.equal(support[2].size,50);
assert([...support[1]].every(p=>!support[2].has(p)));
console.log(JSON.stringify({primeRepairSets:checked,counts,pairSupports:[support[1].size,support[2].size],commonPins:0}));
