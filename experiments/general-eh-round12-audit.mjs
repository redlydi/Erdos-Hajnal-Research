// node experiments/general-eh-round12-audit.mjs
const check=(x,s)=>{if(!x)throw Error(s)};
const pc=n=>{let s=0;while(n){s++;n&=n-1;}return s};
const choices=(n,k)=>Array.from({length:1<<n},(_,i)=>i).filter(i=>pc(i)===k);
let polarity=0,cores=0,pairs=0,rectangles=0,gauges=0,minors=0,odd=0,entropy=0,samples=0,sampleEq=0;
const lr=[],lc=[];
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){
  if(Math.floor(i/3)===Math.floor(j/3))lr.push([i,j]);
  if(i%3===j%3)lc.push([i,j]);
}
function adj(es,code){const a=Array(9).fill(0); es.forEach(([i,j],k)=>{if(code>>k&1){a[i]|=1<<j;a[j]|=1<<i;}});return a;}
function peel(a,b,r,c){let live=511;for(;;){let x=-1;for(let i=0;i<9;i++)if((live>>i&1)&&(pc(a[i]&live)<r||pc(b[i]&live)<c)){x=i;break;}if(x<0)return live;live^=1<<x;}}
const pre=Array.from({length:512},(_,i)=>[adj(lr,i),adj(lc,i)]);
for(let a=0;a<512;a++)for(let b=0;b<512;b++){
  const R=pre[a][0],C=pre[b][1];
  for(let dr=1;dr<=2;dr++)for(let dc=1;dc<=2;dc++){
    const L=peel(R,C,dr,dc);
    if(L){cores++;for(let v=0;v<9;v++)if(L>>v&1)check(pc(R[v]&L)>=dr&&pc(C[v]&L)>=dc,"live degrees");}
    polarity++;
  }
}
function ranks(adj,N,mask){
  let a=0,b=0;
  for(let s=mask;;s=(s-1)&mask){
    const U=Array.from({length:N},(_,i)=>i).filter(i=>s>>i&1);
    if(U.every(i=>(adj[i]&s)===0))a=Math.max(a,U.length);
    if(U.every(i=>(adj[i]&s)===(s^(1<<i))))b=Math.max(b,U.length);
    if(s===0)break;
  }return [a,b];
}
const cayley=(n,ds)=>Array.from({length:n},(_,i)=>ds.reduce((m,d)=>m|1<<((i+d)%n),0));
const a13=cayley(13,[1,5,8,12]), g13=[[0,12,10,9],[6,8,1,3],[4,2,7,5]], e13=(i,j)=>a13[i]>>j&1;
check(ranks(a13,13,8191).join(",")==="4,2","G13 ranks");
const match=[];
for(let r=0;r<3;r++) {
  for(let i=0;i<4;i++)check(g13[r].filter(v=>e13(g13[r][i],v)).length===1,"row not matching");
  match.push(g13[r].map((v,i)=>g13[r].findIndex(x=>e13(v,x))).join(","));
}
check(new Set(match).size===3,"shared pair");
for(let j=0;j<4;j++)check(g13.every(R=>g13.every(S=>!e13(R[j],S[j]))),"stable column");
check(13n**41n>8n**50n&&12n**50n>13n**41n&&12n**41n<8n**50n&&8n**41n<6n**50n&&5n**41n<4n**50n,"G13 exponent");
const cycle=[0,4,2,3,7,5,6,1,8];
const ac9=Array.from({length:9},(_,i)=>511^(1<<i)^(1<<cycle[(cycle.indexOf(i)+1)%9])^(1<<cycle[(cycle.indexOf(i)+8)%9]));
check(ranks(ac9,9,511).join(",")==="2,4","C9 complement ranks");
for(let u=1;u<511;u++){const [x,y]=ranks(ac9,9,u);check(x*y>=pc(u),"proper odd subsets");odd++;}
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)
 if(Math.floor(i/3)===Math.floor(j/3)||i%3===j%3)check(ac9[i]>>j&1,"C9 line");
