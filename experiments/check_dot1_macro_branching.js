
const edges=[[5,11],[7,11],[10,13],[13,14],[8,15],[11,15],[13,15],[8,11],[8,13],[11,13]];
const masks=[0,1,2,3,4,5,6,7,8,10,11,12,13,14,15];
function ed(A,i,j){A[i][j]=A[j][i]=1}
function shell(bit,X=1,Y=1,m=0){
 const labels=[-1,-2,-3,-4];for(const k of masks)for(let i=0;i<(k===1?X:k===8?Y:1);i++)labels.push(k);
 const A=labels.map(()=>labels.map(()=>0)); for(let i=0;i<3;i++)ed(A,i,i+1);
 for(let i=4;i<labels.length;i++)for(let j=0;j<4;j++)if(labels[i]&(1<<j))ed(A,i,j);
 for(let i=4;i<labels.length;i++)for(let j=i+1;j<labels.length;j++)if(edges.some(([a,b])=>(a===labels[i]&&b===labels[j])||(b===labels[i]&&a===labels[j])))ed(A,i,j);
 for(let i=0;i<X;i++)for(let j=0;j<Y;j++)if((m>>(i*Y+j))&1)ed(A,5+i,4+X+6+1+j);
 if(X===1&&Y===1&&bit)ed(A,5,12);
 return A;
}
function count5(A){let n=0,c=0;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++)for(let l=k+1;l<A.length;l++)for(let m=l+1;m<A.length;m++){n++;const t=[i,j,k,l,m];if(t.every(x=>t.reduce((s,y)=>s+A[x][y],0)===2))c++;}return [n,c]}
function tower(q){
 const count=2*4**q, A=Array.from({length:count+1},()=>Array(count+1).fill(0));
 const digs=k=>Array.from({length:q},(_,i)=>Math.floor(k/4**(q-i-1))%4);
 for(let i=0;i<count;i++)for(let j=i+1;j<count;j++){
  const a=digs(i>>1),b=digs(j>>1),k=a.findIndex((x,r)=>x!==b[r]);
  if(k>=0&&Math.abs(a[k]-b[k])===1)ed(A,i,j);
 }
 let mixed=0;
 for(let i=0;i<count;i+=2){if(digs(i>>1).every(d=>d!==0)){ed(A,i+1,count);mixed++;}}return [A,mixed];
}
const main=()=>{
 let shells=0, inflations=0, towers=0, mass=0;
 for(let b=0;b<=1;b++){const A=shell(b);if(A[5][12]!==b)throw Error('control bit');const words=A.slice(4).map(row=>row.slice(0,4).reduce((s,x,i)=>s+(x<<i),0));
 if(words.join(',')!==masks.join(','))throw Error('word check');const [n,c]=count5(A);if(c)throw Error('shell C5');shells+=n;}
 for(let m=0;m<64;m++){
 const A=shell(0,2,3,m);for(let i=0;i<2;i++)for(let j=0;j<3;j++)if(A[5+i][13+j]!==((m>>(i*3+j))&1))throw Error('inflation bit');
 const [n,c]=count5(A);if(c)throw Error('inflation C5 '+m);inflations+=n;}
 for(let d=0;d<=2;d++){const [A,k]=tower(d);const [n,c]=count5(A);if(c||k!==3**d)throw Error('tower');towers+=n;}
 for(let d=2;d<=6;d++)for(let c of [0.1,0.2,0.3])for(let n=100;n<=1e7;n*=10){
  const u=n**(-d);let lo=0,hi=1;for(let k=0;k<70;k++){const s=(lo+hi)/2;if(c**s+u**s>1)lo=s;else hi=s;}
  const fs=[c**hi,u**hi];let leaves=[1];for(let level=0;level<9;level++)leaves=leaves.flatMap((w,i)=>((i+level)%3===0)?[w*fs[0],w*fs[1]]:[w]);
  if(Math.abs(leaves.reduce((s,x)=>s+x,0)-1)>1e-10)throw Error('mass');mass++;
 }return {shells,inflations,towers,mass};
};

function profiles(n,complement=false){
 const H=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i!==j&&((Math.abs(i-j)===1||Math.abs(i-j)===n-1)!==complement))));
 const bits=2*(n-1);
 const A=Array.from({length:bits},(_,i)=>Array.from({length:bits},(_,j)=>H[1+(i>>1)][1+(j>>1)]));
 const traces=[];
 for(let r=0;r<n;r++){
  const order=Array.from({length:n},(_,i)=>i).filter(i=>i!==r);
  const rec=(labels,seen,yes,no)=>{
   if(labels.length===order.length){traces.push([yes,no]);return;}
   const i=order[labels.length];
   for(let j=0;j<bits;j++)if(!(seen&(1<<j))&&labels.every((x,k)=>A[x][j]===H[order[k]][i])){
    rec([...labels,j],seen|(1<<j),yes|(H[r][i]?(1<<j):0),no|(H[r][i]?0:(1<<j)));
   }
  };
  rec([],0,0,0);
 }
 let free=0, real=0;
 for(let p=0;p<(1<<bits);p++){
  let forced=false;
  for(let i=1;i<n;i++){const part=3<<(2*(i-1));if(H[0][i]?!(p&part):((p&part)===part))forced=true;}
  const exists=traces.some(([yes,no])=>(p&yes)===yes&&!(p&no));
  if(!exists){free++;if(!forced)throw Error('missing blocker');}
  if(!forced){real++;if(!exists)throw Error('transversal');}
 }
 return {free,real,profiles:1<<bits};
}
const outputs=Object.assign(main(),{C5:profiles(5),C6:profiles(6),prism:profiles(6,true)});

console.log(JSON.stringify(outputs));
