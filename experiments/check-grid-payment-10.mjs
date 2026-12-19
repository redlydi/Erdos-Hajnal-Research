import assert from 'node:assert/strict';

function checkCycle(cols,rows,bridges,N) {
  const B=new Set(bridges.map(([a,b])=>a+':'+b));
  for(let u=0;u<N;u++)for(let v=0;v<N;v++){
    const uv=u!==v&&(cols[u]===cols[v]?rows[u]!==rows[v]:B.has(Math.min(u,v)+':'+Math.max(u,v)));
    assert.equal(uv,(u+1)%N===v||(v+1)%N===u);
  }
}
checkCycle([0,1,1,2,2,0,0],[0,0,1,1,0,0,1],[[0,1],[2,3],[4,5]],7);
checkCycle([0,1,1,2,2,3,3,0],[0,0,1,1,0,0,1,1],[[0,1],[2,3],[4,5],[6,7]],8);

let nProfiles=0;
for(let h=2;h<=8;h++) for(let q=1;q<=5;q++) for(let seed=0;seed<150;seed++){
  const d=Array.from({length:h},(_,i)=>((seed*17+2*i+seed*i*i)^(i*11))%47-23);
  let mx=0;
  for(let mask=0;mask<(1<<h);mask++){
    let k=0,sum=0;
    for(let i=0;i<h;i++) if(mask&(1<<i)){k++;sum+=d[i];}
    mx=Math.max(mx,sum-q*k*(k-1)/2);
  }
  let prefix=0, sortBest=0;
  d.sort((a,b)=>b-a).forEach((a,i)=>{prefix+=a;sortBest=Math.max(sortBest,prefix-q*(i+1)*i/2);});
  assert.equal(mx,sortBest); nProfiles++;
}
let nLaw=0;
for(let C=1;C<=8;C++)for(let q=1;q<=C;q++){
  const sizes=[...Array(1<<C)].map((_,s)=>s.toString(2).replaceAll('0','').length);
  for(let J=0;J<(1<<C);J++)if(sizes[J]<=q){
    const law = new Map([[0,q-sizes[J]]]);
    for(let i=0;i<C;i++)if(J&(1<<i))law.set(1<<i,1);
    for(let K=J;; K=(K-1)&J){
      const marginal = new Map();
      for(const [event,w] of law) marginal.set(event&K,(marginal.get(event&K)||0)+w);
      assert.equal(marginal.get(0),q-sizes[K]);
      for(let i=0;i<C;i++)if(K&(1<<i))assert.equal(marginal.get(1<<i),1);
      nLaw++; if(K===0)break;
    }
  }
}
console.log('PASS', {cycles:2,profiles:nProfiles,localLawRestrictions:nLaw});
