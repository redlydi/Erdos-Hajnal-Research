// Finite adversarial checks for proofs/astra-physical-packets.md.
// Run with node experiments/check-astra-physical-packets.mjs
// No external packages. Assertions are independent of any asymptotic claim.
function check(ok, label) { if (!ok) throw Error(label) }
function permutations(values) {
  if (!values.length) return [[]]
  return values.flatMap((v,i)=>permutations(values.filter((_,j)=>i!==j)).map(p=>[v,...p]))
}

function checkForcedFlip() {
  // Jobs u,v,0,1,2. Relabel colors using edges from u (all identity).
  // Vary all remaining six permutations when the three out of v
  // are derangements. Brute force color lists versus the criterion.
  const X=[0,1,2,3], P=permutations(X), D=P.filter(p=>X.every(x=>p[x]!==x))
  const pair=(x,y)=>(1<<x)|(1<<y)
  function repair(a,b,c,ab,ac,bc) {
    for(let x=0;x<4;x++) {
      const i=pair(x,a[x]), j=pair(x,b[x]), k=pair(x,c[x])
      for(let y=0;y<4;y++) if(!(i & (1<<y)))
        for(let z=0;z<4;z++) if(!(j & (1<<z)) && z!==ab[y])
          if((k|pair(ac[y],bc[z]))!==15) return true
    }
    return false
  }
  function obstruction(a,b,c,ab,ac,bc) {
    for(let x=0;x<4;x++) {
      if(x===a[x] || x===b[x] || x===c[x] || bc[ab[x]]!==ac[x]) return false
      if(pair(ab[x],ab[a[x]])!==pair(x,b[x])) return false
      if(pair(ac[x],ac[a[x]])!==pair(x,c[x])) return false
      if(pair(bc[x],bc[b[x]])!==pair(x,c[x])) return false
    }
    return true
  }
  let tests=0,stuck=0
  for(const a of D) for(const b of D) for(const c of D)
    for(const ab of P) for(const ac of P) for(const bc of P) {
      const ok=repair(a,b,c,ab,ac,bc)
      check(ok!==obstruction(a,b,c,ab,ac,bc),'symbolic equivalence')
      tests++; if(!ok) stuck++
    }
  let fixed=0
  for(const a of P) for(const b of P) for(const c of P) {
    if([a,b,c].every(p=>D.includes(p))) continue
    check(repair(a,b,c,P[fixed%24],P[(fixed*5+3)%24],P[(fixed*7+1)%24]),'fixed color')
    fixed++
  }
  return {tests,stuck,fixed}
}
function checkTouch() {
  const n=6, l=1<<n, pop=Array.from({length:l},(_,i)=>i.toString(2).split('1').length-1)
  let owners=0,pins=0
  for(let code=0;code<1<<(n*(n-1)/2);code++) {
    const row=Array(n).fill(0)
    let k=0
    for(let i=0;i<n;i++) for(let j=0;j<i;j++) if(code & (1<<k++)) {
      row[i]|=1<<j; row[j]|=1<<i
    }
    const rank=[0], touch=[0]
    for(let mask=1;mask<l;mask++) {
      const unit=mask & -mask, v=Math.log2(unit), rest=mask^unit
      rank[mask]=Math.max(rank[rest],1+rank[rest & ~row[v]])
      touch[mask]=touch[rest]|row[v]
    }
    const A=rank[l-1]
    if(rank.some((r,m)=>r*n<A*pop[m])) continue
    owners++
    for(let m=1;m<l;m++) if(rank[m]===pop[m]) {
      for(let j=0;j<n;j++) if(m & (1<<j)) {
        const closed=row[j]|(1<<j), count=pop[touch[m] & ~closed]
        check((count+pop[m]+pop[closed])*A>=n*pop[m],'usable root')
        pins++
      }
    }
  }
  return {owners,pins}
}
function checkSharedNames() {
  let seed=684339, records=0, prices=0
  function rand() { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296 }
  const seq=n=>Array.from({length:n},(_,i)=>i)
  const rows=[[0,1,2],[0,3,4],[1,3,5],[2,4,5]]
  const names=seq(64).map(w=>rows.map(edges=>edges.reduce((t,e)=>2*t+((w>>e)&1),0)))
  for(let rep=0;rep<160;rep++) {
    const sites=seq(4), inputs=seq(16)
    const U=sites.map(()=>seq(8).map(()=>1+Math.floor(3*rand())))
    const Q=sites.map(()=>seq(2).map(()=>{
      const a=seq(8).map(()=>Math.pow(rand(),8)), s=a.reduce((a,b)=>a+b,0)
      return a.map(x=>x/s)
    }))
    const cut=1+(rep%4)
    const allowed=names.filter(w=>sites.filter(i=>U[i][w[i]]!==3).length>=cut && rand()<0.8)
    records+=allowed.length
    const Z=inputs.map(x=>allowed.map(w=>sites.reduce((val,i)=>{
      const bit=(x>>i)&1
      return (U[i][w[i]] & (1<<bit)) ? val*Math.sqrt(Q[i][bit][w[i]]) : 0
    },1)))
    const mean=Z.flat().reduce((s,z)=>s+z,0)/inputs.length
    check(mean<=2**(-cut/2)+1e-10,'partition sum')
    for(let b=0;b<=cut;b+=0.25) {
      const freq=Z.filter(v=>v.some(z=>z>=2**(-b/2))).length/inputs.length
      check(freq<=2**((b-cut)/2)+1e-10,'adaptive tail')
      prices++
    }
  }
  return {records,prices}
}
function crown(s,d) {
  const n=2*s, all=(1<<n)-1
  const rows=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j)
    .filter(j=>(i<s)!==(j<s) && i%s!==j%s))
  const twin=new Set(rows.map(a=>a.join(',')))
  check(twin.size===n,'open twins')
  let cuts=0
  for(let mask=1;mask<all;mask+=2) {
    check(rows.some((N,i)=>N.filter(j=>((mask>>j)^(mask>>i))&1).length>d),'job cut')
    cuts++
  }
  return cuts
}
const results={touch:checkTouch(), shared:checkSharedNames(), forced:checkForcedFlip(),
  crown5:crown(5,1),crown7:crown(7,2)}
console.log(JSON.stringify(results))
