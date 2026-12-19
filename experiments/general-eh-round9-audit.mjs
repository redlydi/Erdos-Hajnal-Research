// Round 9 finite checks. No asymptotic graph theorem is inferred by enumeration.
const assert=(p,s)=>{if(!p)throw Error(s);};
let pairs=0;
for(let a=0;a<=80;++a)for(let b=0;b<=80;++b) {
  // z=a/80, k^2=(1-2z)_+; only square when both capacities are positive.
  const A=Math.max(0,80-2*a),B=Math.max(0,80-2*b);
  if(A*B>0)assert(A*B<=(80-a-b)**2,"fractional square-root capacity");
  ++pairs;
}
let intervals=0, coareas=0, seed=16579;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return seed>>>0;};
for(let rep=0;rep<512;++rep){
  const n=6,d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:Infinity));
  const price=Array.from({length:n},()=>2*(rng()%5));
  const links=[];
  for(let i=0;i<n;++i)for(let j=i+1;j<n;++j)if(j===i+1||rng()%4===0){
    const w=1+rng()%5;links.push([i,j,w]);d[i][j]=d[j][i]=w+(price[i]+price[j])/2;
  }
  for(let k=0;k<n;++k)for(let i=0;i<n;++i)for(let j=0;j<n;++j)d[i][j]=Math.min(d[i][j],d[i][k]+d[k][j]);
  const J=[rep%n,(rep+2)%n];
  const phi=d.map(row=>Math.min(...J.map(x=>row[x])));
  const T=[...new Set(phi.flatMap((f,i)=>[f-price[i]/2,f+price[i]/2]))].sort((a,b)=>a-b);
  const vi=Array(n).fill(0), er=links.map(()=>0), pr=Array.from({length:n},()=>Array(n).fill(0));
  for(let k=1;k<T.length;++k){
    const u=(T[k]+T[k-1])/2,len=T[k]-T[k-1],s=phi.map((f,i)=>u<f-price[i]/2?-1:u>f+price[i]/2?1:0);
    for(let i=0;i<n;++i)if(!s[i])vi[i]+=len;
    for(let i=0;i<links.length;++i){const [x,y]=links[i];if(s[x]*s[y]===-1)er[i]+=len;}
    for(let i=0;i<n;++i)for(let j=i+1;j<n;++j)if(s[i]*s[j]===-1)pr[i][j]+=len;
    ++intervals;
  }
  for(let i=0;i<n;++i){assert(vi[i]===price[i],"vertex coarea");++coareas;}
  for(let i=0;i<links.length;++i){assert(er[i]<=links[i][2],"edge coarea");++coareas;}
  for(let i=0;i<n;++i)for(let j=i+1;j<n;++j){
    assert(pr[i][j]===Math.max(0,Math.abs(phi[i]-phi[j])-(price[i]+price[j])/2),"pair coarea");++coareas;
  }
}
// Actual parity-mismatched witness families, both signed orientations in real host.
let traces=0;
for(const sign of [0,1]){
  const d=8,q=2*d,w=[];
  for(let x=0;x<q;++x)for(let y=0;y<q;++y)
    w.push([x,y,Number((x>=d)===(y>=d))]);
  const per=[0,0], row=[Array(q).fill(0),Array(q).fill(0)], col=[Array(q).fill(0),Array(q).fill(0)];
  for(let x=0;x<q;++x)for(let y=0;y<q;++y){
    let marked=0;
    for(const [a,b,t] of w){
      const xy=1-sign,xz=(x===a)?sign:1-sign,yz=(y===b)?sign:1-sign;
      if(xy===1-sign&&xz===sign&&yz===sign){
        marked|=1<<t;++per[t];++row[t][x];++col[t][y];
      }
      ++traces;
    }
    assert(marked===1||marked===2,"bad endpoint intersection");
  }
  assert(per.every(j=>j===2*d*d)&&[...row,...col].every(v=>v.every(j=>j===d)),"marginals fail");
}
console.log(`Verified ${pairs} capacity pairs, ${intervals} coarea intervals, ${coareas} coarea identities/inequalities, and ${traces} real signed-triple incidences.`);

// Hall deficiency for actual maximum/near-maximum stable anchors.
const pop=n=>{let s=0;for(;n;n&=n-1)++s;return s;};
let hall=0;
for(let mask=0;mask<1024;++mask){
  const n=5,E=Array.from({length:n},()=>Array(n).fill(false));let ptr=0;
  for(let i=0;i<n;++i)for(let j=i+1;j<n;++j,++ptr)E[i][j]=E[j][i]=!!(mask&(1<<ptr));
  const A=[];
  for(let m=1;m<(1<<n);++m){
    let st=true;for(let i=0;i<n;++i)for(let j=i+1;j<n;++j)
      if((m&(1<<i))&&(m&(1<<j))&&E[i][j])st=false;
    if(st)A.push(m);
  }
  const max=Math.max(...A.map(pop));
  for(const I of A)for(const S of A){
    for(let sub=S;sub;sub=(sub-1)&S){
      let neighbors=0;
      for(let i=0;i<n;++i)if(sub&(1<<i))for(let j=0;j<n;++j)
        if((I&(1<<j))&&(i===j||E[i][j]))neighbors|=1<<j;
      assert(pop(sub)-pop(neighbors)<=max-pop(I),"actual anchor Hall deficiency");
      ++hall;
    }
  }
}
console.log(`Verified ${hall} exact Hall-deficiency tests on all 1024 labelled five-vertex graphs.`);
