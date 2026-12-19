// Exhaust the anchored common-ball construction for small exteriors.
function pairs(n){const p=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)p.push([i,j]);return p;}
function host(m,graph,labels,enhanced){
  const k=2, w=m+2, n=m+k*(2*w+4);
  const a=Array.from({length:n},()=>new Uint8Array(n));
  const add=(i,j)=>a[i][j]=a[j][i]=1;
  pairs(m).forEach(([i,j],k)=>{if((graph>>k)&1)add(i,j);});
  for(let f=0;f<k;f++){
    const a0=m+f*(2*w+4), b0=a0+w, r=b0+w;
    for(let i=0;i<w;i++)for(let j=0;j<w;j++)add(a0+i,b0+j);
    for(let i=0;i<w;i++){
      for(const h of [0,2,3])add(a0+i,r+h);
      for(const h of [0,1,3])add(b0+i,r+h);
    }
    for(let i=0;i<3;i++)add(r+i,r+i+1);
    for(let v=0;v<m;v++){
      add(v,a0);add(v,b0);
      add(v,(((labels>>(m*f+v))&1)===0?a0:b0)+2+v);
      if(enhanced){add(v,r);add(v,r+3);}
    }
  }
  return a;
}
function hasPrism(a){
  const n=a.length, ts=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(a[i][j])for(let h=j+1;h<n;h++)if(a[i][h]&&a[j][h])ts.push([i,j,h]);
  for(let i=0;i<ts.length;i++)for(let j=i+1;j<ts.length;j++){
    const A=ts[i],B=ts[j];
    if(A.some(v=>B.includes(v)))continue;
    if(A.every(v=> B.reduce((s,u)=>s+a[v][u],0)===1) && B.every(v=>A.reduce((s,u)=>s+a[v][u],0)===1))return true;
  }
  return false;
}
for(const m of [2,3,4]){
  let count=0;
  for(let g=0;g<2**pairs(m).length;g++)for(let t=0;t<2**(2*m);t++)for(const p of [false,true]){
    if(hasPrism(host(m,g,t,p)))throw Error(JSON.stringify({m,g,t,p}));
    count++;
  }
  console.log({exterior:m,cases:count,prisms:0});
}
