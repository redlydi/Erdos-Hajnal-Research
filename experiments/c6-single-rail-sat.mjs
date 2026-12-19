// Search ideal paired-frame quotients with one heavy rail per index pair.
let state=0x9e3779b9;const rand=()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return state>>>0;};
function analyze(k, digits) {
 const n=2*k,E=Array.from({length:n},()=>new Uint8Array(n));
 const edge=(u,v)=>{E[u][v]=E[v][u]=1;};
 for(let i=0;i<k;i++)edge(2*i,2*i+1);
 let d=0; for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){const v=digits[d++];edge(2*i+(v>>1),2*j+(v&1));}
 let sat=0,best=0;for(let x=0;x<2**k;x++){let ok=true;
 for(let i=0;i<k&&ok;i++)for(let j=i+1;j<k;j++)if(E[2*i+(x>>i&1)][2*j+(x>>j&1)]){ok=false;break;}
 if(ok)sat++;}
 if(sat)return {sat};
 const T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(E[i][j])for(let t=j+1;t<n;t++)if(E[i][t]&&E[j][t])T.push([i,j,t]);
 for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){
  const A=T[i],B=T[j];if(A.some(a=>B.includes(a)))continue;
  if(A.every(a=>B.reduce((s,b)=>s+E[a][b],0)===1)&&B.every(b=>A.reduce((s,a)=>s+E[a][b],0)===1))return {sat,prism:[A,B]};}
 return {sat,prism:null,T:T.length};
}
const k=4; let unsat=0, prismFreeUnsat=0;
for(let v=0;v<4096;v++){const a=analyze(k,Array.from({length:6},(_,i)=>(v>>(2*i))&3));if(!a.sat){unsat++;if(!a.prism)prismFreeUnsat++;}}
const explicit=analyze(k,[2,2,1,3,0,0]);
if(unsat!==48||prismFreeUnsat!==48||explicit.sat||explicit.prism||explicit.T!==0)throw Error('incorrect regression');
console.log(JSON.stringify({k,cases:4096,unsat,prismFreeUnsat,example:[2,2,1,3,0,0],...explicit}));
