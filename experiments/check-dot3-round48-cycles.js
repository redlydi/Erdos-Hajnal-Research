// Node.js, no dependencies. Finite sanity checks of the combinatorial reductions.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
function bin(n){return Array.from({length:1<<n},(_,i)=>Array.from({length:n},(_,j)=>(i>>j)&1))}
function parityK23(){
  const rows=bin(6), stars=[[0,1,2],[3,4,5],[0,3],[1,4],[2,5]], charges=[1,0,0,0,0];
  const ok=(x,j)=>stars[j].reduce((s,i)=>s^x[i],0)===charges[j];
  let proper=0,histograms=0;
  for(let mask=0;mask<31;mask++){
    const as=stars.map((_,j)=>j).filter(j=>mask&(1<<j));
    const pool=rows.filter(x=>as.every(j=>ok(x,j)));
    assert(pool.length===2**(6-as.length),"rank of proper parity constraints");
    proper++;
    for(const j of as){
      const hist=new Map();
      for(const x of pool){const k=stars[j].map(i=>x[i]).join("");hist.set(k,(hist.get(k)||0)+1)}
      assert(hist.size===2**(stars[j].length-1)&&new Set(hist.values()).size===1,"exact local parity law");
      histograms++;
    }
  }
  assert(!rows.some(x=>stars.every((_,j)=>ok(x,j))),"all parity constraints");
  return {proper,histograms};
}
function allowed(n, edge, a,b, table) {
  const x=a<b ? [a,b] : [b,a];
  return a<b ? ((table[x[0]][x[1]]>>(2*edge[0]+edge[1]))&1)!==0 :
    ((table[x[0]][x[1]]>>(2*edge[1]+edge[0]))&1)!==0;
}
function majorityCheck(){
  let cnt=0, ret=0, seed=7629353;
  const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
  for(const [h,N] of [[3,4096],[4,20000],[5,20000]]){
    const roles=Array.from({length:h},(_,i)=>i), pairs=roles.flatMap(i=>roles.slice(i+1).map(j=>[i,j]));
    for(let n=0;n<N;n++){
      const table=roles.map(()=>roles.map(()=>0));pairs.forEach(([i,j],k)=>table[i][j]=(h===3?n>>(4*k):rand())&15);
      let curr=table;
      for(let t=0;t<(h-1)*(h-2)/2;t++){
        const next=roles.map(()=>roles.map(()=>0));
        for(const [i,j] of pairs) for(const [a,b] of bin(2)) if(allowed(h,[a,b],i,j,curr)&&roles.every(k=>k===i||k===j||[0,1].some(c=>allowed(h,[a,c],i,k,curr)&&allowed(h,[b,c],j,k,curr)))) next[i][j]|=1<<(2*a+b);
        curr=next;
      }
      const good=bin(h).filter(x=>pairs.every(([i,j])=>allowed(h,[x[i],x[j]],i,j,table)));
      for(const [i,j] of pairs) for(const [a,b] of bin(2)) if(allowed(h,[a,b],i,j,curr)) {
        ret++;assert(good.some(x=>x[i]===a&&x[j]===b),"surviving pair has no legal global extension");
      }
      cnt++;
    }
  }
  return {relations:cnt,retainedPairs:ret};
}
function narrow(){
  const out=[];
  for(const n of [4,6,8,10,12]){
    const count=x=>{let k=0;for(;x;x&=x-1)k++;return k};
    const k=n/2, stock=Array.from({length:1<<n},(_,i)=>i).filter(i=>count(i)===k);
    let records=0;
    for(const S of stock){
      let row=0;
      for(const T of stock) if(count(S&T)===1){assert((S&T)!==0,"forced pin");row++;records++}
      assert(row===k*k,"exact row regularity");
      for(let b=0;b<n;b++)if(S&(1<<b))assert(stock.filter(T=>(S&T)===(1<<b)).length===k,"separator marginal");
    }
    out.push({n,records});
  }
  return out;
}
const results={parityK23:parityK23(),majority:majorityCheck(),singleReturn:narrow()};
console.log(JSON.stringify(results));
