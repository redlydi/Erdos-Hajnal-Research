function assert(x, tag){if(!x)throw Error(tag);}
function list(n){return Array.from({length:n},(_,i)=>i);}
function subsets(a,k){
  if(k===0)return [[]];
  return a.flatMap((x,i)=>subsets(a.slice(i+1),k-1).map(s=>[x,...s]));
}
function graph(n,eb){return {n,has:(i,j)=>i!==j && Boolean(eb(Math.min(i,j),Math.max(i,j)))};}
function from(n,e){const a=new Set(e.map(([i,j])=>Math.min(i,j)+','+Math.max(i,j)));return graph(n,(i,j)=>a.has(i+','+j));}
function cyc(n){return graph(n,(i,j)=>j-i===1||j-i===n-1);}
function comp(g){return graph(g.n,(i,j)=>!g.has(i,j));}
const targets=[cyc(5),cyc(6),comp(cyc(6))];
function induced(g,V){return graph(V.length,(i,j)=>g.has(V[i],V[j]));}
function lex(g,h){return graph(g.n*h.n,(i,j)=>Math.floor(i/h.n)===Math.floor(j/h.n)?h.has(i%h.n,j%h.n):g.has(Math.floor(i/h.n),Math.floor(j/h.n)));}
function findOrdered(g,h){
  let ans=[];
  function rec(a){
    if(a.length===h.n){ans.push(a);return;}
    for(const z of list(g.n))if(!a.includes(z)&&a.every((x,j)=>g.has(x,z)===h.has(j,a.length)))rec([...a,z]);
  }
  rec([]);
  return ans;
}
let rows=0,productCases=0;
for(const H of targets){
  const F=induced(H,list(H.n).slice(1)), base=lex(F,graph(2,()=>false));
  assert(findOrdered(base,H).length===0,'F blowup target found');
  const g=lex(base,graph(2,()=>false));
  assert(findOrdered(g,H).length===0,'double F blowup target found');
  for(const q of [2,3]){
    const ext=graph(q*g.n,(i,j)=>Math.floor(i/g.n)===Math.floor(j/g.n)&&g.has(i%g.n,j%g.n));
    const P=list(F.n).map(i=>list(4).map(j=>i*4+j));
    for(const u of list(ext.n))if(!P.flat().includes(u)){
      const failed=P.map((b,i)=>b.every(w=>ext.has(u,w)!==H.has(0,i+1)));
      assert(failed.some(Boolean),'blocked role absent');
      rows++;
    }
    productCases++;
  }
}
const masks=list(16).filter(m=>m!==9), es=[[0,1],[1,2],[2,3]];
masks.forEach((v,i)=>{for(let j=0;j<4;j++)if(v>>j&1)es.push([j,i+4]);});
for(const [a,b] of [[5,11],[7,11],[10,13],[13,14]])es.push([4+masks.indexOf(a),4+masks.indexOf(b)]);
const shell=from(19,es);
assert(findOrdered(shell,cyc(5)).length===0,'shell C5');
assert(new Set(masks.map((_,i)=>list(4).reduce((s,j)=>s+(+shell.has(4+i,j)<<j),0))).size===15,'incomplete shell table');
function ranks(g,V){
  let a=0,w=0;
  for(let m=0;m<(1<<V.length);m++){
    const L=V.filter((_,i)=>m>>i&1);
    let st=true,cl=true;
    for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){st&&=!g.has(L[i],L[j]);cl&&=g.has(L[i],L[j]);}
    if(st)a=Math.max(a,L.length); if(cl)w=Math.max(w,L.length);
  }
  return [a,w];
}
let payments=0;
for(let seed=0;seed<512;seed++){
  const g=graph(9,(i,j)=>Math.floor(i/3)===Math.floor(j/3)?((seed>>(i%3+j%3+Math.floor(i/3)))&1):((seed>>Math.floor(i/3))&1));
  const [a,w]=ranks(g,list(g.n));
  let sum=0;
  for(let k=0;k<3;k++){
    const [u,v]=ranks(g,[3*k,3*k+1,3*k+2]);sum+=u*v;
  }
  assert(a*w>=sum,'threshold rank accounting');payments++;
}
const H7=from(7,[[0,1],[1,2],[2,3],[0,4],[1,4],[2,4],[3,4],[4,5],[5,6],[0,6],[3,6]]);
for(let s=2;s<7;s++)for(const V of subsets(list(7),s)){
  const not=list(7).filter(u=>!V.includes(u));
  assert(not.some(u=>V.some(v=>H7.has(u,v)!==H7.has(u,V[0]))),'unexpected module');
}
console.log(JSON.stringify({productCases,rows,payments,shellC5:false,traceWords:15,primeH:true}));