// Run: node experiments/check-final-rank-closure.mjs
const wt=u=>{let k=0;for(;u;u&=u-1)k++;return k;};
function allRanks(adj){
 const N=1<<adj.length,A=new Uint16Array(N),W=new Uint16Array(N);
 for(let s=1;s<N;s++){
   const u=31-Math.clz32(s&-s),r=s&(s-1);
   A[s]=Math.max(A[r],1+A[r&~adj[u]]);
   W[s]=Math.max(W[r],1+W[r&adj[u]]);
 }
 return [A,W];
}
// Numerical 2x2 certificate checked by exact rational cross-multiplication:
// v=γ=u/200, f=φ=t/200. The sign of det(I−T) is opposite fγ²−4(1−γ) for f>0.
let factors=0;const G=200n;
for(let f=0n;f<=G;f++)for(let v=1n;v<=G;v++){
 const den=2n*G*G, top=den-2n*f*(G-v),off=f*v;
 const det=(den-top)*den-off*off;
 const strict=f>0n&&f*v*v>4n*G*G*(G-v);
 if((det<0n)!==strict)throw Error('2x2 gain threshold');
 factors++;
}
let masks=0, proofG=0, cellTests=0;
const basePairs=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)basePairs.push([i,j]);
for(let g=0;g<(1<<10);g++){
 const adj=new Uint16Array(5);
 basePairs.forEach(([i,j],k)=>{if((g>>k)&1){adj[i]|=1<<j;adj[j]|=1<<i;}});
 const [A,W]=allRanks(adj),cells=[3,4,8,16];
 const rowMasks=[],colMasks=[];
 for(let s=0;s<32;s++){
   if(!(adj[2]&(s&3)) || !(s&4)){
     if(!(s&8)||!(s&16)||Boolean(adj[3]&16))rowMasks.push(s);
   }
   let good=true;
   for(const [a,b] of [[0,2],[1,3]])for(let u=0;u<5;u++)for(let v=0;v<5;v++)
     if(((cells[a]&s)>>u&1)&&((cells[b]&s)>>v&1)&&!(adj[u]>>v&1))good=false;
   if(good)colMasks.push(s);
 }
 const limit=A[31]*W[31];
 for(const r of rowMasks)for(const c of colMasks){
   for(const refine of [false,true]){
    const p=cells.map((cell,j)=>refine&&j===0?wt(cell&r&c):A[cell&r]*W[cell&c]);
    const d0=limit-p[0]-p[1],d1=limit-p[2]-p[3];
    if(d0<0||d1<0)throw Error('diagonal products');
    const t=d0*d1-p[0]*p[2]-p[1]*p[3];
    if(t<0||t*t<4*p[0]*p[1]*p[2]*p[3])throw Error('two-mask witness tree');
    cellTests++;
   }
 }
 proofG++;
}
const G13=Array.from({length:13},(_,u)=>Array.from({length:13},(_,v)=>v)
 .filter(v=>v!==u&&![1,5,8,12].includes((13+u-v)%13)).reduce((acc,v)=>acc|(1<<v),0));
const [A13,W13]=allRanks(G13);
for(let s=1;s<(1<<13);s++){
 const violates=BigInt(A13[s]*W13[s])**50n<BigInt(wt(s))**41n;
 if(violates!==(s===8191))throw Error('least trial witness induced subsets');
 masks++;
}
const edge=(u,v)=>Boolean(G13[u]&(1<<v));
const wing=[ [0,4,5],[0,3,8],[0,7,12],[1,10,2],[1,11,6] ];
const used=new Set();
for(const [p,a,b] of wing){
 if(!edge(p,a)||edge(p,b)||edge(a,b)||used.has(a)||used.has(b))throw Error('P6-wing fixture');
 used.add(a);used.add(b);
}
if(used.has(0)||used.has(1))throw Error('guard collision');
const columns=[[[5,6],[2,8]],[[4,7],[0,10]],[[3,11],[1,9]]];
for(let i=0;i<3;i++)for(const u of columns[i][0])for(const v of columns[i][1])if(!edge(u,v))throw Error('exact column');
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(const X of columns[i])for(const Y of columns[j]){
 let e=0;for(const u of X)for(const v of Y)if(edge(u,v))e++;
 if(e<2||e>3)throw Error('inter-column density');
}
if(6n**50n*2n**41n<=13n**41n)throw Error('raw surplus');
// Literal common P6 guard in lexicographic powers of C5, every suffix pair.
const lex=(u,v)=>{for(let i=0;i<u.length;i++){if(u[i]!==v[i])return Math.abs(u[i]-v[i])===1||Math.abs(u[i]-v[i])===4;}return false;};
const words=d=>{let z=[[]];for(let i=0;i<d;i++)z=z.flatMap(w=>[0,1,2,3,4].map(t=>[...w,t]));return z;};
let p6Guard=0;
for(let d=0;d<=3;d++){
 const pad=words(d)[0], v=[1,2,...pad], u=[0,0,...pad], up=[3,1,...pad], vp=[3,2,...pad];
 for(const s of words(d))for(const t of words(d)){
   const six=[v,u,[1,0,...s],[3,0,...t],up,vp];
   for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
     if(lex(six[i],six[j])!==(j===i+1&&i!==2))throw Error('one fixed P6 guard');
     p6Guard++;
   }
 }
}
// C6 clique-blowup: two correct rooted arms, either prescribed nonedge is possible, both never.
let armCases=0;const bits=[];
const c6=(u,v)=>Math.abs(u-v)===1||Math.abs(u-v)===5;
for(const a of [1,5])for(const b of [1,5])for(const y of [2,4])for(const z of [2,4]){
 if(a===b||y===z)continue;
 if(!c6(0,a)||!c6(0,b)||c6(a,b)||!c6(y,3)||!c6(z,3)||c6(y,z))throw Error('arms');
 const p=!c6(a,y),q=!c6(a,z);
 if(p===q)throw Error('two-bit obstruction');bits.push(p?'10':'01');armCases++;
}
console.log(JSON.stringify({factors,proofG,cellTests,masks,p6Guard,armCases,bits}));
