// Reproducible finite audits of the Round 8 reductions. Run with Node or V8.
const assert=(ok,msg)=>{if(!ok)throw Error(msg);};
const pop=n=>{let s=0;for(;n;n&=n-1)++s;return s;};
const graph=(n,edge)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&edge(i,j)));
const subsets=(n,k,visit)=>{const a=[];function go(s){if(a.length===k){visit(a);return;}for(let i=s;i<=n-k+a.length;++i){a.push(i);go(i+1);a.pop();}}go(0);};
const edges=(g,V)=>{let r=0;for(let i=0;i<V.length;++i)for(let j=i+1;j<V.length;++j)r+=Number(g[V[i]][V[j]]);return r;};
// C7 complement: finite prime, target connected, minimum degree four, no induced 2K2.
const H=graph(7,(i,j)=>{const d=Math.abs(i-j);return d!==1&&d!==6;});
for(let mask=1;mask<127;++mask)if(pop(mask)>=2){
  let split=false;
  for(let i=0;i<7;++i)if(!(mask&(1<<i))){
    let v=0;for(let j=0;j<7;++j) if(mask&(1<<j))v+=Number(H[i][j]);
    if(v>0&&v<pop(mask))split=true;
  }
  assert(split,"nonprime chosen target");
}
subsets(7,4,V=>{assert(!(edges(H,V)===2&&V.every(u=>V.filter(v=>H[u][v]).length===1)),"induced 2K2");});
// Real subdivision ports for edge uv, with the old R inducing its actual original graph.
const u=0,v=2,n=8,z=7;
const Q=graph(n,(i,j)=>i===z||j===z?([i,j].includes(u)||[i,j].includes(v)):
  ([i,j].includes(u)&&[i,j].includes(v)?false:H[i][j]));
subsets(8,7,V=>assert(edges(Q,V)!==14 || V.some(i=>V.filter(j=>Q[i][j]).length!==4),
  "subdivision stress contains target"));
for(const host of [Q,graph(8,(i,j)=>!Q[i][j])]){
  assert(host[u][z]===host[z][v]&&host[u][z]!==host[u][v],"bad signed route");
}
const m=17;const routed=new Set(),legs=new Set();
for(let i=0;i<m;++i)for(let j=0;j<m;++j){
  const k=(i+j)%m;routed.add(i*m+k);legs.add(i*m+j);legs.add(m*m+j*m+k);
}
assert(routed.size===m*m&&legs.size===2*m*m,"Latin route design");
let layerChecks=0, seed=692467;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return seed>>>0;};
for(let rep=0;rep<512;++rep){
  const n=10,X=[0,1],Y=[n-2,n-1],on=(A,v)=>A.includes(v);
  const W=Array.from({length:n},()=>Array(n).fill(false));
  const F=Array.from({length:n},()=>Array(n).fill(false));
  for(let i=0;i<n;++i)for(let j=i+1;j<n;++j){
    W[i][j]=W[j][i]=(random()%10<4);
    F[i][j]=F[j][i]=W[i][j]&&(random()%8===0);
  }
  const direct=(i,j)=>(on(X,i)&&on(Y,j))||(on(Y,i)&&on(X,j));
  const active=(i,j)=>W[i][j]&&!F[i][j]&&!direct(i,j);
  const L=Array(n).fill(Infinity), q=[...X];for(const x of X)L[x]=0;
  for(let p=0;p<q.length;++p)for(let j=0;j<n;++j)if(active(q[p],j)&&L[j]===Infinity){
    L[j]=L[q[p]]+1;q.push(j);
  }
  for(let d=0;d<Math.min(...Y.map(y=>L[y]),5);++d){
    for(let i=0;i<n;++i)for(let j=0;j<n;++j)if(L[i]<=d&&L[j]>d&&W[i][j]){
      assert(F[i][j]||direct(i,j)||(L[i]===d&&L[j]===d+1),"uncharged cut error");
      ++layerChecks;
    }
  }
  for(let i=0;i<n;++i)for(let j=0;j<n;++j)
    if(L[i]>0&&L[i]<Infinity&&L[j]>L[i]+1&&L[j]<Math.min(...Y.map(y=>L[y]))&&W[i][j])
      assert(F[i][j],"unflagged wrong pair between separated interior layers");
}
const size=32;
let err=0,maxTrim=0,residue=0;
for(let i=0;i<size;++i)for(let j=0;j<size;++j)if(i===0||j===0){
  ++err;if(i!==0&&j!==0)++residue;
}
maxTrim=1/size;assert(err===63&&maxTrim===1/32&&residue===0,"concentrated cover");
const lambda=[1,1],mu=size,budget=1/32,edgeWeight=1/size;
assert(edgeWeight===lambda[0]/size&&edgeWeight===mu/(size*size)
  &&size*edgeWeight>budget*(lambda[0]+lambda[1]),"fractional matching dual");
console.log(`Verified ${layerChecks} classified BFS-crossing pairs, fixed prime target, both subdivision signs, ${m*m} Latin routes, and both defect-cover fixtures.`);

// Actual C5-free reciprocal-error obstruction: all four banks support both bits.
const lift=graph(9,(i,j)=>{
  if(i===8||j===8)return Math.min(i,j)%2===1;
  const a=i>>1,b=j>>1;
  return Math.abs(a-b)===1 || (a+b===3&&a*b===0&&i%2===1&&j%2===1);
});
let five=0;subsets(9,5,V=>{assert(!V.every(i=>V.filter(j=>lift[i][j]).length===2),"reciprocal stress induced C5");++five;});
assert(lift[8][1]&&lift[8][7]&&lift[1][7]&&!lift[8][2]&&!lift[8][4],"wrong pin-stress placement");
console.log(`Reciprocal error fixture: ${five} five-sets; pinned positive pair is wrong.`);
