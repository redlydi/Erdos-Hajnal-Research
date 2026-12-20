// Node.js, no dependencies. Finite checks; all-r proof is in the companion note.
const assert=(v,msg)=>{if(!v) throw Error(msg)};
function check(r,exhaustive) {
  const q=r*r, a=i=>q*q+i, b=i=>q*q+q+i, s=i=>q*q+2*q+i, n=s(3);
  const g=Array.from({length:n},()=>new Uint8Array(n));
  const e=(u,v)=>{g[u][v]=g[v][u]=1};
  const donor=(i,j)=>i*q+j;
  const mod=x=>((x%r)+r)%r;
  for(let i=0;i<q;i++){
    e(a(i),s(0));e(a(i),s(1));e(b(i),s(1));e(b(i),s(2));
    for(let j=0;j<q;j++){
      e(donor(i,j),a(i));e(donor(i,j),b(j));
      if(i<j && mod(i%r+j%r-Math.floor(i/r)*Math.floor(j/r))===0) e(donor(i,i),donor(j,j));
    }
  }
  const sets=g.map((row)=>Array.from(row.keys()).filter(j=>row[j]));
  let apexPairTests=0, eligiblePaths=0;
  let commonSupport=0,leftSupport=0,rightSupport=0;
  for(let i=0;i<q;i++){
    for(let x=0;x<n;x++){
      let m=0;
      for(const d of sets[x]) if(d<q*q){
        const u=g[d][a(i)],v=g[d][b(i)];
        m|=1<<(2*u+v);
      }
      assert((m&14)!==14,"common apex");
      if(m&8) commonSupport++;
      if(m&4) leftSupport++;
      if(m&2) rightSupport++;
      apexPairTests++;
    }
  }
  function canLift(P, all) {
    const choices=P.map((_,i)=>all.filter(w=>P.every((z,j)=>i===j||g[w][z]===Number(Math.abs(i-j)===1))));
    const used=new Set();
    function f(i){
      if(i===5) return true;
      for(const w of choices[i]) if(!used.has(w)){
        used.add(w);if(f(i+1)) return true;used.delete(w);
      }
      return false;
    }
    return f(0);
  }
  if(exhaustive) for(let x=0;x<n;x++){
    const P=[];
    const links=g[x].map((_,z)=>sets[z].reduce((t,w)=>t+g[x][w],0));
    function extend(){
      if(P.length===5) {
        if(P[0]>P[4]) return;
        eligiblePaths++;
        assert(!canLift(P,sets[x]),"negative relaxed P5 lift");
        return;
      }
      const cand=P.length===0?Array.from(g[x].keys()):sets[P[P.length-1]];
      const required=(P.length===0||P.length===4)?1:2;
      for(const z of cand) if(z!==x&&!g[x][z]&&links[z]>=required&&!P.includes(z)&&P.slice(0,-1).every(u=>!g[u][z])) {
        P.push(z);extend();P.pop();
      }
    }
    extend();
  }
  return {r,q,n,exhaustive,apexPairTests,eligiblePaths,commonSupport,leftSupport,rightSupport};
}
const results=[check(3,true),check(5,true),check(7,false)];
console.log(JSON.stringify(results));
