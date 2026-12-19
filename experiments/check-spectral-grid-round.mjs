// Run with: node experiments/check-spectral-grid-round.mjs
let overlay=0, star=0, pressure=0, exactGrid=0, entropy=0, peeling=0, priority=0;
for(let code=0;code<4**9;code++){
  let t=code,N=0;const a=[];for(let i=0;i<9;i++){a.push(t%4);N+=t%4;t=Math.floor(t/4);}
  if(!N)continue;
  const rs=[0,0,0],cs=[0,0,0];let D=0;
  for(let i=0;i<9;i++){
    rs[Math.floor(i/3)]+=a[i];cs[i%3]+=a[i];
    for(let j=0;j<i;j++)if(Math.floor(i/3)!==Math.floor(j/3)&&i%3!==j%3)D+=a[i]*a[j];
  }
  const d=N-Math.max(...rs,...cs);
  // d <= 2D/N + sqrt(D), tested by integer square.
  if(d*N>2*D&&(d*N-2*D)**2>D*N*N)throw Error('near-star inequality');
  if(D===0){if(d!==0)throw Error('exact-star');star++;}
  overlay++;
}
const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const pairs=[];for(let v=1;v<6;v++)for(let u=0;u<v;u++)pairs.push([u,v]);
const cells=[0,1,2,3,4,5]; // two rows, three columns
for(let bits=0;bits<2**15;bits++){
  const adj=new Uint8Array(6);
  pairs.forEach(([u,v],k)=>{if((bits>>k)&1){adj[u]|=1<<v;adj[v]|=1<<u;}});
  const A=new Uint8Array(64),W=new Uint8Array(64);
  for(let Z=1;Z<64;Z++){
    const u=31-Math.clz32(Z&-Z),r=Z&(Z-1);
    A[Z]=Math.max(A[r],1+A[r&~adj[u]]);
    W[Z]=Math.max(W[r],1+W[r&adj[u]]);
  }
  const aa=A[63],ww=W[63];const rowE=[0,0],colE=[0,0,0];
  for(let u=0;u<6;u++)for(let v=u+1;v<6;v++){
    const e=(adj[u]>>v)&1;
    if(Math.floor(u/3)===Math.floor(v/3))rowE[Math.floor(u/3)]+=e;
    if(u%3===v%3)colE[u%3]+=1-e;
  }
  const Hrow=rowE.reduce((s,e)=>s+Math.log(1+2*e/3),0)/2;
  const Hcol=colE.reduce((s,e)=>s+Math.log(1+e),0)/3;
  if(Math.log(aa*ww)+Hrow+Hcol+1e-12<Math.log(6))throw Error('grid line energy');
  pressure++;
  // Specimen with unequal cells 2,1 / 1,2. Check both kinds of
  // later neighbor-cell degeneracy, for all thresholds 1 or 2.
  const parts=[3,4,8,48], cell=[0,0,1,2,3,3];
  for(let dr=1;dr<=2;dr++)for(let dc=1;dc<=2;dc++){
    let live=63;const chargeR=[0,0,0,0],chargeC=[0,0,0,0];
    const fail=(u,z)=>{
      const h=cell[u],r=Math.floor(h/2),c=h%2;
      if(pop(live&adj[u]&parts[2*r+1-c])<1 && dr===1)return 1;
      if(dr===2)return 1; // There is only one possible other cell in a 2×2 row.
      if(dc===2||!(live&~adj[u]&parts[2*(1-r)+c])) return 2;
      return 0;
    };
    restart:for(;;){
      for(let u=0;u<6;u++)if((live>>u)&1){
        const f=fail(u);
        if(f){
          (f===1?chargeR:chargeC)[cell[u]]|=1<<u;
          live&=~(1<<u);
          continue restart;
        }
      }
      break;
    }
    const Q=d=>d===1?1:4;
    for(let i=0;i<2;i++){
      if(A[chargeR[2*i]]+A[chargeR[2*i+1]]>Q(dr)*aa)throw Error('row cell peeling');
      if(W[chargeC[i]]+W[chargeC[i+2]]>Q(dc)*ww)throw Error('column cell peeling');
    }
    if(live)for(let u=0;u<6;u++)if((live>>u)&1)if(fail(u))throw Error('incorrect survivor');
    peeling++;
  }
  for(let set=1;set<64;set++){
    let correct=true;for(let u=0;u<6;u++)if((set>>u)&1)for(let v=u+1;v<6;v++)if((set>>v)&1){
      let e=(adj[u]>>v)&1;
      if((Math.floor(u/3)===Math.floor(v/3)&&e)||(u%3===v%3&&!e))correct=false;
    }
    if(!correct)continue;
    const a=pop(set&7),b=pop((set>>3)&7),cross=pop(set&(set>>3)&7);
    // exact spectral norm squared of the 0/1 two-row matrix is
    // (a+b + sqrt((a-b)^2+4 cross^2))/2.
    const d=2*aa*ww-a-b;
    if(d<0||d*d<(a-b)**2+4*cross**2)throw Error('exact grid lift');
    exactGrid++;
  }
}
function sh(p){return p.reduce((s,z)=>z?s-z*Math.log(z):s,0);}
for(let u=1;u<=8;u++)for(let v=1;v<=8;v++)for(let w=1;w<=8;w++)for(let z=1;z<=8;z++){
  const a=u*u+v*v,b=w*w+z*z,t=u*w+v*z,L=(a+b+Math.sqrt((a-b)**2+4*t*t))/2,sp=Math.sqrt(L);
  let x=[t,L-a];const norm=Math.hypot(...x);x=x.map(s=>s/norm);
  const y=[(u*x[0]+w*x[1])/sp,(v*x[0]+z*x[1])/sp];
  const m=[u,v,w,z],p=m.map((s,i)=>s*x[i>>1]*y[i&1]/sp);
  const R=[p[0]+p[1],p[2]+p[3]],C=[p[0]+p[2],p[1]+p[3]];
  const g=2*sh(p)-sh(R)-sh(C)+2*p.reduce((s,r,i)=>s+r*Math.log(m[i]),0);
  if(Math.abs(g-Math.log(L))>1e-11)throw Error('spectral entropy optimum');
  entropy++;
}
const arr=[0,1,2,3],perm=[];
function rec(a){if(a.length===4){perm.push(a);return;}
  for(const z of arr)if(!a.includes(z))rec([...a,z]);}
rec([]);
for(let A=1;A<16;A++)for(let B=1;B<16;B++){
  if(!(A&1)||!(B&2)||A&2||B&1)continue;
  const na=pop(A),nb=pop(B),nAB=pop(A|B);
  let both=0;
  for(const p of perm){if(p.find(v=>A&(1<<v))===0&&p.find(v=>B&(1<<v))===1)++both;}
  if(both*na*nb*nAB!==24*(na+nb)||both*na*nb>48)throw Error('shared priority second moment');
  priority++;
}
console.log(JSON.stringify({overlay,star,pressure,exactGrid,entropy,peeling,priority}));