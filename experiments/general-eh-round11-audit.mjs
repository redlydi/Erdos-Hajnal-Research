// node experiments/general-eh-round11-audit.mjs
// Exhaustive finite checks where indicated, and seeded finite repair-count checks.
const ok=(x,m)=>{if(!x)throw Error(m)};
const pop=x=>{let n=0;while(x){n++;x&=x-1;}return n};
const ids=(x,n)=>Array.from({length:n},(_,i)=>i).filter(i=>(x>>i)&1);
let lll=0,local=0,bags=0,cover=0,double=0,hall=0,cycles=0,faces=0,repair=0,wedge=0,wedgeClear=0,rectTree=0,rectCertified=0;
for(let f=0;f<4096;f++){
  const e=[[0,1],[0,2],[1,2]], masks=e.map((_,k)=>(f>>(4*k))&15), q=masks.map(pop);
  const ba=(S,w)=>e.some(([i,j],k)=>(S>>i&1)&&(S>>j&1)&&(masks[k]>>(2*(w>>i&1)+(w>>j&1))&1));
  for(let a=1;a<4;a++)for(let b=1;b<4;b++)for(let c=1;c<4;c++){
    const keep=[a,b,c], P=[1], F=[1];
    for(let S=1;S<8;S++){
      const i=ids(S,3)[0], U=S^(1<<i);
      P[S]=pop(keep[i])*P[U];
      e.forEach(([j,k],l)=>{if((i===j||i===k)&&(S>>j&1)&&(S>>k&1))P[S]-=q[l]*P[S^(1<<j)^(1<<k)]});
      F[S]=0;
      for(let w=0;w<8;w++)if((w&~S)===0&&ids(S,3).every(i=>(keep[i]>>(w>>i&1))&1)&&!ba(S,w))F[S]++;
    }
    lll++;
    if(P.every(x=>x>0)){
      ok(F[7]>=P[7],"LLL lower");
      for(let S=1;S<8;S++)for(const i of ids(S,3)){
        const U=S^(1<<i);ok(F[S]*P[U]>=P[S]*F[U],"ratio");local++;
      }
      for(let B=0;B<8;B++)for(let w=0;w<8;w++)if((w&~B)===0){
        let n=0;
        for(let x=0;x<8;x++)if((x&B)===w&&ids(7,3).every(i=>(keep[i]>>(x>>i&1))&1)&&!ba(7,x)) n++;
        ok(n*P[7]<=F[7]*P[7^B],"local restriction cap");bags++;
      }
    }
  }
}
for(let mask=0;mask<512;mask++){
  const E=(u,v)=>Boolean(mask>>(3*u+v)&1);
  let a=0,b=0;
  for(let i=0;i<3;i++){a=Math.max(a,3-[0,1,2].filter(j=>E(i,j)).length);b=Math.max(b,3-[0,1,2].filter(j=>E(j,i)).length);}
  if(a+b<=3){
    ok([0,1,2].some(i=>[0,1,2].some(j=>j!==i&&E(0,i)&&E(1,j)&&E(2,3-i-j))),"Hall packing");
    hall++;
  }
}
for(let r=3;r<=8;r++)for(let S=1;S<(1<<r);S++){
  const good=Array.from({length:1<<r},(_,x)=>x).some(x=>
    ids(S,r).every(i=>{const j=(i+1)%r;return !(S>>j&1)||((x>>i&1)^(x>>j&1))===+(i===r-1)}));
  ok(good===(S!==(1<<r)-1),"cycle");cycles++;
}
function injections(n,t){if(!t)return [[]];return injections(n,t-1).flatMap(L=>Array.from({length:n},(_,i)=>i).filter(i=>!L.includes(i)).map(i=>[...L,i]));}
for(let r=3;r<=6;r++)for(let I=0;I<(1<<r)-1;I++)for(let J=I;;J=(J-1)&I){
  const A=ids(I,r),B=ids(J,r), c=new Map();
  for(const z of injections(r-1,A.length)){const t=B.map(j=>z[A.indexOf(j)]).join(",");c.set(t,(c.get(t)||0)+1);}
  ok(c.size===injections(r-1,B.length).length&&new Set(c.values()).size===1,"proper-face marginal");
  faces++;if(!J)break;
}
const E=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if((i>>1)!==(j>>1))E.push([i,j]);
for(let g=0;g<(1<<E.length);g++){
  const neigh=Array(6).fill(0);
  E.forEach(([i,j],k)=>{if(g>>k&1){neigh[i]|=1<<j;neigh[j]|=1<<i;}});
  const N=Array.from({length:64},(_,S)=>ids(S,6).reduce((a,i)=>a|neigh[i],0));
  const ind=ids(63,6); // list of physical labels
  const C=Array.from({length:64},(_,S)=>S).filter(S=>!(S&N[S]));
  const score=S=>[0,1,2].reduce((z,i)=>z+[0,2,3][pop((S>>(2*i))&3)],0);
  const opt=Math.max(...C.map(score));let best=0;
  for(let x=0;x<8;x++){
    const wt=ind.map(i=>1+Number((i&1)===(x>>(i>>1)&1)));
    const p=Array.from({length:64},(_,S)=>ids(S,6).reduce((z,i)=>z+wt[i],0));
    best=Math.max(best,...C.map(S=>p[S]));
    const all=Math.max(...p.map((w,S)=>w-p[N[S]]));
    const onIndependent=Math.max(...C.map(S=>p[S]-p[N[S]]));
    ok(all===onIndependent,"double-cover deficiency reduction");double++;
  }
  ok(best===opt,"slope permutation rank identity");cover++;
}
let seed=170601;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)|0)>>>0)/4294967296;
for(let trial=0;trial<800;trial++){
  const n=trial%2?4:6,e=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++) e.push([i,j]);
  const a=e.map(()=>Array.from({length:4},()=>Number(rand()<.52)));
  const label=(w,i)=>w>>i&1;
  function sig(w){
    let h=0;
    for(let k=0;k<e.length;k++){const [i,j]=e[k], v=a[k][2*label(w,i)+label(w,j)];
      if(!v){if((i>>1)===(j>>1))return -1;h|=1<<k;}
    }return h;
  }
  const f=Array.from({length:1<<n},(_,w)=>sig(w)),hist=new Map();
  f.forEach(v=>{if(v>=0)hist.set(v,(hist.get(v)||0)+1)});
  if(hist.has(0))continue;
  for(const [s,nframe] of hist)for(const k of ids(s,e.length)){
    const [i,j]=e[k];let z=0;
    for(let w=0;w<f.length;w++)if(f[w]===s)
      for(let bi=0;bi<2;bi++)for(let bj=0;bj<2;bj++){
        const vi=(w&~(1<<i))|(bi<<i),vj=(w&~(1<<j))|(bj<<j);
        if(f[vi]===s&&f[vj]===s&&f[(vi&~(1<<j))|(bj<<j)]===(s^(1<<k)))z++;
      }
    ok(z<=4*(hist.get(s^(1<<k))||0),"repair incidence count");repair++;
  }
}
for(const widths of [[2,2,2],[2,2,1,1],[2,1,1,1,1]]){
  const color=widths.flatMap((m,i)=>Array(m).fill(i)), n=color.length, pairs=[];
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(color[i]!==color[j])pairs.push([i,j]);
  for(let bits=0;bits<(1<<pairs.length);bits++){
    const N=Array(n).fill(0);
    pairs.forEach(([i,j],k)=>{if(bits>>k&1){N[i]|=1<<j;N[j]|=1<<i;}});
    let rain=false;
    for(let i=0;i<n;i++)for(const u of ids(N[i],n))for(const v of ids(N[i],n))
      if(color[u]!==color[v]&&!(N[u]>>v&1))rain=true;
    if(!rain){
      let rem=(1<<n)-1;
      while(rem){
        let S=rem&-rem;
        for(;;){const T=S|ids(S,n).reduce((a,v)=>a|N[v],0);if(T===S)break;S=T;}
        const J=ids(S,n);
        if(new Set(J.map(i=>color[i])).size>=3)
          ok(J.every(i=>J.every(j=>color[i]===color[j]||N[i]>>j&1)),"rainbow wedge");
        rem^=S;
      }wedgeClear++;
    }wedge++;
  }
}
function rect(f){
  let b=0;
  for(let A=1;A<4;A++)for(let B=1;B<4;B++)
    if(ids(A,2).every(i=>ids(B,2).every(j=>!(f>>(2*i+j)&1))))b=Math.max(b,pop(A)*pop(B));
  return b;
}
for(let e=0;e<4096;e++){
  const m=Array.from({length:3},(_,i)=>(e>>(4*i))&15), b=m.map(rect);
  for(let z=0;z<81;z++){
    const s=Array.from({length:4},(_,i)=>1+Math.floor(z/3**i)%3);
    let V=s[3];
    for(let i=2;i>=0;i--){let x=0;for(let j=0;j<2;j++)if((s[i]>>j&1)&&(m[i]>>(2*j)&V&3))x|=1<<j;V=x;}
    // Work in the scale with twice each individual mass, so b is the integer product numerator.
    let top=pop(s[3]), bot=1, pass=true;
    for(let i=2;i>=0;i--){const a=pop(s[i])*top-b[i]*bot;bot=top;top=a;if(top<=0){pass=false;break;}}
    if(pass){ok(V!==0,"tree rectangle false positive");rectCertified++;}
    rectTree++;
  }
}
console.log(JSON.stringify({lll,local,bags,hall,cycles,faces,cover,double,repair,wedge,wedgeClear,rectTree,rectCertified}));
