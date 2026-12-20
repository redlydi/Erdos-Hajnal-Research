/* node experiments/check-exact-crown-trace-dilution.mjs */
function graph(n) {
  const a = Array.from({length:n}, () => new Uint8Array(n));
  return {a, edge:(i,j)=>a[i][j]=a[j][i]=1};
}
function inducedC5(a) {
  for (let u=0;u<a.length;u++)
    for (let v=u+1;v<a.length;v++) if (a[u][v])
      for (let w=u+1;w<a.length;w++) if (a[v][w]&&!a[u][w])
        for (let x=u+1;x<a.length;x++) if (x!==v&&a[w][x]&&!a[u][x]&&!a[v][x])
          for (let y=u+1;y<a.length;y++)
            if (y!==w&&a[x][y]&&a[y][u]&&!a[v][y]&&!a[w][y])
              return [u,v,w,x,y];
  return null;
}
function dilution(g, b) { // roles 0,1,2,3; mark the first label at each endpoint
  const n=g.length, span=4*b, w1=n*span,w2=w1+1;
  const {a,edge}=graph(w2+1);
  const u=(i,r,x)=>i*span+r*b+x;
  for(let i=0;i<n;i++) {
    for(let r=0;r<3;r++) for(let x=0;x<b;x++) for(let y=0;y<b;y++)
      edge(u(i,r,x),u(i,r+1,y));
    edge(w1,u(i,3,0)); edge(w2,u(i,0,0));
    for(let j=0;j<i;j++) if(g[i][j])
      for(const r of [0,3]) for(let x=1;x<b;x++) for(let y=1;y<b;y++)
        edge(u(i,r,x),u(j,r,y));
  }
  for(const r of [0,3]) for(let i=0;i<n;i++) for(let j=0;j<i;j++) {
    const root=r===0?w2:w1;
    let edges=0, singleton=0;
    for(let x=0;x<b;x++) for(let y=0;y<b;y++) {
      edges+=a[u(i,r,x)][u(j,r,y)];
      if(a[root][u(i,r,x)]&&a[root][u(j,r,y)]) singleton+=a[u(i,r,x)][u(j,r,y)];
    }
    const want=g[i][j]?(b-1)**2:0;
    if(edges!==want||singleton!==0) throw Error("wrong density/positive slice");
  }
  return a;
}
let checked=0;
for(let n=1;n<=5;n++) {
 const pairs=[];
 for(let i=0;i<n;i++) for(let j=0;j<i;j++) pairs.push([i,j]);
 for(let mask=0;mask<2**pairs.length;mask++) {
  const {a,edge}=graph(n);
  pairs.forEach(([i,j],k)=>{if((mask>>k)&1) edge(i,j);});
  if(inducedC5(a)) continue;
  const found=inducedC5(dilution(a,2));
  if(found) throw Error(JSON.stringify({n,mask,found}));
  checked++;
 }
}
if(checked!==1087) throw Error("unexpected input count: "+checked);
console.log("C5-free hosts and density/singleton trace checks:",checked);

// Tight scale: add a complete mark--mark rectangle across the P4 endpoints.
function quadraticFixture(b, k) {
  const {a,edge}=graph(4*b+1), root=4*b;
  for(let i=0;i<3;i++) for(let x=0;x<b;x++) for(let y=0;y<b;y++)
    edge(i*b+x,(i+1)*b+y);
  for(let i=0;i<4;i++) for(let x=0;x<k;x++) edge(root,i*b+x);
  for(let x=0;x<k;x++) for(let y=0;y<k;y++) edge(x,3*b+y);
  let errors=0;
  for(let x=0;x<b;x++) for(let y=0;y<b;y++) errors+=a[x][3*b+y];
  if(errors!==k*k || inducedC5(a)) throw Error(JSON.stringify({b,k,errors}));
}
let quadraticChecks=0;
for(let b=2;b<=6;b++) for(let k=1;k<b;k++) {
  quadraticFixture(b,k); quadraticChecks++;
}
if(quadraticChecks!==15) throw Error("quadratic test count");
console.log("C5-free quadratic error-scale hosts:",quadraticChecks);
