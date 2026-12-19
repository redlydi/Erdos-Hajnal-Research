// Exact six-subset checks for the reverse-polarity matching lemma.
import assert from "node:assert/strict";
const matrix = (n) => Array.from({length:n}, () => Array(n).fill(false));
function add(g,i,j){g[i][j]=g[j][i]=true;}
function allPairs(n) {
  const out=[]; for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) out.push([i,j]); return out;
}
function cycles(g, complement=false) {
  const n=g.length; let count=0;
  for(let mask=0;mask<2**n;mask++){
    const ids=g.map((_,i)=>i).filter(i=>(mask>>i)&1);
    if(ids.length!==6) continue;
    const d=ids.map(i=>ids.filter(j=>i!==j && (complement ? !g[i][j] : g[i][j])));
    if(d.some(a=>a.length!==2)) continue;
    const seen=new Set(), stack=[ids[0]];
    while(stack.length){const i=stack.pop();if(!seen.has(i)){seen.add(i);stack.push(...d[ids.indexOf(i)]);}}
    if(seen.size===6) count++;
  }
  return count;
}
for(const n of [2,3,4]){
  const pairs=allPairs(n), total=2**pairs.length;
  let free=0;
  for(let a=0;a<total;a++) for(let b=0;b<total;b++){
    const g=matrix(2*n);
    for(let i=0;i<n;i++) add(g,i,n+i);
    pairs.forEach(([i,j],k)=>{if((a>>k)&1)add(g,i,j); if((b>>k)&1)add(g,n+i,n+j);});
    let shared=false;
    for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) for(let k=j+1;k<n;k++){
      shared ||= (g[i][j] && g[j][k] && g[i][k] && g[n+i][n+j] && g[n+j][n+k] && g[n+i][n+k]);
    }
    const prism=cycles(g,true)>0;
    assert.equal(prism,shared);
    if(!prism) free++;
  }
  assert.equal(free, {2:4,3:63,4:3861}[n]);
  console.log({shore:n, checked:total*total, prismFree:free});
}
const a=matrix(10);
const edges=[[0,2],[2,3],[3,1],[1,4],[4,5],[5,0],[0,6],[0,7],[6,7],[1,8],[1,9],[8,9],[6,8],[7,9]];
for(const [i,j] of edges) add(a,i,j);
const before=[cycles(a),cycles(a,true)];
add(a,0,1);
const after=[cycles(a),cycles(a,true)];
assert.deepEqual(before,[5,0]);
assert.deepEqual(after,[0,1]);
console.log({sandwich_before:before,sandwich_after:after});
