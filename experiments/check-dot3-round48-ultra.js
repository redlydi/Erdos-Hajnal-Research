// Node.js. Finite tests, not proofs of the asymptotic statements.
const ok=(b,m)=>{if(!b)throw Error(m)};
function affine(q,reducer){
  function mul(a,b){let v=0;while(b){if(b&1)v^=a;b>>=1;a<<=1;if(a&q)a^=reducer}return v}
  const banks=[[],[]];
  for(let t=0;t<q;t++)for(let c=0;c<q;c++)for(let clone=0;clone<2;clone++)banks[Number(t>=q/2)].push([t,c,clone]);
  const points=[];for(let x=0;x<q;x++)for(let y=0;y<q;y++)points.push([x,y]);
  const N=points.map(([x,y])=>banks.map(bank=>bank.flatMap(([t,c],j)=>(mul(t,x)^c)===y?[j]:[])));
  const deg=banks.map(bank=>bank.map(()=>0)), edgeCounts=banks.map(bank=>points.map(()=>bank.map(()=>0)));
  for(const [i,U] of N.entries())for(let j=0;j<2;j++){ok(U[j].length===q,"point degree");for(const v of U[j])deg[j][v]++}
  ok(deg.flat().every(d=>d===q),"line degree");
  let cycles=0;
  for(let i=0;i<points.length;i++)for(let j=0;j<points.length;j++){
    const C=N[i][0].filter(c=>N[j][0].includes(c)),D=N[i][1].filter(d=>N[j][1].includes(d));
    ok((C.length*D.length>0)===(i===j),"diagonal closing points");
    for(const c of C)for(const d of D){cycles++;edgeCounts[0][i][c]++;edgeCounts[1][i][d]++}
  }
  for(const [i,U] of N.entries())for(let j=0;j<2;j++)for(let l=0;l<banks[j].length;l++)ok(edgeCounts[j][i][l]===(U[j].includes(l)?q:0),"equal exact arc counts");
  ok(cycles===q**4,"total");
  return {q,cycles};
}
function k23(N){
  const edges=[[0,2],[0,3],[0,4],[1,2],[1,3],[1,4]],t=[0,0,0,0,1,2];
  const count=[0,0,0];
  for(let z=0;z<N**5;z++){
    const a=Array.from({length:5},(_,i)=>Math.floor(z/N**i)%N),par=[0,1,2,3,4],off=[];
    const root=i=>par[i]===i?i:root(par[i]);let cyclic=false;
    for(let i=0;i<edges.length;i++){
      const [x,y]=edges[i];
      if((a[y]-a[x]+N)%N===t[i]){const u=root(x),v=root(y);if(u===v)cyclic=true;else par[u]=v;}
      else off.push([x,y]);
    }
    const non=off.some(([x,y])=>root(x)===root(y));
    count[cyclic?2:non?1:0]++;
  }
  ok(count[2]===0,"nonzero gain on all simple cycles");
  return count;
}
const results={affine:[affine(2,3),affine(4,7),affine(8,11)],K23:k23(7)};
console.log(JSON.stringify(results));
