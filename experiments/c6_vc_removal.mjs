/* Run with: node experiments/c6_vc_removal.mjs */
const assert = (ok, msg) => { if (!ok) throw Error(msg); };
const make = n => Array.from({length:n}, () => new Uint8Array(n));
const link = (a,i,j) => { a[i][j] = a[j][i] = 1; };
const cycle = n => {const a=make(n);for(let i=0;i<n;i++) link(a,i,(i+1)%n);return a;};
const isModule = (a,U) => {
  const s=new Set(U);
  return a.every((r,i)=>s.has(i)||U.every(j=>r[j]===r[U[0]]));
};
const modClosure = (a,i,j) => {
  const u=[i,j], s=new Set(u);
  for(let k=1;k<u.length;k++) for(let v=0;v<a.length;v++)
    if(!s.has(v)&&a[v][u[0]]!==a[v][u[k]]) {s.add(v);u.push(v);}
  return u;
};
const benchmark = d => {
  const k=2**d,q=Math.ceil(Math.sqrt(k)),a=make(d+k);
  for(let i=0;i<d;i++)for(let j=i+1;j<d;j++)link(a,i,j);
  for(let w=0;w<k;w++){
    for(let i=0;i<d;i++)if((w>>i)&1)link(a,d+w,i);
    for(let z=w+1;z<k;z++)if(w%q===z%q)link(a,d+w,d+z);
  }
  return a;
};
const scanSix = a => {
  const s=[], seen=new Uint8Array(6);
  let sets=0, cycles=0;
  const visit = start => {
    if(s.length!==6){
      for(let i=start;i<=a.length-6+s.length;i++){s.push(i);visit(i+1);s.pop();}
      return;
    }
    sets++;
    for(let i=0;i<6;i++){
      let d=0; for(let j=0;j<6;j++)d+=a[s[i]][s[j]];
      if(d!==2)return;
    }
    seen.fill(0);seen[0]=1;
    for(let pass=0;pass<6;pass++)for(let i=0;i<6;i++)if(seen[i])
      for(let j=0;j<6;j++)if(a[s[i]][s[j]])seen[j]=1;
    if(seen.every(Boolean))cycles++;
  };
  visit(0);
  return {sets,cycles};
};
const c6=cycle(6);
let checkedModules=0;
for(let mask=1;mask<63;mask++){
  const u=Array.from({length:6},(_,i)=>i).filter(i=>(mask>>i)&1);
  if(u.length>=2){checkedModules++;assert(!isModule(c6,u),"C6 module");}
}
const F=make(9);
for(let i=0;i<6;i++)link(F,i,(i+1)%6);
for(let i=0;i<3;i++){link(F,i,6+i);link(F,i+3,6+i);}
const triangle = a => {
  for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let k=j+1;k<a.length;k++)
    if(a[i][j]&&a[i][k]&&a[j][k])return true;
  return false;
};
assert(!triangle(F),"forcing graph has a triangle");
const chords=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(!F[i][j])chords.push([i,j]);
for(let mask=1;mask<(1<<chords.length);mask++){
  const a=F.map(r=>r.slice());
  for(let k=0;k<chords.length;k++)if((mask>>k)&1)link(a,...chords[k]);
  assert(triangle(a),"chord without a forced triangle");
}
console.log("C6 nontrivial module subsets checked:",checkedModules);
console.log("Forcing graph nonempty chord sets checked:",(1<<chords.length)-1);
for(const d of [5,6,7]){
  const a=benchmark(d),n=a.length,all=new Set();
  for(let i=0;i<n;i++)all.add(Array.from(a[i].slice(0,d)).join(""));
  assert(all.size===2**d&&n<2**(d+1),"incorrect exact VC dimension");
  let pairs=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    pairs++; assert(modClosure(a,i,j).length===n,"proper nontrivial module");
  }
  console.log("Prime VC benchmark:",JSON.stringify({d,n,pairs,...(d===5?scanSix(a):{})}));
}
