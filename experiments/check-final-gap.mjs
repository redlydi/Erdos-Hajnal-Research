// Use: node experiments/check-final-gap.mjs
// Exhaustive cardinal witness checks; all cardinal inequalities use integer cross-products.
const pop = x => {let k=0; for(;x;x&=x-1) ++k; return k;};
let cases=0, oneSide=0, rootCases=0, klCases=0, tiltMasks=0, tiltPairs=0;
const pairs=[];
for(let i=0;i<6;i++) for(let j=i+1;j<6;j++) pairs.push([i,j]);
const banks=[3,12,48];
for(let code=0;code<(1<<pairs.length);code++){
  const adj=new Uint8Array(6);
  pairs.forEach(([i,j],p)=>{if((code>>p)&1){adj[i]|=1<<j;adj[j]|=1<<i;}});
  const alpha=new Uint8Array(64), omega=new Uint8Array(64);
  for(let u=1;u<64;u++){
    const v=31-Math.clz32(u&-u), r=u&(u-1);
    alpha[u]=Math.max(alpha[r],1+alpha[r&~adj[v]]);
    omega[u]=Math.max(omega[r],1+omega[r&adj[v]]);
  }
  for(const B of banks) for(let X=(63^B);X;X=(X-1)&(63^B)){
    let d=0;
    for(let v=0;v<6;v++) if((X>>v)&1)d=Math.max(d,pop(adj[v]&B));
    const a=alpha[X], k=a+1, A=alpha[X|B];
    if(A*(k+a*d)<k*k) throw Error("one-sided witness");
    ++oneSide;
  }
  let edge=[];
  for(let i=0;i<3;i++) for(let j=i+1;j<3;j++){
    let e=0;for(let v=2*i;v<2*i+2;v++)e+=pop(adj[v]&banks[j]);edge.push(e);
  }
  for(let f=0;f<8;f++) for(let col=0;col<2;col++) for(let s=1;s<8;s++){
    let good=true,wrong=0,jj=0;
    for(let i=0;i<3;i++)for(let j=i+1;j<3;j++,jj++)if(((s>>i)&1)&&((s>>j)&1)){
      if(((f>>jj)&1)!==col)good=false;
      wrong+=col?4-edge[jj]:edge[jj];
    }
    if(!good)continue;
    const k=pop(s), R=col?omega[63]:alpha[63]; // each robust rank is 1, each bank samples a uniform singleton
    if(R*(2*k+wrong)<2*k*k)throw Error("witness rank");
    ++cases;
  }
  let U=1;
  for(let M=2;M<64;M++){
    const l=pop(M)*alpha[U]*omega[U],r=pop(U)*alpha[M]*omega[M];
    if(l>r || (l===r&&pop(M)>pop(U)))U=M;
  }
  for(let V=U;V;V=(V-1)&U){
    if(alpha[V]*omega[V]*pop(U)<alpha[U]*omega[U]*pop(V))throw Error("tilt");
    const remain=pop(U)-pop(V);
    if(remain*alpha[U]<pop(U) && alpha[V]<alpha[U])throw Error("stable floor");
    if(remain*omega[U]<pop(U) && omega[V]<omega[U])throw Error("clique floor");
    ++tiltMasks;
    if(pop(V)!==alpha[U]||alpha[V]!==pop(V))continue;
    const Z=U^V;
    for(let W=Z;W;W=(W-1)&Z){
      if(pop(W)!==omega[U]||omega[W]!==pop(W))continue;
      let alt=false;
      for(let i=0;i<6;i++)if(V&(1<<i))for(let j=i+1;j<6;j++)if(V&(1<<j)){
        if((adj[i]&~adj[j]&W)&&(adj[j]&~adj[i]&W))alt=true;
      }
      if(!alt)throw Error("extremal checkerboard");
      ++tiltPairs;
    }
  }
  // With two mixed banks to one real root, zero target cross errors
  // realizes any prescribed root bits and the given cross sign.
  for(let v=0;v<6;v++){
    const [B,C]=banks.filter(b=>!(b&(1<<v)));
    if(pop(B&adj[v])!==1||pop(C&adj[v])!==1)continue;
    let e=0;for(let w=0;w<6;w++)if((B>>w)&1)e+=pop(C&adj[w]);
    if(e!==0&&e!==4)continue;
    for(const a of [false,true])for(const b of [false,true]){
      const S=B&(a?adj[v]:~adj[v]),T=C&(b?adj[v]:~adj[v]);
      if(pop(S)!==1||pop(T)!==1||Boolean(adj[31-Math.clz32(S)]&T)!==Boolean(e))throw Error("rooted lift");
      ++rootCases;
    }
  }
}
function h(x){return (x===0||x===1)?0:-x*Math.log(x)-(1-x)*Math.log1p(-x);}
for(let i=1;i<32;i++) for(let j=0;j<=32;j++)for(let k=0;k<=j;k++){
  const x=i/32,u=j/32,v=k/32;
  const J=h(x*u+(1-x)*v)-x*h(u)-(1-x)*h(v);
  if(J+2e-15<2*x*(1-x)*(u-v)**2)throw Error("binary Hall information bound");
  ++klCases;
}
// Check the fixed all-law obstruction's two extremal witness lists.
let stable4=[],clique4=[],larger=0;
const F=Array.from({length:16},()=>new Uint16Array(16));
const code=0x42a48994211b01a940598a0c51000n;
for(let v=1;v<16;v++)for(let u=0;u<v;u++){
  let bit;
  if((u>>2)===(v>>2))bit=1;
  else if((u&3)===(v&3))bit=0;
  else bit=Number((code>>BigInt(v*(v-1)/2+u))&1n);
  F[u][v]=F[v][u]=bit;
}
for(let s=1;s<65536;s++)if(pop(s)>=4){
  let a=true,b=true;
  for(let u=0;u<16;u++)if((s>>u)&1)for(let v=u+1;v<16;v++)if((s>>v)&1){
    if(F[u][v])a=false;else b=false;
  }
  if(a||b){
    if(pop(s)>4)++larger;
    if(a)stable4.push(s);
    if(b)clique4.push(s);
  }
}
if(larger||stable4.join()!=="4369,8738,17476,34952"||clique4.join()!=="15,240,3840,61440")throw Error("fixed entropy fixture");
for(let s=1;s<63;s++)if(pop(s)>1){
  let mod=true;
  for(let v=0;v<6;v++)if(!(s&(1<<v))){
    let d=0;for(let u=0;u<6;u++)if((s&(1<<u))&&Math.abs(u-v)===1)++d;
    if(d!==0&&d!==pop(s))mod=false;
  }
  if(mod)throw Error("P6 prime check");
}
console.log(JSON.stringify({fixture_extremal_masks:stable4.length+clique4.length,tilt_masks:tiltMasks,tilt_pairs:tiltPairs,graphs:1<<pairs.length,rank_checks:cases,one_sided_checks:oneSide,root_sign_checks:rootCases,binary_information_checks:klCases}));