(() => {
 let seed=61001;
 function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 function assert(c,m){if(!c)throw Error(m)}
 const eps=1e-10,n=3,nu=1/n;
 let tests=0,projections=0,records=0,reverse=0;
 const sums=xs=>xs.reduce((a,b)=>a+b,0);
 const vals=[0,1,2],subs=[[0],[1],[2],[0,1],[0,2],[1,2],[0,1,2]];
 const key=(r,S)=>S.map(j=>r[j]).join(',');
 function proj(L,z,S){
    const p={}; L.forEach((r,a)=>{let k=key(r,S);p[k]=(p[k]||0)+z[a]});return p;
 }
 for(let step=0;step<1600;step++){
   const k=2+(step%2),A=[],P=[],bills=[];
   // Each role bank is homogeneous with old price 1/3; shared incidences
   // below can be realized by independent Bernoulli inclusion in a packet.
   const incid=vals.map(()=>vals.map(()=> (0.25+0.75*rnd())/n));
   let Ns=0;
   for(let i=0;i<k;i++){
      const L=[];for(let x of vals)for(let y of vals)for(let z of vals)if(rnd()<.7)L.push([x,y,z]);
      assert(L.length>0,"empty record set");
      let Q=L.map(()=>rnd()),R=L.map(()=>rnd());
      for(let z of [Q,R]){
        const denom=Math.max(...[0,1,2].flatMap(j=>Object.values(proj(L,z,[j]))));
        for(let a=0;a<z.length;a++)z[a]*=nu/(denom+1e-12);
      }
      const c=[],qs=[],rs=[];
      for(let S of subs){
        const q=proj(L,Q,S),r=proj(L,R,S),j=S[0],cap={};
        for(let t in r)cap[t]=r[t]*nu/incid[j][+t[0]]*(1+rnd());
        c.push(cap);qs.push(q);rs.push(r);Ns++;
      }
      const F=L.map((r,a)=>Q[a]*Math.min(1,...subs.map((S,h)=>c[h][key(r,S)]/qs[h][key(r,S)])));
      for(let [h,S] of subs.entries()){
        const pf=proj(L,F,S);
        for(let t in pf){assert(pf[t]<=c[h][t]+eps,"cap");projections++}
        assert(sums(Object.keys(rs[h]).map(t=>rs[h][t]*qs[h][t]/c[h][t]))<=1+eps,"projection bill");
      }
      const p=vals.map(t=>sums(F.filter((_,a)=>L[a][0]===t)));
      const aff=vals.map(t=>sums(L.map((r,a)=>r[0]===t?Math.sqrt(Q[a]*R[a]):0)));
      const bill=vals.map(t=>sums(L.map((r,a)=>r[0]===t?R[a]*Q[a]/F[a]:0)));
      for(let t of vals)assert(aff[t]*aff[t]<=p[t]*bill[t]+eps,"terminal Cauchy");
      A.push(aff);P.push(p);bills.push(bill);records+=L.length;
   }
   const affinity=sums(vals.map(t=>Math.min(...A.map(a=>a[t]))));
   const common=sums(vals.map(t=>Math.min(...P.map(a=>a[t]))));
   assert(sums(vals.map(t=>Math.max(...bills.map(b=>b[t]))))<=1+Ns+eps,"joint bill");
   assert(affinity*affinity<=(1+Ns)*common+eps,"common affinity");tests++;
   // Arbitrary unrelated atom grades: verify reverse cap ratio in log-space.
   let p=2+rnd()*99,s=.01+rnd()*.1,d=1+rnd()*9,aa=rnd()*6;
   for(let S of subs){
     const logm=S.map(()=>-1-rnd()*1e6),j=0;
     const logSigmaUpper=aa*Math.log(p)+(1-d*s)*logm[j];
     const ratio=logm[j]-logSigmaUpper-d*s*sums(logm);
     assert(ratio>=-aa*Math.log(p)-1e-7,"atom power shift");reverse++;
   }
 }
 const result={tests,projections,records,reverse}; if(typeof console!=='undefined') console.log(result); return result;
})()