// Exact finite checks for singleton contacts in a stable biclique frame.
import assert from "node:assert/strict";
let instances = 0;
for (let t = 1; t <= 5; t++) {
  for (let mask = 1; mask < 2 ** (2 * t); mask++) {
    const d = mask.toString(2).replaceAll("0", "").length;
    const denom = BigInt(2*d);
    const touches = Array.from({length:t},(_,i)=>(mask>>i&1)||(mask>>(t+i)&1));
    for (let j=0;j<t;j++) {
      if (!(mask>>j&1) || !(mask>>(t+j)&1)) continue;
      let num = 0n;
      for(let selected=0;selected<2**t;selected++){
        if(!(selected>>j&1)) continue;
        if(touches.some((hit,i)=>i!==j && hit && (selected>>i&1))) continue;
        const chosen=selected.toString(2).replaceAll("0","").length;
        num += (denom-1n)**BigInt(t-chosen);
      }
      assert(2n*denom*num >= denom**BigInt(t));
      instances++;
    }
  }
}
console.log("Integer-exact singleton probability checks:",instances);
let witnessed=0;
for(let u=0;u<16;u++)for(let v=0;v<16;v++){
  // Bits A0, A1, B0, B1. Test roots private to matching contacts.
  if(u!==5||v!==10)continue;
  const g=Array.from({length:6},()=>Array(6).fill(false));
  const edge=(x,y)=>{g[x][y]=g[y][x]=true};
  for(let i=0;i<2;i++)for(let j=2;j<4;j++)edge(i,j);
  for(let k=0;k<4;k++){if(u>>k&1)edge(4,k);if(v>>k&1)edge(5,k);}
  edge(4,5);
  const a=[0,2,4],b=[1,3,5];
  assert(a.every(i=>a.filter(j=>g[i][j]).length===2 && b.filter(j=>g[i][j]).length===1));
  assert(b.every(i=>b.filter(j=>g[i][j]).length===2 && a.filter(j=>g[i][j]).length===1));
  witnessed++;
}
assert.equal(witnessed,1);
console.log("Private-root prism adjacency check: passed");