for(const p of [2,3,5,7]){
  function e(i,j,z,i2,j2,z2){
    if(i===i2&&j===j2)return z!==z2;
    if(i===i2)return z===z2;
    if(j===j2)return (z-i*j-z2+i2*j2)%p!==0;
    return false;
  }
  for(let i=0;i<p;i++)for(let i2=i+1;i2<p;i2++)for(let j=0;j<p;j++)for(let j2=j+1;j2<p;j2++){
    for(let z=0;z<p;z++)for(let z2=0;z2<p;z2++){
      check(e(i,j,z,i2,j,z2)||e(i,j2,z,i2,j2,z2),"affine square");rectangles++;
    }
  }
  const bank=Array.from({length:p**3},(_,v)=>[Math.floor(v/p**2),Math.floor(v/p)%p,v%p]);
  for(const [i,j,z] of bank) {
    const row=bank.filter(([a,b,c])=>a===i&&b!==j&&e(i,j,z,a,b,c));
    const col=bank.filter(([a,b,c])=>b===j&&e(i,j,z,a,b,c));
    check(row.length===p-1,"row degree");
    check(row.every(x=>row.every(y=>x===y||e(...x,...y))),"row neighbors not clique");
    check(row.every(x=>col.every(y=>!e(...x,...y))),"cross neighbors");
    check(col.every(x=>col.every(y=>x===y||e(...x,...y)===((x[2]-x[0]*x[1]-y[2]+y[0]*y[1])%p!==0))),"column parts");
    pairs++;
  }
  if(p<=5){let best=0;
    for(let v=0;v<p**p;v++){const w=Array.from({length:p},(_,j)=>Math.floor(v/p**j)%p);
      const n=Array.from({length:p},(_,i)=>new Set(w.map((x,j)=>(x+i*j)%p)).size).reduce((a,b)=>a+b,0);
      best=Math.max(best,n);gauges++;
    }check(best===p*p-p+1,"affine rank");
  }
}
for(let n=2;n<=4;n++)for(let mask=0;mask<(1<<((1<<n)-1));mask++){
  let C=[];for(let a=0;a<(1<<n)-1;a++)if(mask>>a&1)C.push(a);
  const all=(1<<n)-1,union=A=>A.reduce((x,y)=>x|y,0);
  if(union(C)!==all)continue;
  for(let i=C.length-1;i>=0;i--)if(union(C.filter((_,k)=>k!==i))===all)C.splice(i,1);
  check(C.length>=2&&C.every((x,i)=>!!(x&~union(C.filter((_,k)=>k!==i)))),"private coordinate");minors++;
}
// Exact component-permutation square identity for three independent two-color components.
for(let mask=0;mask<4096;mask++){
  const z=Array.from({length:6},(_,i)=>(mask>>(2*i))&3), d=z.map((_,i)=>z[2*i]+z[2*i+1]).slice(0,3);
  const m=z.reduce((a,b)=>a+b,0);if(!m)continue;
  let R=0;
  for(let s=0;s<8;s++){
    let p=0;for(let i=0;i<3;i++)p+=z[2*i+(s>>i&1)];
    R+=2*(p*p+(m-p)*(m-p));
  }
  check(R===8*(m*m+2*z.reduce((a,b)=>a+b*b,0)-d.reduce((a,b)=>a+b*b,0)),"permutation energy");
  entropy++;
}
const es=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if((i>>1)!==(j>>1))es.push([i,j]);
for(let g=0;g<(1<<es.length);g++){
  const N=Array(6).fill(0);
  es.forEach(([i,j],k)=>{if(g>>k&1){N[i]|=1<<j;N[j]|=1<<i;}});
  for(let t=1;t<=2;t++){
    let M=0;
    for(let s=0;s<64;s++)if([0,1,2].every(j=>pc((s>>(2*j))&3)<=t)
      &&N.every((n,v)=>!(s>>v&1)||!(n&s))) M=Math.max(M,pc(s));
    let rate=0;
    for(let i=0;i<6;i++){
      let D=0;
      for(let j=0;j<3;j++)if((i>>1)!==j){
        const d=pc((N[i]>>(2*j))&3);
        D+=t===1?d:2*Number(d>0);
      }
      rate+=t*(60/(2+D));
    }
    check(rate<=60*M,"uniform sampling line cap");
    if(rate===60*M)sampleEq++;samples++;
  }
}
console.log(JSON.stringify({polarity,cores,pairs,rectangles,gauges,minors,odd,entropy,samples,sampleEq}));
