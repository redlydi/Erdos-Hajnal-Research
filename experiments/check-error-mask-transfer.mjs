// Run: node experiments/check-error-mask-transfer.mjs
function assert(b, msg) { if (!b) throw new Error(msg); }
let momentCases=0;
for (let k=1;k<=5;k++) for(let key=0;key<4**k;key++){
  const xs=Array.from({length:k},(_,i)=>(key>>2*i)&3);
  const t=xs.map(x=>x/3), s=t.reduce((a,b)=>a+b,0);
  let actual=0, expected=0, variance=0;
  for(let i=0;i<k;i++){variance+=t[i]*(1-t[i]);for(let j=i+1;j<k;j++)
     expected+=(((i+1)*(j+2))%7)*t[i]*t[j];}
  let x2=0;
  for(let U=0;U<2**k;U++){
    let prob=1,g=0,c=0;
    for(let i=0;i<k;i++){
      prob*=U&(1<<i)?t[i]:1-t[i];
      if(!(U&(1<<i)))continue;
      c++;
      for(let j=i+1;j<k;j++) if(U&(1<<j))g+=((i+1)*(j+2))%7;
    }
    actual+=prob*g; x2+=prob*c*c;
  }
  assert(Math.abs(actual-expected)<1e-8,"bin-free pair moment");
  assert(Math.abs(x2-s*s-variance)<1e-8,"bank count second moment");
  momentCases++;
}
// [role 0/1 choices] each position is a fixed bank side-profile
let coinCases=0;
for(let key=0;key<3**6;key++){
  let idx=key;
  const roles=Array.from({length:3},()=>Array.from({length:2},()=>{let x=idx%3;idx=Math.floor(idx/3);return x-1}));
  let predicted=roles.reduce((acc,r)=>acc+2**(-r.filter(x=>x>=0).length),0);
  let total=0;
  for(let u=0;u<4;u++){
    const kept=roles.filter(r=>r.every((x,j)=>x<0||x===((u>>j)&1)));
    total+=kept.length;
    for(let i=0;i<kept.length;i++)for(let j=i+1;j<kept.length;j++)
      assert(!kept[i].some((x,h)=>x>=0&&kept[j][h]>=0&&x!==kept[j][h]),"retained certificate conflict");
  }
  assert(total/4===predicted,"certificate coin moment");
  coinCases++;
}
const rAdj=(u,v)=>Math.abs(u-v)===1;
function lexAdj(i,j,d) {
  for(let shift=d-1;shift>=0;shift--){
    let x=(i>>(2*shift))&3,y=(j>>(2*shift))&3;
    if(x!==y)return rAdj(x,y);
  }
  return false;
}
function hasC5(a){
  const n=a.length;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
  for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++)for(let m=l+1;m<n;m++){
    const s=[i,j,k,l,m];
    if(s.every(x=>s.reduce((c,y)=>c+(a[x][y]||0),0)===2))return true;
  }
  return false;
}
let samples=0;
for(let P=1;P<=3;P++)for(let depth=0;depth<=1;depth++) {
  const d=4**depth, n=4*P*d;
  const a=Array.from({length:n},()=>new Uint8Array(n));
  for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){
    const h=Math.floor(x/d),j=Math.floor(y/d);
    a[x][y]=a[y][x]=h===j?lexAdj(x%d,y%d,depth):Number(Math.floor(h/P)===Math.floor(j/P)||rAdj(Math.floor(h/P),Math.floor(j/P)));
  }
  assert(!hasC5(a),"substituted P4 component C5");
  samples++;
}
// Exhaustive support patterns in a depth-two prefix tree, and full nodes per prefix.
let prefixCases=0;
for(let mask=0;mask<2**16;mask++){
  let full=[];
  let rootFull=true;
  for(let i=0;i<4;i++){const f=(mask>>(4*i))&15;if(f===15)full.push(i);if(!f)rootFull=false;}
  if(full.length<2){
    let occupied=0;for(let i=0;i<16;i++)occupied+=(mask>>i)&1;
    assert(occupied<=2*3**2,"full nodes chain bound");
    if(!rootFull&&full.length===0) assert(occupied<=3**2,"no full node bound");
  }
  prefixCases++;
}
console.log({momentCases,coinCases,samples,prefixCases});

// Actual point/function certificate fixture on each point, ignoring equal twins.
let pointJobs=0, testedWords=0;
for(let q=2;q<=3;q++) {
  const L=q,m=q**L;
  const words=Array.from({length:m},(_,x)=>Array.from({length:L},(_,i)=>Math.floor(x/q**i)%q));
  for (const x of words){
    const support=Array.from({length:L},()=>Array(q).fill(true));
    for (const y of words){
      const diff=y.findIndex((a,k)=>a!==x[k]);
      if(diff<0)continue;
      for(let i=0;i<L;i++)if(y[i]===x[i])for(let j=0;j<L;j++)if(y[j]!==x[j]){
        // P4 is x, function(i,x_i), y, function(j,y_j).
        const bank=words.filter(v=>v[i]===x[i]&&v[j]!==y[j]&&v[diff]===x[diff]);
        assert(bank.includes(x),"actual point bank omits x");
        for(let l=0;l<L;l++)for(let a=0;a<q;a++)support[l][a]&&=bank.some(v=>v[l]===a);
        pointJobs++;
      }
    }
    assert(support.every((row,i)=>row.every((val,a)=>val===(a===x[i]))),"all-job reconstruction");
    testedWords++;
  }
}
console.log({pointJobs,testedWords});
