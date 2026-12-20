"use strict";
// Finite regression checks; never used as asymptotic evidence.
const assert=(x,s)=>{if(!x)throw Error(s)};
function subsets(n,k,f,a=[],i=0){
  if(k===0){f(a);return}
  for(let j=i;j<=n-k;j++)subsets(n,k-1,f,[...a,j],j+1);
}
function graph(n){const a=Array.from({length:n},()=>new Uint8Array(n));return [a,(x,y)=>a[x][y]=a[y][x]=1]}
function small(s){
  const n=2*s+6*s*s, [a,e]=graph(n); let next=2*s;
  for(let i=0;i<s;i++)for(let j=0;j<s;j++){
    const [a0,a1,b0,b1,c0,c1]=Array.from({length:6},()=>next++);
    for(const v of [a0,a1,b0,b1])e(i,v);
    for(const v of [a0,a1,c0,c1])e(s+j,v);
    [[a0,a1],[b0,b1],[c0,c1],[a0,b0],[a1,b1],[a0,c0],[a1,c1],[b0,c1],[b1,c0]].forEach(([x,y])=>e(x,y));
    for(const [b,c] of [[b0,c1],[b1,c0]])for(const x of [a0,a1])
      assert(a[x][b]+a[x][c]===1,"mixed chord");
  }
  let checks=[0,0];
  for(const k of [5,6])subsets(n,k,(S)=>{
    checks[k-5]++;
    for(const bit of (k===5?[0]:[0,1])){
      const adj=(x,y)=>x!==y && (a[x][y]^bit)===1;
      if(S.some(x=>S.filter(y=>adj(x,y)).length!==2))continue;
      let seen=new Set([S[0]]);
      for(let i=0;i<k;i++)for(const x of S)if([...seen].some(y=>adj(x,y)))seen.add(x);
      assert(seen.size!==k,"forbidden induced cycle (or its complement)");
    }
  });
  return {s,n,checks};
}
function parity(r){
  const m=1<<r, [a,e]=graph(2*r+m), pop=x=>x.toString(2).replaceAll("0","").length;
  for(let w=0;w<m;w++)for(let i=0;i<r;i++){e(2*i+((w>>i)&1),2*r+w);e(2*r+w,2*r+(w^(1<<i)))}
  let edges=0,partial=0;
  for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i][j]){
    edges++;
    assert(a[i].reduce((z,x,k)=>z+x*a[j][k],0)===r-1,"book codegree");
  }
  for(let D=0;D<m-1;D++)for(let w=0;w<m;w++)if((w&D)===w){
    partial++;
    let b=[0,0],w0=-1;
    for(let x=0;x<m;x++)if((x&D)===w){b[pop(x)%2]++;if(pop(x)%2===0)w0=x}
    assert(b[0]>0 && b[0]===b[1],"proper marginals");
    let i=0;while(D&(1<<i))i++;
    assert(a[2*r+w0][2*r+(w0^(1<<i))],"physical join");
  }
  return {r,edges,partial};
}
function parallel(){
  const off=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)off.push([i,j]);
  let tests=0, cycles=0;
  for(let mask=0;mask<1<<off.length;mask++){
    const [a,e]=graph(10);
    for(let i=0;i<4;i++){e(0,2+i);e(1,6+i);e(2+i,6+i)}
    off.forEach(([i,j],k)=>{if((mask>>k)&1)e(2+i,6+j)});
    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
      tests++;
      const S=[0,2+i,6+i,1,6+j,2+j];
      const cycle=S.every(x=>S.filter(y=>a[x][y]).length===2);
      assert(cycle===(!a[2+i][6+j]&&!a[2+j][6+i]),"parallel path chord");
      if(cycle)cycles++;
    }
  }
  return {cuts:1<<off.length,tests,cycles};
}
function macro(){
  const rep=w=>Math.min(w,15^w);
  const isHalf=w=>[3,5,6,9,10,12].includes(w);
  let checks=0;
  for(let cols=0;cols<16;cols++){
    const cls=[0,1,2,3,4,5,6,7].find(w=>isHalf(w^cols));
    assert(cls!==undefined&&rep(cls)===cls,"balanced class");
    for(let row=0;row<16;row++){
      const masks=Array.from({length:4},(_,i)=>(cls^cols)^(((row>>i)&1)?15:0));
      assert(masks.some((x,i)=>masks.slice(0,i).includes(x)),"two identical failed pairs");
      checks++;
    }
  }
  return {checks,rootCollisionUpper:780*Math.exp(-Array.from({length:36},(_,i)=>i+3).reduce((a,d)=>a+2*d*(40-d)/(40*39),0))};
}
console.log(JSON.stringify({macro:macro(),twoRoot:[small(1),small(2)],parity:[3,4,5,6,7,8].map(parity),parallel:parallel()}));