// Run: node experiments/check-canonical-row-cover.mjs
function assert(x,tag){if(!x)throw new Error(tag);}
let checks=0;
for(let n=2;n<=5;n++){
 const edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 for(let mask=0;mask<2**edges.length;mask++){
  const a=Array.from({length:n},()=>new Uint8Array(n));
  edges.forEach(([i,j],k)=>a[i][j]=a[j][i]=((mask>>k)&1));
  for(let mode=0;mode<7;mode++){
    const c=Array.from({length:3},()=>[]);
    for(let i=0;i<n;i++)c[((mode+3)*(i*i+1)+i+mode)%3].push(i);
    const cov=Array.from({length:n},()=>Array(3).fill(-1));
    for(let i=0;i<n;i++)for(let j=0;j<3;j++)
      if(c[j].length&&!c[j].includes(i)&&(i+mode+j)%3!==0&&c[j].every(v=>a[i][v]===a[i][c[j][0]]))
        cov[i][j]=a[i][c[j][0]];
    let uncovered=0,edit=0;
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(const u of c[i])if(cov[u][j]<0)uncovered+=c[j].length;
    for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
      const left=c[i].filter(u=>cov[u][j]>=0), right=c[j].filter(v=>cov[v][i]>=0);
      if(left.length&&right.length){const val=cov[left[0]][j];
         assert(left.every(u=>cov[u][j]===val)&&right.every(v=>cov[v][i]===val),"opposite coverage");
         for(const u of c[i]) for(const v of c[j])edit+=Number(a[u][v]!==val);
      }else for(const u of c[i])for(const v of c[j])edit+=a[u][v];
    }
    for(const group of c)for(const u of group)for(const v of group)if(u<v)edit+=a[u][v];
    assert(edit<=uncovered,"one uncovered ledger");
    checks++;
  }
 }
}
let moment=0;
for(let n=1;n<=12;n++)for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)for(let c=0;c<=Math.min(a,b);c++){
  if(a+b-c>n)continue;
  // Direct 2-step common-neighbor tuples on normalized physical positions.
  const A=Array.from({length:n},(_,i)=>i<a), B=Array.from({length:n},(_,i)=>i>=a-c&&i<a-c+b);
  let p=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const dens=(Number(A[i]&&A[j])/(a*a)+Number(B[i]&&B[j])/(b*b))*n*n/2;
    p+=dens*dens/(n*n);
  }
  const exact=((n/a)**2+(n/b)**2+2*(n*c/(a*b))**2)/4;
  assert(Math.abs(p-exact)<1e-8,"shared-neighbor moment");
  moment++;
}
console.log({checks,moment});
